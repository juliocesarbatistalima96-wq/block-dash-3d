var J0=n=>{throw TypeError(n)};var Yr=(n,e,t)=>e.has(n)?J0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);function Z0(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const s in i)if(s!=="default"&&!(s in n)){const r=Object.getOwnPropertyDescriptor(i,s);r&&Object.defineProperty(n,s,r.get?r:{enumerable:!0,get:()=>i[s]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cf="172",Q0=0,ad=1,eg=2,ap=0,cp=1,lf=2,Ri=3,ts=0,mn=1,dn=2,Ii=0,Es=1,Xn=2,cd=3,ld=4,tg=5,xs=100,ng=101,ig=102,sg=103,rg=104,og=200,ag=201,cg=202,lg=203,zl=204,Gl=205,ug=206,fg=207,dg=208,hg=209,pg=210,mg=211,gg=212,_g=213,vg=214,Vl=0,Hl=1,Wl=2,Tr=3,Xl=4,ql=5,$l=6,Yl=7,lp=0,xg=1,yg=2,Ki=0,up=1,fp=2,dp=3,uf=4,Mg=5,hp=6,pp=7,mp=300,Er=301,wr=302,jl=303,Kl=304,mc=306,As=1e3,bs=1001,Jl=1002,Tn=1003,Sg=1004,zo=1005,Yn=1006,Vc=1007,Ts=1008,pi=1009,gp=1010,_p=1011,yo=1012,ff=1013,Rs=1014,fi=1015,Li=1016,df=1017,hf=1018,Cr=1020,vp=35902,xp=1021,yp=1022,Nn=1023,Mp=1024,Sp=1025,vr=1026,Ar=1027,pf=1028,mf=1029,bp=1030,gf=1031,_f=1033,Ta=33776,Ea=33777,wa=33778,Ca=33779,Zl=35840,Ql=35841,eu=35842,tu=35843,nu=36196,iu=37492,su=37496,ru=37808,ou=37809,au=37810,cu=37811,lu=37812,uu=37813,fu=37814,du=37815,hu=37816,pu=37817,mu=37818,gu=37819,_u=37820,vu=37821,Aa=36492,xu=36494,yu=36495,Tp=36283,Mu=36284,Su=36285,bu=36286,bg=3200,Tg=3201,vf=0,Eg=1,$i="",Zt="srgb",Rr="srgb-linear",Ya="linear",wt="srgb",Xs=7680,ud=519,wg=512,Cg=513,Ag=514,Ep=515,Rg=516,Pg=517,Ig=518,Lg=519,Tu=35044,fd="300 es",Pi=2e3,ja=2001;class kr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=Math.PI/180,Ka=180/Math.PI;function Di(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Dg(n,e){return(n%e+e)%e}function Hc(n,e,t){return(1-t)*n+t*e}function ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,t,i,s,r,o,a,c,l){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],m=i[5],_=i[8],x=s[0],g=s[3],p=s[6],M=s[1],S=s[4],y=s[7],A=s[2],b=s[5],w=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*g+a*S+c*b,r[6]=o*p+a*y+c*w,r[1]=l*x+u*M+f*A,r[4]=l*g+u*S+f*b,r[7]=l*p+u*y+f*w,r[2]=d*x+m*M+_*A,r[5]=d*g+m*S+_*b,r[8]=d*p+m*y+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,m=l*r-o*c,_=t*f+i*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=f*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wc=new lt;function wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ug(){const n=Ja("canvas");return n.style.display="block",n}const dd={};function dr(n){n in dd||(dd[n]=!0,console.warn(n))}function Og(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ng(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kg(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const hd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){const n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:e,whitePoint:i,transfer:Ya,toXYZ:hd,fromXYZ:pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:hd,fromXYZ:pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const Mt=Fg();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qs;class Bg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qs===void 0&&(qs=Ja("canvas")),qs.width=e.width,qs.height=e.height;const i=qs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ja("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zg=0;class Cp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gg=0;class gn extends kr{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=bs,s=bs,r=Yn,o=Ts,a=Nn,c=pi,l=gn.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Di(),this.name="",this.source=new Cp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=mp;gn.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,t=0,i=0,s=1){Pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],_=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,y=(m+1)/2,A=(p+1)/2,b=(u+d)/4,w=(f+x)/4,P=(_+g)/4;return S>y&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=w/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=P/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=P/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-_)/M,this.y=(f-x)/M,this.z=(d-u)/M,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vg extends kr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Cp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Vg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ap extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hg extends gn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Io{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3];const d=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(f!==x||c!==d||l!==m||u!==_){let g=1-a;const p=c*d+l*m+u*_+f*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),b=Math.atan2(A,p*M);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A}const y=a*M;if(c=c*g+d*y,l=l*g+m*y,u=u*g+_*y,f=f*g+x*y,g===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+u*f+c*m-l*d,e[t+1]=c*_+u*d+l*f-a*m,e[t+2]=l*_+u*m+a*d-c*f,e[t+3]=u*_-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*m*_,this._y=l*m*f-d*u*_,this._z=l*u*_+d*m*f,this._w=l*u*f-d*m*_;break;case"YXZ":this._x=d*u*f+l*m*_,this._y=l*m*f-d*u*_,this._z=l*u*_-d*m*f,this._w=l*u*f+d*m*_;break;case"ZXY":this._x=d*u*f-l*m*_,this._y=l*m*f+d*u*_,this._z=l*u*_+d*m*f,this._w=l*u*f-d*m*_;break;case"ZYX":this._x=d*u*f-l*m*_,this._y=l*m*f+d*u*_,this._z=l*u*_-d*m*f,this._w=l*u*f+d*m*_;break;case"YZX":this._x=d*u*f+l*m*_,this._y=l*m*f+d*u*_,this._z=l*u*_-d*m*f,this._w=l*u*f-d*m*_;break;case"XZY":this._x=d*u*f-l*m*_,this._y=l*m*f-d*u*_,this._z=l*u*_+d*m*f,this._w=l*u*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qc=new L,md=new Io;class Us{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Vo.subVectors(this.max,jr),$s.subVectors(e.a,jr),Ys.subVectors(e.b,jr),js.subVectors(e.c,jr),zi.subVectors(Ys,$s),Gi.subVectors(js,Ys),ls.subVectors($s,js);let t=[0,-zi.z,zi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!$c(t,$s,Ys,js,Vo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,$s,Ys,js,Vo))?!1:(Ho.crossVectors(zi,Gi),t=[Ho.x,Ho.y,Ho.z],$c(t,$s,Ys,js,Vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,Go=new Us,$s=new L,Ys=new L,js=new L,zi=new L,Gi=new L,ls=new L,jr=new L,Vo=new L,Ho=new L,us=new L;function $c(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);const a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Wg=new Us,Kr=new L,Yc=new L;class Os{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Wg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Yc)),this.expandByPoint(Kr.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new L,jc=new L,Wo=new L,Vi=new L,Kc=new L,Xo=new L,Jc=new L;class xf{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jc.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(jc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=Vi.dot(this.direction),c=-Vi.dot(Wo),l=Vi.lengthSq(),u=Math.abs(1-o*o);let f,d,m,_;if(u>0)if(f=o*c-a,d=o*a-c,_=r*u,f>=0)if(d>=-_)if(d<=_){const x=1/u;f*=x,d*=x,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=_?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jc).addScaledVector(Wo,d),m}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);const i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){Kc.subVectors(t,e),Xo.subVectors(i,e),Jc.crossVectors(Kc,Xo);let o=this.direction.dot(Jc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);const c=a*this.direction.dot(Xo.crossVectors(Vi,Xo));if(c<0)return null;const l=a*this.direction.dot(Kc.cross(Vi));if(l<0||c+l>o)return null;const u=-a*Vi.dot(Jc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,i,s,r,o,a,c,l,u,f,d,m,_,x,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,f,d,m,_,x,g)}set(e,t,i,s,r,o,a,c,l,u,f,d,m,_,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*u,m=o*f,_=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+_*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=_+m*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,m=c*f,_=l*u,x=l*f;t[0]=d+x*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,m=c*f,_=l*u,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,m=o*f,_=a*u,x=a*f;t[0]=c*u,t[4]=_*l-m,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,m=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=x-d*f,t[8]=_*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+_,t[10]=d-x*f}else if(e.order==="XZY"){const d=o*c,m=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=o*u,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,qg)}lookAt(e,t,i){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Hi.crossVectors(i,Ln),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Hi.crossVectors(i,Ln)),Hi.normalize(),qo.crossVectors(Ln,Hi),s[0]=Hi.x,s[4]=qo.x,s[8]=Ln.x,s[1]=Hi.y,s[5]=qo.y,s[9]=Ln.y,s[2]=Hi.z,s[6]=qo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],m=i[13],_=i[2],x=i[6],g=i[10],p=i[14],M=i[3],S=i[7],y=i[11],A=i[15],b=s[0],w=s[4],P=s[8],h=s[12],v=s[1],C=s[5],O=s[9],N=s[13],H=s[2],q=s[6],W=s[10],K=s[14],G=s[3],ae=s[7],he=s[11],Q=s[15];return r[0]=o*b+a*v+c*H+l*G,r[4]=o*w+a*C+c*q+l*ae,r[8]=o*P+a*O+c*W+l*he,r[12]=o*h+a*N+c*K+l*Q,r[1]=u*b+f*v+d*H+m*G,r[5]=u*w+f*C+d*q+m*ae,r[9]=u*P+f*O+d*W+m*he,r[13]=u*h+f*N+d*K+m*Q,r[2]=_*b+x*v+g*H+p*G,r[6]=_*w+x*C+g*q+p*ae,r[10]=_*P+x*O+g*W+p*he,r[14]=_*h+x*N+g*K+p*Q,r[3]=M*b+S*v+y*H+A*G,r[7]=M*w+S*C+y*q+A*ae,r[11]=M*P+S*O+y*W+A*he,r[15]=M*h+S*N+y*K+A*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],m=e[14],_=e[3],x=e[7],g=e[11],p=e[15];return _*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*m-i*c*m)+x*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+i*o*m+r*a*u-i*l*u)+p*(-s*a*u-t*c*f+t*a*d+s*o*f-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],m=e[11],_=e[12],x=e[13],g=e[14],p=e[15],M=f*g*l-x*d*l+x*c*m-a*g*m-f*c*p+a*d*p,S=_*d*l-u*g*l-_*c*m+o*g*m+u*c*p-o*d*p,y=u*x*l-_*f*l+_*a*m-o*x*m-u*a*p+o*f*p,A=_*f*c-u*x*c-_*a*d+o*x*d+u*a*g-o*f*g,b=t*M+i*S+s*y+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=M*w,e[1]=(x*d*r-f*g*r-x*s*m+i*g*m+f*s*p-i*d*p)*w,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*w,e[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*m-i*c*m)*w,e[4]=S*w,e[5]=(u*g*r-_*d*r+_*s*m-t*g*m-u*s*p+t*d*p)*w,e[6]=(_*c*r-o*g*r-_*s*l+t*g*l+o*s*p-t*c*p)*w,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*m+t*c*m)*w,e[8]=y*w,e[9]=(_*f*r-u*x*r-_*i*m+t*x*m+u*i*p-t*f*p)*w,e[10]=(o*x*r-_*a*r+_*i*l-t*x*l-o*i*p+t*a*p)*w,e[11]=(u*a*r-o*f*r-u*i*l+t*f*l+o*i*m-t*a*m)*w,e[12]=A*w,e[13]=(u*x*s-_*f*s+_*i*d-t*x*d-u*i*g+t*f*g)*w,e[14]=(_*a*s-o*x*s-_*i*c+t*x*c+o*i*g-t*a*g)*w,e[15]=(o*f*s-u*a*s+u*i*c-t*f*c-o*i*d+t*a*d)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,m=r*u,_=r*f,x=o*u,g=o*f,p=a*f,M=c*l,S=c*u,y=c*f,A=i.x,b=i.y,w=i.z;return s[0]=(1-(x+p))*A,s[1]=(m+y)*A,s[2]=(_-S)*A,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(d+p))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(_+S)*w,s[9]=(g-M)*w,s[10]=(1-(d+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Ks.set(s[0],s[1],s[2]).length();const o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);const l=1/r,u=1/o,f=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Pi){const c=this.elements,l=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let m,_;if(a===Pi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ja)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Pi){const c=this.elements,l=1/(t-e),u=1/(i-s),f=1/(o-r),d=(t+e)*l,m=(i+s)*u;let _,x;if(a===Pi)_=(o+r)*f,x=-2*f;else if(a===ja)_=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ks=new L,ti=new Tt,Xg=new L(0,0,0),qg=new L(1,1,1),Hi=new L,qo=new L,Ln=new L,gd=new Tt,_d=new Io;class mi{constructor(e=0,t=0,i=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Rp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $g=0;const vd=new L,Js=new Io,Ei=new Tt,$o=new L,Jr=new L,Yg=new L,jg=new Io,xd=new L(1,0,0),yd=new L(0,1,0),Md=new L(0,0,1),Sd={type:"added"},Kg={type:"removed"},Zs={type:"childadded",child:null},Zc={type:"childremoved",child:null};class zt extends kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new L,t=new mi,i=new Io,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new lt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$o.copy(e):$o.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Jr,$o,this.up):Ei.lookAt($o,Jr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ei),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}zt.DEFAULT_UP=new L(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new L,wi=new L,Qc=new L,Ci=new L,Qs=new L,er=new L,bd=new L,el=new L,tl=new L,nl=new L,il=new Pt,sl=new Pt,rl=new Pt;class Un{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),wi.subVectors(i,t),Qc.subVectors(e,t);const o=ni.dot(ni),a=ni.dot(wi),c=ni.dot(Qc),l=wi.dot(wi),u=wi.dot(Qc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(l*c-a*u)*d,_=(o*u-a*c)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,i),rl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),wi.subVectors(e,t),ni.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ni.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;Qs.subVectors(s,i),er.subVectors(r,i),el.subVectors(e,i);const c=Qs.dot(el),l=er.dot(el);if(c<=0&&l<=0)return t.copy(i);tl.subVectors(e,s);const u=Qs.dot(tl),f=er.dot(tl);if(u>=0&&f<=u)return t.copy(s);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Qs,o);nl.subVectors(e,r);const m=Qs.dot(nl),_=er.dot(nl);if(_>=0&&m<=_)return t.copy(r);const x=m*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(er,a);const g=u*_-m*f;if(g<=0&&f-u>=0&&m-_>=0)return bd.subVectors(r,s),a=(f-u)/(f-u+(m-_)),t.copy(s).addScaledVector(bd,a);const p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function ol(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=Dg(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ol(o,r,e+1/3),this.g=ol(o,r,e),this.b=ol(o,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Mt.fromWorkingColorSpace(cn.copy(this),e),Math.round(ht(cn.r*255,0,255))*65536+Math.round(ht(cn.g*255,0,255))*256+Math.round(ht(cn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(cn.copy(this),t);const i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Zt){Mt.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,s=cn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Yo);const i=Hc(Wi.h,Yo.h,t),s=Hc(Wi.s,Yo.s,t),r=Hc(Wi.l,Yo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new le;le.NAMES=Pp;let Jg=0;class Bi extends kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Es,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Gl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vt extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new L,jo=new ue;class Fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tu&&(e.usage=this.usage),e}}class Ip extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Lp extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Zg=0;const Vn=new Tt,al=new zt,tr=new L,Dn=new Us,Zr=new Us,rn=new L;class Bt extends kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?Lp:Ip)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Dn.min,Zr.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Zr.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Zr.min),Dn.expandByPoint(Zr.max))}Dn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)rn.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(e,l),rn.add(tr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;const l=new L,u=new L,f=new L,d=new ue,m=new ue,_=new ue,x=new L,g=new L;function p(P,h,v){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,h),f.fromBufferAttribute(i,v),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,h),_.fromBufferAttribute(r,v),u.sub(l),f.sub(l),m.sub(d),_.sub(d);const C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(C),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(C),a[P].add(x),a[h].add(x),a[v].add(x),c[P].add(g),c[h].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,h=M.length;P<h;++P){const v=M[P],C=v.start,O=v.count;for(let N=C,H=C+O;N<H;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const S=new L,y=new L,A=new L,b=new L;function w(P){A.fromBufferAttribute(s,P),b.copy(A);const h=a[P];S.copy(h),S.sub(A.multiplyScalar(A.dot(h))).normalize(),y.crossVectors(b,h);const C=y.dot(c[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,C)}for(let P=0,h=M.length;P<h;++P){const v=M[P],C=v.start,O=v.count;for(let N=C,H=C+O;N<H;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,f=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let m=0,_=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let p=0;p<u;p++)d[_++]=l[m++]}return new Fn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Td=new Tt,fs=new xf,Ko=new Os,Ed=new L,Jo=new L,Zo=new L,Qo=new L,cl=new L,ea=new L,wd=new L,ta=new L;class ge extends zt{constructor(e=new Bt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(cl.fromBufferAttribute(f,e),o?ea.addScaledVector(cl,u):ea.addScaledVector(cl.sub(t),u))}t.add(ea)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ko.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ko,Ed)===null||fs.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(Td.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Td),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],p=o[g.materialIndex],M=Math.max(g.start,m.start),S=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=M,A=S;y<A;y+=3){const b=a.getX(y),w=a.getX(y+1),P=a.getX(y+2);s=na(this,p,e,i,l,u,f,b,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){const M=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=na(this,o,e,i,l,u,f,M,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],p=o[g.materialIndex],M=Math.max(g.start,m.start),S=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=M,A=S;y<A;y+=3){const b=y,w=y+1,P=y+2;s=na(this,p,e,i,l,u,f,b,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){const M=g,S=g+1,y=g+2;s=na(this,o,e,i,l,u,f,M,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Qg(n,e,t,i,s,r,o,a){let c;if(e.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ts,a),c===null)return null;ta.copy(a),ta.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:n}}function na(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Jo),n.getVertexPosition(c,Zo),n.getVertexPosition(l,Qo);const u=Qg(n,e,t,i,Jo,Zo,Qo,wd);if(u){const f=new L;Un.getBarycoord(wd,Jo,Zo,Qo,f),s&&(u.uv=Un.getInterpolatedAttribute(s,a,c,l,f,new ue)),r&&(u.uv1=Un.getInterpolatedAttribute(r,a,c,l,f,new ue)),o&&(u.normal=Un.getInterpolatedAttribute(o,a,c,l,f,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};Un.getNormal(Jo,Zo,Qo,d.normal),u.face=d,u.barycoord=f}return u}class At extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let d=0,m=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function _(x,g,p,M,S,y,A,b,w,P,h){const v=y/w,C=A/P,O=y/2,N=A/2,H=b/2,q=w+1,W=P+1;let K=0,G=0;const ae=new L;for(let he=0;he<W;he++){const Q=he*C-N;for(let Me=0;Me<q;Me++){const Te=Me*v-O;ae[x]=Te*M,ae[g]=Q*S,ae[p]=H,l.push(ae.x,ae.y,ae.z),ae[x]=0,ae[g]=0,ae[p]=b>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Me/w),f.push(1-he/P),K+=1}}for(let he=0;he<P;he++)for(let Q=0;Q<w;Q++){const Me=d+Q+q*he,Te=d+Q+q*(he+1),j=d+(Q+1)+q*(he+1),re=d+(Q+1)+q*he;c.push(Me,Te,re),c.push(Te,j,re),G+=6}a.addGroup(m,G,h),m+=G,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){const e={};for(let t=0;t<n.length;t++){const i=Pr(n[t]);for(const s in i)e[s]=i[s]}return e}function e_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const Mo={clone:Pr,merge:Mn};var t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=e_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Up extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new L,Cd=new ue,Ad=new ue;class bn extends Up{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Ad),t.subVectors(Ad,Cd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const nr=-90,ir=1;class i_ extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(nr,ir,e,t);s.layers=this.layers,this.add(s);const r=new bn(nr,ir,e,t);r.layers=this.layers,this.add(r);const o=new bn(nr,ir,e,t);o.layers=this.layers,this.add(o);const a=new bn(nr,ir,e,t);a.layers=this.layers,this.add(a);const c=new bn(nr,ir,e,t);c.layers=this.layers,this.add(c);const l=new bn(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Op extends gn{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s_ extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Op(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ii});r.uniforms.tEquirect.value=t;const o=new ge(s,r),a=t.minFilter;return t.minFilter===Ts&&(t.minFilter=Yn),new i_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class yf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(e),this.density=t}clone(){return new yf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Np extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class r_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new L;class Za{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Za(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qa extends Bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const Qr=new L,rr=new L,or=new L,ar=new ue,eo=new ue,kp=new Tt,ia=new L,to=new L,sa=new L,Rd=new ue,ll=new ue,Pd=new ue;class Eu extends zt{constructor(e=new Qa){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new r_(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Za(i,3,0,!1)),sr.setAttribute("uv",new Za(i,2,3,!1))}this.geometry=sr,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ra(ia.set(-.5,-.5,0),or,o,rr,s,r),ra(to.set(.5,-.5,0),or,o,rr,s,r),ra(sa.set(.5,.5,0),or,o,rr,s,r),Rd.set(0,0),ll.set(1,0),Pd.set(1,1);let a=e.ray.intersectTriangle(ia,to,sa,!1,Qr);if(a===null&&(ra(to.set(-.5,.5,0),or,o,rr,s,r),ll.set(0,1),a=e.ray.intersectTriangle(ia,sa,to,!1,Qr),a===null))return;const c=e.ray.origin.distanceTo(Qr);c<e.near||c>e.far||t.push({distance:c,point:Qr.clone(),uv:Un.getInterpolation(Qr,ia,to,sa,Rd,ll,Pd,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ra(n,e,t,i,s,r){ar.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(eo.x=r*ar.x-s*ar.y,eo.y=s*ar.x+r*ar.y):eo.copy(ar),n.copy(e),n.x+=eo.x,n.y+=eo.y,n.applyMatrix4(kp)}class Fp extends gn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Tn,u=Tn,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Id extends Fn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new Tt,Ld=new Tt,oa=[],Dd=new Us,o_=new Tt,no=new ge,io=new Os;class Ud extends ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Id(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,o_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),Dd.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Dd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cr),io.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Ld.multiplyMatrices(i,cr),no.matrixWorld=Ld,no.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){const c=oa[o];c.instanceId=r,c.object=this,t.push(c)}oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Id(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fp(new Float32Array(s*this.count),s,this.count,pf,fi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ul=new L,a_=new L,c_=new lt;class gs{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ul.subVectors(i,t).cross(a_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ul),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||c_.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new Os,aa=new L;class Mf{constructor(e=new gs,t=new gs,i=new gs,s=new gs,r=new gs,o=new gs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],m=s[8],_=s[9],x=s[10],g=s[11],p=s[12],M=s[13],S=s[14],y=s[15];if(i[0].setComponents(c-r,d-l,g-m,y-p).normalize(),i[1].setComponents(c+r,d+l,g+m,y+p).normalize(),i[2].setComponents(c+o,d+u,g+_,y+M).normalize(),i[3].setComponents(c-o,d-u,g-_,y-M).normalize(),i[4].setComponents(c-a,d-f,g-x,y-S).normalize(),t===Pi)i[5].setComponents(c+a,d+f,g+x,y+S).normalize();else if(t===ja)i[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ho extends Bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ec=new L,tc=new L,Od=new Tt,so=new xf,ca=new Os,fl=new L,Nd=new L;class l_ extends zt{constructor(e=new Bt,t=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ec.fromBufferAttribute(t,s-1),tc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;Od.copy(s).invert(),so.copy(e.ray).applyMatrix4(Od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=l){const p=u.getX(x),M=u.getX(x+1),S=la(this,e,so,c,p,M);S&&t.push(S)}if(this.isLineLoop){const x=u.getX(_-1),g=u.getX(m),p=la(this,e,so,c,x,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=l){const p=la(this,e,so,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=la(this,e,so,c,_-1,m);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function la(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(ec.fromBufferAttribute(o,s),tc.fromBufferAttribute(o,r),t.distanceSqToSegment(ec,tc,fl,Nd)>i)return;fl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(fl);if(!(c<e.near||c>e.far))return{distance:c,point:Nd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const kd=new L,Fd=new L;class Pa extends l_{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)kd.fromBufferAttribute(t,s),Fd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kd.distanceTo(Fd);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bp extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bd=new Tt,wu=new xf,ua=new Os,fa=new L;class u_ extends zt{constructor(e=new Bt,t=new Bp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;Bd.copy(s).invert(),wu.copy(e.ray).applyMatrix4(Bd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=d,x=m;_<x;_++){const g=l.getX(_);fa.fromBufferAttribute(f,g),zd(fa,g,c,s,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,x=m;_<x;_++)fa.fromBufferAttribute(f,_),zd(fa,_,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zd(n,e,t,i,s,r,o){const a=wu.distanceSqToPoint(n);if(a<t){const c=new L;wu.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tt extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ns extends gn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zp extends gn{constructor(e,t,i,s,r,o,a,c,l,u=vr){if(u!==vr&&u!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===vr&&(i=Rs),i===void 0&&u===Ar&&(i=Cr),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new L,s=[],r=[],o=[],a=new L,c=new Tt;for(let m=0;m<=e;m++){const _=m/e;s[m]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ht(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(ht(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Sf extends vi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*f+this.aX,l=d*f+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class f_ extends Sf{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,m*=u,s(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const da=new L,dl=new bf,hl=new bf,pl=new bf;class Gp extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),l=da);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=da),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),dl.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,_,x,g),hl.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,_,x,g),pl.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,_,x,g)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),hl.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),pl.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(dl.calc(c),hl.calc(c),pl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gd(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function d_(n,e){const t=1-n;return t*t*e}function h_(n,e){return 2*(1-n)*n*e}function p_(n,e){return n*n*e}function po(n,e,t,i){return d_(n,e)+h_(n,t)+p_(n,i)}function m_(n,e){const t=1-n;return t*t*t*e}function g_(n,e){const t=1-n;return 3*t*t*n*e}function __(n,e){return 3*(1-n)*n*n*e}function v_(n,e){return n*n*n*e}function mo(n,e,t,i,s){return m_(n,e)+g_(n,t)+__(n,i)+v_(n,s)}class Vp extends vi{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class x_ extends vi{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(mo(e,s.x,r.x,o.x,a.x),mo(e,s.y,r.y,o.y,a.y),mo(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hp extends vi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class y_ extends vi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wp extends vi{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xp extends vi{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qp extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Gd(a,c.x,l.x,u.x,f.x),Gd(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var nc=Object.freeze({__proto__:null,ArcCurve:f_,CatmullRomCurve3:Gp,CubicBezierCurve:Vp,CubicBezierCurve3:x_,EllipseCurve:Sf,LineCurve:Hp,LineCurve3:y_,QuadraticBezierCurve:Wp,QuadraticBezierCurve3:Xp,SplineCurve:qp});class M_ extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new nc[s.type]().fromJSON(s))}return this}}class Cu extends M_{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Hp(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Wp(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new Vp(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new qp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){const l=new Sf(e,t,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gc extends Bt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,f=new L,d=new ue,m=new L,_=new L,x=new L;let g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,m.x=p*1,m.y=-g,m.z=p*0,_.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(_)}for(let M=0;M<=t;M++){const S=i+M*u*s,y=Math.sin(S),A=Math.cos(S);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*y,f.y=e[b].y,f.z=e[b].x*A,o.push(f.x,f.y,f.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);const w=c[3*b+0]*y,P=c[3*b+1],h=c[3*b+0]*A;l.push(w,P,h)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){const y=S+M*e.length,A=y,b=y+e.length,w=y+e.length+1,P=y+1;r.push(A,b,P),r.push(w,P,b)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.points,e.segments,e.phiStart,e.phiLength)}}class si extends gc{constructor(e=1,t=1,i=4,s=8){const r=new Cu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new si(e.radius,e.length,e.capSegments,e.radialSegments)}}class _c extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new L,u=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const m=i+f/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lt extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],m=[];let _=0;const x=[],g=i/2;let p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(m,2));function M(){const y=new L,A=new L;let b=0;const w=(t-e)/i;for(let P=0;P<=r;P++){const h=[],v=P/r,C=v*(t-e)+e;for(let O=0;O<=s;O++){const N=O/s,H=N*c+a,q=Math.sin(H),W=Math.cos(H);A.x=C*q,A.y=-v*i+g,A.z=C*W,f.push(A.x,A.y,A.z),y.set(q,w,W).normalize(),d.push(y.x,y.y,y.z),m.push(N,1-v),h.push(_++)}x.push(h)}for(let P=0;P<s;P++)for(let h=0;h<r;h++){const v=x[h][P],C=x[h+1][P],O=x[h+1][P+1],N=x[h][P+1];(e>0||h!==0)&&(u.push(v,C,N),b+=3),(t>0||h!==r-1)&&(u.push(C,O,N),b+=3)}l.addGroup(p,b,0),p+=b}function S(y){const A=_,b=new ue,w=new L;let P=0;const h=y===!0?e:t,v=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*v,0),d.push(0,v,0),m.push(.5,.5),_++;const C=_;for(let O=0;O<=s;O++){const H=O/s*c+a,q=Math.cos(H),W=Math.sin(H);w.x=h*W,w.y=g*v,w.z=h*q,f.push(w.x,w.y,w.z),d.push(0,v,0),b.x=q*.5+.5,b.y=W*.5*v+.5,m.push(b.x,b.y),_++}for(let O=0;O<s;O++){const N=A+O,H=C+O;y===!0?u.push(H,H+1,N):u.push(H+1,H,N),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yr extends Lt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new yr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tf extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new L,y=new L,A=new L;for(let b=0;b<t.length;b+=3)m(t[b+0],S),m(t[b+1],y),m(t[b+2],A),c(S,y,A,M)}function c(M,S,y,A){const b=A+1,w=[];for(let P=0;P<=b;P++){w[P]=[];const h=M.clone().lerp(y,P/b),v=S.clone().lerp(y,P/b),C=b-P;for(let O=0;O<=C;O++)O===0&&P===b?w[P][O]=h:w[P][O]=h.clone().lerp(v,O/C)}for(let P=0;P<b;P++)for(let h=0;h<2*(b-P)-1;h++){const v=Math.floor(h/2);h%2===0?(d(w[P][v+1]),d(w[P+1][v]),d(w[P][v])):(d(w[P][v+1]),d(w[P+1][v+1]),d(w[P+1][v]))}}function l(M){const S=new L;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){const M=new L;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const y=g(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(y,1-A)}_(),f()}function f(){for(let M=0;M<o.length;M+=6){const S=o[M+0],y=o[M+2],A=o[M+4],b=Math.max(S,y,A),w=Math.min(S,y,A);b>.9&&w<.1&&(S<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,S){const y=M*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function _(){const M=new L,S=new L,y=new L,A=new L,b=new ue,w=new ue,P=new ue;for(let h=0,v=0;h<r.length;h+=9,v+=6){M.set(r[h+0],r[h+1],r[h+2]),S.set(r[h+3],r[h+4],r[h+5]),y.set(r[h+6],r[h+7],r[h+8]),b.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),A.copy(M).add(S).add(y).divideScalar(3);const C=g(A);x(b,v+0,M,C),x(w,v+2,S,C),x(P,v+4,y,C)}}function x(M,S,y,A){A<0&&M.x===1&&(o[S]=M.x-1),y.x===0&&y.z===0&&(o[S]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tf(e.vertices,e.indices,e.radius,e.details)}}const ha=new L,pa=new L,ml=new L,ma=new Un;class S_ extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Ra*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let _=0;_<c;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:x,b:g,c:p}=ma;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),ma.getNormal(ml),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){const S=(M+1)%3,y=f[M],A=f[S],b=ma[u[M]],w=ma[u[S]],P=`${y}_${A}`,h=`${A}_${y}`;h in d&&d[h]?(ml.dot(d[h].normal)<=r&&(m.push(b.x,b.y,b.z),m.push(w.x,w.y,w.z)),d[h]=null):P in d||(d[P]={index0:l[M],index1:l[S],normal:ml.clone()})}}for(const _ in d)if(d[_]){const{index0:x,index1:g}=d[_];ha.fromBufferAttribute(a,x),pa.fromBufferAttribute(a,g),m.push(ha.x,ha.y,ha.z),m.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new pt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ef extends Cu{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Cu().fromJSON(s))}return this}}const b_={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=$p(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,d,m;if(i&&(r=A_(n,e,r,t)),n.length>80*t){a=l=n[0],c=u=n[1];for(let _=t;_<s;_+=t)f=n[_],d=n[_+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>u&&(u=d);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return So(r,o,t,a,c,m,0),o}};function $p(n,e,t,i,s){let r,o;if(s===B_(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Vd(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Vd(r,n[r],n[r+1],o);return o&&vc(o,o.next)&&(To(o),o=o.next),o}function Ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(vc(t,t.next)||Vt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function So(n,e,t,i,s,r,o){if(!n)return;!o&&r&&D_(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?E_(n,i,s,r):T_(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),To(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=w_(Ps(n),e,t),So(n,e,t,i,s,r,2)):o===2&&C_(n,e,t,i,s,r):So(Ps(n),e,t,i,s,r,1);break}}}function T_(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let _=i.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=f&&_.y<=m&&pr(s,a,r,c,o,l,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function E_(n,e,t,i){const s=n.prev,r=n,o=n.next;if(Vt(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,_=u<f?u<d?u:d:f<d?f:d,x=a>c?a>l?a:l:c>l?c:l,g=u>f?u>d?u:d:f>d?f:d,p=Au(m,_,e,t,i),M=Au(x,g,e,t,i);let S=n.prevZ,y=n.nextZ;for(;S&&S.z>=p&&y&&y.z<=M;){if(S.x>=m&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&pr(a,u,c,f,l,d,S.x,S.y)&&Vt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=m&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&pr(a,u,c,f,l,d,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=m&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&pr(a,u,c,f,l,d,S.x,S.y)&&Vt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=m&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&pr(a,u,c,f,l,d,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function w_(n,e,t){let i=n;do{const s=i.prev,r=i.next.next;!vc(s,r)&&Yp(s,i,i.next,r)&&bo(s,r)&&bo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),To(i),To(i.next),i=n=r),i=i.next}while(i!==n);return Ps(i)}function C_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N_(o,a)){let c=jp(o,a);o=Ps(o,o.next),c=Ps(c,c.next),So(o,e,t,i,s,r,0),So(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function A_(n,e,t,i){const s=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=$p(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(O_(l));for(s.sort(R_),r=0;r<s.length;r++)t=P_(s[r],t);return t}function R_(n,e){return n.x-e.x}function P_(n,e){const t=I_(n,e);if(!t)return e;const i=jp(t,n);return Ps(i,i.next),Ps(t,t.next)}function I_(n,e){let t=e,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0,f;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&pr(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),bo(t,n)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&L_(s,t)))&&(s=t,u=f)),t=t.next;while(t!==a);return s}function L_(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function D_(n,e,t,i){let s=n;do s.z===0&&(s.z=Au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U_(s)}function U_(n){let e,t,i,s,r,o,a,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(o>1);return n}function Au(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function O_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function pr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function N_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!k_(n,e)&&(bo(n,e)&&bo(e,n)&&F_(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||vc(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vc(n,e){return n.x===e.x&&n.y===e.y}function Yp(n,e,t,i){const s=_a(Vt(n,e,t)),r=_a(Vt(n,e,i)),o=_a(Vt(t,i,n)),a=_a(Vt(t,i,e));return!!(s!==r&&o!==a||s===0&&ga(n,t,e)||r===0&&ga(n,i,e)||o===0&&ga(t,n,i)||a===0&&ga(t,e,i))}function ga(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _a(n){return n>0?1:n<0?-1:0}function k_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function bo(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function F_(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jp(n,e){const t=new Ru(n.i,n.x,n.y),i=new Ru(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vd(n,e,t,i){const s=new Ru(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ru(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function B_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class go{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return go.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Hd(e),Wd(i,e);let o=e.length;t.forEach(Hd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Wd(i,t[c]);const a=b_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Hd(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class xc extends Bt{constructor(e=new Ef([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:z_;let S,y=!1,A,b,w,P;p&&(S=p.getSpacedPoints(u),y=!0,d=!1,A=p.computeFrenetFrames(u,!1),b=new L,w=new L,P=new L),d||(g=0,m=0,_=0,x=0);const h=a.extractPoints(l);let v=h.shape;const C=h.holes;if(!go.isClockWise(v)){v=v.reverse();for(let ne=0,fe=C.length;ne<fe;ne++){const I=C[ne];go.isClockWise(I)&&(C[ne]=I.reverse())}}const N=go.triangulateShape(v,C),H=v;for(let ne=0,fe=C.length;ne<fe;ne++){const I=C[ne];v=v.concat(I)}function q(ne,fe,I){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,I)}const W=v.length,K=N.length;function G(ne,fe,I){let Ge,oe,Le;const ve=ne.x-fe.x,qe=ne.y-fe.y,Re=I.x-ne.x,R=I.y-ne.y,T=ve*ve+qe*qe,V=ve*R-qe*Re;if(Math.abs(V)>Number.EPSILON){const Z=Math.sqrt(T),ce=Math.sqrt(Re*Re+R*R),te=fe.x-qe/Z,He=fe.y+ve/Z,we=I.x-R/ce,Ne=I.y+Re/ce,ft=((we-te)*R-(Ne-He)*Re)/(ve*R-qe*Re);Ge=te+ve*ft-ne.x,oe=He+qe*ft-ne.y;const _e=Ge*Ge+oe*oe;if(_e<=2)return new ue(Ge,oe);Le=Math.sqrt(_e/2)}else{let Z=!1;ve>Number.EPSILON?Re>Number.EPSILON&&(Z=!0):ve<-Number.EPSILON?Re<-Number.EPSILON&&(Z=!0):Math.sign(qe)===Math.sign(R)&&(Z=!0),Z?(Ge=-qe,oe=ve,Le=Math.sqrt(T)):(Ge=ve,oe=qe,Le=Math.sqrt(T/2))}return new ue(Ge/Le,oe/Le)}const ae=[];for(let ne=0,fe=H.length,I=fe-1,Ge=ne+1;ne<fe;ne++,I++,Ge++)I===fe&&(I=0),Ge===fe&&(Ge=0),ae[ne]=G(H[ne],H[I],H[Ge]);const he=[];let Q,Me=ae.concat();for(let ne=0,fe=C.length;ne<fe;ne++){const I=C[ne];Q=[];for(let Ge=0,oe=I.length,Le=oe-1,ve=Ge+1;Ge<oe;Ge++,Le++,ve++)Le===oe&&(Le=0),ve===oe&&(ve=0),Q[Ge]=G(I[Ge],I[Le],I[ve]);he.push(Q),Me=Me.concat(Q)}for(let ne=0;ne<g;ne++){const fe=ne/g,I=m*Math.cos(fe*Math.PI/2),Ge=_*Math.sin(fe*Math.PI/2)+x;for(let oe=0,Le=H.length;oe<Le;oe++){const ve=q(H[oe],ae[oe],Ge);ie(ve.x,ve.y,-I)}for(let oe=0,Le=C.length;oe<Le;oe++){const ve=C[oe];Q=he[oe];for(let qe=0,Re=ve.length;qe<Re;qe++){const R=q(ve[qe],Q[qe],Ge);ie(R.x,R.y,-I)}}}const Te=_+x;for(let ne=0;ne<W;ne++){const fe=d?q(v[ne],Me[ne],Te):v[ne];y?(w.copy(A.normals[0]).multiplyScalar(fe.x),b.copy(A.binormals[0]).multiplyScalar(fe.y),P.copy(S[0]).add(w).add(b),ie(P.x,P.y,P.z)):ie(fe.x,fe.y,0)}for(let ne=1;ne<=u;ne++)for(let fe=0;fe<W;fe++){const I=d?q(v[fe],Me[fe],Te):v[fe];y?(w.copy(A.normals[ne]).multiplyScalar(I.x),b.copy(A.binormals[ne]).multiplyScalar(I.y),P.copy(S[ne]).add(w).add(b),ie(P.x,P.y,P.z)):ie(I.x,I.y,f/u*ne)}for(let ne=g-1;ne>=0;ne--){const fe=ne/g,I=m*Math.cos(fe*Math.PI/2),Ge=_*Math.sin(fe*Math.PI/2)+x;for(let oe=0,Le=H.length;oe<Le;oe++){const ve=q(H[oe],ae[oe],Ge);ie(ve.x,ve.y,f+I)}for(let oe=0,Le=C.length;oe<Le;oe++){const ve=C[oe];Q=he[oe];for(let qe=0,Re=ve.length;qe<Re;qe++){const R=q(ve[qe],Q[qe],Ge);y?ie(R.x,R.y+S[u-1].y,S[u-1].x+I):ie(R.x,R.y,f+I)}}}j(),re();function j(){const ne=s.length/3;if(d){let fe=0,I=W*fe;for(let Ge=0;Ge<K;Ge++){const oe=N[Ge];xe(oe[2]+I,oe[1]+I,oe[0]+I)}fe=u+g*2,I=W*fe;for(let Ge=0;Ge<K;Ge++){const oe=N[Ge];xe(oe[0]+I,oe[1]+I,oe[2]+I)}}else{for(let fe=0;fe<K;fe++){const I=N[fe];xe(I[2],I[1],I[0])}for(let fe=0;fe<K;fe++){const I=N[fe];xe(I[0]+W*u,I[1]+W*u,I[2]+W*u)}}i.addGroup(ne,s.length/3-ne,0)}function re(){const ne=s.length/3;let fe=0;pe(H,fe),fe+=H.length;for(let I=0,Ge=C.length;I<Ge;I++){const oe=C[I];pe(oe,fe),fe+=oe.length}i.addGroup(ne,s.length/3-ne,1)}function pe(ne,fe){let I=ne.length;for(;--I>=0;){const Ge=I;let oe=I-1;oe<0&&(oe=ne.length-1);for(let Le=0,ve=u+g*2;Le<ve;Le++){const qe=W*Le,Re=W*(Le+1),R=fe+Ge+qe,T=fe+oe+qe,V=fe+oe+Re,Z=fe+Ge+Re;Ue(R,T,V,Z)}}}function ie(ne,fe,I){c.push(ne),c.push(fe),c.push(I)}function xe(ne,fe,I){Ee(ne),Ee(fe),Ee(I);const Ge=s.length/3,oe=M.generateTopUV(i,s,Ge-3,Ge-2,Ge-1);rt(oe[0]),rt(oe[1]),rt(oe[2])}function Ue(ne,fe,I,Ge){Ee(ne),Ee(fe),Ee(Ge),Ee(fe),Ee(I),Ee(Ge);const oe=s.length/3,Le=M.generateSideWallUV(i,s,oe-6,oe-3,oe-2,oe-1);rt(Le[0]),rt(Le[1]),rt(Le[3]),rt(Le[1]),rt(Le[2]),rt(Le[3])}function Ee(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function rt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return G_(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];i.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nc[s.type]().fromJSON(s)),new xc(i,e.options)}}const z_={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[s*3],m=e[s*3+1],_=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-f),new ue(d,1-_),new ue(x,1-p)]:[new ue(a,1-c),new ue(u,1-f),new ue(m,1-_),new ue(g,1-p)]}};function G_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class yc extends Tf{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}class Mc extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,m=[],_=[],x=[],g=[];for(let p=0;p<u;p++){const M=p*d-o;for(let S=0;S<l;S++){const y=S*f-r;_.push(y,-M,0),x.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const S=M+l*p,y=M+l*(p+1),A=M+1+l*(p+1),b=M+1+l*p;m.push(S,y,b),m.push(y,A,b)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.width,e.height,e.widthSegments,e.heightSegments)}}class ct extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new L,d=new L,m=[],_=[],x=[],g=[];for(let p=0;p<=i;p++){const M=[],S=p/i;let y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){const b=A/t;f.x=-e*Math.cos(s+b*r)*Math.sin(o+S*a),f.y=e*Math.cos(o+S*a),f.z=e*Math.sin(s+b*r)*Math.sin(o+S*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(b+y,1-S),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const S=u[p][M+1],y=u[p][M],A=u[p+1][M],b=u[p+1][M+1];(p!==0||o>0)&&m.push(S,y,b),(p!==i-1||c<Math.PI)&&m.push(y,A,b)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ut extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new L,f=new L,d=new L;for(let m=0;m<=i;m++)for(let _=0;_<=s;_++){const x=_/s*r,g=m/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=s;_++){const x=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,M=(s+1)*m+_;o.push(x,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class wf extends Bt{constructor(e=new Xp(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new ue;let u=new L;const f=[],d=[],m=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(m,2));function x(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),M(),p()}function g(S){u=e.getPointAt(S/t,u);const y=o.normals[S],A=o.binormals[S];for(let b=0;b<=s;b++){const w=b/s*Math.PI*2,P=Math.sin(w),h=-Math.cos(w);c.x=h*y.x+P*A.x,c.y=h*y.y+P*A.y,c.z=h*y.z+P*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){const A=(s+1)*(S-1)+(y-1),b=(s+1)*S+(y-1),w=(s+1)*S+y,P=(s+1)*(S-1)+y;_.push(A,b,P),_.push(b,w,P)}}function M(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)l.x=S/t,l.y=y/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wf(new nc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class V_ extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends Bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class H_ extends Bi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class W_ extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X_ extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Sc extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Kp extends Sc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gl=new Tt,Xd=new L,qd=new L;class Cf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mf,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class q_ extends Cf{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Ka*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class $_ extends Sc{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new q_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const $d=new Tt,ro=new L,_l=new L;class Y_ extends Cf{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),i.position.copy(ro),_l.copy(i.position),_l.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_l),i.updateMatrixWorld(),s.makeTranslation(-ro.x,-ro.y,-ro.z),$d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d)}}class Yd extends Sc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Y_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Af extends Up{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class j_ extends Cf{constructor(){super(new Af(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ia extends Sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new j_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class K_ extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class J_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=jd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function jd(){return performance.now()}function Kd(n,e,t,i){const s=Z_(i);switch(t){case xp:return n*e;case Mp:return n*e;case Sp:return n*e*2;case pf:return n*e/s.components*s.byteLength;case mf:return n*e/s.components*s.byteLength;case bp:return n*e*2/s.components*s.byteLength;case gf:return n*e*2/s.components*s.byteLength;case yp:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case _f:return n*e*4/s.components*s.byteLength;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tu:return Math.max(n,16)*Math.max(e,8)/4;case Zl:case eu:return Math.max(n,8)*Math.max(e,8)/2;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Aa:case xu:case yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tp:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Su:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z_(n){switch(n){case pi:case gp:return{byteLength:1,components:1};case yo:case _p:case Li:return{byteLength:2,components:1};case df:case hf:return{byteLength:2,components:4};case Rs:case ff:case fi:return{byteLength:4,components:1};case vp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Q_(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){const _=f[d],x=f[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){const x=f[m];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ov=`#ifdef USE_AOMAP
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
#endif`,av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,Tv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ev=`vec3 transformedNormal = objectNormal;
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
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gv=`#ifdef USE_GRADIENTMAP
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
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xv=`uniform bool receiveShadow;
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
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Zv=`struct PhysicalMaterial {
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
}`,Qv=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,yy=`#define NORMAL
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
}`,My=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,by=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,wy=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Py=`uniform vec3 color;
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
}`,Iy=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:ov,aomap_pars_fragment:av,batching_pars_vertex:cv,batching_vertex:lv,begin_vertex:uv,beginnormal_vertex:fv,bsdfs:dv,iridescence_fragment:hv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:_v,clipping_planes_vertex:vv,color_fragment:xv,color_pars_fragment:yv,color_pars_vertex:Mv,color_vertex:Sv,common:bv,cube_uv_reflection_fragment:Tv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:wv,displacementmap_vertex:Cv,emissivemap_fragment:Av,emissivemap_pars_fragment:Rv,colorspace_fragment:Pv,colorspace_pars_fragment:Iv,envmap_fragment:Lv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Uv,envmap_pars_vertex:Ov,envmap_physical_pars_fragment:qv,envmap_vertex:Nv,fog_vertex:kv,fog_pars_vertex:Fv,fog_fragment:Bv,fog_pars_fragment:zv,gradientmap_pars_fragment:Gv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Hv,lights_lambert_pars_fragment:Wv,lights_pars_begin:Xv,lights_toon_fragment:$v,lights_toon_pars_fragment:Yv,lights_phong_fragment:jv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Jv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Qv,lights_fragment_maps:ex,lights_fragment_end:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:cx,map_particle_pars_fragment:lx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:fx,morphinstance_vertex:dx,morphcolor_vertex:hx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:_x,normal_fragment_maps:vx,normal_pars_fragment:xx,normal_pars_vertex:yx,normal_vertex:Mx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Tx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:wx,opaque_fragment:Cx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Px,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Nx,shadowmap_vertex:kx,shadowmask_pars_fragment:Fx,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:Gx,skinnormal_vertex:Vx,specularmap_fragment:Hx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:$x,transmission_pars_fragment:Yx,uv_pars_fragment:jx,uv_pars_vertex:Kx,uv_vertex:Jx,worldpos_vertex:Zx,background_vert:Qx,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:oy,distanceRGBA_vert:ay,distanceRGBA_frag:cy,equirect_vert:ly,equirect_frag:uy,linedashed_vert:fy,linedashed_frag:dy,meshbasic_vert:hy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:_y,meshmatcap_frag:vy,meshnormal_vert:xy,meshnormal_frag:yy,meshphong_vert:My,meshphong_frag:Sy,meshphysical_vert:by,meshphysical_frag:Ty,meshtoon_vert:Ey,meshtoon_frag:wy,points_vert:Cy,points_frag:Ay,shadow_vert:Ry,shadow_frag:Py,sprite_vert:Iy,sprite_frag:Ly},Ae={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ai={basic:{uniforms:Mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Mn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Mn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Mn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Mn([Ae.points,Ae.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Mn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Mn([Ae.common,Ae.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Mn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Mn([Ae.sprite,Ae.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:Mn([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:Mn([Ae.lights,Ae.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ai.physical={uniforms:Mn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const va={r:0,b:0,g:0},hs=new mi,Dy=new Tt;function Uy(n,e,t,i,s,r,o){const a=new le(0);let c=r===!0?0:1,l,u,f=null,d=0,m=null;function _(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1;const A=_(S);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,y){const A=_(y);A&&(A.isCubeTexture||A.mapping===mc)?(u===void 0&&(u=new ge(new At(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Pr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hs.copy(y.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(hs)),u.material.toneMapped=Mt.getTransfer(A.colorSpace)!==wt,(f!==A||d!==A.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=A,d=A.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ge(new Mc(2,2),new pn({name:"BackgroundMaterial",uniforms:Pr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(A.colorSpace)!==wt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,m=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,y){S.getRGB(va,Dp(n)),i.buffers.color.setClear(va.r,va.g,va.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:g,dispose:M}}function Oy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(v,C,O,N,H){let q=!1;const W=f(N,O,C);r!==W&&(r=W,l(r.object)),q=m(v,N,O,H),q&&_(v,N,O,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(v,C,O,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,C,O){const N=O.wireframe===!0;let H=i[v.id];H===void 0&&(H={},i[v.id]=H);let q=H[C.id];q===void 0&&(q={},H[C.id]=q);let W=q[N];return W===void 0&&(W=d(c()),q[N]=W),W}function d(v){const C=[],O=[],N=[];for(let H=0;H<t;H++)C[H]=0,O[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:v,attributes:{},index:null}}function m(v,C,O,N){const H=r.attributes,q=C.attributes;let W=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){const he=H[G];let Q=q[G];if(Q===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),he===void 0||he.attribute!==Q||Q&&he.data!==Q.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function _(v,C,O,N){const H={},q=C.attributes;let W=0;const K=O.getAttributes();for(const G in K)if(K[G].location>=0){let he=q[G];he===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));const Q={};Q.attribute=he,he&&he.data&&(Q.data=he.data),H[G]=Q,W++}r.attributes=H,r.attributesNum=W,r.index=N}function x(){const v=r.newAttributes;for(let C=0,O=v.length;C<O;C++)v[C]=0}function g(v){p(v,0)}function p(v,C){const O=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;O[v]=1,N[v]===0&&(n.enableVertexAttribArray(v),N[v]=1),H[v]!==C&&(n.vertexAttribDivisor(v,C),H[v]=C)}function M(){const v=r.newAttributes,C=r.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==v[O]&&(n.disableVertexAttribArray(O),C[O]=0)}function S(v,C,O,N,H,q,W){W===!0?n.vertexAttribIPointer(v,C,O,H,q):n.vertexAttribPointer(v,C,O,N,H,q)}function y(v,C,O,N){x();const H=N.attributes,q=O.getAttributes(),W=C.defaultAttributeValues;for(const K in q){const G=q[K];if(G.location>=0){let ae=H[K];if(ae===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ae!==void 0){const he=ae.normalized,Q=ae.itemSize,Me=e.get(ae);if(Me===void 0)continue;const Te=Me.buffer,j=Me.type,re=Me.bytesPerElement,pe=j===n.INT||j===n.UNSIGNED_INT||ae.gpuType===ff;if(ae.isInterleavedBufferAttribute){const ie=ae.data,xe=ie.stride,Ue=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let Ee=0;Ee<G.locationSize;Ee++)p(G.location+Ee,ie.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ee=0;Ee<G.locationSize;Ee++)g(G.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Ee=0;Ee<G.locationSize;Ee++)S(G.location+Ee,Q/G.locationSize,j,he,xe*re,(Ue+Q/G.locationSize*Ee)*re,pe)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)p(G.location+ie,ae.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<G.locationSize;ie++)g(G.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ie=0;ie<G.locationSize;ie++)S(G.location+ie,Q/G.locationSize,j,he,Q*re,Q/G.locationSize*ie*re,pe)}}else if(W!==void 0){const he=W[K];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(G.location,he);break;case 3:n.vertexAttrib3fv(G.location,he);break;case 4:n.vertexAttrib4fv(G.location,he);break;default:n.vertexAttrib1fv(G.location,he)}}}}M()}function A(){P();for(const v in i){const C=i[v];for(const O in C){const N=C[O];for(const H in N)u(N[H].object),delete N[H];delete C[O]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;const C=i[v.id];for(const O in C){const N=C[O];for(const H in N)u(N[H].object),delete N[H];delete C[O]}delete i[v.id]}function w(v){for(const C in i){const O=i[C];if(O[v.id]===void 0)continue;const N=O[v.id];for(const H in N)u(N[H].object),delete N[H];delete O[v.id]}}function P(){h(),o=!0,r!==s&&(r=s,l(r.object))}function h(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:h,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Ny(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];t.update(m,i,1)}function c(l,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],u[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=u[x]*d[x];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ky(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Nn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==pi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==fi&&!P)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:A,maxSamples:b}}function Fy(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new gs,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||_===null||_.length===0||r&&!g)r?u(null):l();else{const M=r?0:i,S=M*4;let y=p.clippingState||null;c.value=y,y=u(_,d,S,m);for(let A=0;A!==S;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,_!==!0||g===null){const p=m+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=m;S!==x;++S,y+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function By(n){let e=new WeakMap;function t(o,a){return a===jl?o.mapping=Er:a===Kl&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===jl||a===Kl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new s_(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const mr=4,Jd=[.125,.215,.35,.446,.526,.582],ys=20,vl=new Af,Zd=new le;let xl=null,yl=0,Ml=0,Sl=!1;const _s=(1+Math.sqrt(5))/2,lr=1/_s,Qd=[new L(-_s,lr,0),new L(_s,lr,0),new L(-lr,0,_s),new L(lr,0,_s),new L(0,_s,-lr),new L(0,_s,lr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){xl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xl,yl,Ml),this._renderer.xr.enabled=Sl,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Li,format:Nn,colorSpace:Rr,depthBuffer:!1},s=th(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zy(r)),this._blurMaterial=Gy(r,e,t)}return s}_compileMaterial(e){const t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,vl)}_sceneToCubeUV(e,t,i,s){const a=new bn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Zd),u.toneMapping=Ki,u.autoClear=!1;const m=new vt({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),_=new ge(new At,m);let x=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,x=!0):(m.color.copy(Zd),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const S=this._cubeSize;xa(s,M*S,p>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Er||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;xa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,vl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qd[(s-r-1)%Qd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ge(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ys-1),x=r/_,g=isFinite(r)?1+Math.floor(u*x):ys;g>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);const p=[];let M=0;for(let w=0;w<ys;++w){const P=w/x,h=Math.exp(-P*P/2);p.push(h),w===0?M+=h:w<g&&(M+=2*h)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-i;const y=this._sizeLods[s],A=3*y*(s>S-mr?s-S+mr:0),b=4*(this._cubeSize-y);xa(t,A,b,3*y,2*y),c.setRenderTarget(t),c.render(f,vl)}}function zy(n){const e=[],t=[],i=[];let s=n;const r=n-mr+1+Jd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-mr?c=Jd[o-n+mr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,x=3,g=2,p=1,M=new Float32Array(x*_*m),S=new Float32Array(g*_*m),y=new Float32Array(p*_*m);for(let b=0;b<m;b++){const w=b%3*2/3-1,P=b>2?0:-1,h=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];M.set(h,x*_*b),S.set(d,g*_*b);const v=[b,b,b,b,b,b];y.set(v,p*_*b)}const A=new Bt;A.setAttribute("position",new Fn(M,x)),A.setAttribute("uv",new Fn(S,g)),A.setAttribute("faceIndex",new Fn(y,p)),e.push(A),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function th(n,e,t){const i=new jn(n,e,t);return i.texture.mapping=mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gy(n,e,t){const i=new Float32Array(ys),s=new L(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function nh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rf(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ih(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Rf(){return`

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
	`}function Vy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===jl||c===Kl,u=c===Er||c===wr;if(l||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new eh(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new eh(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Hy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wy(n,e,t,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(f){const d=[],m=f.index,_=f.attributes.position;let x=0;if(m!==null){const M=m.array;x=m.version;for(let S=0,y=M.length;S<y;S+=3){const A=M[S+0],b=M[S+1],w=M[S+2];d.push(A,b,b,w,w,A)}}else if(_!==void 0){const M=_.array;x=_.version;for(let S=0,y=M.length/3-1;S<y;S+=3){const A=S+0,b=S+1,w=S+2;d.push(A,b,b,w,w,A)}}else return;const g=new(wp(d)?Lp:Ip)(d,1);g.version=x;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Xy(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function l(d,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,d*o,_),t.update(m,i,_))}function u(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];t.update(g,i,1)}function f(d,m,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,x,0,_);let p=0;for(let M=0;M<_;M++)p+=m[M]*x[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function qy(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $y(n,e,t){const i=new WeakMap,s=new Pt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let v=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var m=v;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let A=a.attributes.position.count*y,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*b*4*f),P=new Ap(w,A,b,f);P.type=fi,P.needsUpdate=!0;const h=y*4;for(let C=0;C<f;C++){const O=p[C],N=M[C],H=S[C],q=A*b*4*C;for(let W=0;W<O.count;W++){const K=W*h;_===!0&&(s.fromBufferAttribute(O,W),w[q+K+0]=s.x,w[q+K+1]=s.y,w[q+K+2]=s.z,w[q+K+3]=0),x===!0&&(s.fromBufferAttribute(N,W),w[q+K+4]=s.x,w[q+K+5]=s.y,w[q+K+6]=s.z,w[q+K+7]=0),g===!0&&(s.fromBufferAttribute(H,W),w[q+K+8]=s.x,w[q+K+9]=s.y,w[q+K+10]=s.z,w[q+K+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new ue(A,b)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<l.length;g++)_+=l[g];const x=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Yy(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Zp=new gn,sh=new zp(1,1),Qp=new Ap,em=new Hg,tm=new Op,rh=[],oh=[],ah=new Float32Array(16),ch=new Float32Array(9),lh=new Float32Array(4);function Fr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bc(n,e){let t=oh[e];t===void 0&&(t=new Int32Array(e),oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ky(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function Jy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Zy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function Qy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;lh.set(i),n.uniformMatrix2fv(this.addr,!1,lh),sn(t,i)}}function eM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ch.set(i),n.uniformMatrix3fv(this.addr,!1,ch),sn(t,i)}}function tM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ah.set(i),n.uniformMatrix4fv(this.addr,!1,ah),sn(t,i)}}function nM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function iM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function sM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function rM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function oM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function aM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function cM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function lM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function uM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sh.compareFunction=Ep,r=sh):r=Zp,t.setTexture2D(e||r,s)}function fM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||em,s)}function dM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||tm,s)}function hM(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Qp,s)}function pM(n){switch(n){case 5126:return jy;case 35664:return Ky;case 35665:return Jy;case 35666:return Zy;case 35674:return Qy;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return sM;case 35669:case 35673:return rM;case 5125:return oM;case 36294:return aM;case 36295:return cM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return hM}}function mM(n,e){n.uniform1fv(this.addr,e)}function gM(n,e){const t=Fr(e,this.size,2);n.uniform2fv(this.addr,t)}function _M(n,e){const t=Fr(e,this.size,3);n.uniform3fv(this.addr,t)}function vM(n,e){const t=Fr(e,this.size,4);n.uniform4fv(this.addr,t)}function xM(n,e){const t=Fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yM(n,e){const t=Fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function MM(n,e){const t=Fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function SM(n,e){n.uniform1iv(this.addr,e)}function bM(n,e){n.uniform2iv(this.addr,e)}function TM(n,e){n.uniform3iv(this.addr,e)}function EM(n,e){n.uniform4iv(this.addr,e)}function wM(n,e){n.uniform1uiv(this.addr,e)}function CM(n,e){n.uniform2uiv(this.addr,e)}function AM(n,e){n.uniform3uiv(this.addr,e)}function RM(n,e){n.uniform4uiv(this.addr,e)}function PM(n,e,t){const i=this.cache,s=e.length,r=bc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Zp,r[o])}function IM(n,e,t){const i=this.cache,s=e.length,r=bc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||em,r[o])}function LM(n,e,t){const i=this.cache,s=e.length,r=bc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||tm,r[o])}function DM(n,e,t){const i=this.cache,s=e.length,r=bc(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qp,r[o])}function UM(n){switch(n){case 5126:return mM;case 35664:return gM;case 35665:return _M;case 35666:return vM;case 35674:return xM;case 35675:return yM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return bM;case 35668:case 35672:return TM;case 35669:case 35673:return EM;case 5125:return wM;case 36294:return CM;case 36295:return AM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return IM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}class OM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pM(t.type)}}class NM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UM(t.type)}}class kM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const bl=/(\w+)(\])?(\[|\.)?/g;function uh(n,e){n.seq.push(e),n.map[e.id]=e}function FM(n,e,t){const i=n.name,s=i.length;for(bl.lastIndex=0;;){const r=bl.exec(i),o=bl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){uh(t,l===void 0?new OM(a,n,e):new NM(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new kM(a),uh(t,f)),t=f}}}class La{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);FM(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function fh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const BM=37297;let zM=0;function GM(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const dh=new lt;function VM(n){Mt._getMatrix(dh,Mt.workingColorSpace,n);const e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case Ya:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+GM(n.getShaderSource(e),o)}else return s}function HM(n,e){const t=VM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function WM(n,e){let t;switch(e){case up:t="Linear";break;case fp:t="Reinhard";break;case dp:t="Cineon";break;case uf:t="ACESFilmic";break;case hp:t="AgX";break;case pp:t="Neutral";break;case Mg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ya=new L;function XM(){Mt.getLuminanceCoefficients(ya);const n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function $M(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YM(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function co(n){return n!==""}function ph(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(jM,JM)}const KM=new Map;function JM(n,e){let t=ut[e];if(t===void 0){const i=KM.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pu(t)}const ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(n){return n.replace(ZM,QM)}function QM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function eS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===lf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function tS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case wr:e="ENVMAP_TYPE_CUBE";break;case mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function iS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case lp:e="ENVMAP_BLENDING_MULTIPLY";break;case xg:e="ENVMAP_BLENDING_MIX";break;case yg:e="ENVMAP_BLENDING_ADD";break}return e}function sS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function rS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=eS(t),l=tS(t),u=nS(t),f=iS(t),d=sS(t),m=qM(t),_=$M(r),x=s.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(co).join(`
`),p.length>0&&(p+=`
`)):(g=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?ut.tonemapping_pars_fragment:"",t.toneMapping!==Ki?WM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),XM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=Pu(o),o=ph(o,t),o=mh(o,t),a=Pu(a),a=ph(a,t),a=mh(a,t),o=gh(o),a=gh(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+g+o,y=M+p+a,A=fh(s,s.VERTEX_SHADER,S),b=fh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,A),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(b).trim();let q=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,b);else{const K=hh(s,A,"vertex"),G=hh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+K+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||H==="")&&(W=!1);W&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:N,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(A),s.deleteShader(b),P=new La(s,x),h=YM(s,x)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let h;this.getAttributes=function(){return h===void 0&&w(this),h};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,BM)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}let oS=0;class aS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cS(e),t.set(e,i)),i}}class cS{constructor(e){this.id=oS++,this.code=e,this.usedTimes=0}}function lS(n,e,t,i,s,r,o){const a=new Rp,c=new aS,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return l.add(h),h===0?"uv":`uv${h}`}function g(h,v,C,O,N){const H=O.fog,q=N.geometry,W=h.isMeshStandardMaterial?O.environment:null,K=(h.isMeshStandardMaterial?t:e).get(h.envMap||W),G=K&&K.mapping===mc?K.image.height:null,ae=_[h.type];h.precision!==null&&(m=s.getMaxPrecision(h.precision),m!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",m,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Q=he!==void 0?he.length:0;let Me=0;q.morphAttributes.position!==void 0&&(Me=1),q.morphAttributes.normal!==void 0&&(Me=2),q.morphAttributes.color!==void 0&&(Me=3);let Te,j,re,pe;if(ae){const St=ai[ae];Te=St.vertexShader,j=St.fragmentShader}else Te=h.vertexShader,j=h.fragmentShader,c.update(h),re=c.getVertexShaderID(h),pe=c.getFragmentShaderID(h);const ie=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,rt=!!h.map,ne=!!h.matcap,fe=!!K,I=!!h.aoMap,Ge=!!h.lightMap,oe=!!h.bumpMap,Le=!!h.normalMap,ve=!!h.displacementMap,qe=!!h.emissiveMap,Re=!!h.metalnessMap,R=!!h.roughnessMap,T=h.anisotropy>0,V=h.clearcoat>0,Z=h.dispersion>0,ce=h.iridescence>0,te=h.sheen>0,He=h.transmission>0,we=T&&!!h.anisotropyMap,Ne=V&&!!h.clearcoatMap,ft=V&&!!h.clearcoatNormalMap,_e=V&&!!h.clearcoatRoughnessMap,Fe=ce&&!!h.iridescenceMap,je=ce&&!!h.iridescenceThicknessMap,Ze=te&&!!h.sheenColorMap,ke=te&&!!h.sheenRoughnessMap,dt=!!h.specularMap,Je=!!h.specularColorMap,Et=!!h.specularIntensityMap,F=He&&!!h.transmissionMap,Ce=He&&!!h.thicknessMap,J=!!h.gradientMap,se=!!h.alphaMap,De=h.alphaTest>0,Pe=!!h.alphaHash,ot=!!h.extensions;let Nt=Ki;h.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Nt=n.toneMapping);const en={shaderID:ae,shaderType:h.type,shaderName:h.name,vertexShader:Te,fragmentShader:j,defines:h.defines,customVertexShaderID:re,customFragmentShaderID:pe,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:m,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Rr,alphaToCoverage:!!h.alphaToCoverage,map:rt,matcap:ne,envMap:fe,envMapMode:fe&&K.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Ge,bumpMap:oe,normalMap:Le,displacementMap:d&&ve,emissiveMap:qe,normalMapObjectSpace:Le&&h.normalMapType===Eg,normalMapTangentSpace:Le&&h.normalMapType===vf,metalnessMap:Re,roughnessMap:R,anisotropy:T,anisotropyMap:we,clearcoat:V,clearcoatMap:Ne,clearcoatNormalMap:ft,clearcoatRoughnessMap:_e,dispersion:Z,iridescence:ce,iridescenceMap:Fe,iridescenceThicknessMap:je,sheen:te,sheenColorMap:Ze,sheenRoughnessMap:ke,specularMap:dt,specularColorMap:Je,specularIntensityMap:Et,transmission:He,transmissionMap:F,thicknessMap:Ce,gradientMap:J,opaque:h.transparent===!1&&h.blending===Es&&h.alphaToCoverage===!1,alphaMap:se,alphaTest:De,alphaHash:Pe,combine:h.combine,mapUv:rt&&x(h.map.channel),aoMapUv:I&&x(h.aoMap.channel),lightMapUv:Ge&&x(h.lightMap.channel),bumpMapUv:oe&&x(h.bumpMap.channel),normalMapUv:Le&&x(h.normalMap.channel),displacementMapUv:ve&&x(h.displacementMap.channel),emissiveMapUv:qe&&x(h.emissiveMap.channel),metalnessMapUv:Re&&x(h.metalnessMap.channel),roughnessMapUv:R&&x(h.roughnessMap.channel),anisotropyMapUv:we&&x(h.anisotropyMap.channel),clearcoatMapUv:Ne&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(h.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:je&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(h.sheenRoughnessMap.channel),specularMapUv:dt&&x(h.specularMap.channel),specularColorMapUv:Je&&x(h.specularColorMap.channel),specularIntensityMapUv:Et&&x(h.specularIntensityMap.channel),transmissionMapUv:F&&x(h.transmissionMap.channel),thicknessMapUv:Ce&&x(h.thicknessMap.channel),alphaMapUv:se&&x(h.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Le||T),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(rt||se),fog:!!H,useFog:h.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:h.flatShading===!0,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:rt&&h.map.isVideoTexture===!0&&Mt.getTransfer(h.map.colorSpace)===wt,decodeVideoTextureEmissive:qe&&h.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(h.emissiveMap.colorSpace)===wt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===dn,flipSided:h.side===mn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ot&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&h.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en}function p(h){const v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(const C in h.defines)v.push(C),v.push(h.defines[C]);return h.isRawShaderMaterial===!1&&(M(v,h),S(v,h),v.push(n.outputColorSpace)),v.push(h.customProgramCacheKey),v.join()}function M(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapCubeUVHeight),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.morphAttributeCount),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbes),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function S(h,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),h.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),h.push(a.mask)}function y(h){const v=_[h.type];let C;if(v){const O=ai[v];C=Mo.clone(O.uniforms)}else C=h.uniforms;return C}function A(h,v){let C;for(let O=0,N=u.length;O<N;O++){const H=u[O];if(H.cacheKey===v){C=H,++C.usedTimes;break}}return C===void 0&&(C=new rS(n,v,h,r),u.push(C)),C}function b(h){if(--h.usedTimes===0){const v=u.indexOf(h);u[v]=u[u.length-1],u.pop(),h.destroy()}}function w(h){c.remove(h)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:P}}function uS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,d,m,_,x,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function a(f,d,m,_,x,g){const p=o(f,d,m,_,x,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(f,d,m,_,x,g){const p=o(f,d,m,_,x,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||fS),i.length>1&&i.sort(d||vh),s.length>1&&s.sort(d||vh)}function u(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function dS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new xh,n.set(i,[o])):s>=r.length?(o=new xh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function hS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new le};break;case"SpotLight":t={position:new L,direction:new L,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function pS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let mS=0;function gS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _S(n){const e=new hS,t=pS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new Tt,o=new Tt;function a(l){let u=0,f=0,d=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let m=0,_=0,x=0,g=0,p=0,M=0,S=0,y=0,A=0,b=0,w=0;l.sort(gS);for(let h=0,v=l.length;h<v;h++){const C=l[h],O=C.color,N=C.intensity,H=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=O.r*N,f+=O.g*N,d+=O.b*N;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],N);w++}else if(C.isDirectionalLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,G=t.get(C);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=C.shadow.matrix,M++}i.directional[m]=W,m++}else if(C.isSpotLight){const W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(O).multiplyScalar(N),W.distance=H,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[x]=W;const K=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,K.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[x]=K.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=q,y++}x++}else if(C.isRectAreaLight){const W=e.get(C);W.color.copy(O).multiplyScalar(N),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=W,g++}else if(C.isPointLight){const W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const K=C.shadow,G=t.get(C);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[_]=G,i.pointShadowMap[_]=q,i.pointShadowMatrix[_]=C.shadow.matrix,S++}i.point[_]=W,_++}else if(C.isHemisphereLight){const W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(N),W.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==A||P.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,P.directionalLength=m,P.pointLength=_,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=A,P.numLightProbes=w,i.version=mS++)}function c(l,u){let f=0,d=0,m=0,_=0,x=0;const g=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const S=l[p];if(S.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function yh(n){const e=new _S(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new yh(n),e.set(s,[a])):r>=o.length?(a=new yh(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const xS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yS=`uniform sampler2D shadow_pass;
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
}`;function MS(n,e,t){let i=new Mf;const s=new ue,r=new ue,o=new Pt,a=new W_({depthPacking:Tg}),c=new X_,l={},u=t.maxTextureSize,f={[ts]:mn,[mn]:ts,[dn]:dn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:xS,fragmentShader:yS}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Bt;_.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ge(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cp;let p=this.type;this.render=function(b,w,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const h=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ii),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=p!==Ri&&this.type===Ri,H=p===Ri&&this.type!==Ri;for(let q=0,W=b.length;q<W;q++){const K=b[q],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ae=G.getFrameExtents();if(s.multiply(ae),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,G.mapSize.y=r.y)),G.map===null||N===!0||H===!0){const Q=this.type!==Ri?{minFilter:Tn,magFilter:Tn}:{};G.map!==null&&G.map.dispose(),G.map=new jn(s.x,s.y,Q),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const he=G.getViewportCount();for(let Q=0;Q<he;Q++){const Me=G.getViewport(Q);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),O.viewport(o),G.updateMatrices(K,Q),i=G.getFrustum(),y(w,P,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Ri&&M(G,P),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(h,v,C)};function M(b,w){const P=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,P,d,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,P,m,x,null)}function S(b,w,P,h){let v=null;const C=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const O=v.uuid,N=w.uuid;let H=l[O];H===void 0&&(H={},l[O]=H);let q=H[N];q===void 0&&(q=v.clone(),H[N]=q,w.addEventListener("dispose",A)),v=q}if(v.visible=w.visible,v.wireframe=w.wireframe,h===Ri?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:f[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const O=n.properties.get(v);O.light=P}return v}function y(b,w,P,h,v){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Ri)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const N=e.update(b),H=b.material;if(Array.isArray(H)){const q=N.groups;for(let W=0,K=q.length;W<K;W++){const G=q[W],ae=H[G.materialIndex];if(ae&&ae.visible){const he=S(b,ae,h,v);b.onBeforeShadow(n,b,w,P,N,he,G),n.renderBufferDirect(P,null,N,he,b,G),b.onAfterShadow(n,b,w,P,N,he,G)}}}else if(H.visible){const q=S(b,H,h,v);b.onBeforeShadow(n,b,w,P,N,q,null),n.renderBufferDirect(P,null,N,q,b,null),b.onAfterShadow(n,b,w,P,N,q,null)}}const O=b.children;for(let N=0,H=O.length;N<H;N++)y(O[N],w,P,h,v)}function A(b){b.target.removeEventListener("dispose",A);for(const P in l){const h=l[P],v=b.target.uuid;v in h&&(h[v].dispose(),delete h[v])}}}const SS={[Vl]:Hl,[Wl]:$l,[Xl]:Yl,[Tr]:ql,[Hl]:Vl,[$l]:Wl,[Yl]:Xl,[ql]:Tr};function bS(n,e){function t(){let F=!1;const Ce=new Pt;let J=null;const se=new Pt(0,0,0,0);return{setMask:function(De){J!==De&&!F&&(n.colorMask(De,De,De,De),J=De)},setLocked:function(De){F=De},setClear:function(De,Pe,ot,Nt,en){en===!0&&(De*=Nt,Pe*=Nt,ot*=Nt),Ce.set(De,Pe,ot,Nt),se.equals(Ce)===!1&&(n.clearColor(De,Pe,ot,Nt),se.copy(Ce))},reset:function(){F=!1,J=null,se.set(-1,0,0,0)}}}function i(){let F=!1,Ce=!1,J=null,se=null,De=null;return{setReversed:function(Pe){if(Ce!==Pe){const ot=e.get("EXT_clip_control");Ce?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const Nt=De;De=null,this.setClear(Nt)}Ce=Pe},getReversed:function(){return Ce},setTest:function(Pe){Pe?ie(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Pe){J!==Pe&&!F&&(n.depthMask(Pe),J=Pe)},setFunc:function(Pe){if(Ce&&(Pe=SS[Pe]),se!==Pe){switch(Pe){case Vl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=Pe}},setLocked:function(Pe){F=Pe},setClear:function(Pe){De!==Pe&&(Ce&&(Pe=1-Pe),n.clearDepth(Pe),De=Pe)},reset:function(){F=!1,J=null,se=null,De=null,Ce=!1}}}function s(){let F=!1,Ce=null,J=null,se=null,De=null,Pe=null,ot=null,Nt=null,en=null;return{setTest:function(St){F||(St?ie(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(St){Ce!==St&&!F&&(n.stencilMask(St),Ce=St)},setFunc:function(St,wn,Gn){(J!==St||se!==wn||De!==Gn)&&(n.stencilFunc(St,wn,Gn),J=St,se=wn,De=Gn)},setOp:function(St,wn,Gn){(Pe!==St||ot!==wn||Nt!==Gn)&&(n.stencilOp(St,wn,Gn),Pe=St,ot=wn,Nt=Gn)},setLocked:function(St){F=St},setClear:function(St){en!==St&&(n.clearStencil(St),en=St)},reset:function(){F=!1,Ce=null,J=null,se=null,De=null,Pe=null,ot=null,Nt=null,en=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,m=[],_=null,x=!1,g=null,p=null,M=null,S=null,y=null,A=null,b=null,w=new le(0,0,0),P=0,h=!1,v=null,C=null,O=null,N=null,H=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=K>=2);let ae=null,he={};const Q=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Te=new Pt().fromArray(Q),j=new Pt().fromArray(Me);function re(F,Ce,J,se){const De=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(F,Pe),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<J;ot++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Ce,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(Ce+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Pe}const pe={};pe[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(Tr),oe(!1),Le(ad),ie(n.CULL_FACE),I(Ii);function ie(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function xe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ue(F,Ce){return f[F]!==Ce?(n.bindFramebuffer(F,Ce),f[F]=Ce,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ce),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ee(F,Ce){let J=m,se=!1;if(F){J=d.get(Ce),J===void 0&&(J=[],d.set(Ce,J));const De=F.textures;if(J.length!==De.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,ot=De.length;Pe<ot;Pe++)J[Pe]=n.COLOR_ATTACHMENT0+Pe;J.length=De.length,se=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,se=!0);se&&n.drawBuffers(J)}function rt(F){return _!==F?(n.useProgram(F),_=F,!0):!1}const ne={[xs]:n.FUNC_ADD,[ng]:n.FUNC_SUBTRACT,[ig]:n.FUNC_REVERSE_SUBTRACT};ne[sg]=n.MIN,ne[rg]=n.MAX;const fe={[og]:n.ZERO,[ag]:n.ONE,[cg]:n.SRC_COLOR,[zl]:n.SRC_ALPHA,[pg]:n.SRC_ALPHA_SATURATE,[dg]:n.DST_COLOR,[ug]:n.DST_ALPHA,[lg]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[hg]:n.ONE_MINUS_DST_COLOR,[fg]:n.ONE_MINUS_DST_ALPHA,[mg]:n.CONSTANT_COLOR,[gg]:n.ONE_MINUS_CONSTANT_COLOR,[_g]:n.CONSTANT_ALPHA,[vg]:n.ONE_MINUS_CONSTANT_ALPHA};function I(F,Ce,J,se,De,Pe,ot,Nt,en,St){if(F===Ii){x===!0&&(xe(n.BLEND),x=!1);return}if(x===!1&&(ie(n.BLEND),x=!0),F!==tg){if(F!==g||St!==h){if((p!==xs||y!==xs)&&(n.blendEquation(n.FUNC_ADD),p=xs,y=xs),St)switch(F){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,S=null,A=null,b=null,w.set(0,0,0),P=0,g=F,h=St}return}De=De||Ce,Pe=Pe||J,ot=ot||se,(Ce!==p||De!==y)&&(n.blendEquationSeparate(ne[Ce],ne[De]),p=Ce,y=De),(J!==M||se!==S||Pe!==A||ot!==b)&&(n.blendFuncSeparate(fe[J],fe[se],fe[Pe],fe[ot]),M=J,S=se,A=Pe,b=ot),(Nt.equals(w)===!1||en!==P)&&(n.blendColor(Nt.r,Nt.g,Nt.b,en),w.copy(Nt),P=en),g=F,h=!1}function Ge(F,Ce){F.side===dn?xe(n.CULL_FACE):ie(n.CULL_FACE);let J=F.side===mn;Ce&&(J=!J),oe(J),F.blending===Es&&F.transparent===!1?I(Ii):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const se=F.stencilWrite;a.setTest(se),se&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function Le(F){F!==Q0?(ie(n.CULL_FACE),F!==C&&(F===ad?n.cullFace(n.BACK):F===eg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=F}function ve(F){F!==O&&(W&&n.lineWidth(F),O=F)}function qe(F,Ce,J){F?(ie(n.POLYGON_OFFSET_FILL),(N!==Ce||H!==J)&&(n.polygonOffset(Ce,J),N=Ce,H=J)):xe(n.POLYGON_OFFSET_FILL)}function Re(F){F?ie(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+q-1),ae!==F&&(n.activeTexture(F),ae=F)}function T(F,Ce,J){J===void 0&&(ae===null?J=n.TEXTURE0+q-1:J=ae);let se=he[J];se===void 0&&(se={type:void 0,texture:void 0},he[J]=se),(se.type!==F||se.texture!==Ce)&&(ae!==J&&(n.activeTexture(J),ae=J),n.bindTexture(F,Ce||pe[F]),se.type=F,se.texture=Ce)}function V(){const F=he[ae];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function je(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(F){Te.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Te.copy(F))}function ke(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function dt(F,Ce){let J=l.get(Ce);J===void 0&&(J=new WeakMap,l.set(Ce,J));let se=J.get(F);se===void 0&&(se=n.getUniformBlockIndex(Ce,F.name),J.set(F,se))}function Je(F,Ce){const se=l.get(Ce).get(F);c.get(Ce)!==se&&(n.uniformBlockBinding(Ce,se,F.__bindingPointIndex),c.set(Ce,se))}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ae=null,he={},f={},d=new WeakMap,m=[],_=null,x=!1,g=null,p=null,M=null,S=null,y=null,A=null,b=null,w=new le(0,0,0),P=0,h=!1,v=null,C=null,O=null,N=null,H=null,Te.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:xe,bindFramebuffer:Ue,drawBuffers:Ee,useProgram:rt,setBlending:I,setMaterial:Ge,setFlipSided:oe,setCullFace:Le,setLineWidth:ve,setPolygonOffset:qe,setScissorTest:Re,activeTexture:R,bindTexture:T,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:ce,texImage2D:Fe,texImage3D:je,updateUBOMapping:dt,uniformBlockBinding:Je,texStorage2D:ft,texStorage3D:_e,texSubImage2D:te,texSubImage3D:He,compressedTexSubImage2D:we,compressedTexSubImage3D:Ne,scissor:Ze,viewport:ke,reset:Et}}function TS(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,T){return m?new OffscreenCanvas(R,T):Ja("canvas")}function x(R,T,V){let Z=1;const ce=Re(R);if((ce.width>V||ce.height>V)&&(Z=V/Math.max(ce.width,ce.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const te=Math.floor(Z*ce.width),He=Math.floor(Z*ce.height);f===void 0&&(f=_(te,He));const we=T?_(te,He):f;return we.width=te,we.height=He,we.getContext("2d").drawImage(R,0,0,te,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+He+")."),we}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,T,V,Z,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te=T;if(T===n.RED&&(V===n.FLOAT&&(te=n.R32F),V===n.HALF_FLOAT&&(te=n.R16F),V===n.UNSIGNED_BYTE&&(te=n.R8)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.R8UI),V===n.UNSIGNED_SHORT&&(te=n.R16UI),V===n.UNSIGNED_INT&&(te=n.R32UI),V===n.BYTE&&(te=n.R8I),V===n.SHORT&&(te=n.R16I),V===n.INT&&(te=n.R32I)),T===n.RG&&(V===n.FLOAT&&(te=n.RG32F),V===n.HALF_FLOAT&&(te=n.RG16F),V===n.UNSIGNED_BYTE&&(te=n.RG8)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RG8UI),V===n.UNSIGNED_SHORT&&(te=n.RG16UI),V===n.UNSIGNED_INT&&(te=n.RG32UI),V===n.BYTE&&(te=n.RG8I),V===n.SHORT&&(te=n.RG16I),V===n.INT&&(te=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGB8UI),V===n.UNSIGNED_SHORT&&(te=n.RGB16UI),V===n.UNSIGNED_INT&&(te=n.RGB32UI),V===n.BYTE&&(te=n.RGB8I),V===n.SHORT&&(te=n.RGB16I),V===n.INT&&(te=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),V===n.UNSIGNED_INT&&(te=n.RGBA32UI),V===n.BYTE&&(te=n.RGBA8I),V===n.SHORT&&(te=n.RGBA16I),V===n.INT&&(te=n.RGBA32I)),T===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),T===n.RGBA){const He=ce?Ya:Mt.getTransfer(Z);V===n.FLOAT&&(te=n.RGBA32F),V===n.HALF_FLOAT&&(te=n.RGBA16F),V===n.UNSIGNED_BYTE&&(te=He===wt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(R,T){let V;return R?T===null||T===Rs||T===Cr?V=n.DEPTH24_STENCIL8:T===fi?V=n.DEPTH32F_STENCIL8:T===yo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Rs||T===Cr?V=n.DEPTH_COMPONENT24:T===fi?V=n.DEPTH_COMPONENT32F:T===yo&&(V=n.DEPTH_COMPONENT16),V}function A(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Tn&&R.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function b(R){const T=R.target;T.removeEventListener("dispose",b),P(T),T.isVideoTexture&&u.delete(T)}function w(R){const T=R.target;T.removeEventListener("dispose",w),v(T)}function P(R){const T=i.get(R);if(T.__webglInit===void 0)return;const V=R.source,Z=d.get(V);if(Z){const ce=Z[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&h(R),Object.keys(Z).length===0&&d.delete(V)}i.remove(R)}function h(R){const T=i.get(R);n.deleteTexture(T.__webglTexture);const V=R.source,Z=d.get(V);delete Z[T.__cacheKey],o.memory.textures--}function v(R){const T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let ce=0;ce<T.__webglFramebuffer[Z].length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[Z][ce]);else n.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)n.deleteFramebuffer(T.__webglFramebuffer[Z]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=R.textures;for(let Z=0,ce=V.length;Z<ce;Z++){const te=i.get(V[Z]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(R)}let C=0;function O(){C=0}function N(){const R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function H(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function q(R,T){const V=i.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,R,T);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function W(R,T){const V=i.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function K(R,T){const V=i.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,T);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function G(R,T){const V=i.get(R);if(R.version>0&&V.__version!==R.version){re(V,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}const ae={[As]:n.REPEAT,[bs]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},he={[Tn]:n.NEAREST,[Sg]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Vc]:n.LINEAR_MIPMAP_NEAREST,[Ts]:n.LINEAR_MIPMAP_LINEAR},Q={[wg]:n.NEVER,[Lg]:n.ALWAYS,[Cg]:n.LESS,[Ep]:n.LEQUAL,[Ag]:n.EQUAL,[Ig]:n.GEQUAL,[Rg]:n.GREATER,[Pg]:n.NOTEQUAL};function Me(R,T){if(T.type===fi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===Vc||T.magFilter===zo||T.magFilter===Ts||T.minFilter===Yn||T.minFilter===Vc||T.minFilter===zo||T.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ae[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ae[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ae[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,he[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==zo&&T.minFilter!==Ts||T.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Te(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",b));const Z=T.source;let ce=d.get(Z);ce===void 0&&(ce={},d.set(Z,ce));const te=H(T);if(te!==R.__cacheKey){ce[te]===void 0&&(ce[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ce[te].usedTimes++;const He=ce[R.__cacheKey];He!==void 0&&(ce[R.__cacheKey].usedTimes--,He.usedTimes===0&&h(T)),R.__cacheKey=te,R.__webglTexture=ce[te].texture}return V}function j(R,T,V){let Z=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=n.TEXTURE_3D);const ce=Te(R,T),te=T.source;t.bindTexture(Z,R.__webglTexture,n.TEXTURE0+V);const He=i.get(te);if(te.version!==He.__version||ce===!0){t.activeTexture(n.TEXTURE0+V);const we=Mt.getPrimaries(Mt.workingColorSpace),Ne=T.colorSpace===$i?null:Mt.getPrimaries(T.colorSpace),ft=T.colorSpace===$i||we===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let _e=x(T.image,!1,s.maxTextureSize);_e=qe(T,_e);const Fe=r.convert(T.format,T.colorSpace),je=r.convert(T.type);let Ze=S(T.internalFormat,Fe,je,T.colorSpace,T.isVideoTexture);Me(Z,T);let ke;const dt=T.mipmaps,Je=T.isVideoTexture!==!0,Et=He.__version===void 0||ce===!0,F=te.dataReady,Ce=A(T,_e);if(T.isDepthTexture)Ze=y(T.format===Ar,T.type),Et&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ze,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Fe,je,null));else if(T.isDataTexture)if(dt.length>0){Je&&Et&&t.texStorage2D(n.TEXTURE_2D,Ce,Ze,dt[0].width,dt[0].height);for(let J=0,se=dt.length;J<se;J++)ke=dt[J],Je?F&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ke.width,ke.height,Fe,je,ke.data):t.texImage2D(n.TEXTURE_2D,J,Ze,ke.width,ke.height,0,Fe,je,ke.data);T.generateMipmaps=!1}else Je?(Et&&t.texStorage2D(n.TEXTURE_2D,Ce,Ze,_e.width,_e.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e.width,_e.height,Fe,je,_e.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Fe,je,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Je&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ze,dt[0].width,dt[0].height,_e.depth);for(let J=0,se=dt.length;J<se;J++)if(ke=dt[J],T.format!==Nn)if(Fe!==null)if(Je){if(F)if(T.layerUpdates.size>0){const De=Kd(ke.width,ke.height,T.format,T.type);for(const Pe of T.layerUpdates){const ot=ke.data.subarray(Pe*De/ke.data.BYTES_PER_ELEMENT,(Pe+1)*De/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Pe,ke.width,ke.height,1,Fe,ot)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ke.width,ke.height,_e.depth,Fe,ke.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ze,ke.width,ke.height,_e.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ke.width,ke.height,_e.depth,Fe,je,ke.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Ze,ke.width,ke.height,_e.depth,0,Fe,je,ke.data)}else{Je&&Et&&t.texStorage2D(n.TEXTURE_2D,Ce,Ze,dt[0].width,dt[0].height);for(let J=0,se=dt.length;J<se;J++)ke=dt[J],T.format!==Nn?Fe!==null?Je?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ke.width,ke.height,Fe,ke.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Ze,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?F&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ke.width,ke.height,Fe,je,ke.data):t.texImage2D(n.TEXTURE_2D,J,Ze,ke.width,ke.height,0,Fe,je,ke.data)}else if(T.isDataArrayTexture)if(Je){if(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ze,_e.width,_e.height,_e.depth),F)if(T.layerUpdates.size>0){const J=Kd(_e.width,_e.height,T.format,T.type);for(const se of T.layerUpdates){const De=_e.data.subarray(se*J/_e.data.BYTES_PER_ELEMENT,(se+1)*J/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,_e.width,_e.height,1,Fe,je,De)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Fe,je,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,_e.width,_e.height,_e.depth,0,Fe,je,_e.data);else if(T.isData3DTexture)Je?(Et&&t.texStorage3D(n.TEXTURE_3D,Ce,Ze,_e.width,_e.height,_e.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Fe,je,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,_e.width,_e.height,_e.depth,0,Fe,je,_e.data);else if(T.isFramebufferTexture){if(Et)if(Je)t.texStorage2D(n.TEXTURE_2D,Ce,Ze,_e.width,_e.height);else{let J=_e.width,se=_e.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,Ze,J,se,0,Fe,je,null),J>>=1,se>>=1}}else if(dt.length>0){if(Je&&Et){const J=Re(dt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Ze,J.width,J.height)}for(let J=0,se=dt.length;J<se;J++)ke=dt[J],Je?F&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Fe,je,ke):t.texImage2D(n.TEXTURE_2D,J,Ze,Fe,je,ke);T.generateMipmaps=!1}else if(Je){if(Et){const J=Re(_e);t.texStorage2D(n.TEXTURE_2D,Ce,Ze,J.width,J.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,je,_e)}else t.texImage2D(n.TEXTURE_2D,0,Ze,Fe,je,_e);g(T)&&p(Z),He.__version=te.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function re(R,T,V){if(T.image.length!==6)return;const Z=Te(R,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);const te=i.get(ce);if(ce.version!==te.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);const He=Mt.getPrimaries(Mt.workingColorSpace),we=T.colorSpace===$i?null:Mt.getPrimaries(T.colorSpace),Ne=T.colorSpace===$i||He===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const ft=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Fe=[];for(let se=0;se<6;se++)!ft&&!_e?Fe[se]=x(T.image[se],!0,s.maxCubemapSize):Fe[se]=_e?T.image[se].image:T.image[se],Fe[se]=qe(T,Fe[se]);const je=Fe[0],Ze=r.convert(T.format,T.colorSpace),ke=r.convert(T.type),dt=S(T.internalFormat,Ze,ke,T.colorSpace),Je=T.isVideoTexture!==!0,Et=te.__version===void 0||Z===!0,F=ce.dataReady;let Ce=A(T,je);Me(n.TEXTURE_CUBE_MAP,T);let J;if(ft){Je&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,dt,je.width,je.height);for(let se=0;se<6;se++){J=Fe[se].mipmaps;for(let De=0;De<J.length;De++){const Pe=J[De];T.format!==Nn?Ze!==null?Je?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,0,0,Pe.width,Pe.height,Ze,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,dt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,0,0,Pe.width,Pe.height,Ze,ke,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De,dt,Pe.width,Pe.height,0,Ze,ke,Pe.data)}}}else{if(J=T.mipmaps,Je&&Et){J.length>0&&Ce++;const se=Re(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,dt,se.width,se.height)}for(let se=0;se<6;se++)if(_e){Je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Fe[se].width,Fe[se].height,Ze,ke,Fe[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,dt,Fe[se].width,Fe[se].height,0,Ze,ke,Fe[se].data);for(let De=0;De<J.length;De++){const ot=J[De].image[se].image;Je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,0,0,ot.width,ot.height,Ze,ke,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,dt,ot.width,ot.height,0,Ze,ke,ot.data)}}else{Je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ze,ke,Fe[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,dt,Ze,ke,Fe[se]);for(let De=0;De<J.length;De++){const Pe=J[De];Je?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,0,0,Ze,ke,Pe.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,De+1,dt,Ze,ke,Pe.image[se])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),te.__version=ce.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function pe(R,T,V,Z,ce,te){const He=r.convert(V.format,V.colorSpace),we=r.convert(V.type),Ne=S(V.internalFormat,He,we,V.colorSpace),ft=i.get(T),_e=i.get(V);if(_e.__renderTarget=T,!ft.__hasExternalTextures){const Fe=Math.max(1,T.width>>te),je=Math.max(1,T.height>>te);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,Ne,Fe,je,T.depth,0,He,we,null):t.texImage2D(ce,te,Ne,Fe,je,0,He,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ce,_e.__webglTexture,0,oe(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ce,_e.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(R,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){const Z=T.depthTexture,ce=Z&&Z.isDepthTexture?Z.type:null,te=y(T.stencilBuffer,ce),He=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=oe(T);Le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,te,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,te,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,R)}else{const Z=T.textures;for(let ce=0;ce<Z.length;ce++){const te=Z[ce],He=r.convert(te.format,te.colorSpace),we=r.convert(te.type),Ne=S(te.internalFormat,He,we,te.colorSpace),ft=oe(T);V&&Le(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Ne,T.width,T.height):Le(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const ce=Z.__webglTexture,te=oe(T);if(T.depthTexture.format===vr)Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(T.depthTexture.format===Ar)Le(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ue(R){const T=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",ce)};Z.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=Z}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");xe(T.__webglFramebuffer,R)}else if(V){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[Z],R,!1);else{const ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(R,T,V){const Z=i.get(R);T!==void 0&&pe(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ue(R)}function rt(R){const T=R.texture,V=i.get(R),Z=i.get(T);R.addEventListener("dispose",w);const ce=R.textures,te=R.isWebGLCubeRenderTarget===!0,He=ce.length>1;if(He||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=T.version,o.memory.textures++),te){V.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[we]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)V.__webglFramebuffer[we][Ne]=n.createFramebuffer()}else V.__webglFramebuffer[we]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)V.__webglFramebuffer[we]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(He)for(let we=0,Ne=ce.length;we<Ne;we++){const ft=i.get(ce[we]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Le(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let we=0;we<ce.length;we++){const Ne=ce[we];V.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[we]);const ft=r.convert(Ne.format,Ne.colorSpace),_e=r.convert(Ne.type),Fe=S(Ne.internalFormat,ft,_e,Ne.colorSpace,R.isXRRenderTarget===!0),je=oe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Fe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,V.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Me(n.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)pe(V.__webglFramebuffer[we][Ne],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ne);else pe(V.__webglFramebuffer[we],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let we=0,Ne=ce.length;we<Ne;we++){const ft=ce[we],_e=i.get(ft);t.bindTexture(n.TEXTURE_2D,_e.__webglTexture),Me(n.TEXTURE_2D,ft),pe(V.__webglFramebuffer,R,ft,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),g(ft)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(we=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,Z.__webglTexture),Me(we,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)pe(V.__webglFramebuffer[Ne],R,T,n.COLOR_ATTACHMENT0,we,Ne);else pe(V.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,we,0);g(T)&&p(we),t.unbindTexture()}R.depthBuffer&&Ue(R)}function ne(R){const T=R.textures;for(let V=0,Z=T.length;V<Z;V++){const ce=T[V];if(g(ce)){const te=M(R),He=i.get(ce).__webglTexture;t.bindTexture(te,He),p(te),t.unbindTexture()}}}const fe=[],I=[];function Ge(R){if(R.samples>0){if(Le(R)===!1){const T=R.textures,V=R.width,Z=R.height;let ce=n.COLOR_BUFFER_BIT;const te=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(R),we=T.length>1;if(we)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),we){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[Ne]);const ft=i.get(T[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,ce,n.NEAREST),c===!0&&(fe.length=0,I.length=0,fe.push(n.COLOR_ATTACHMENT0+Ne),R.depthBuffer&&R.resolveDepthBuffer===!1&&(fe.push(te),I.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,He.__webglColorRenderbuffer[Ne]);const ft=i.get(T[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,ft,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function Le(R){const T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(R){const T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function qe(R,T){const V=R.colorSpace,Z=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Rr&&V!==$i&&(Mt.getTransfer(V)===wt?(Z!==Nn||ce!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Ee,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Le}function ES(n,e){function t(i,s=$i){let r;const o=Mt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===df)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gp)return n.BYTE;if(i===_p)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===ff)return n.INT;if(i===Rs)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===xp)return n.ALPHA;if(i===yp)return n.RGB;if(i===Nn)return n.RGBA;if(i===Mp)return n.LUMINANCE;if(i===Sp)return n.LUMINANCE_ALPHA;if(i===vr)return n.DEPTH_COMPONENT;if(i===Ar)return n.DEPTH_STENCIL;if(i===pf)return n.RED;if(i===mf)return n.RED_INTEGER;if(i===bp)return n.RG;if(i===gf)return n.RG_INTEGER;if(i===_f)return n.RGBA_INTEGER;if(i===Ta||i===Ea||i===wa||i===Ca)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Ql||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nu||i===iu)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===su)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ru||i===ou||i===au||i===cu||i===lu||i===uu||i===fu||i===du||i===hu||i===pu||i===mu||i===gu||i===_u||i===vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ru)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ou)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===au)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===du)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vu)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Aa||i===xu||i===yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Aa)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tp||i===Mu||i===Su||i===bu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Su)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const wS={type:"move"};class Tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wS)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AS=`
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

}`;class RS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new gn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pn({vertexShader:CS,fragmentShader:AS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new Mc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PS extends kr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,_=null;const x=new RS,g=t.getContextAttributes();let p=null,M=null;const S=[],y=[],A=new ue;let b=null;const w=new bn;w.viewport=new Pt;const P=new bn;P.viewport=new Pt;const h=[w,P],v=new K_;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=S[j];return re===void 0&&(re=new Tl,S[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=S[j];return re===void 0&&(re=new Tl,S[j]=re),re.getGripSpace()},this.getHand=function(j){let re=S[j];return re===void 0&&(re=new Tl,S[j]=re),re.getHandSpace()};function N(j){const re=y.indexOf(j.inputSource);if(re===-1)return;const pe=S[re];pe!==void 0&&(pe.update(j.inputSource,j.frame,l||o),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let j=0;j<S.length;j++){const re=y[j];re!==null&&(y[j]=null,S[j].disconnect(re))}C=null,O=null,x.reset(),e.setRenderTarget(p),m=null,d=null,f=null,s=null,M=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let pe=null,ie=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=g.stencil?Ar:vr,ie=g.stencil?Cr:Rs);const Ue={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Ue),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new jn(d.textureWidth,d.textureHeight,{format:Nn,type:pi,depthTexture:new zp(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new jn(m.framebufferWidth,m.framebufferHeight,{format:Nn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(j){for(let re=0;re<j.removed.length;re++){const pe=j.removed[re],ie=y.indexOf(pe);ie>=0&&(y[ie]=null,S[ie].disconnect(pe))}for(let re=0;re<j.added.length;re++){const pe=j.added[re];let ie=y.indexOf(pe);if(ie===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=y.length){y.push(pe),ie=Ue;break}else if(y[Ue]===null){y[Ue]=pe,ie=Ue;break}if(ie===-1)break}const xe=S[ie];xe&&xe.connect(pe)}}const W=new L,K=new L;function G(j,re,pe){W.setFromMatrixPosition(re.matrixWorld),K.setFromMatrixPosition(pe.matrixWorld);const ie=W.distanceTo(K),xe=re.projectionMatrix.elements,Ue=pe.projectionMatrix.elements,Ee=xe[14]/(xe[10]-1),rt=xe[14]/(xe[10]+1),ne=(xe[9]+1)/xe[5],fe=(xe[9]-1)/xe[5],I=(xe[8]-1)/xe[0],Ge=(Ue[8]+1)/Ue[0],oe=Ee*I,Le=Ee*Ge,ve=ie/(-I+Ge),qe=ve*-I;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(qe),j.translateZ(ve),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),xe[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Re=Ee+ve,R=rt+ve,T=oe-qe,V=Le+(ie-qe),Z=ne*rt/R*Re,ce=fe*rt/R*Re;j.projectionMatrix.makePerspective(T,V,Z,ce,Re,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ae(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let re=j.near,pe=j.far;x.texture!==null&&(x.depthNear>0&&(re=x.depthNear),x.depthFar>0&&(pe=x.depthFar)),v.near=P.near=w.near=re,v.far=P.far=w.far=pe,(C!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,O=v.far),w.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,v.layers.mask=w.layers.mask|P.layers.mask;const ie=j.parent,xe=v.cameras;ae(v,ie);for(let Ue=0;Ue<xe.length;Ue++)ae(xe[Ue],ie);xe.length===2?G(v,w,P):v.projectionMatrix.copy(w.projectionMatrix),he(j,v,ie)};function he(j,re,pe){pe===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ka*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Q=null;function Me(j,re){if(u=re.getViewerPose(l||o),_=re,u!==null){const pe=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let ie=!1;pe.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let Ue=0;Ue<pe.length;Ue++){const Ee=pe[Ue];let rt=null;if(m!==null)rt=m.getViewport(Ee);else{const fe=f.getViewSubImage(d,Ee);rt=fe.viewport,Ue===0&&(e.setRenderTargetTextures(M,fe.colorTexture,d.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(M))}let ne=h[Ue];ne===void 0&&(ne=new bn,ne.layers.enable(Ue),ne.viewport=new Pt,h[Ue]=ne),ne.matrix.fromArray(Ee.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ee.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(rt.x,rt.y,rt.width,rt.height),Ue===0&&(v.matrix.copy(ne.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(ne)}const xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")){const Ue=f.getDepthInformation(pe[0]);Ue&&Ue.isValid&&Ue.texture&&x.init(e,Ue,s.renderState)}}for(let pe=0;pe<S.length;pe++){const ie=y[pe],xe=S[pe];ie!==null&&xe!==void 0&&xe.update(ie,re,l||o)}Q&&Q(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),_=null}const Te=new Jp;Te.setAnimationLoop(Me),this.setAnimationLoop=function(j){Q=j},this.dispose=function(){}}}const ps=new mi,IS=new Tt;function LS(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Dp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),S=M.envMap,y=M.envMapRotation;S&&(g.envMap.value=S,ps.copy(y),ps.x*=-1,ps.y*=-1,ps.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),g.envMapRotation.value.setFromMatrix4(IS.makeRotationFromEuler(ps)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DS(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const y=S.program;i.uniformBlockBinding(M,y)}function l(M,S){let y=s[M.id];y===void 0&&(_(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",g));const A=S.program;i.updateUBOMapping(M,A);const b=e.render.frame;r[M.id]!==b&&(d(M),r[M.id]=b)}function u(M){const S=f();M.__bindingPointIndex=S;const y=n.createBuffer(),A=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const S=s[M.id],y=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,w=y.length;b<w;b++){const P=Array.isArray(y[b])?y[b]:[y[b]];for(let h=0,v=P.length;h<v;h++){const C=P[h];if(m(C,b,h,A)===!0){const O=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let q=0;q<N.length;q++){const W=N[q],K=x(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,O+H,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,S,y,A){const b=M.value,w=S+"_"+y;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:A[w]=b.clone(),!0;{const P=A[w];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return A[w]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function _(M){const S=M.uniforms;let y=0;const A=16;for(let w=0,P=S.length;w<P;w++){const h=Array.isArray(S[w])?S[w]:[S[w]];for(let v=0,C=h.length;v<C;v++){const O=h[v],N=Array.isArray(O.value)?O.value:[O.value];for(let H=0,q=N.length;H<q;H++){const W=N[H],K=x(W),G=y%A,ae=G%K.boundary,he=G+ae;y+=ae,he!==0&&A-he<K.storage&&(y+=A-he),O.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=K.storage}}}const b=y%A;return b>0&&(y+=A-b),M.__size=y,M.__cache={},this}function x(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class US{constructor(e={}){const{canvas:t=Ug(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=Ki,this.toneMappingExposure=1;const y=this;let A=!1,b=0,w=0,P=null,h=-1,v=null;const C=new Pt,O=new Pt;let N=null;const H=new le(0);let q=0,W=t.width,K=t.height,G=1,ae=null,he=null;const Q=new Pt(0,0,W,K),Me=new Pt(0,0,W,K);let Te=!1;const j=new Mf;let re=!1,pe=!1;this.transmissionResolutionScale=1;const ie=new Tt,xe=new Tt,Ue=new L,Ee=new Pt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function fe(){return P===null?G:1}let I=i;function Ge(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cf}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),I===null){const z="webgl2";if(I=Ge(z,E),I===null)throw Ge(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let oe,Le,ve,qe,Re,R,T,V,Z,ce,te,He,we,Ne,ft,_e,Fe,je,Ze,ke,dt,Je,Et,F;function Ce(){oe=new Hy(I),oe.init(),Je=new ES(I,oe),Le=new ky(I,oe,e,Je),ve=new bS(I,oe),Le.reverseDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),qe=new qy(I),Re=new uS,R=new TS(I,oe,ve,Re,Le,Je,qe),T=new By(y),V=new Vy(y),Z=new Q_(I),Et=new Oy(I,Z),ce=new Wy(I,Z,qe,Et),te=new Yy(I,ce,Z,qe),Ze=new $y(I,Le,R),_e=new Fy(Re),He=new lS(y,T,V,oe,Le,Et,_e),we=new LS(y,Re),Ne=new dS,ft=new vS(oe),je=new Uy(y,T,V,ve,te,m,c),Fe=new MS(y,te,Le),F=new DS(I,qe,Le,ve),ke=new Ny(I,oe,qe),dt=new Xy(I,oe,qe),qe.programs=He.programs,y.capabilities=Le,y.extensions=oe,y.properties=Re,y.renderLists=Ne,y.shadowMap=Fe,y.state=ve,y.info=qe}Ce();const J=new PS(y,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(W,K,!1))},this.getSize=function(E){return E.set(W,K)},this.setSize=function(E,z,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,K=z,t.width=Math.floor(E*G),t.height=Math.floor(z*G),$===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(W*G,K*G).floor()},this.setDrawingBufferSize=function(E,z,$){W=E,K=z,G=$,t.width=Math.floor(E*$),t.height=Math.floor(z*$),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,z,$,X){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,z,$,X),ve.viewport(C.copy(Q).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Me)},this.setScissor=function(E,z,$,X){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,z,$,X),ve.scissor(O.copy(Me).multiplyScalar(G).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){ve.setScissorTest(Te=E)},this.setOpaqueSort=function(E){ae=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(E=!0,z=!0,$=!0){let X=0;if(E){let B=!1;if(P!==null){const me=P.texture.format;B=me===_f||me===gf||me===mf}if(B){const me=P.texture.type,Ie=me===pi||me===Rs||me===yo||me===Cr||me===df||me===hf,Oe=je.getClearColor(),Be=je.getClearAlpha(),Qe=Oe.r,nt=Oe.g,$e=Oe.b;Ie?(_[0]=Qe,_[1]=nt,_[2]=$e,_[3]=Be,I.clearBufferuiv(I.COLOR,0,_)):(x[0]=Qe,x[1]=nt,x[2]=$e,x[3]=Be,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}z&&(X|=I.DEPTH_BUFFER_BIT),$&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),je.dispose(),Ne.dispose(),ft.dispose(),Re.dispose(),T.dispose(),V.dispose(),te.dispose(),Et.dispose(),F.dispose(),He.dispose(),J.dispose(),J.removeEventListener("sessionstart",Wr),J.removeEventListener("sessionend",Xr),vn.stop()};function se(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=qe.autoReset,z=Fe.enabled,$=Fe.autoUpdate,X=Fe.needsUpdate,B=Fe.type;Ce(),qe.autoReset=E,Fe.enabled=z,Fe.autoUpdate=$,Fe.needsUpdate=X,Fe.type=B}function Pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){const z=E.target;z.removeEventListener("dispose",ot),Nt(z)}function Nt(E){en(E),Re.remove(E)}function en(E){const z=Re.get(E).programs;z!==void 0&&(z.forEach(function($){He.releaseProgram($)}),E.isShaderMaterial&&He.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,$,X,B,me){z===null&&(z=rt);const Ie=B.isMesh&&B.matrixWorld.determinant()<0,Oe=ko(E,z,$,X,B);ve.setMaterial(X,Ie);let Be=$.index,Qe=1;if(X.wireframe===!0){if(Be=ce.getWireframeAttribute($),Be===void 0)return;Qe=2}const nt=$.drawRange,$e=$.attributes.position;let xt=nt.start*Qe,yt=(nt.start+nt.count)*Qe;me!==null&&(xt=Math.max(xt,me.start*Qe),yt=Math.min(yt,(me.start+me.count)*Qe)),Be!==null?(xt=Math.max(xt,0),yt=Math.min(yt,Be.count)):$e!=null&&(xt=Math.max(xt,0),yt=Math.min(yt,$e.count));const mt=yt-xt;if(mt<0||mt===1/0)return;Et.setup(B,X,Oe,$,Be);let Dt,gt=ke;if(Be!==null&&(Dt=Z.get(Be),gt=dt,gt.setIndex(Dt)),B.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*fe()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(B.isLine){let k=X.linewidth;k===void 0&&(k=1),ve.setLineWidth(k*fe()),B.isLineSegments?gt.setMode(I.LINES):B.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else B.isPoints?gt.setMode(I.POINTS):B.isSprite&&gt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const k=B._multiDrawStarts,ee=B._multiDrawCounts,de=B._multiDrawCount,Xe=Be?Z.get(Be).bytesPerElement:1,et=Re.get(X).currentProgram.getUniforms();for(let Ke=0;Ke<de;Ke++)et.setValue(I,"_gl_DrawID",Ke),gt.render(k[Ke]/Xe,ee[Ke])}else if(B.isInstancedMesh)gt.renderInstances(xt,mt,B.count);else if($.isInstancedBufferGeometry){const k=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ee=Math.min($.instanceCount,k);gt.renderInstances(xt,mt,ee)}else gt.render(xt,mt)};function St(E,z,$){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Si(E,z,$),E.side=ts,E.needsUpdate=!0,Si(E,z,$),E.side=dn):Si(E,z,$)}this.compile=function(E,z,$=null){$===null&&($=E),p=ft.get($),p.init(z),S.push(p),$.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==$&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const me=B.material;if(me)if(Array.isArray(me))for(let Ie=0;Ie<me.length;Ie++){const Oe=me[Ie];St(Oe,$,B),X.add(Oe)}else St(me,$,B),X.add(me)}),S.pop(),p=null,X},this.compileAsync=function(E,z,$=null){const X=this.compile(E,z,$);return new Promise(B=>{function me(){if(X.forEach(function(Ie){Re.get(Ie).currentProgram.isReady()&&X.delete(Ie)}),X.size===0){B(E);return}setTimeout(me,10)}oe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let wn=null;function Gn(E){wn&&wn(E)}function Wr(){vn.stop()}function Xr(){vn.start()}const vn=new Jp;vn.setAnimationLoop(Gn),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(E){wn=E,J.setAnimationLoop(E),E===null?vn.stop():vn.start()},J.addEventListener("sessionstart",Wr),J.addEventListener("sessionend",Xr),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,P),p=ft.get(E,S.length),p.init(z),S.push(p),xe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(xe),pe=this.localClippingEnabled,re=_e.init(this.clippingPlanes,pe),g=Ne.get(E,M.length),g.init(),M.push(g),J.enabled===!0&&J.isPresenting===!0){const me=y.xr.getDepthSensingMesh();me!==null&&Gs(me,z,-1/0,y.sortObjects)}Gs(E,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ae,he),ne=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ne&&je.addToRenderList(g,E),this.info.render.frame++,re===!0&&_e.beginShadows();const $=p.state.shadowsArray;Fe.render($,E,z),re===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,B=g.transmissive;if(p.setupLights(),z.isArrayCamera){const me=z.cameras;if(B.length>0)for(let Ie=0,Oe=me.length;Ie<Oe;Ie++){const Be=me[Ie];Hs(X,B,E,Be)}ne&&je.render(E);for(let Ie=0,Oe=me.length;Ie<Oe;Ie++){const Be=me[Ie];Vs(g,E,Be,Be.viewport)}}else B.length>0&&Hs(X,B,E,z),ne&&je.render(E),Vs(g,E,z);P!==null&&w===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,z),Et.resetDefaultState(),h=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],re===!0&&_e.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Gs(E,z,$,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){X&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);const Ie=te.update(E),Oe=E.material;Oe.visible&&g.push(E,Ie,Oe,$,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const Ie=te.update(E),Oe=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ee.copy(Ie.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Oe)){const Be=Ie.groups;for(let Qe=0,nt=Be.length;Qe<nt;Qe++){const $e=Be[Qe],xt=Oe[$e.materialIndex];xt&&xt.visible&&g.push(E,Ie,xt,$,Ee.z,$e)}}else Oe.visible&&g.push(E,Ie,Oe,$,Ee.z,null)}}const me=E.children;for(let Ie=0,Oe=me.length;Ie<Oe;Ie++)Gs(me[Ie],z,$,X)}function Vs(E,z,$,X){const B=E.opaque,me=E.transmissive,Ie=E.transparent;p.setupLightsView($),re===!0&&_e.setGlobalState(y.clippingPlanes,$),X&&ve.viewport(C.copy(X)),B.length>0&&Mi(B,z,$),me.length>0&&Mi(me,z,$),Ie.length>0&&Mi(Ie,z,$),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Hs(E,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new jn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Li:pi,minFilter:Ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const me=p.state.transmissionRenderTarget[X.id],Ie=X.viewport||C;me.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);const Oe=y.getRenderTarget();y.setRenderTarget(me),y.getClearColor(H),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),ne&&je.render($);const Be=y.toneMapping;y.toneMapping=Ki;const Qe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),re===!0&&_e.setGlobalState(y.clippingPlanes,X),Mi(E,$,X),R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me),oe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let $e=0,xt=z.length;$e<xt;$e++){const yt=z[$e],mt=yt.object,Dt=yt.geometry,gt=yt.material,k=yt.group;if(gt.side===dn&&mt.layers.test(X.layers)){const ee=gt.side;gt.side=mn,gt.needsUpdate=!0,as(mt,$,X,Dt,gt,k),gt.side=ee,gt.needsUpdate=!0,nt=!0}}nt===!0&&(R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me))}y.setRenderTarget(Oe),y.setClearColor(H,q),Qe!==void 0&&(X.viewport=Qe),y.toneMapping=Be}function Mi(E,z,$){const X=z.isScene===!0?z.overrideMaterial:null;for(let B=0,me=E.length;B<me;B++){const Ie=E[B],Oe=Ie.object,Be=Ie.geometry,Qe=X===null?Ie.material:X,nt=Ie.group;Oe.layers.test($.layers)&&as(Oe,z,$,Be,Qe,nt)}}function as(E,z,$,X,B,me){E.onBeforeRender(y,z,$,X,B,me),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(y,z,$,X,E,me),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=mn,B.needsUpdate=!0,y.renderBufferDirect($,z,X,B,E,me),B.side=ts,B.needsUpdate=!0,y.renderBufferDirect($,z,X,B,E,me),B.side=dn):y.renderBufferDirect($,z,X,B,E,me),E.onAfterRender(y,z,$,X,B,me)}function Si(E,z,$){z.isScene!==!0&&(z=rt);const X=Re.get(E),B=p.state.lights,me=p.state.shadowsArray,Ie=B.state.version,Oe=He.getParameters(E,B.state,me,z,$),Be=He.getProgramCacheKey(Oe);let Qe=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?V:T).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",ot),Qe=new Map,X.programs=Qe);let nt=Qe.get(Be);if(nt!==void 0){if(X.currentProgram===nt&&X.lightsStateVersion===Ie)return qr(E,Oe),nt}else Oe.uniforms=He.getUniforms(E),E.onBeforeCompile(Oe,y),nt=He.acquireProgram(Oe,Be),Qe.set(Be,nt),X.uniforms=Oe.uniforms;const $e=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($e.clippingPlanes=_e.uniform),qr(E,Oe),X.needsLights=zc(E),X.lightsStateVersion=Ie,X.needsLights&&($e.ambientLightColor.value=B.state.ambient,$e.lightProbe.value=B.state.probe,$e.directionalLights.value=B.state.directional,$e.directionalLightShadows.value=B.state.directionalShadow,$e.spotLights.value=B.state.spot,$e.spotLightShadows.value=B.state.spotShadow,$e.rectAreaLights.value=B.state.rectArea,$e.ltc_1.value=B.state.rectAreaLTC1,$e.ltc_2.value=B.state.rectAreaLTC2,$e.pointLights.value=B.state.point,$e.pointLightShadows.value=B.state.pointShadow,$e.hemisphereLights.value=B.state.hemi,$e.directionalShadowMap.value=B.state.directionalShadowMap,$e.directionalShadowMatrix.value=B.state.directionalShadowMatrix,$e.spotShadowMap.value=B.state.spotShadowMap,$e.spotLightMatrix.value=B.state.spotLightMatrix,$e.spotLightMap.value=B.state.spotLightMap,$e.pointShadowMap.value=B.state.pointShadowMap,$e.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=nt,X.uniformsList=null,nt}function cs(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=La.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function qr(E,z){const $=Re.get(E);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function ko(E,z,$,X,B){z.isScene!==!0&&(z=rt),R.resetTextureUnits();const me=z.fog,Ie=X.isMeshStandardMaterial?z.environment:null,Oe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rr,Be=(X.isMeshStandardMaterial?V:T).get(X.envMap||Ie),Qe=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),$e=!!$.morphAttributes.position,xt=!!$.morphAttributes.normal,yt=!!$.morphAttributes.color;let mt=Ki;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=y.toneMapping);const Dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,gt=Dt!==void 0?Dt.length:0,k=Re.get(X),ee=p.state.lights;if(re===!0&&(pe===!0||E!==v)){const qt=E===v&&X.id===h;_e.setState(X,E,qt)}let de=!1;X.version===k.__version?(k.needsLights&&k.lightsStateVersion!==ee.state.version||k.outputColorSpace!==Oe||B.isBatchedMesh&&k.batching===!1||!B.isBatchedMesh&&k.batching===!0||B.isBatchedMesh&&k.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&k.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&k.instancing===!1||!B.isInstancedMesh&&k.instancing===!0||B.isSkinnedMesh&&k.skinning===!1||!B.isSkinnedMesh&&k.skinning===!0||B.isInstancedMesh&&k.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&k.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&k.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&k.instancingMorph===!1&&B.morphTexture!==null||k.envMap!==Be||X.fog===!0&&k.fog!==me||k.numClippingPlanes!==void 0&&(k.numClippingPlanes!==_e.numPlanes||k.numIntersection!==_e.numIntersection)||k.vertexAlphas!==Qe||k.vertexTangents!==nt||k.morphTargets!==$e||k.morphNormals!==xt||k.morphColors!==yt||k.toneMapping!==mt||k.morphTargetsCount!==gt)&&(de=!0):(de=!0,k.__version=X.version);let Xe=k.currentProgram;de===!0&&(Xe=Si(X,z,B));let et=!1,Ke=!1,_t=!1;const ze=Xe.getUniforms(),Ct=k.uniforms;if(ve.useProgram(Xe.program)&&(et=!0,Ke=!0,_t=!0),X.id!==h&&(h=X.id,Ke=!0),et||v!==E){ve.buffers.depth.getReversed()?(ie.copy(E.projectionMatrix),Ng(ie),kg(ie),ze.setValue(I,"projectionMatrix",ie)):ze.setValue(I,"projectionMatrix",E.projectionMatrix),ze.setValue(I,"viewMatrix",E.matrixWorldInverse);const Yt=ze.map.cameraPosition;Yt!==void 0&&Yt.setValue(I,Ue.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&ze.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ze.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Ke=!0,_t=!0)}if(B.isSkinnedMesh){ze.setOptional(I,B,"bindMatrix"),ze.setOptional(I,B,"bindMatrixInverse");const qt=B.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),ze.setValue(I,"boneTexture",qt.boneTexture,R))}B.isBatchedMesh&&(ze.setOptional(I,B,"batchingTexture"),ze.setValue(I,"batchingTexture",B._matricesTexture,R),ze.setOptional(I,B,"batchingIdTexture"),ze.setValue(I,"batchingIdTexture",B._indirectTexture,R),ze.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ze.setValue(I,"batchingColorTexture",B._colorsTexture,R));const Xt=$.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&Ze.update(B,$,Xe),(Ke||k.receiveShadow!==B.receiveShadow)&&(k.receiveShadow=B.receiveShadow,ze.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ct.envMap.value=Be,Ct.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Ct.envMapIntensity.value=z.environmentIntensity),Ke&&(ze.setValue(I,"toneMappingExposure",y.toneMappingExposure),k.needsLights&&oi(Ct,_t),me&&X.fog===!0&&we.refreshFogUniforms(Ct,me),we.refreshMaterialUniforms(Ct,X,G,K,p.state.transmissionRenderTarget[E.id]),La.upload(I,cs(k),Ct,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(La.upload(I,cs(k),Ct,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ze.setValue(I,"center",B.center),ze.setValue(I,"modelViewMatrix",B.modelViewMatrix),ze.setValue(I,"normalMatrix",B.normalMatrix),ze.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const qt=X.uniformsGroups;for(let Yt=0,Ws=qt.length;Yt<Ws;Yt++){const Qn=qt[Yt];F.update(Qn,Xe),F.bind(Qn,Xe)}}return Xe}function oi(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function zc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,$){Re.get(E.texture).__webglTexture=z,Re.get(E.depthTexture).__webglTexture=$;const X=Re.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const $=Re.get(E);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};const Gc=I.createFramebuffer();this.setRenderTarget=function(E,z=0,$=0){P=E,b=z,w=$;let X=!0,B=null,me=!1,Ie=!1;if(E){const Be=Re.get(E);if(Be.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Be.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Be.__hasExternalTextures)R.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const $e=E.depthTexture;if(Be.__boundDepthTexture!==$e){if($e!==null&&Re.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ie=!0);const nt=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(nt[z])?B=nt[z][$]:B=nt[z],me=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?B=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(nt)?B=nt[$]:B=nt,C.copy(E.viewport),O.copy(E.scissor),N=E.scissorTest}else C.copy(Q).multiplyScalar(G).floor(),O.copy(Me).multiplyScalar(G).floor(),N=Te;if($!==0&&(B=Gc),ve.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&ve.drawBuffers(E,B),ve.viewport(C),ve.scissor(O),ve.setScissorTest(N),me){const Be=Re.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Be.__webglTexture,$)}else if(Ie){const Be=Re.get(E.texture),Qe=z;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.__webglTexture,$,Qe)}else if(E!==null&&$!==0){const Be=Re.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,$)}h=-1},this.readRenderTargetPixels=function(E,z,$,X,B,me,Ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){ve.bindFramebuffer(I.FRAMEBUFFER,Oe);try{const Be=E.texture,Qe=Be.format,nt=Be.type;if(!Le.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&$>=0&&$<=E.height-B&&I.readPixels(z,$,X,B,Je.convert(Qe),Je.convert(nt),me)}finally{const Be=P!==null?Re.get(P).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,z,$,X,B,me,Ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){const Be=E.texture,Qe=Be.format,nt=Be.type;if(!Le.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-X&&$>=0&&$<=E.height-B){ve.bindFramebuffer(I.FRAMEBUFFER,Oe);const $e=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,$e),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),I.readPixels(z,$,X,B,Je.convert(Qe),Je.convert(nt),0);const xt=P!==null?Re.get(P).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,xt);const yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Og(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,$e),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.deleteBuffer($e),I.deleteSync(yt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,$=0){E.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-$),B=Math.floor(E.image.width*X),me=Math.floor(E.image.height*X),Ie=z!==null?z.x:0,Oe=z!==null?z.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,Ie,Oe,B,me),ve.unbindTexture()};const Zn=I.createFramebuffer(),Fo=I.createFramebuffer();this.copyTextureToTexture=function(E,z,$=null,X=null,B=0,me=null){E.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],z=arguments[2],me=arguments[3]||0,$=null),me===null&&(B!==0?(dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=B,B=0):me=0);let Ie,Oe,Be,Qe,nt,$e,xt,yt,mt;const Dt=E.isCompressedTexture?E.mipmaps[me]:E.image;if($!==null)Ie=$.max.x-$.min.x,Oe=$.max.y-$.min.y,Be=$.isBox3?$.max.z-$.min.z:1,Qe=$.min.x,nt=$.min.y,$e=$.isBox3?$.min.z:0;else{const Xt=Math.pow(2,-B);Ie=Math.floor(Dt.width*Xt),Oe=Math.floor(Dt.height*Xt),E.isDataArrayTexture?Be=Dt.depth:E.isData3DTexture?Be=Math.floor(Dt.depth*Xt):Be=1,Qe=0,nt=0,$e=0}X!==null?(xt=X.x,yt=X.y,mt=X.z):(xt=0,yt=0,mt=0);const gt=Je.convert(z.format),k=Je.convert(z.type);let ee;z.isData3DTexture?(R.setTexture3D(z,0),ee=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),ee=I.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const de=I.getParameter(I.UNPACK_ROW_LENGTH),Xe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),et=I.getParameter(I.UNPACK_SKIP_PIXELS),Ke=I.getParameter(I.UNPACK_SKIP_ROWS),_t=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);const ze=E.isDataArrayTexture||E.isData3DTexture,Ct=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Xt=Re.get(E),qt=Re.get(z),Yt=Re.get(Xt.__renderTarget),Ws=Re.get(qt.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Yt.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ws.__webglFramebuffer);for(let Qn=0;Qn<Be;Qn++)ze&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,B,$e+Qn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(z).__webglTexture,me,mt+Qn)),I.blitFramebuffer(Qe,nt,Ie,Oe,xt,yt,Ie,Oe,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||Re.has(E)){const Xt=Re.get(E),qt=Re.get(z);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Zn),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fo);for(let Yt=0;Yt<Be;Yt++)ze?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xt.__webglTexture,B,$e+Yt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xt.__webglTexture,B),Ct?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qt.__webglTexture,me,mt+Yt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qt.__webglTexture,me),B!==0?I.blitFramebuffer(Qe,nt,Ie,Oe,xt,yt,Ie,Oe,I.COLOR_BUFFER_BIT,I.NEAREST):Ct?I.copyTexSubImage3D(ee,me,xt,yt,mt+Yt,Qe,nt,Ie,Oe):I.copyTexSubImage2D(ee,me,xt,yt,Qe,nt,Ie,Oe);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ct?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(ee,me,xt,yt,mt,Ie,Oe,Be,gt,k,Dt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(ee,me,xt,yt,mt,Ie,Oe,Be,gt,Dt.data):I.texSubImage3D(ee,me,xt,yt,mt,Ie,Oe,Be,gt,k,Dt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,xt,yt,Ie,Oe,gt,k,Dt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,xt,yt,Dt.width,Dt.height,gt,Dt.data):I.texSubImage2D(I.TEXTURE_2D,me,xt,yt,Ie,Oe,gt,k,Dt);I.pixelStorei(I.UNPACK_ROW_LENGTH,de),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,et),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ke),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_t),me===0&&z.generateMipmaps&&I.generateMipmap(ee),ve.unbindTexture()},this.copyTextureToTexture3D=function(E,z,$=null,X=null,B=0){return E.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,E=arguments[2],z=arguments[3],B=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,$,X,B)},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){b=0,w=0,P=null,ve.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const nm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Br{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const OS=new Af(-1,1,1,-1,0,1);class NS extends Bt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const kS=new NS;class Pf{constructor(e){this._mesh=new ge(kS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class FS extends Br{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mo.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pf(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mh extends Br{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class BS extends Br{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class zS{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new FS(nm),this.copyPass.material.blending=Ii,this.clock=new J_}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mh!==void 0&&(o instanceof Mh?i=!0:o instanceof BS&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class GS extends Br{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new le}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const VS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ir extends Br{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jn(r,o,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new jn(r,o,{type:Li});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new jn(r,o,{type:Li});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}const a=VS;this.highPassUniforms=Mo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=nm;this.copyUniforms=Mo.clone(u.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new le,this.oldClearAlpha=1,this.basic=new vt,this.fsQuad=new Pf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new pn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ir.BlurDirectionX=new ue(1,0);Ir.BlurDirectionY=new ue(0,1);const HS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class WS extends Br{constructor(){super();const e=HS;this.uniforms=Mo.clone(e.uniforms),this.material=new V_({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Pf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===up?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const bt={halfW:11,halfL:22,thickness:.9,spawnZ:-27,despawnZ:27},at={gravity:-30,killY:-6,fallMultiplier:1.6,hitInset:.88,dashHitInset:1.1,bodyH:1.14,player:{radius:.42,height:1.15,speed:7.6,accelGround:16,accelAir:6,jump:12.2,coyote:.18,jumpBuffer:.1},bot:{radius:.42,height:1.15,speed:6.6,accelGround:14,accelAir:5,jump:11,coyote:.08},dash:{speed:21,time:.24,cooldown:.85},collide:{radius:.42,gap:.03,dashImpulse:6.4,normalImpulse:1.8},hazard:{knockZ:6.5,knockY:6.5,stun:.5,cooldown:.9}},kt={perWave:5,baseSpeed:6.4,speedPerWave:.72,maxSpeed:21,baseGap:2.9,gapPerWave:.075,minGap:1.18,firstDelay:2.8,earlySpeedFactor:.82,earlyGapFactor:1.12,easeWaves:3,rampEndWave:8};function Iu(n){if(n>kt.rampEndWave)return{speedFactor:1,gapFactor:1};if(n<=kt.easeWaves)return{speedFactor:kt.earlySpeedFactor,gapFactor:kt.earlyGapFactor};const e=(n-kt.easeWaves)/(kt.rampEndWave-kt.easeWaves),t=e*e*(3-2*e);return{speedFactor:kt.earlySpeedFactor+(1-kt.earlySpeedFactor)*t,gapFactor:kt.earlyGapFactor+(1-kt.earlyGapFactor)*t}}const XS={edgeAccent:16723311},ki={bestTime:"blockdash3d.bestTime",bestWave:"blockdash3d.bestWave",selectedSkin:"blockdash3d.selectedSkin",quality:"blockdash3d.quality",botBrain:"blockdash_bot_brain_v1"},is=[{id:"cyan",name:"STREET BLUE",tier:"COMUM",unlockWave:1,body:16765619,shirt:3073791,pants:15398655,shoes:561592,trail:9236223,hat:"cap",back:null},{id:"ninja",name:"NINJA SOMBRIO",tier:"RARO",unlockWave:1,body:1777708,shirt:1316898,pants:987674,shoes:16723311,trail:16735882,hat:"ninja",back:"katana"},{id:"cyber",name:"CYBER BOT",tier:"RARO",unlockWave:1,body:12113123,shirt:932690,pants:2372679,shoes:3073791,trail:4970239,hat:"visor",back:"jetpack"},{id:"knight",name:"CAVALEIRO",tier:"ÉPICO",unlockWave:1,body:13621475,shirt:16761402,pants:4871528,shoes:14251782,trail:16765286,hat:"knight",back:"shield"},{id:"astro",name:"ASTRONAUTA",tier:"ÉPICO",unlockWave:1,body:15857145,shirt:10309341,pants:14870768,shoes:8141549,trail:12610559,hat:"astro",back:"jetpack"},{id:"dragon",name:"DRAGÃO NEON",tier:"LENDÁRIO",unlockWave:1,body:1709605,shirt:16721464,pants:1117723,shoes:16739125,trail:16723311,hat:"horns",back:"wings"},{id:"king",name:"REI SUPREMO",tier:"MÍTICO",unlockWave:1,body:16766648,shirt:16765286,pants:8330525,shoes:16096779,trail:16769126,hat:"crown",back:"cape"},{id:"pirate",name:"PIRATA NEON",tier:"RARO",unlockWave:1,body:16040607,shirt:12131356,pants:1976635,shoes:988970,trail:16735866,hat:"pirate",back:"katana"},{id:"samurai",name:"SAMURAI",tier:"ÉPICO",unlockWave:1,body:16765619,shirt:14427686,pants:1579035,shoes:16498468,trail:16727406,hat:"samurai",back:"katana"},{id:"wizard",name:"MAGO ARCANA",tier:"ÉPICO",unlockWave:1,body:14870768,shirt:7153881,pants:3868516,shoes:11032055,trail:12610559,hat:"wizard",back:"cape"},{id:"yeti",name:"YETI ÁRTICO",tier:"LENDÁRIO",unlockWave:1,body:16317180,shirt:14742270,pants:3718648,shoes:165063,trail:8246268,hat:"yeti",back:null},{id:"thunder",name:"DEUS DO TROVÃO",tier:"MÍTICO",unlockWave:1,body:16772565,shirt:16707722,pants:1920728,shoes:16096779,trail:3718648,hat:"halo",back:"wings"}],Sh=[{id:"bot-crimson",name:"BOT CRIMSON",tier:"COMUM",unlockWave:1,body:16757690,shirt:15087942,pants:1914199,shoes:16766474,trail:16735882,hat:"cap",back:null},{id:"bot-mint",name:"BOT MINT",tier:"COMUM",unlockWave:1,body:13170652,shirt:3065014,pants:1192754,shoes:15400938,trail:4980656,hat:"visor",back:"jetpack"},{id:"bot-grape",name:"BOT GRAPE",tier:"RARO",unlockWave:1,body:14723839,shirt:8072383,pants:2359366,shoes:16740518,trail:12610559,hat:"horns",back:"wings"},{id:"bot-forest",name:"BOT FOREST",tier:"RARO",unlockWave:1,body:12051655,shirt:2976335,pants:531477,shoes:14218204,trail:5420936,hat:"ninja",back:"katana"},{id:"bot-steel",name:"BOT STEEL",tier:"ÉPICO",unlockWave:1,body:14673646,shirt:9279918,pants:2829634,shoes:15672124,trail:10205140,hat:"knight",back:"shield"},{id:"bot-bubble",name:"BOT BUBBLE",tier:"ÉPICO",unlockWave:1,body:16766688,shirt:16740518,pants:16777215,shoes:10309341,trail:16757721,hat:"astro",back:"jetpack"},{id:"bot-sunset",name:"BOT SUNSET",tier:"LENDÁRIO",unlockWave:1,body:16760952,shirt:16745728,pants:3804323,shoes:16196997,trail:16752222,hat:"cap",back:"wings"},{id:"bot-royal",name:"BOT ROYAL",tier:"MÍTICO",unlockWave:1,body:16770484,shirt:3835647,pants:8599788,shoes:16760331,trail:16765286,hat:"crown",back:"cape"},{id:"bot-pirate",name:"BOT PIRATE",tier:"RARO",unlockWave:1,body:16040607,shirt:12131356,pants:1976635,shoes:988970,trail:16735866,hat:"pirate",back:"katana"},{id:"bot-samurai",name:"BOT SAMURAI",tier:"ÉPICO",unlockWave:1,body:16765619,shirt:14427686,pants:1579035,shoes:16498468,trail:16727406,hat:"samurai",back:"katana"},{id:"bot-wizard",name:"BOT WIZARD",tier:"ÉPICO",unlockWave:1,body:14870768,shirt:7153881,pants:3868516,shoes:11032055,trail:12610559,hat:"wizard",back:"cape"},{id:"bot-yeti",name:"BOT YETI",tier:"LENDÁRIO",unlockWave:1,body:16317180,shirt:14742270,pants:3718648,shoes:165063,trail:8246268,hat:"yeti",back:null},{id:"bot-thunder",name:"BOT THUNDER",tier:"MÍTICO",unlockWave:1,body:16772565,shirt:16707722,pants:1920728,shoes:16096779,trail:3718648,hat:"halo",back:"wings"}],El=.55,qS=[76,0,79,84,79,0,81,79,69,0,72,76,81,0,76,72,65,0,69,72,77,0,72,69,67,0,71,74,79,0,74,71],$S=[36,33,29,31],bh=60/142/2;function Th(n){return 440*Math.pow(2,(n-69)/12)}class YS{constructor(){this.ctx=null,this.master=null,this.noise=null,this.muted=!1,this.started=!1,this.volume=1,this.musicOn=!1,this._musicWanted=!1,this._musicTimer=null,this._musicGain=null,this._beat=0,this._nextNote=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:El*this.volume,this.master.connect(this.ctx.destination),this.noise=this._noiseBuffer(),this.started=!0,this._ambience(),this._musicWanted&&this.setArcadeMusic(!0))}setVolume(e){const t=Number(e);if(this.volume=Number.isFinite(t)?Math.max(0,Math.min(1,t)):1,this.master&&this.ctx){const i=this.muted?0:El*this.volume;this.master.gain.setTargetAtTime(i,this.ctx.currentTime,.03)}return this.volume}setMuted(e){if(this.muted=e,this.master&&this.ctx){const t=e?0:El*this.volume;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.03)}}toggleMute(){return this.setMuted(!this.muted),this.muted}_noiseBuffer(){const e=Math.floor(this.ctx.sampleRate*2),t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;return t}_ambience(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createGain();t.gain.value=.035;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=260,i.Q.value=.7,i.connect(t).connect(this.master);for(const o of[55,82.5,110]){const a=this.ctx.createOscillator();a.type="triangle",a.frequency.value=o,a.detune.value=(Math.random()-.5)*8,a.connect(i),a.start(e)}const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.frequency.value=.06,r.gain.value=70,s.connect(r).connect(i.frequency),s.start(e)}_tone({freq:e,to:t,dur:i=.15,type:s="sine",gain:r=.2,delay:o=0,attack:a=.006}){if(!this.ctx||this.muted)return;const c=this.ctx.currentTime+o,l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(Math.max(1,e),c),t&&l.frequency.exponentialRampToValueAtTime(Math.max(1,t),c+i),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(u).connect(this.master),l.start(c),l.stop(c+i+.03)}_noise({dur:e=.2,gain:t=.2,freq:i=1200,q:s=1.2,type:r="bandpass",delay:o=0,sweepTo:a=null}){if(!this.ctx||this.muted)return;const c=this.ctx.currentTime+o,l=this.ctx.createBufferSource();l.buffer=this.noise,l.loop=!0;const u=this.ctx.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(i,c),u.Q.value=s,a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+e);const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.008),f.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u).connect(f).connect(this.master),l.start(c),l.stop(c+e+.03)}setArcadeMusic(e){this._musicWanted=!!e,this.ctx&&(e&&!this.musicOn?(this.musicOn=!0,this._musicGain||(this._musicGain=this.ctx.createGain(),this._musicGain.gain.value=.5,this._musicGain.connect(this.master)),this._beat=0,this._nextNote=this.ctx.currentTime+.06,this._musicTimer=setInterval(()=>this._scheduleMusic(),80),this._scheduleMusic()):!e&&this.musicOn&&(this.musicOn=!1,clearInterval(this._musicTimer),this._musicTimer=null))}_scheduleMusic(){if(!(!this.musicOn||!this.ctx))for(;this._nextNote<this.ctx.currentTime+.18;)this._playStep(this._beat,this._nextNote),this._nextNote+=bh,this._beat=(this._beat+1)%32}_playStep(e,t){if(this.muted)return;const i=bh*.95,s=e/8|0,r=$S[s],o=e%8,a=o%2===0?r:r+7,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.value=Th(a),l.gain.setValueAtTime(.2,t),l.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l).connect(this._musicGain),c.start(t),c.stop(t+i+.02);const u=qS[e];if(u>0){const f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type="square",f.frequency.value=Th(u),d.gain.setValueAtTime(.055,t),d.gain.exponentialRampToValueAtTime(.001,t+i*.9),f.connect(d).connect(this._musicGain),f.start(t),f.stop(t+i)}if(o%2===1&&this.noise){const f=this.ctx.createBufferSource();f.buffer=this.noise,f.loop=!0;const d=this.ctx.createBiquadFilter();d.type="highpass",d.frequency.value=6e3;const m=this.ctx.createGain();m.gain.setValueAtTime(.025,t),m.gain.exponentialRampToValueAtTime(.001,t+.03),f.connect(d).connect(m).connect(this._musicGain),f.start(t),f.stop(t+.05)}}jump(){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(300,e),t.frequency.exponentialRampToValueAtTime(640,e+.09),t.frequency.setValueAtTime(420,e+.11),t.frequency.exponentialRampToValueAtTime(880,e+.24),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.16,e+.012),i.gain.exponentialRampToValueAtTime(1e-4,e+.26),t.connect(i).connect(this.master),t.start(e),t.stop(e+.3),this._noise({dur:.09,gain:.05,freq:2400,q:.8})}dash(){this._noise({dur:.22,gain:.2,freq:2200,sweepTo:260,type:"bandpass",q:.9}),this._tone({freq:220,to:70,dur:.16,type:"sawtooth",gain:.12}),this._tone({freq:150,to:45,dur:.2,type:"sine",gain:.22}),this._noise({dur:.3,gain:.14,freq:500,sweepTo:120,type:"lowpass",q:.7,delay:.02})}dashReady(){this._tone({freq:880,to:1180,dur:.055,type:"sine",gain:.06})}bounce(e=1){this._tone({freq:240,to:720,dur:.16,type:"sine",gain:.14*e}),this._tone({freq:480,to:1180,dur:.1,type:"triangle",gain:.07*e,delay:.02}),this._noise({dur:.16,gain:.09*e,freq:700,sweepTo:2600,q:.9})}land(){this._tone({freq:130,to:55,dur:.09,type:"sine",gain:.12}),this._noise({dur:.07,gain:.06,freq:700,q:1.4})}bump(e=1){this._tone({freq:105,to:42,dur:.14,type:"square",gain:.1*e}),this._noise({dur:.11,gain:.08*e,freq:520,q:1.1})}spike(){this._tone({freq:170,to:46,dur:.3,type:"sawtooth",gain:.2}),this._tone({freq:94,to:38,dur:.36,type:"square",gain:.1,delay:.02}),this._noise({dur:.24,gain:.16,freq:1500,sweepTo:170,q:1.1})}breakBlock(e=1){this._noise({dur:.24,gain:.24*e,freq:1700,sweepTo:220,type:"bandpass",q:.8}),this._tone({freq:190,to:58,dur:.2,type:"square",gain:.1*e})}comboBreak(e=1){this.breakBlock();const t=520+Math.min(e,8)*90;this._tone({freq:t,to:t*1.28,dur:.13,type:"triangle",gain:.11})}eliminate(e=1){this._tone({freq:420,to:65,dur:.55,type:"sawtooth",gain:.16*e}),this._noise({dur:.5,gain:.14*e,freq:900,sweepTo:110,q:.8})}laser(){this._noise({dur:.24,gain:.22,freq:2600,sweepTo:500,type:"highpass",q:.7}),this._tone({freq:940,to:120,dur:.2,type:"square",gain:.08})}wave(){this._tone({freq:660,dur:.1,type:"triangle",gain:.16,delay:0}),this._tone({freq:880,dur:.14,type:"triangle",gain:.16,delay:.12}),this._noise({dur:.16,gain:.05,freq:3e3,q:1.2,delay:.02})}victory(){[523.25,659.25,783.99,1046.5].forEach((t,i)=>{this._tone({freq:t,dur:.34,type:"triangle",gain:.2,delay:i*.13}),this._tone({freq:t/2,dur:.34,type:"sine",gain:.08,delay:i*.13})}),this._noise({dur:.7,gain:.06,freq:4200,q:.6,delay:.1})}ui(){this._tone({freq:720,to:980,dur:.06,type:"triangle",gain:.1})}}const Ot=new YS;function jS(n){const e=new Uint8Array(n.length*4);n.forEach((i,s)=>{const r=Math.round(i*255);e[s*4]=r,e[s*4+1]=r,e[s*4+2]=r,e[s*4+3]=255});const t=new Fp(e,n.length,1,Nn);return t.minFilter=Tn,t.magFilter=Tn,t.generateMipmaps=!1,t.needsUpdate=!0,t}const KS=jS([.32,.68,.9]),JS=new vt({color:725024,side:mn});function Sn(n,e=.05,t={}){const i=new le(n);return new H_({color:i,gradientMap:KS,emissive:i.clone().multiplyScalar(e),...t})}function on(n,e=1.04){const t=new ge(n.geometry,JS);return t.scale.setScalar(e),t.castShadow=!1,t.receiveShadow=!1,n.add(t),n}function ic(n,e=30){return new gc(n.map(([t,i])=>new ue(t,i)),e)}function ms(n,e,t=18,i=8){const s=new Gp(n.map(([r,o,a])=>new L(r,o,a)));return new wf(s,t,e,i,!1)}const it={steel:Sn(14081768,.045),dark:Sn(1712176,.02),leather:Sn(8013362,.06),crest:Sn(13840196,.07),sole:Sn(16317180,.05),brow:Sn(1316895,0),eyeWhite:Sn(16777215,.14),eyeDark:new vt({color:725024}),glint:new vt({color:15397371}),glint2:new vt({color:15397371,transparent:!0,opacity:.55}),blush:new vt({color:16744360,transparent:!0,opacity:.5,depthWrite:!1}),glass:new Gt({color:14677247,transparent:!0,opacity:.22,roughness:.16,metalness:.04,depthWrite:!1}),visorGlass:new Gt({color:3790335,emissive:3790335,emissiveIntensity:.22,transparent:!0,opacity:.3,roughness:.18,metalness:.05,depthWrite:!1,side:dn}),visor:new vt({color:3073791}),neon:new vt({color:new le(3790335).multiplyScalar(1.1)}),spark:new vt({color:new le(12577279).multiplyScalar(1.1)})},ZS=[1.08,.96,1.02],QS=.335,Rn=-.3,ur={eye:new ct(.072,18,14),iris:new ct(.04,14,12),pupil:new ct(.021,10,8),glint:new ct(.018,8,6),glint2:new ct(.01,8,6),shadow:new _c(.6,32)},yn={head:new ct(QS,30,24),torso:ic([[0,-.36],[.18,-.355],[.29,-.31],[.35,-.21],[.375,-.08],[.362,.04],[.325,.14],[.275,.22],[.225,.28],[.13,.325],[0,.34]],32),shorts:ic([[0,-.367],[.19,-.362],[.3,-.317],[.36,-.217],[.385,-.085],[.382,-.03],[.374,-.012]],32),hem:new Ut(.376,.02,8,36),belt:new Ut(.368,.028,8,28),brow:new At(.16,.038,.03),mouth:new Ut(.056,.013,8,18,Math.PI*.78),cheek:new ct(.045,12,10),arm:new si(.085,.18,6,14),cuff:new Ut(.09,.026,8,20),glove:new si(.09,.08,6,14).rotateX(Math.PI/2),leg:new si(.095,.1,6,14),shoe:new si(.085,.12,6,16).rotateX(Math.PI/2),sole:new si(.085,.14,6,16).rotateX(Math.PI/2),star:new yc(.055,0)};function be(n,e,t=0,i=0,s=0){const r=new ge(n,e);return r.position.set(t,i,s),r}const Ft=Sn(16762939,.1,{side:dn}),eb=new Gt({color:3073791,emissive:3073791,emissiveIntensity:.45,metalness:.2,roughness:.3,flatShading:!0}),ye={capDome:new ct(.39,30,16,0,Math.PI*2,0,Math.PI*.3),capRim:new Ut(.315,.02,8,36),capBrim:new Lt(.3,.345,.035,24,1,!1,Math.PI*.5,Math.PI),capBrimEdge:new Ut(.33,.022,8,24,Math.PI),button:new ct(.045,12,10),hood:new ct(.39,30,16,0,Math.PI*2,0,.99),band:new ct(.395,30,5,0,Math.PI*2,.99,.19),plate:new At(.17,.065,.035),knot:new ct(.062,12,10),tail:ms([[0,0,0],[.05,-.13,.08],[.11,-.27,.12],[.14,-.4,.11]],.036,14,8),visorGlass:new Lt(.385,.375,.225,26,1,!0,Math.PI-.95,1.9),visorTrim:new Lt(.392,.388,.024,26,1,!0,Math.PI-.95,1.9),earPod:new Lt(.06,.06,.055,16),antenna:new Lt(.016,.02,.26,8),antennaBase:new ct(.045,10,8),tip:new ct(.038,12,10),helmDome:new ct(.4,32,18,0,Math.PI*2,0,Math.PI*.29),helmSkirt:new ct(.4,32,14,Math.PI*1.5+.95,Math.PI*2-1.9,Math.PI*.29,Math.PI*.34),helmRim:new Ut(.318,.024,8,40),visorPlate:new Lt(.412,.412,.16,22,1,!0,Math.PI-.9,1.8),visorLip:new At(.28,.045,.05),plume:ms([[0,.08,.08],[0,.24,.14],[0,.36,.26],[0,.33,.42],[0,.18,.52],[0,.02,.56]],.052,22,8),hilt:new ct(.06,12,10),glassBall:new ct(.43,32,22),collar:new Ut(.33,.05,10,36),horn:ms([[0,0,0],[.08,.14,-.01],[.14,.28,.03],[.14,.4,.12],[.1,.47,.2]],.055,18,10),hornBase:new ct(.078,12,10),earFin:new yr(.09,.24,10),scale:new ct(.05,10,8),bandOuter:new Lt(.335,.365,.19,32,1,!0),bandInner:new Lt(.295,.325,.19,32,1,!0),rimTop:new Ut(.315,.035,10,36),rimBottom:new Ut(.348,.032,10,36),cushion:new Ut(.36,.055,12,36),crownSpike:new yr(.075,.26,14),crownTip:new ct(.048,12,10),gem:new yc(.07,0),bandanaDome:new ct(.395,30,18,0,Math.PI*2,0,1.17),brimPirate:ic([[0,-.088],[.3,-.088],[.46,-.072],[.55,-.108],[.562,-.095],[.55,-.068],[.46,-.032],[.3,-.044],[0,-.044]],34),hatCrown:new ct(.4,30,16,0,Math.PI*2,0,Math.PI*.27),trim:new Ut(.3,.024,8,36),emblem:new ct(.07,12,10),patch:new Lt(.108,.108,.05,20),patchStrap:new Ut(.365,.012,6,36),sDome:new ct(.405,32,18,0,Math.PI*2,0,Math.PI*.29),sSkirt:new ct(.405,32,14,Math.PI*1.5+.95,Math.PI*2-1.9,Math.PI*.29,Math.PI*.36),sRim:new Ut(.322,.024,8,40),crescent:new Ut(.17,.036,8,26,Math.PI*1.3),brimWizard:ic([[0,-.055],[.32,-.055],[.46,-.04],[.55,-.085],[.562,-.072],[.55,-.045],[.46,-.004],[.32,-.018],[0,-.018]],34),wizBand:new Ut(.3,.03,8,30),wizTip:new ct(.05,12,10),furCap:new ct(.39,30,16,0,Math.PI*2,0,Math.PI*.32),tuft:new ct(.058,10,8),iceHorn:ms([[0,0,0],[.06,.14,-.01],[.1,.28,.03],[.08,.39,.1]],.05,16,8),yetiEar:new ct(.06,10,8),haloRing:new Ut(.26,.038,10,36),bolt:ms([[0,0,0],[.05,-.09,0],[-.01,-.15,0],[.04,-.25,0]],.022,10,6),saya:ms([[0,-.56,0],[.04,-.3,.02],[.08,-.06,.04],[.11,.18,.05],[.13,.4,.05]],.038,20,10),tsuba:new Lt(.078,.078,.03,18),tsuka:new si(.034,.2,5,10),pommel:new ct(.042,10,8),pack:new At(.28,.34,.12),tank:new si(.095,.26,6,14),nozzle:new yr(.075,.14,14),jetGlow:new ct(.07,12,10),shieldFace:new Lt(.34,.34,.055,30),shieldRim:new Ut(.34,.042,8,32),shieldBoss:new ct(.11,14,10),feather:new si(.05,.4,5,10),wingJoint:new ct(.07,12,10),cape:new Lt(.3,.6,.95,22,1,!0,-.85,1.7),capeCollar:ms([[-.32,.97,.02],[-.22,1.01,.2],[0,1.035,.29],[.22,1.01,.2],[.32,.97,.02]],.05,18,8)};ye.wizSegs=(()=>{const n=[],i=new L(0,-.03,0);for(let s=0;s<6;s++){const r=s/6,o=(s+1)/6,a=.3-.275*r,c=.3-.275*o,l=.115*s,u=new L(0,Math.cos(l),Math.sin(l)),f=new Lt(c,a,.13+.012,22,1,!1),d=i.clone().addScaledVector(u,.13/2);n.push({geo:f,pos:d,rx:l}),i.addScaledVector(u,.13)}return n.push({tip:!0,pos:i.clone()}),n})();function tb(){const n=new tt,e=new tt;e.position.y=-.05,e.add(new ge(ye.bandOuter,Ft)),e.add(new ge(ye.bandInner,Ft));const t=new ge(ye.rimTop,Ft);t.position.y=.095,t.rotation.x=Math.PI/2,e.add(t);const i=new ge(ye.rimBottom,Ft);i.position.y=-.095,i.rotation.x=Math.PI/2,e.add(i),n.add(e);const s=new ge(ye.cushion,Ft);s.position.y=-.15,s.rotation.x=Math.PI/2,n.add(s);for(let o=0;o<8;o++){const a=o/8*Math.PI*2,c=new ge(ye.crownSpike,Ft);c.position.set(Math.sin(a)*.3,.17,Math.cos(a)*.3),c.rotation.y=a,n.add(c);const l=new ge(ye.crownTip,Ft);l.position.set(Math.sin(a)*.3,.31,Math.cos(a)*.3),n.add(l)}const r=[[0,-.352,1,.55],[0,.352,1,.55],[-.352,0,.55,1],[.352,0,.55,1]];for(const[o,a,c,l]of r){const u=new ge(ye.gem,eb);u.position.set(o,-.05,a),u.scale.set(c,1,l),n.add(u)}return n}function nb(n){const e=new tt,t=be(ye.capDome,n.shirt,0,Rn,0);on(t,1.04),e.add(t);const i=be(ye.capRim,n.shoes,0,-.071,0);i.rotation.x=Math.PI/2,e.add(i);const s=new tt;s.position.set(0,-.082,0),s.rotation.x=-.14;const r=new ge(ye.capBrim,n.shoes);r.position.y=-.018,s.add(r);const o=new ge(ye.capBrimEdge,n.shoes);return o.position.y=-.034,o.rotation.x=-Math.PI/2,s.add(o),e.add(s),e.add(be(ye.button,n.shoes,0,.092,0)),e}function ib(n){const e=new tt,t=be(ye.hood,n.shirt,0,Rn,0);on(t,1.035),e.add(t),e.add(be(ye.band,n.shoes,0,Rn,0)),e.add(be(ye.plate,it.steel,0,-.118,-.362)),e.add(be(ye.knot,n.shoes,0,-.118,.345));for(const i of[-1,1]){const s=be(ye.tail,n.shoes,i*.035,-.125,.33);s.scale.x=i,e.add(s)}return e}function sb(){const n=new tt,e=be(ye.band,it.dark,0,Rn,0);n.add(e),n.add(be(ye.visorGlass,it.visorGlass,0,-.255,0)),n.add(be(ye.visorTrim,it.visor,0,-.15,0)),n.add(be(ye.visorTrim,it.visor,0,-.36,0));for(const i of[-1,1]){const s=be(ye.earPod,it.dark,i*.37,Rn,.02);s.rotation.z=Math.PI/2,n.add(s),n.add(be(ye.tip,it.neon,i*.402,Rn,.02))}n.add(be(ye.antennaBase,it.steel,.2,0,0));const t=be(ye.antenna,it.steel,.24,.13,0);return t.rotation.z=-.3,n.add(t),n.add(be(ye.tip,it.neon,.28,.255,0)),n}function rb(){const n=new tt,e=be(ye.helmDome,it.steel,0,Rn,0);on(e,1.035),n.add(e),n.add(be(ye.helmSkirt,it.steel,0,Rn,0));const t=be(ye.helmRim,it.steel,0,-.055,0);t.rotation.x=Math.PI/2,n.add(t);const i=be(ye.helmRim,Ft,0,-.058,0);i.rotation.x=Math.PI/2,i.scale.set(1.05,1.05,.55),i.position.y=-.058,n.add(i);const s=new tt;s.position.set(0,Rn,0),s.rotation.x=1.05;const r=new ge(ye.visorPlate,it.steel);r.position.set(0,.02,0),s.add(r);const o=new ge(ye.visorLip,Ft);o.position.set(0,-.075,-.4),s.add(o),n.add(s);for(const a of[-1,1])n.add(be(ye.tip,Ft,a*.335,-.09,-.17));return n.add(be(ye.hilt,it.crest,0,.07,.06)),n.add(be(ye.plume,it.crest,0,.04,0)),n}function ob(n){const e=new tt;e.add(be(ye.glassBall,it.glass,0,Rn,0));const t=be(ye.collar,it.steel,0,-.55,0);t.rotation.x=Math.PI/2,e.add(t);for(const s of[-1,1])e.add(be(ye.tip,it.neon,s*.415,-.2,0));const i=be(ye.antenna,n.shoes,.25,.12,-.1);return i.rotation.z=-.35,e.add(i),e.add(be(ye.tip,n.shoes,.3,.25,-.1)),e}function ab(n){const e=new tt;for(const t of[-1,1]){const i=be(ye.horn,n.shoes,t*.17,-.02,-.01);i.scale.x=t,e.add(i),e.add(be(ye.hornBase,n.shoes,t*.17,-.025,-.01));const s=be(ye.earFin,n.shirt,t*.345,-.03,.03);s.rotation.z=-t*1,s.scale.set(.55,1,1),e.add(s)}for(let t=-2;t<=2;t++){const i=t*.42,s=be(ye.scale,Ft,Math.sin(i)*.3,-.098,-Math.cos(i)*.283);s.rotation.y=i,s.scale.set(1,.72,.5),e.add(s)}return e}function cb(n){const e=new tt,t=be(ye.bandanaDome,n.shirt,0,Rn,0);on(t,1.03),e.add(t),e.add(be(ye.knot,n.shirt,0,-.13,.36));for(const l of[-1,1]){const u=be(ye.tail,n.shirt,l*.035,-.135,.35);u.scale.x=l,u.scale.setScalar(1.15),e.add(u)}const i=new tt;i.position.y=-.085;const s=new ge(ye.brimPirate,it.leather);on(s,1.02),i.add(s);const r=new ge(ye.hatCrown,it.leather);r.position.y=-.09,i.add(r);const o=new ge(ye.trim,Ft);o.position.y=-.125,o.rotation.x=Math.PI/2,i.add(o);const a=new ge(ye.emblem,Ft);a.position.set(0,-.1,-.305),a.scale.set(1.4,1.4,.5),i.add(a),e.add(i);const c=be(ye.patch,it.dark,.125,-.26,-.36);return c.rotation.x=Math.PI/2,e.add(c),e}function lb(){const n=new tt,e=be(ye.sDome,it.steel,0,Rn,0);on(e,1.035),n.add(e),n.add(be(ye.sSkirt,it.steel,0,Rn,0));const t=be(ye.sRim,it.steel,0,-.05,0);t.rotation.x=Math.PI/2,n.add(t);const i=be(ye.sRim,it.crest,0,-.052,0);i.rotation.x=Math.PI/2,i.scale.set(1.045,1.045,.6),n.add(i);const s=be(ye.crescent,Ft,0,0,-.265);return s.rotation.z=Math.PI*.85,n.add(s),n.add(be(ye.emblem,Ft,0,0,-.29)),n}function ub(n){const e=new tt,t=be(ye.brimWizard,n.shirt,0,-.055,0);on(t,1.02),e.add(t);const i=be(ye.wizBand,Ft,0,-.028,0);i.rotation.x=Math.PI/2,e.add(i);for(const s of ye.wizSegs){if(s.tip){e.add(be(ye.wizTip,Ft,s.pos.x,s.pos.y+.02,s.pos.z));continue}const r=new ge(s.geo,n.shirt);r.position.copy(s.pos),r.rotation.x=s.rx,e.add(r)}return e}function fb(n){const e=new tt,t=be(ye.furCap,n.skin,0,Rn,0);on(t,1.03),e.add(t);for(let i=0;i<9;i++){const s=i/9*Math.PI*2,r=be(ye.tuft,n.skin,Math.sin(s)*.325,-.092-i%2*.02,Math.cos(s)*.31);r.scale.set(1,.85,1),e.add(r)}for(const i of[-1,1]){const s=be(ye.iceHorn,n.pants,i*.19,-.03,-.01);s.scale.x=i,e.add(s);const r=be(ye.yetiEar,n.skin,i*.335,-.08,0);r.scale.set(1,1,.5),e.add(r)}return e}function db(){const n=new tt,e=new tt;e.position.y=.18,e.rotation.x=-.28,n.add(e);const t=new ge(ye.haloRing,Ft);t.rotation.x=Math.PI/2,e.add(t);for(let i=0;i<3;i++){const s=i/3*Math.PI*2,r=new ge(ye.gem,Ft);r.position.set(Math.cos(s)*.26,0,Math.sin(s)*.26),e.add(r)}for(const i of[-1,1]){const s=be(ye.bolt,it.spark,i*.26,.18,0);s.scale.x=i,n.add(s)}return n}function hb(){const n=new tt;n.position.set(.1,.78,.36),n.rotation.z=.5;const e=new ge(ye.saya,it.dark);n.add(e),n.add(be(ye.pommel,Ft,.005,-.555,0));const t=be(ye.tsuba,Ft,.132,.415,.05);t.rotation.z=-.12,n.add(t);const i=be(ye.tsuka,it.crest,.148,.565,.056);return i.rotation.z=-.12,n.add(i),n.add(be(ye.pommel,Ft,.163,.69,.06)),n}function pb(){const n=new tt;n.position.set(0,.78,.38);const e=new ge(ye.pack,it.dark);on(e,1.05),n.add(e);for(const t of[-1,1]){const i=be(ye.tank,it.steel,t*.185,.01,.04);n.add(i);const s=be(ye.nozzle,it.dark,t*.185,-.2,.04);s.rotation.x=Math.PI,n.add(s),n.add(be(ye.jetGlow,it.neon,t*.185,-.285,.04)),n.add(be(ye.tip,it.neon,t*.07,.11,.065))}return n}function mb(n){const e=new tt;e.position.set(-.28,.82,.25),e.rotation.y=.4;const t=be(ye.shieldFace,n.shirt,0,0,0);return t.rotation.x=Math.PI/2,on(t,1.03),e.add(t),e.add(be(ye.shieldRim,it.steel,0,0,.035)),e.add(be(ye.shieldBoss,it.steel,0,0,.065)),e.add(be(ye.pommel,Ft,0,0,.115)),e}function gb(n){const e=new tt;for(const t of[-1,1]){const i=new tt;i.position.set(t*.16,.88,.33),i.add(be(ye.wingJoint,it.dark,0,0,0));const s=[1,1.22,1.34,1.1];for(let r=0;r<4;r++){const o=.32+r*.36,a=be(ye.feather,n.shoes,0,0,0);a.scale.set(1,s[r],.45);const c=.25*s[r];a.position.set(t*Math.sin(o)*c,Math.cos(o)*c,.02+r*.02),a.rotation.z=-t*o,i.add(a)}e.add(i)}return e}function _b(n){const e=new tt,t=new ge(ye.cape,n.cape);t.position.set(0,.56,.05),e.add(t);const i=new ge(ye.capeCollar,Ft);return e.add(i),e}function vb(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,3,128/2,128/2,128/2);i.addColorStop(0,"rgba(0, 0, 0, 0.92)"),i.addColorStop(.52,"rgba(0, 0, 0, 0.5)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128);const s=new ns(e);return s.colorSpace=Zt,s}const xb=vb(),yb=new vt({color:new le(16765286).multiplyScalar(1.05)});function st(n,e,t){return n+(e-n)*t}function im(n,e=!1){const t=new tt,i=e?1.15:1,s=Sn(n,.06*i),r=Sn(n,.045*i),o=Sn(n,.025*i),a=Sn(n,.06*i),c=Sn(n,.05*i),l=Sn(n,.03*i,{side:dn}),u=Sn(3073791,.35),f={skin:s,shirt:r,pants:o,shoes:a,cape:l},d=new tt;t.add(d);const m=new ge(yn.torso,r);m.position.y=.7,m.castShadow=e,on(m,1.028),d.add(m);const _=new tt;_.position.y=.7;const x=new ge(yn.shorts,o);on(x,1.022),_.add(x);const g=new ge(yn.hem,o);g.position.y=-.02,g.rotation.x=Math.PI/2,_.add(g),d.add(_);const p=new le(n).multiplyScalar(1.05),M=p.clone().multiplyScalar(.4),S=new vt({color:p.clone()}),y=new ge(yn.belt,S);y.position.y=.75,y.rotation.x=Math.PI/2,d.add(y);const A=new ge(yn.head,s);A.position.y=1.04,A.scale.set(...ZS),A.castShadow=e,on(A,1.035),d.add(A);const b=new tt;for(const Q of[-1,1]){const Me=Q*.125,Te=1.08,j=be(ur.eye,it.eyeWhite,Me,Te,-.298);j.scale.set(1.36,1.48,.62),b.add(j);const re=be(ur.iris,u,Me,Te-.004,-.334);re.scale.set(1.28,1.28,.62),b.add(re);const pe=be(ur.pupil,it.eyeDark,Me,Te-.006,-.352);pe.scale.set(1.25,1.25,.5),b.add(pe),b.add(be(ur.glint,it.glint,Me+.022,Te+.028,-.366)),b.add(be(ur.glint2,it.glint2,Me-.022,Te-.03,-.364));const ie=be(yn.brow,it.brow,Q*.13,1.242,-.268);ie.rotation.z=-Q*.26,ie.rotation.x=-.34,b.add(ie)}d.add(b);const w=be(yn.mouth,it.brow,0,.952,-.327);w.rotation.z=Math.PI*1.125,d.add(w);for(const Q of[-1,1]){const Me=be(yn.cheek,it.blush,Q*.215,.975,-.272);Me.rotation.y=Q*.5,Me.scale.set(1.25,.85,.42),d.add(Me)}const P=new tt,h=new tt;for(const[Q,Me]of[[P,-1],[h,1]]){Q.position.set(Me*.315,.92,0),Q.rotation.z=Me*.16;const Te=be(yn.arm,r,0,-.14,0);Te.castShadow=e,on(Te,1.06),Q.add(Te);const j=be(yn.cuff,it.sole,0,-.305,0);j.rotation.x=Math.PI/2,Q.add(j);const re=be(yn.glove,c,0,-.385,-.02);re.scale.set(1.12,1,1),re.castShadow=e,on(re,1.06),Q.add(re),t.add(Q)}const v=new tt,C=new tt;for(const[Q,Me]of[[v,-1],[C,1]]){Q.position.set(Me*.155,.32,0);const Te=be(yn.leg,o,0,-.11,0);Te.castShadow=e,on(Te,1.05),Q.add(Te);const j=be(yn.shoe,a,0,-.235,-.075);j.scale.set(1.12,.95,1),on(j,1.045),Q.add(j);const re=be(yn.sole,it.sole,0,-.292,-.075);re.scale.set(1.16,.34,1.02),Q.add(re),t.add(Q)}const O=new tt;for(let Q=0;Q<3;Q++){const Me=new ge(yn.star,yb),Te=Q/3*Math.PI*2;Me.position.set(Math.cos(Te)*.23,0,Math.sin(Te)*.23),O.add(Me)}O.position.y=1.52,O.visible=!1,t.add(O);const N=new tt;N.position.y=1.34;const H={cap:nb(f),ninja:ib(f),visor:sb(),knight:rb(),astro:ob(f),horns:ab(f),crown:tb(),pirate:cb(f),samurai:lb(),wizard:ub(f),yeti:fb(f),halo:db()};for(const Q of Object.values(H))Q.visible=!1,N.add(Q);d.add(N);const q={katana:hb(),jetpack:pb(),shield:mb(f),wings:gb(f),cape:_b(f)};for(const Q of Object.values(q))Q.visible=!1,d.add(Q);const W=new vt({map:xb,color:0,transparent:!0,opacity:.6,depthWrite:!1}),K=new ge(ur.shadow,W);K.rotation.x=-Math.PI/2,K.position.y=.02,K.renderOrder=2;let G=null,ae=null;e&&(ae=new vt({color:3073791,transparent:!0,opacity:.7,depthWrite:!1}),G=new ge(new Ut(.52,.024,8,40),ae),G.rotation.x=-Math.PI/2,G.position.y=.03,G.renderOrder=3,G.visible=!1);const he={group:t,upper:d,body:m,head:A,skinMat:s,shirtMat:r,pantsMat:o,shoesMat:a,gloveMat:c,capeMat:l,irisMat:u,bodyMat:r,beltMat:S,beltReadyColor:p,beltCooldownColor:M,beltReady:!0,armL:P,armR:h,legL:v,legR:C,eyes:b,stars:O,hatGroup:N,hats:H,backs:q,crownMesh:H.crown,shadow:K,shadowMat:W,dashRing:G,dashRingMat:ae,phase:Math.random()*Math.PI*2,isPlayer:e,skinId:null,wasGrounded:!0,landTimer:0};return sm(he,0,{speed:0,grounded:!0,vy:0,dashing:!1,alive:!0,t:0}),he}function sm(n,e,t){const{speed:i=0,grounded:s=!0,vy:r=0,dashing:o=!1,stunned:a=!1,alive:c=!0,dashReady:l=!0,celebrating:u=!1,t:f=0}=t,d=Math.min(1,i/7.6);if(n.beltReady=l&&c,n.beltMat.color.copy(n.beltReady?n.beltReadyColor:n.beltCooldownColor),n.dashRing){const A=l&&c;if(n.dashRing.visible=A,A){const b=Math.sin(f*6+n.phase);n.dashRing.scale.setScalar(1+b*.07),n.dashRingMat.opacity=.55+b*.22}}if(n.stars.visible=c&&a,n.stars.visible&&(n.stars.rotation.y+=e*10,n.stars.position.y=1.52+Math.sin(f*14)*.04),n.emoteSprite&&n.emoteSprite.visible){const A=f-(n.emoteStart||0);if(A>=2.2||A<0)n.emoteSprite.visible=!1;else{const b=A<.18?.55+A/.18*.55:1.1-Math.min(.1,(A-.18)*.55);n.emoteSprite.scale.set(1.15*b,.575*b,1),n.emoteSprite.position.y=2.45+Math.sin(A*6)*.03,n.emoteSprite.material.opacity=A>1.7?Math.max(0,(2.2-A)/.5):1}}n.crownMesh.visible&&(n.hatGroup.rotation.y+=e*.9,n.hatGroup.position.y=1.34+Math.sin(f*3.5)*.025),s&&!n.wasGrounded&&(n.landTimer=.18),n.wasGrounded=s;let m=1,_=1;if(c&&!s&&r>2)m=.86,_=1.22;else if(c&&n.landTimer>0){n.landTimer=Math.max(0,n.landTimer-e);const A=n.landTimer/.18;m=1+.24*A,_=1-.24*A}const x=1-Math.exp(-16*e);if(n.upper.scale.x=st(n.upper.scale.x,m,x),n.upper.scale.y=st(n.upper.scale.y,_,x),n.upper.scale.z=n.upper.scale.x,!c){const A=1-Math.exp(-6*e);n.upper.rotation.x=st(n.upper.rotation.x,1.15,A),n.armL.rotation.x=st(n.armL.rotation.x,-2.5,A),n.armR.rotation.x=st(n.armR.rotation.x,-2.5,A),n.legL.rotation.x=st(n.legL.rotation.x,.55,A),n.legR.rotation.x=st(n.legR.rotation.x,-.55,A),n.upper.position.y=st(n.upper.position.y,0,A),n.upper.position.z=st(n.upper.position.z,0,A),n.eyes.rotation.x=st(n.eyes.rotation.x,.4,A);return}n.phase+=e*(2.4+i*1.35);const g=Math.sin(n.phase),p=1-Math.exp(-14*e);if(u){const A=f*6.6,b=Math.abs(Math.sin(A)),P=.5+.5*Math.sin(f*5.2),h=1-P,v=1-Math.exp(-16*e);n.group.position.y+=b*.3,n.group.rotation.y+=e*.85,n.armL.rotation.x=st(n.armL.rotation.x,-.85-P*1.95,v),n.armR.rotation.x=st(n.armR.rotation.x,-.85-h*1.95,v),n.armL.rotation.z=st(n.armL.rotation.z,-(.16+P*.5),v),n.armR.rotation.z=st(n.armR.rotation.z,.16+h*.5,v),n.legL.rotation.x=st(n.legL.rotation.x,Math.sin(A)*.26,v),n.legR.rotation.x=st(n.legR.rotation.x,-Math.sin(A)*.26,v),n.eyes.rotation.x=st(n.eyes.rotation.x,-.05,v);const C=1+(b-.5)*.1,O=1-(b-.5)*.055;n.upper.scale.x=st(n.upper.scale.x,O,v),n.upper.scale.y=st(n.upper.scale.y,C,v),n.upper.scale.z=n.upper.scale.x,n.upper.rotation.x=st(n.upper.rotation.x,-.06+Math.sin(f*3.3)*.05,v),n.upper.position.y=st(n.upper.position.y,0,v),n.upper.position.z=st(n.upper.position.z,0,v),n.landTimer=0,n.wasGrounded=!0;return}let M=0,S=Math.sin(f*2.1+n.phase*.5)*.012,y=0;if(a)M=.42+Math.sin(f*20)*.18,n.armL.rotation.x=st(n.armL.rotation.x,-2.4,p),n.armR.rotation.x=st(n.armR.rotation.x,-2.4,p),n.legL.rotation.x=st(n.legL.rotation.x,-.5,p),n.legR.rotation.x=st(n.legR.rotation.x,.5,p),n.eyes.rotation.x=st(n.eyes.rotation.x,.15,p);else if(o)M=-1.38,n.armL.rotation.x=st(n.armL.rotation.x,-1.55,p),n.armR.rotation.x=st(n.armR.rotation.x,-1.55,p),n.legL.rotation.x=st(n.legL.rotation.x,.95,p),n.legR.rotation.x=st(n.legR.rotation.x,.8,p),n.eyes.rotation.x=st(n.eyes.rotation.x,-.2,p),S=-.34,y=-.3;else if(s){const A=.95*d;n.legL.rotation.x=st(n.legL.rotation.x,g*A,1-Math.exp(-18*e)),n.legR.rotation.x=st(n.legR.rotation.x,-g*A,1-Math.exp(-18*e)),n.armL.rotation.x=st(n.armL.rotation.x,-g*A*.85,1-Math.exp(-18*e)),n.armR.rotation.x=st(n.armR.rotation.x,g*A*.85,1-Math.exp(-18*e)),n.eyes.rotation.x=st(n.eyes.rotation.x,0,p),M=-d*.12,S+=Math.abs(g)*.035*d}else{const A=Math.max(-1,Math.min(1,r/11));M=-.12,n.armL.rotation.x=st(n.armL.rotation.x,2.15+A*.2,p),n.armR.rotation.x=st(n.armR.rotation.x,2.15+A*.2,p),n.legL.rotation.x=st(n.legL.rotation.x,-.62-A*.18,p),n.legR.rotation.x=st(n.legR.rotation.x,.38+A*.18,p),n.eyes.rotation.x=st(n.eyes.rotation.x,-.1,p)}n.upper.rotation.x=st(n.upper.rotation.x,M,p),n.upper.position.y=st(n.upper.position.y,S,1-Math.exp(-18*e)),n.upper.position.z=st(n.upper.position.z,y,1-Math.exp(-14*e)),n.eyes.rotation.x=n.upper.rotation.x*.7}const wl=new le,Cl=.14,Mb=new le(9078448);function Sb(n,e){e.setHex(n);const t=.2126*e.r+.7152*e.g+.0722*e.b;return t<Cl&&e.lerp(Mb,(Cl-t)/Cl),e}function Tc(n,e){if(!n||!e)return;n.skinId=e.id||null;const t=n.isPlayer?1.15:1;Sb(e.body,wl),n.skinMat.color.copy(wl),n.skinMat.emissive.copy(wl).multiplyScalar(.06*t),n.shirtMat.color.setHex(e.shirt),n.shirtMat.emissive.setHex(e.shirt).multiplyScalar(.045*t),n.pantsMat.color.setHex(e.pants),n.pantsMat.emissive.setHex(e.pants).multiplyScalar(.025*t),n.capeMat.color.setHex(e.pants),n.capeMat.emissive.setHex(e.pants).multiplyScalar(.03*t),n.shoesMat.color.setHex(e.shoes),n.shoesMat.emissive.setHex(e.shoes).multiplyScalar(.06*t),n.gloveMat.color.setHex(e.shoes),n.gloveMat.emissive.setHex(e.shoes).multiplyScalar(.05*t);const i=e.trail??e.shoes;n.beltReadyColor.setHex(i).multiplyScalar(1.05),n.beltCooldownColor.setHex(i).multiplyScalar(1.05*.4),n.beltMat.color.copy(n.beltReady?n.beltReadyColor:n.beltCooldownColor),n.irisMat.color.setHex(i),n.irisMat.emissive.setHex(i).multiplyScalar(.35);for(const[r,o]of Object.entries(n.hats))o.visible=e.hat===r;for(const[r,o]of Object.entries(n.backs))o.visible=e.back===r;const s=n.backs.jetpack;s&&(e.hat==="astro"?s.position.set(0,.52,.38):s.position.set(0,.78,.38))}const Al=n=>{const e=Math.max(0,n);return Math.min(1,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14))},Rl=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055;function bb(n){const e=new bn(32,n,.1,30);return e.position.set(.38,1.34,-5.05),e.lookAt(0,1.03,0),e.updateMatrixWorld(!0),e.updateProjectionMatrix(),e}function Tb(n,e){const t={};if(!n||!Array.isArray(e)||e.length===0)return t;const i=256,s=320,r=new Np,o=.14,a=bb(i/s),c=new Kp(16777215,2568781,.95),l=new Ia(16774374,1.75);l.position.set(2.2,4.8,-3.8);const u=new Ia(9427199,.65);u.position.set(-3.6,2,-2.4);const f=new Ia(16765286,1);f.position.set(-1.4,3.2,4.2),r.add(c,l,u,f);const d=im(16777215,!1);d.shadow.visible=!1,d.dashRing&&(d.dashRing.visible=!1),d.stars.visible=!1,d.group.position.set(0,0,0),d.group.rotation.y=o,r.add(d.group);let m=null;const _=new Uint8Array(i*s*4),x=document.createElement("canvas");x.width=i,x.height=s;const g=x.getContext("2d"),p=g?g.createImageData(i,s):null,M=n.getRenderTarget(),S=n.getClearColor(new le),y=n.getClearAlpha();try{m=new jn(i,s,{minFilter:Yn,magFilter:Yn,format:Nn,type:pi,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,samples:n.capabilities&&n.capabilities.isWebGL2?4:0}),n.setClearColor(0,0);for(const A of e)if(Tc(d,A),d.upper.position.set(0,0,0),d.upper.rotation.set(0,0,0),d.upper.scale.set(1,1,1),d.armL.rotation.set(0,0,-.16),d.armR.rotation.set(0,0,.16),d.legL.rotation.set(0,0,0),d.legR.rotation.set(0,0,0),d.eyes.rotation.x=0,d.hatGroup.rotation.y=0,d.hatGroup.position.y=1.34,d.group.position.set(0,0,0),d.group.rotation.set(0,o,0),n.setRenderTarget(m),n.clear(),n.render(r,a),n.readRenderTargetPixels(m,0,0,i,s,_),g&&p){const b=p.data;for(let w=0;w<s;w++){const P=(s-1-w)*i*4,h=w*i*4;for(let v=0;v<i;v++){const C=P+v*4,O=h+v*4,N=_[C+3];if(N===0){b[O]=b[O+1]=b[O+2]=b[O+3]=0;continue}b[O]=Math.round(Rl(Al(_[C]/255*1.2))*255),b[O+1]=Math.round(Rl(Al(_[C+1]/255*1.2))*255),b[O+2]=Math.round(Rl(Al(_[C+2]/255*1.2))*255),b[O+3]=N}}g.putImageData(p,0,0),t[A.id]=x.toDataURL("image/png")}}catch{}finally{n.setRenderTarget(M),n.setClearColor(S,y),m&&m.dispose(),r.remove(d.group);for(const A of[d.skinMat,d.shirtMat,d.pantsMat,d.shoesMat,d.gloveMat,d.capeMat,d.irisMat,d.beltMat,d.shadowMat])A&&A.dispose()}return t}function rm(n,e,t=0){if(!n||!e)return;if(!n.emoteSprite){const a=document.createElement("canvas");a.width=320,a.height=160;const c=new ns(a);c.colorSpace=Zt;const l=new Qa({map:c,transparent:!0,depthWrite:!1}),u=new Eu(l);u.scale.set(1.15,.575,1),u.renderOrder=25,u.visible=!1,n.group.add(u),n.emoteSprite=u,n.emoteCanvas=a,n.emoteTex=c}const i=n.emoteCanvas.getContext("2d"),s=320,r=160,o=44;i.clearRect(0,0,s,r),i.beginPath(),i.moveTo(10+o,10),i.lineTo(s-10-o,10),i.arcTo(s-10,10,s-10,10+o,o),i.lineTo(s-10,r-10-o),i.arcTo(s-10,r-10,s-10-o,r-10,o),i.lineTo(10+o,r-10),i.arcTo(10,r-10,10,r-10-o,o),i.lineTo(10,10+o),i.arcTo(10,10,10+o,10,o),i.closePath(),i.fillStyle="rgba(6, 14, 24, 0.88)",i.fill(),i.strokeStyle="#2ee6ff",i.lineWidth=6,i.stroke(),i.font="92px serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,s/2,r/2+4),n.emoteTex.needsUpdate=!0,n.emoteSprite.visible=!0,n.emoteSprite.material.opacity=1,n.emoteStart=t}function om(n,e){const t=Math.max(.35,1-e*.11);n.shadow.scale.setScalar(t),n.shadowMat.opacity=.6*Math.max(.12,1-e*.13)}function Eb(n,e="human"){const t=document.createElement("canvas");t.width=256,t.height=72;const i=t.getContext("2d");if(e==="bot"){i.font="700 42px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",i.textAlign="center",i.textBaseline="middle",i.lineWidth=9,i.strokeStyle="rgba(8, 12, 22, 0.9)",i.strokeText(n,128,38),i.fillStyle="#ffffff",i.fillText(n,128,38);const c=new ns(t);c.colorSpace=Zt;const l=new Qa({map:c,transparent:!0,depthTest:!1}),u=new Eu(l);return u.scale.set(1.05,.28,1),u.renderOrder=20,u.position.y=1.9,u}const s=30;i.beginPath(),i.moveTo(10+s,8),i.lineTo(246-s,8),i.arcTo(246,8,246,8+s,s),i.lineTo(246,64-s),i.arcTo(246,64,246-s,64,s),i.lineTo(10+s,64),i.arcTo(10,64,10,64-s,s),i.lineTo(10,8+s),i.arcTo(10,8,10+s,8,s),i.closePath(),i.fillStyle="rgba(4, 12, 20, 0.78)",i.fill(),i.strokeStyle="rgba(46, 230, 255, 0.9)",i.lineWidth=4,i.stroke(),i.fillStyle="#dffbff",i.font="700 40px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",i.textAlign="center",i.textBaseline="middle",i.fillText(String(n||""),128,38);const r=new ns(t);r.colorSpace=Zt;const o=new Qa({map:r,transparent:!0,depthTest:!1}),a=new Eu(o);return a.scale.set(1.5,.42,1),a.renderOrder=20,a.position.y=1.95,a}function Hn(n,e=1.6){return new vt({color:new le(n).multiplyScalar(e)})}function Cn(n,e,t,i,s,r,o){const a=new ge(new At(n,e,t),o);return a.position.set(i,s,r),a}function wb(n,e,t,i,s=.02){const r=n/2,o=e/2,a=new Ef;a.moveTo(-r+i,-o),a.lineTo(r-i,-o),a.lineTo(r,-o+i),a.lineTo(r,o-i),a.lineTo(r-i,o),a.lineTo(-r+i,o),a.lineTo(-r,o-i),a.lineTo(-r,-o+i),a.closePath();const c=new xc(a,{depth:t,bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:1});return c.rotateX(-Math.PI/2),c.translate(0,-.04,0),c.computeBoundingBox(),c}function Cb(){const n=document.createElement("canvas");n.width=128,n.height=64;const e=n.getContext("2d");e.fillStyle="#ffd23f",e.fillRect(0,0,128,64),e.fillStyle="#17110a";for(let i=-64;i<192;i+=32)e.beginPath(),e.moveTo(i,0),e.lineTo(i+16,0),e.lineTo(i+48,64),e.lineTo(i+32,64),e.closePath(),e.fill();const t=new ns(n);return t.colorSpace=Zt,t.wrapS=As,t.wrapT=As,t}function Ab(n){const e=new tt;n.add(e);const t=new ge(new ct(240,32,18),new pn({side:mn,depthWrite:!1,fog:!1,uniforms:{top:{value:new le(1327320)},mid:{value:new le(8011762)},bot:{value:new le(16739275)},glow:{value:new le(16769960)},sunDir:{value:new L(.25,.12,-1).normalize()}},vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying vec3 vPos;
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 bot;
        uniform vec3 glow;
        uniform vec3 sunDir;
        void main() {
          vec3 d = normalize(vPos);
          float h = d.y;
          vec3 c = h > 0.16
            ? mix(mid, top, smoothstep(0.16, 0.78, h))
            : mix(bot, mid, smoothstep(-0.12, 0.16, h));
          // Halo quente de "sol de estádio" logo acima do horizonte.
          float s = max(dot(d, sunDir), 0.0);
          c += glow * (pow(s, 22.0) * 0.55 + pow(s, 4.0) * 0.12);
          gl_FragColor = vec4(c, 1.0);
        }`}));t.frustumCulled=!1,e.add(t);const i=new tt,s=new ct(1,10,8),r=new Gt({color:16777215,roughness:1,flatShading:!0,emissive:16765168,emissiveIntensity:.55,fog:!1});for(let k=0;k<12;k++){const ee=new tt,de=3+k%3;for(let Ke=0;Ke<de;Ke++){const _t=new ge(s,r);_t.position.set(Ke*1.5-de*.7,Ke%2*.3,(Ke%3-1)*.5),_t.scale.set(2.1-Ke*.25,.75,1.25),ee.add(_t)}const Xe=k/12*Math.PI*2+k*.37,et=66+k%4*10;ee.position.set(Math.cos(Xe)*et,20+k%5*3.6,Math.sin(Xe)*et),ee.scale.setScalar(2+k%3*.6),i.add(ee)}e.add(i);const o=bt.halfW,a=bt.halfL,c=new Gt({color:1319002,roughness:.6,metalness:.35,emissive:660032,emissiveIntensity:.35}),l=new ge(new At(o*2,bt.thickness,a*2),c);l.position.y=-.125-bt.thickness/2,l.receiveShadow=!0,e.add(l);const u=new ge(new Lt(o*1.42,1.6,7.2,4,1,!1,Math.PI/4),new Gt({color:791872,roughness:.7,metalness:.4}));u.scale.set(1,1,a/o*.98),u.position.y=-.125-bt.thickness-3.6,e.add(u);const f=5,d=8,m=o*2/f,_=a*2/d,x=-.05,g=wb(m-.08,_-.08,.08,.2,.016),p=new At(m-.02,.028,_-.02),M=[new vt({color:new le(3073791).multiplyScalar(1.05)}),new vt({color:new le(16736200).multiplyScalar(1.05)})],S=[1715334,2499966,1389178,2894482],y=[];for(let k=0;k<d;k++)for(let ee=0;ee<f;ee++){const de=-o+ee*m,Xe=-a+k*_,et=de+m/2,Ke=Xe+_/2,_t=new Gt({color:S[(k*2+ee)%S.length],roughness:.4,metalness:.32,emissive:662118,emissiveIntensity:.46}),ze=new tt;ze.position.set(et,x,Ke);const Ct=new ge(p,M[(k+ee)%2]);Ct.position.y=-.018;const Xt=new ge(g,_t);Xt.receiveShadow=!0,ze.add(Ct,Xt),e.add(ze),y.push({x1:de,x2:de+m,z1:Xe,z2:Xe+_,cx:et,cz:Ke,state:"solid",timer:0,mesh:ze,mat:_t,baseY:x,tiltDir:(k+ee)%2===0?1:-1})}const A=new ct(.075,8,6),b=Hn(3073791,1.8),w=Hn(16736200,1.8);for(let k=0;k<=f;k++)for(let ee=0;ee<=d;ee++){const de=new ge(A,(ee+k)%2===0?b:w);de.position.set(-o+k*m,.012,-a+ee*_),e.add(de)}function P(k,ee){if(k<-o||k>o||ee<-a||ee>a)return null;const de=Math.max(0,Math.min(f-1,Math.floor((k+o)/m))),Xe=Math.max(0,Math.min(d-1,Math.floor((ee+a)/_)));return y[Xe*f+de]}function h(){for(const k of y)k.state="solid",k.timer=0,k.mesh.visible=!0,k.mesh.position.y=k.baseY,k.mesh.rotation.set(0,0,0),k.mat.emissive.setHex(662118),k.mat.emissiveIntensity=.46}const v=[],C=2;for(let k=-o;k<=o;k+=C)v.push(k,.022,-a,k,.022,a);for(let k=-a;k<=a;k+=C)v.push(-o,.022,k,o,.022,k);const O=new Bt;O.setAttribute("position",new pt(v,3));const N=new ho({color:9427199,transparent:!0,opacity:.34}),H=new Pa(O,N);e.add(H);const q=[0,.03,-a,0,.03,a,-o,.03,0,o,.03,0],W=new Bt;W.setAttribute("position",new pt(q,3));const K=new Pa(W,new ho({color:new le(XS.edgeAccent).multiplyScalar(1.4),transparent:!0,opacity:.55}));e.add(K);const G=Hn(16723311,1.7),ae=Hn(5439309,1.8),he=.055;e.add(Cn(o*2+.3,.12,.28,0,he,-a,G)),e.add(Cn(o*2+.3,.12,.28,0,he,a,G)),e.add(Cn(.28,.12,a*2+.3,-o,he,0,G)),e.add(Cn(.28,.12,a*2+.3,o,he,0,G));const Q=.24,Me=he+.045;e.add(Cn(o*2-Q*2,.085,.16,0,Me,-a+Q,ae)),e.add(Cn(o*2-Q*2,.085,.16,0,Me,a-Q,ae)),e.add(Cn(.16,.085,a*2-Q*2,-o+Q,Me,0,ae)),e.add(Cn(.16,.085,a*2-Q*2,o-Q,Me,0,ae));const Te=new vt({color:new le(2854872).multiplyScalar(1.25),transparent:!0,opacity:.8});e.add(Cn(o*2,.14,.12,0,-bt.thickness+.05-.125,-a,Te)),e.add(Cn(o*2,.14,.12,0,-bt.thickness+.05-.125,a,Te)),e.add(Cn(.12,.14,a*2,-o,-bt.thickness+.05-.125,0,Te)),e.add(Cn(.12,.14,a*2,o,-bt.thickness+.05-.125,0,Te));const j=Cb();j.repeat.set(10,1);const re=j.clone();re.needsUpdate=!0,re.repeat.set(10,1);const pe=[new vt({map:j,color:16773824}),new vt({map:re,color:16773824})],ie=.36,xe=o*2-.4,Ue=-.125-ie/2-.04,Ee=new ge(new At(xe,ie,.06),pe[0]);Ee.position.set(0,Ue,a+.035),e.add(Ee);const rt=new ge(new At(xe,ie,.06),pe[1]);rt.position.set(0,Ue,-a-.035),e.add(rt);const ne=new Gt({color:857408,roughness:.6,metalness:.4});for(const k of[-1,1])for(const ee of[ie/2+.025,-ie/2-.025]){const de=new ge(new At(xe+.12,.05,.1),ne);de.position.set(0,Ue+ee,k*(a+.03)),e.add(de)}const fe=new vt({color:16719677,transparent:!0,opacity:.85,depthWrite:!1}),I=new vt({color:new le(16726586).multiplyScalar(.85),transparent:!0,opacity:.9,blending:Xn,depthWrite:!1}),Ge=[.45,1.15],oe=.055,Le=k=>k+.2,ve=new ct(.24,14,12),qe=new At(1,1,1);function Re(k,ee,de,Xe,et,Ke){const _t=new ge(qe,fe);_t.scale.set(k,ee,de),_t.position.set(Xe,et,Ke),e.add(_t);const ze=new ge(qe,I);ze.scale.set(k>de?k*.995:.02,.018,de>k?de*.995:.02),ze.position.set(Xe,et,Ke),e.add(ze)}for(const k of[-1,1])for(const ee of Ge){Re(.06,oe,Le(a*2),k*o,ee,0);for(const de of[-1,1]){const Xe=new ge(ve,I);Xe.position.set(k*o,ee,de*a),e.add(Xe)}}const R=new vt({color:new le(10476799).multiplyScalar(1.35),transparent:!0,opacity:.32,blending:Xn,depthWrite:!1,fog:!1}),T=new Gt({color:2438254,roughness:.42,metalness:.65}),V=[Hn(16736200,1.5),Hn(5439354,1.5)],Z=new At(.92,.34,.92),ce=new At(.62,.42,.62),te=new Lt(.2,.24,2.1,8),He=new Lt(.075,.075,6.4,8),we=new Ut(.34,.055,8,20),Ne=new At(.58,.3,.58),ft=new ct(.17,12,10),_e=[];for(const k of[-1,1])for(const ee of[-1,1]){const de=ee<0?0:1,Xe=V[de],et=ee<0?G:ae,Ke=k*(o+.52),_t=ee*(a+.52),ze=new tt;ze.position.set(Ke,0,_t),ze.rotation.y=Math.PI/4;const Ct=new ge(Z,T);Ct.position.y=-.06,Ct.castShadow=!0,ze.add(Ct);const Xt=new ge(ce,T);Xt.position.y=.28,ze.add(Xt);const qt=new ge(Ne,T);qt.position.y=.72,ze.add(qt);for(let $r=0;$r<3;$r++){const od=new ge(te,et);od.position.y=-1.35-$r*2.2,ze.add(od);const Bo=new ge(we,Xe);Bo.position.y=-.48-$r*2.2,Bo.rotation.x=Math.PI/2,ze.add(Bo),_e.push({ring:Bo,phase:$r*.9+k*1.1+de*2.3})}const Yt=new ge(He,Xe);Yt.position.y=-2.6,ze.add(Yt);const Ws=new ge(ft,Xe);Ws.position.y=1.08,ze.add(Ws);const Qn=new ge(qe,R);Qn.scale.set(.1,4,.1),Qn.position.y=3.1,ze.add(Qn),e.add(ze)}const Fe=new Lt(.22,4.6,22,22,1,!0),je=[new vt({color:10479871,transparent:!0,opacity:.055,blending:Xn,depthWrite:!1,side:dn,fog:!1}),new vt({color:16757744,transparent:!0,opacity:.05,blending:Xn,depthWrite:!1,side:dn,fog:!1})],Ze=[],ke=new L(0,1,0);for(const k of[-1,1])for(const ee of[-1,1]){const de=k*(o+11),Xe=ee*(a+11),et=new ge(Fe,je[ee<0?1:0]),Ke=new L(de,7.2,Xe),_t=new L(k*-1.2,.4,ee*-4.5),ze=_t.clone().sub(Ke),Ct=ze.length();ze.normalize(),et.position.copy(Ke).addScaledVector(ze,Ct*.5),et.quaternion.setFromUnitVectors(ke,ze.clone().negate()),et.scale.set(1,Ct/22,1),et.renderOrder=1,e.add(et),Ze.push({cone:et,origin:Ke.clone(),target:_t,baseQuat:et.quaternion.clone(),phase:k*.7+ee*1.3})}const dt=[],Je=120;for(let k=-Je;k<=Je;k+=8)dt.push(k,-18,-Je,k,-18,Je);for(let k=-Je;k<=Je;k+=8)dt.push(-Je,-18,k,Je,-18,k);const Et=new Bt;Et.setAttribute("position",new pt(dt,3));const F=new Pa(Et,new ho({color:3821520,transparent:!0,opacity:.28}));e.add(F);const Ce=900,J=new Float32Array(Ce*3);for(let k=0;k<Ce;k++){const ee=70+Math.random()*130,de=Math.random()*Math.PI*2,Xe=Math.acos(2*Math.random()-1);let et=Math.cos(Xe)*ee*.7+10;et<12&&(et=12+Math.random()*40),J[k*3]=Math.sin(Xe)*Math.cos(de)*ee,J[k*3+1]=et,J[k*3+2]=Math.sin(Xe)*Math.sin(de)*ee}const se=new Bt;se.setAttribute("position",new Fn(J,3));const De=new u_(se,new Bp({color:15267071,size:.6,transparent:!0,opacity:.78,depthWrite:!1,fog:!1}));e.add(De);const Pe=new tt,ot=new At(1,1,1),Nt=[16736200,3073791].map(k=>new vt({color:new le(k).multiplyScalar(1.5),transparent:!0,opacity:.48,blending:Xn,depthWrite:!1,fog:!1})),en=[];for(let k=0;k<6;k++){const ee=new ge(ot,Nt[k%2]);ee.scale.set(90+k%3*25,.16,.16),ee.position.set((k%3-1)*12,15+k*2,-38-k*4),ee.rotation.z=(k%2===0?1:-1)*(.42+k%3*.12),ee.rotation.y=(k%3-1)*.22,ee.userData.baseZ=ee.rotation.z,ee.userData.phase=k*1.37,ee.renderOrder=1,en.push(ee),Pe.add(ee)}e.add(Pe);function St(k){for(const ee of en)ee.rotation.z=ee.userData.baseZ+Math.sin(k*.45+ee.userData.phase)*.07;j.offset.x=k*.55%1,re.offset.x=-k*.55%1;for(const ee of _e){const de=.5+.5*Math.sin(k*2.6+ee.phase);ee.ring.scale.setScalar(.92+de*.16)}for(const ee of Ze){const de=Math.sin(k*.35+ee.phase)*.12,Xe=ee.target.clone();Xe.x+=ee.origin.x*de*.35,Xe.z+=ee.origin.z*de*.35;const et=Xe.sub(ee.origin).normalize();ee.cone.quaternion.setFromUnitVectors(ke,et.negate())}}const wn=[Hn(3073791,1.25),Hn(16736200,1.2),Hn(9403391,1.2)];for(let k=0;k<18;k++){const ee=k/18*Math.PI*2+Math.random()*.16,de=52+Math.random()*46,Xe=3+Math.random()*6,et=9+Math.random()*30,Ke=3+Math.random()*6,_t=Math.cos(ee)*de,ze=Math.sin(ee)*de,Ct=new ge(new At(Xe,et,Ke),new Gt({color:660022,roughness:.85,metalness:.25}));Ct.position.set(_t,et/2-12,ze),e.add(Ct);const Xt=wn[k%wn.length],qt=new ge(new At(Xe*1.02,.2,Ke*1.02),Xt);if(qt.position.set(_t,et-12,ze),e.add(qt),k%3===0){const Yt=new ge(new At(.12,et*.7,.12),Xt);Yt.position.set(_t+Xe/2,et*.4-12,ze+Ke/2),e.add(Yt)}}const Gn=new vt({color:3073791,transparent:!0,opacity:.55,side:dn,depthWrite:!1}),Wr=new vt({color:new le(16765286).multiplyScalar(1.25),transparent:!0,opacity:.85,side:dn,depthWrite:!1}),Xr=new vt({color:3073791,transparent:!0,opacity:.1,depthWrite:!1}),vn=new tt,Gs=new Gt({color:1715320,roughness:.42,metalness:.5}),Vs=new ge(new Lt(1.55,1.7,.22,40),Gs);Vs.position.y=.11,Vs.receiveShadow=!0;const Hs=new ge(new Lt(1.15,1.3,.22,40),Gs);Hs.position.y=.33,Hs.receiveShadow=!0,vn.add(Vs,Hs);const Mi=new ge(new _c(1.15,48),Xr);Mi.rotation.x=-Math.PI/2,Mi.position.y=.445,Mi.renderOrder=2;const as=new ge(new Ut(1.53,.035,8,56),Gn);as.rotation.x=Math.PI/2,as.position.y=.22,as.renderOrder=3;const Si=new ge(new Ut(1.13,.035,8,48),Wr);Si.rotation.x=Math.PI/2,Si.position.y=.44,Si.renderOrder=3,vn.add(Mi,as,Si);const cs=new $_(16774890,30,30,.55,.7,1.8);cs.position.set(2,6.6,3.4),cs.target.position.set(0,1,0),vn.add(cs),vn.add(cs.target),vn.visible=!1,e.add(vn);const qr=new Gt({color:1848436,roughness:.7,metalness:.25,emissive:660032,emissiveIntensity:.4}),ko=[Hn(3073791,1.1),Hn(16736200,1.1),Hn(9403391,1.15)],oi=[];for(const k of[-1,1])for(let ee=0;ee<3;ee++){const de=.9+ee*1.15,Xe=k*(o+11+ee*2.6),et=new ge(new At(2.3,de+5,a*1.72),qr);et.position.set(Xe,de-(de+5)/2,0),e.add(et);const Ke=Xe-k*1.17,_t=Cn(.09,.12,a*1.72,Ke,de-.14,0,ko[ee]);e.add(_t);for(let ze=0;ze<28;ze++)oi.push({x:Xe-k*.25,y:de+.26,z:-a*.82+ze*(a*1.64/27),phase:(ze*1.37+ee*2.1)%(Math.PI*2),wave:-a*.82+ze*(a*1.64/27),tier:ee,speed:4.2+(ze*7+ee*3)%5*.5,scale:.85+(ze+ee)%3*.16})}for(let k=0;k<3;k++){const ee=.9+k*1.15,de=-(a+11+k*2.6),Xe=new ge(new At(o*1.72,ee+5,2.3),qr);Xe.position.set(0,ee-(ee+5)/2,de),e.add(Xe);const et=Cn(o*1.72,.12,.09,0,ee-.14,de+1.17,ko[k]);e.add(et);for(let Ke=0;Ke<22;Ke++){const _t=-o*.82+Ke*(o*1.64/21);oi.push({x:_t,y:ee+.26,z:de+.25,phase:(Ke*1.91+k*1.3)%(Math.PI*2),wave:_t,tier:k,speed:4.2+(Ke*5+k*2)%5*.5,scale:.85+(Ke+k)%3*.16})}}const zc=new si(.17,.24,3,8),Gc=new Gt({roughness:.62,metalness:.05,emissive:1710650,emissiveIntensity:.55}),Zn=new Ud(zc,Gc,oi.length);Zn.frustumCulled=!1;const Fo=[16735650,16765286,3073791,5439309,16747069,11820799,16777215,16723311,8191978,16769126,10320895,5111710].map(k=>new le(k)),E=new zt;oi.forEach((k,ee)=>{E.position.set(k.x,k.y,k.z),E.rotation.set(0,0,0),E.scale.setScalar(k.scale),E.updateMatrix(),Zn.setMatrixAt(ee,E.matrix),Zn.setColorAt(ee,Fo[(ee*7+k.tier*3)%Fo.length])}),Zn.instanceMatrix.needsUpdate=!0,Zn.instanceColor&&(Zn.instanceColor.needsUpdate=!0),e.add(Zn);const z=new Lt(.035,.035,.5,6),$=new vt({color:16777215,transparent:!0,opacity:.9,blending:Xn,depthWrite:!1,fog:!1,vertexColors:!1}),X=new Ud(z,$,oi.length);X.frustumCulled=!1;const B=new zt,me=[new le(3073791),new le(16736200),new le(16769126),new le(8191902)];oi.forEach((k,ee)=>{B.position.set(k.x,k.y+.35,k.z),B.scale.setScalar(k.scale),B.updateMatrix(),X.setMatrixAt(ee,B.matrix),X.setColorAt(ee,me[ee%me.length])}),X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),e.add(X);function Ie(k){for(let ee=0;ee<oi.length;ee++){const de=oi[ee],Xe=Math.max(0,Math.sin(k*2.6-de.wave*.28-de.tier*.7)),et=Math.abs(Math.sin(k*de.speed+de.phase))*.14,Ke=Xe*.22+et;E.position.set(de.x,de.y+Ke,de.z),E.rotation.set(0,Math.sin(k*2.4+de.phase)*.22,0),E.scale.setScalar(de.scale),E.updateMatrix(),Zn.setMatrixAt(ee,E.matrix),B.position.set(de.x+Math.sin(k*3.1+de.phase)*.16,de.y+.42+Ke*1.5,de.z),B.rotation.set(Math.sin(k*4+de.phase)*.4,0,Math.cos(k*3.3+de.phase)*.5),B.scale.setScalar(de.scale*(.8+Xe*.4)),B.updateMatrix(),X.setMatrixAt(ee,B.matrix)}Zn.instanceMatrix.needsUpdate=!0,X.instanceMatrix.needsUpdate=!0}const Oe=new Gt({color:2899066,roughness:.5,metalness:.55}),Be=new vt({color:new le(16777215).multiplyScalar(1.7)}),Qe=new Lt(.14,.22,8.2,10),nt=new Lt(.46,.62,.5,12),$e=new At(1.9,.7,.3),xt=new At(.42,.42,.09);for(const k of[-1,1])for(const ee of[-1,1]){const de=k*(o+11),Xe=ee*(a+11),et=new ge(nt,Oe);et.position.set(de,-2.9,Xe),e.add(et);const Ke=new ge(Qe,Oe);Ke.position.set(de,3.2,Xe),e.add(Ke);const _t=new tt;_t.position.set(de,7.4,Xe),_t.add(new ge($e,Oe));for(const ze of[-.58,0,.58]){const Ct=new ge(xt,Be);Ct.position.set(ze,0,.17),_t.add(Ct)}_t.lookAt(0,1.2,0),e.add(_t)}const yt=new Kp(10475775,3816078,1);n.add(yt);const mt=new Ia(16770756,1.65);mt.position.set(11,28,8),mt.castShadow=!0,mt.shadow.mapSize.set(1024,1024),mt.shadow.camera.left=-26,mt.shadow.camera.right=26,mt.shadow.camera.top=34,mt.shadow.camera.bottom=-34,mt.shadow.camera.near=1,mt.shadow.camera.far=90,mt.shadow.bias=-4e-4,mt.shadow.normalBias=.02,mt.shadow.radius=3,mt.target.position.set(0,0,0),n.add(mt.target),n.add(mt);const Dt=new Yd(16736200,42,64,2);Dt.position.set(-16,8,-15),n.add(Dt);const gt=new Yd(3073791,42,64,2);return gt.position.set(17,8,12),n.add(gt),{group:e,platform:l,hemi:yt,dir:mt,pink:Dt,cyan:gt,gridMat:N,fenceMat:fe,fenceCoreMat:I,podium:vn,podiumMats:[Gn,Wr,Xr],tiles:y,tileAt:P,resetTiles:h,clouds:i,updateCrowd:Ie,skyLasers:Pe,updateSkyLasers:St,stripeTex:j,stripeMats:pe}}const Eh={low:{speedMult:1},gap:{speedMult:1},breakable:{speedMult:.95},highhole:{speedMult:.95},laser:{speedMult:1.05},double:{speedMult:.92},gauntlet:{speedMult:.9},glassgate:{speedMult:.9},spikes:{speedMult:.95},hazardgate:{speedMult:.92},trampoline:{speedMult:.92},slalom:{speedMult:.96},sliding:{speedMult:.94},sweeper:{speedMult:1},stairs:{speedMult:.9},floatingSpike:{speedMult:.92},maze:{speedMult:.9},mix:{speedMult:.94},skybridge:{speedMult:.92},tunnel:{speedMult:.9},lasergrid:{speedMult:1}};function We(n,e,t,i,s,r={}){return{x:(n+e)/2,y:(t+i)/2,z:r.z||0,w:Math.abs(e-n),h:Math.abs(i-t),d:s,breakable:!!r.breakable,hazard:!!r.hazard,laser:!!r.laser,bounce:r.bounce===!0,moveX:r.moveX||0,moveSpeed:r.moveSpeed||0,movePhase:r.movePhase||0,moveY:r.moveY||0,kind:r.kind||(r.hazard?"hazard":"solid")}}function sc(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const wh=new Set(["gauntlet","maze","tunnel"]);function Ec(n,e=Math.random,t=null){const i=[],s=(c,l)=>{for(let u=0;u<l;u++)i.push(c)};s("low",4),s("gap",4),s("breakable",3),n>=2&&(s("highhole",2),s("spikes",3),s("stairs",2)),n>=3&&(s("laser",3),s("glassgate",2),s("trampoline",2),s("skybridge",2)),n>=4&&(s("double",3),s("hazardgate",3),s("sliding",3),s("floatingSpike",2),s("tunnel",2)),n>=5&&(s("mix",2),s("slalom",2),s("maze",2),s("lasergrid",2)),n>=6&&s("sweeper",2),n>=7&&s("gauntlet",2);const r=c=>c===t||wh.has(c)&&wh.has(t),o=()=>i[Math.floor(e()*i.length)];let a=o();for(let c=0;c<8&&r(a);c++)a=o();if(r(a)){const c=i.find(l=>!r(l));c&&(a=c)}return a}function Eo(n,e,t=Math.random){const i=bt.halfW,s=[],r=(Eh[n]||Eh.low).speedMult;switch(n){case"low":{const o=Math.min(1.1,.85+Math.max(0,e-3)*.02);s.push(We(-i,i,0,o,1.7,{kind:"low"}));break}case"gap":{const o=Math.max(2.35,3.3-Math.max(0,e-1)*.055),l=[...e>=6?[-i*.56,i*.56]:[(t()*2-1)*(i-o/2-1.2)]].sort((f,d)=>f-d),u=[-i];for(const f of l)u.push(f-o/2,f+o/2);u.push(i);for(let f=0;f<u.length;f+=2){const d=u[f],m=u[f+1];m-d>.06&&s.push(We(d,m,0,2.65,1.55,{kind:"tall"}))}break}case"breakable":{const a=i*2/5;for(let c=0;c<5;c++){const l=-i+c*a+.02,u=l+a-.04;s.push(We(l,u,0,1.9,1.9,{breakable:!0,kind:"break"}))}break}case"highhole":{s.push(We(-i,i,0,1,1.25,{kind:"holeBottom"})),s.push(We(-i,i,2.65,3.55,1.15,{kind:"holeTop"})),s.push(We(-i,i,0,1.05,1.5,{z:-3.3,kind:"low"}));break}case"laser":{s.push({x:0,y:.52,z:0,w:i*2,h:.2,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laser"}),e>=6&&s.push({x:0,y:1.5,z:-3.4,w:i*2,h:.18,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laserHigh"});break}case"double":{s.push(We(-i,i,0,.85,1.35,{kind:"low"})),s.push(We(-i,i,0,1.08,1.35,{z:-2.7,kind:"low"}));break}case"gauntlet":{const o=Math.max(2.5,3.2-Math.max(0,e-7)*.05),a=(t()*2-1)*(i-o/2-1.4),c=[-i,a-o/2,a+o/2,i];for(let l=0;l<c.length;l+=2){const u=c[l],f=c[l+1];f-u>.06&&s.push(We(u,f,0,2.65,1.5,{kind:"tall"}))}s.push(We(-i,i,0,1,1.5,{z:-3.6,kind:"low"}));break}case"glassgate":{const a=Math.max(3.2,4.9-e*.07)/2;s.push(We(-i,-a,0,2.65,1.5,{kind:"tall"})),s.push(We(-a,a,0,2.5,1.45,{breakable:!0,kind:"break"})),s.push(We(a,i,0,2.65,1.5,{kind:"tall"}));break}case"spikes":{const o=e>=6?4:3,a=i*2/(o+1);for(let c=0;c<o;c++){const l=-i+a*(c+1)+(t()*2-1)*.35,u=Math.min(2.4,a*.58);s.push(We(l-u/2,l+u/2,0,1.02,1.15,{z:3.2,hazard:!0,kind:"hazard"}))}s.push(We(-i,i,0,.92,1.35,{kind:"low"}));break}case"hazardgate":{const o=Math.max(4,5-e*.035),a=(t()*2-1)*(i-o/2-1.2),c=[-i,a-o/2,a+o/2,i];for(let d=0;d<c.length;d+=2){const m=c[d],_=c[d+1];_-m>.06&&s.push(We(m,_,0,2.65,1.5,{kind:"tall"}))}const l=t()<.5?-1:1,u=o*.44,f=a+l*(o/2-u/2);s.push(We(f-u/2,f+u/2,0,2.6,1.42,{hazard:!0,kind:"hazard"}));break}case"trampoline":{s.push(We(-i,i,0,.35,1.6,{bounce:!0,kind:"bounce"})),s.push(We(-i,i,0,2.35,1.5,{z:-3.2,kind:"tall"}));break}case"slalom":{s.push(We(-i,.4,0,2.65,1.45,{z:1.8,kind:"tall"})),s.push(We(-.4,i,0,2.65,1.45,{z:-2.2,kind:"tall"}));break}case"sliding":{const a=Math.max(3.6,4.8-Math.max(0,e-4)*.05)/2;s.push(We(-i,-a,0,2.65,1.5,{kind:"tall"})),s.push(We(a,i,0,2.65,1.5,{kind:"tall"}));const l={z:2.2,moveX:4.5,moveSpeed:2.2,movePhase:t()*Math.PI*2};t()<.5?s.push(We(-1,1,0,2.35,1.35,{...l,kind:"tall"})):s.push(We(-1,1,0,1.02,1.15,{...l,hazard:!0,kind:"hazard"}));break}case"sweeper":{s.push(We(-i,i,1.1,1.3,.45,{laser:!0,moveY:.75,moveSpeed:2.6,kind:"laser"}));break}case"stairs":{for(let c=0;c<3;c++){const l=c+1;s.push(We(-i,i,0,l,1.3,{z:2.2-c*1.3,kind:"tall"}))}break}case"floatingSpike":{const o=Math.max(4.4,5.6-e*.06),a=(t()*2-1)*(i-o/2-1.2),c=[-i,a-o/2,a+o/2,i];for(let u=0;u<c.length;u+=2){const f=c[u],d=c[u+1];d-f>.06&&s.push(We(f,d,0,2.65,1.5,{kind:"tall"}))}const l=o*.46;s.push(We(a-l/2,a+l/2,1.25,2.65,1.3,{hazard:!0,kind:"hazard"}));break}case"maze":{const o=Math.max(3.6,4.4-Math.max(0,e-5)*.05),c=2.6*(t()<.5?1:-1),l=c-o/2,u=c+o/2,f=-u,d=-l;s.push(We(-i,l,0,2.65,1.45,{z:2.6,kind:"tall"})),s.push(We(u,i,0,2.65,1.45,{z:2.6,kind:"tall"})),s.push(We(-i,f,0,2.65,1.45,{z:-2.6,kind:"tall"})),s.push(We(d,i,0,2.65,1.45,{z:-2.6,kind:"tall"}));const m=2.2;for(let _=-1;_<=1;_++)s.push(We(_*m-m/2+.02,_*m+m/2-.02,0,2.62,.8,{breakable:!0,kind:"break"}));break}case"mix":{const o=[-6.6,-2.2,2.2,6.6],a=Math.floor(t()*o.length);o.forEach((c,l)=>{l!==a&&s.push(We(c-1.05,c+1.05,0,1.04,1.15,{z:3.2,hazard:!0,kind:"hazard"}))}),s.push(We(-i,i,0,.9,1.35,{kind:"low"}));break}case"skybridge":{s.push(We(-1.7,1.7,0,.8,1.4,{z:3.4,kind:"low"})),s.push(We(-1.7,1.7,0,1.45,1.4,{z:2.1,kind:"low"})),s.push(We(-1.7,1.7,0,1.95,1.4,{z:.8,kind:"low"})),s.push(We(-1.7,1.7,1.95,2.35,9.5,{z:-1.6,kind:"low"})),s.push(We(-i,-1.7,0,2.65,9.5,{z:-1.6,kind:"tall"})),s.push(We(1.7,i,0,2.65,9.5,{z:-1.6,kind:"tall"})),s.push(We(-i,-1.7,0,.85,2.6,{z:4.4,hazard:!0,kind:"hazard"})),s.push(We(1.7,i,0,.85,2.6,{z:4.4,hazard:!0,kind:"hazard"}));break}case"tunnel":{s.push(We(-i,-3.2,0,2.65,1.5,{z:1.4,kind:"tall"})),s.push(We(-3.2,-1.4,0,2.2,1.5,{z:1.4,breakable:!0,kind:"break"})),s.push(We(-1.4,1.4,0,2.65,1.5,{z:1.4,kind:"tall"})),s.push(We(1.4,3.2,0,2.2,1.5,{z:1.4,breakable:!0,kind:"break"})),s.push(We(3.2,i,0,2.65,1.5,{z:1.4,kind:"tall"})),s.push(We(-i,-1.6,0,2.65,1.5,{z:-1.4,kind:"tall"})),s.push(We(-1.6,.2,0,2.2,1.5,{z:-1.4,breakable:!0,kind:"break"})),s.push(We(.2,3.4,0,2.65,1.5,{z:-1.4,kind:"tall"})),s.push(We(3.4,5.2,0,2.2,1.5,{z:-1.4,breakable:!0,kind:"break"})),s.push(We(5.2,i,0,2.65,1.5,{z:-1.4,kind:"tall"})),s.push(We(-3.2,-1.4,0,.85,1.3,{z:0,hazard:!0,kind:"hazard"})),s.push(We(1.4,3.2,0,.85,1.3,{z:0,hazard:!0,kind:"hazard"}));break}case"lasergrid":{s.push({x:0,y:.52,z:1.8,w:i*2,h:.2,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laser"}),s.push(We(-i,-3.5,0,2.65,1.2,{kind:"tall"})),s.push(We(-3.5,3.5,0,2.3,1.2,{breakable:!0,kind:"break"})),s.push(We(3.5,i,0,2.65,1.2,{kind:"tall"})),s.push({x:0,y:1.65,z:-1.8,w:i*2,h:.2,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laserHigh"});break}default:{s.push(We(-i,i,0,.85,1.7,{kind:"low"}));break}}return{name:n,boxes:s,speedMult:r}}const Da=at.player.height,Ch=Da+.1,Ah=ki.botBrain,qi=["jump","dash","dodgeX","stayLow"],Ai=1,Pl=.15,Il=3.5,Rb=.25,Pb=.08,Ib=.14,Lb=1.5,Db=["low","gap","breakable","spikes","laser","hazardgate","sliding","sweeper","gauntlet","highhole","double","glassgate","trampoline","slalom","stairs","floatingSpike","maze","mix","solid"];function Ub({walls:n,bots:e,onBrainChange:t=()=>{}}){function i(){const b={};for(const w of qi)b[w]=Ai;return b}function s(){const b={};for(const w of Db)b[w]=i();return{generation:0,successCount:0,weights:b}}function r(){try{const b=localStorage.getItem(Ah);if(b){const w=JSON.parse(b);if(w&&typeof w=="object"){const P=s();if(Number.isFinite(w.generation)&&(P.generation=w.generation),Number.isFinite(w.successCount)&&(P.successCount=w.successCount),w.weights&&typeof w.weights=="object")for(const[h,v]of Object.entries(w.weights)){if(!v||typeof v!="object")continue;const C=i();for(const O of qi)Number.isFinite(v[O])&&(C[O]=Math.max(Pl,Math.min(Il,v[O])));P.weights[h]=C}return P}}}catch{}return s()}let o=r();function a(b){if(!o.weights[b]){const P={};for(const h of qi)P[h]=Ai;o.weights[b]=P}const w=o.weights[b];for(const P of qi)typeof w[P]!="number"&&(w[P]=Ai);return w}function c(b,w){const P=a(b);return typeof P[w]=="number"?P[w]:Ai}function l(b,w,P){const h=a(b);h[w]=Math.max(Pl,Math.min(Il,P))}function u(b,w){const P=a(b);for(const h of qi){const v=typeof P[h]=="number"?P[h]:Ai;h===w?P[h]=Math.max(Pl,v-Rb):P[h]=Math.min(Il,v+Pb)}o.generation++,g()}function f(b,w){l(b,w,c(b,w)+Ib),o.successCount++,g()}function d(b,w,P=qi){const h=P.filter(q=>qi.includes(q)),v=h.length?h:qi,C=a(w),O=Math.max(0,Math.min(1,Number(b.skill)||0));if(Math.random()<O){let q=-1/0;for(const K of v){const G=typeof C[K]=="number"?C[K]:Ai;G>q&&(q=G)}const W=v.filter(K=>(typeof C[K]=="number"?C[K]:Ai)===q);return W[Math.floor(Math.random()*W.length)]}let N=0;for(const q of v)N+=typeof C[q]=="number"?C[q]:Ai;if(N<=0)return v[0];let H=Math.random()*N;for(const q of v)if(H-=typeof C[q]=="number"?C[q]:Ai,H<0)return q;return v[v.length-1]}function m(b,w=null){const P=b?b.lastDecision:null;return!P||w!=null&&P.wallId!=null&&P.wallId!==w?!1:(u(P.kind||"solid",P.action||"stayLow"),b.lastDecision=null,!0)}function _(b){if(!b||b.isPlayer)return;const w=b.lastDecision;if(!w||w.wallId==null)return;const P=w.wallRef;!P||!P.group||!P.group.parent||P.group.position.z>b.pos.z+Lb&&(f(w.kind||"solid",w.action||"stayLow"),b.lastDecision=null)}let x=null;function g(){x&&clearTimeout(x),x=setTimeout(p,2e3)}function p(){x=null;try{localStorage.setItem(Ah,JSON.stringify(o))}catch{}}function M(){o=s();for(const b of e)b.lastDecision=null;p(),t()}function S(b,w,P,h){let v=b,C=1/0;for(let O=-bt.halfW+.75;O<=bt.halfW-.75;O+=.55){let N=!1;for(const q of n){const W=q.group.position.z;if(!(W>w+2.5||W<w-8)){for(const K of q.boxes){if(K.broken||K.laser)continue;if(K.hazard){if(K.y+K.h/2>.5&&Math.abs(O-K.x)<K.w/2+P+.1){N=!0;break}continue}if(K.breakable){if(!(h.dashSkill>=.34&&!(q.speed>18&&h.dashSkill<.62))){N=!0;break}continue}if(!(K.bounce||K.y+K.h/2<1.1)&&Math.abs(O-K.x)<K.w/2+P+.12){N=!0;break}}if(N)break}}if(N)continue;const H=Math.abs(O-b)+Math.abs(O-h.preferredX)*.22;H<C&&(C=H,v=O)}return Math.random()>h.skill&&(v+=(Math.random()*2-1)*1.6,v=Math.max(-bt.halfW+.75,Math.min(bt.halfW-.75,v))),v}function y(b,w){w.mx=0,w.mz=0,w.jump=!1,w.dash=!1,w.dx=0,w.dz=-1;const P=b.pos.x,h=b.pos.z,v=at.bot.radius+.1;let C=null,O=1/0;for(const G of n){const ae=G.group.position.z;if(!(ae>h+2.5||ae<h-12))for(const he of G.boxes){if(he.broken||Math.abs(P-he.x)>he.w/2+v+.5)continue;const Q=ae+he.z,Me=h-(Q+he.d/2);Me<-2||Me>9||Me<O&&(O=Me,C={b:he,bz:Q,wall:G})}}let N=P;C&&(C.b.bounce?N=Math.max(-bt.halfW+.75,Math.min(bt.halfW-.75,C.b.x)):N=S(P,h,v,b));let H="stayLow";if(C){const G=C.b,ae=G.y+G.h/2,he=G.laser?G.y-G.h/2:1/0,Q=[];!G.bounce&&b.grounded&&(ae<=Ch||G.laser&&he<=Da||G.kind==="holeBottom")&&Q.push("jump"),b.dashCd<=0&&(G.breakable||G.kind==="holeBottom"&&!b.grounded)&&Q.push("dash"),Math.abs(N-P)>.35&&Q.push("dodgeX"),(G.laser&&he>Da||Q.length===0)&&Q.push("stayLow");const Me=C.wall.name||G.kind||"solid";H=d(b,Me,Q),b.lastDecision={kind:Me,action:H,wallId:C.wall.id,wallRef:C.wall}}const q=1.5+b.index%5*1.5;if(!C||O>4.5?h>q+1?w.mz=-1:h<q-2.5&&(w.mz=.6):h>bt.halfL-4?w.mz=-1:w.mz=0,w.mx=Math.max(-1,Math.min(1,(N-P)*1.8)),!C)return;const W=C.b;if(W.laser){if(W.y-W.h/2>Da)return;O<2.5&&O>-.5&&b.grounded&&H==="jump"&&(w.jump=!0);return}if(W.kind==="holeBottom"){O<3.9&&O>1.2&&b.grounded&&H==="jump"?w.jump=!0:!b.grounded&&b.dashCd<=0&&O<1.1&&H==="dash"&&(w.dash=!0,w.dx=0,w.dz=-1);return}if(W.breakable){O<2.9&&O>-.1&&b.dashCd<=0&&H==="dash"&&(w.dash=!0,w.dx=0,w.dz=-1);return}if(W.hazard){if(W.y+W.h/2<=Ch){const ae=.11*C.wall.speed+1,he=b.jumpError*(Math.random()*2-1);O<ae+he&&O>-.15&&b.grounded&&H==="jump"&&(w.jump=!0)}return}if(W.bounce)return;if(W.y+W.h/2<=1.2){const G=2.5+b.jumpError*(Math.random()*2-1);O<G&&O>-.4&&b.grounded&&H==="jump"&&(w.jump=!0)}}function A(b,w){return b.aiTimer-=w,b.aiTimer<=0&&(b.aiTimer=b.reaction*(.75+Math.random()*.55),y(b,b.dec)),_(b),b.dec}return{getBrain(){return o},saveBotBrain:p,resetBotBrain:M,penalizeLastDecision:m,reinforcePassedWalls:_,findSafeX:S,decideBot:y,botIntent:A}}const Rh=1374496523;function Ob({walls:n,characters:e,player:t,fx:i,audio:s,state:r,net:o,netBroadcast:a,netSendToHost:c,netFlags:l,eliminate:u,penalizeLastDecision:f,showToast:d,triggerImpact:m}){const _=new L;let x=sc(Rh);function g(h=Rh){x=sc(h>>>0)}function p(h){h.runSpeed=Math.hypot(h.vel.x,h.vel.z),h.runSpeed>.45&&(h.facing=Math.atan2(-h.vel.x,-h.vel.z))}function M(h){if(!h.alive||h.dashTime>0||h.stun>0||!(h.grounded||h.coyote>0))return!1;const v=h.isPlayer?at.player:at.bot;return h.vel.y=v.jump,h.grounded=!1,h.coyote=0,h.jumpBuffer=0,h.isPlayer?(s.jump(),i.dust(h.pos,12,14220287),i.burst(h.pos,10483967,9,{speed:2.6,up:1.7,grav:-5,drag:2.6,life:.42,size:.085,glow:!0}),i.emit(h.pos.x,h.pos.y+.05,h.pos.z,16777215,{speed:.4,up:.4,grav:-1.5,drag:4,life:.22,size:.2,glow:!0})):Math.abs(h.pos.z-t.pos.z)<24&&i.dust(h.pos,2,h.color),!0}function S(h,v,C){if(!h.alive||h.dashCd>0||!h.grounded&&h.dashUsed||h.stun>0)return!1;let O=Math.hypot(v,C);O<1e-4&&(v=0,C=-1,O=1),v/=O,C/=O;const N=!h.grounded;return h.vel.x=v*at.dash.speed,h.vel.z=C*at.dash.speed,h.vel.y=0,h.dashTime=at.dash.time,h.dashCd=at.dash.cooldown,h.trailTimer=0,N&&(h.dashUsed=!0),h.grounded=!1,h.isPlayer&&(s.dash(),i.dust(h.pos,14),i.burst(_.set(h.pos.x,h.pos.y+.5,h.pos.z),h.trailColor,12,{speed:4.2,up:3.2,grav:-7,drag:2.2,life:.34,size:.085,glow:!0,vx:-v*4.5,vz:-C*4.5}),i.emit(h.pos.x-v*.35,h.pos.y+.55,h.pos.z-C*.35,16777215,{speed:.3,up:.3,grav:0,drag:5,life:.2,size:.26,glow:!0}),r.shake=Math.max(r.shake,.2),r.fovKick=Math.max(r.fovKick,3.4)),!0}function y(h,v,C){if(h.hazardCd>0)return;h.isPlayer||f(h,v.id),h.hazardCd=at.hazard.cooldown,h.stun=at.hazard.stun,h.dashTime=0,h.grounded=!1,h.dashUsed=!1;const O=v.group.position.z+C.z,N=h.isPlayer?at.player.radius:at.bot.radius,H=O+C.d/2+N+.03;h.pos.z<H&&(h.pos.z=H),h.vel.z=Math.max(h.vel.z,v.speed+at.hazard.knockZ),h.vel.y=Math.max(h.vel.y,at.hazard.knockY),h.vel.x+=(x()*2-1)*2.2;const q=_.set(h.pos.x,h.pos.y+.55,h.pos.z);i.burst(q,16724805,16,{speed:7,up:6,life:.5,size:.14,glow:!0}),i.burst(q,16773312,8,{speed:4,up:5,life:.3,size:.09,glow:!0}),h.isPlayer&&(s.spike(),r.shake=Math.max(r.shake,.55),r.fovKick=Math.max(r.fovKick,4.2),m())}function A(h,v,C){if(v.broken)return;if(v.broken=!0,v.mesh&&(v.mesh.visible=!1),h.netSeq!=null&&!l.applyingRemoteBreak){const H=Number.isInteger(v.boxIndex)?v.boxIndex:h.boxes.indexOf(v),q={type:"break",wallSeq:h.netSeq,boxIndex:H};o.role==="host"?a(q):o.role==="client"&&c(q)}const O=_.set(v.x,v.y,h.group.position.z+v.z);i.shards(O,16761402,26),i.shards(O,16773570,8),i.burst(O,10479871,10,{speed:5.5,up:5,life:.5,size:.1,glow:!0,vz:h.speed*.35}),i.burst(O,16774084,14,{speed:9,up:8,life:.45,size:.07,vz:h.speed*.35,grav:-10,glow:!0});const N=t.alive?t.pos.distanceTo(O):20;C&&C.isPlayer?(r.breakCombo+=1,r.comboTimer=3.2,s.comboBreak(r.breakCombo),r.breakCombo>=2&&d(`COMBO ${r.breakCombo}X`),r.shake=Math.max(r.shake,.34),r.fovKick=Math.max(r.fovKick,2.4)):r.mode!=="menu"&&(s.breakBlock(Math.max(.18,1-N/45)),t.alive&&N<14&&(r.shake=Math.max(r.shake,.1)))}function b(h,v,C){if(!h.alive)return;const O=h.isPlayer?at.player:at.bot;h.prevY=h.pos.y;const N=h.pos.x,H=h.pos.z,q=h.dashReadyState;h.dashCd>0&&(h.dashCd=Math.max(0,h.dashCd-v));const W=h.dashCd<=0&&(h.grounded||!h.dashUsed);h.dashReadyState=W,W&&!q&&h.isPlayer&&s.dashReady(),h.hazardCd>0&&(h.hazardCd=Math.max(0,h.hazardCd-v)),h.bounceCd>0&&(h.bounceCd=Math.max(0,h.bounceCd-v)),h.jumpBuffer>0&&(h.jumpBuffer=Math.max(0,h.jumpBuffer-v)),h.bumpCd>0&&(h.bumpCd-=v);const K=h.stun>0;K&&(h.stun=Math.max(0,h.stun-v)),h.jumpBuffer>0&&h.stun<=0&&h.dashTime<=0&&(h.grounded||h.coyote>0)&&M(h),K||(C.jump&&M(h),C.dash&&S(h,C.dx,C.dz));let G=K?0:C.mx,ae=K?0:C.mz;const he=Math.hypot(G,ae);if(he>1e-4?(G/=he,ae/=he):(G=0,ae=0),h.dashTime>0){if(h.trailTimer-=v,h.trailTimer<=0){h.trailTimer=.026;const pe=Math.hypot(h.vel.x,h.vel.z);if(pe>1&&(h.isPlayer||Math.abs(h.pos.z-t.pos.z)<24)){const ie=1/pe;i.dashTrail(h.pos.x,h.pos.y+.55,h.pos.z,h.isPlayer?h.trailColor:h.color,h.vel.x*ie,h.vel.z*ie,h.isPlayer?3:1),h.isPlayer&&(i.dust(h.pos,3,14220287),i.dashTrail(h.pos.x,h.pos.y+.18,h.pos.z,16777215,h.vel.x*ie,h.vel.z*ie,1))}}h.dashTime-=v}else{const pe=h.grounded?O.accelGround:O.accelAir,ie=1-Math.exp(-pe*v);h.vel.x+=(G*O.speed-h.vel.x)*ie,h.vel.z+=(ae*O.speed-h.vel.z)*ie}if(h.dashTime<=0){const pe=h.vel.y<0?at.fallMultiplier:1;h.vel.y+=at.gravity*pe*v}h.pos.x+=h.vel.x*v,h.pos.z+=h.vel.z*v,h.pos.y+=h.vel.y*v;let Q=!1,Me=0;const Te=O.radius,j=at.bodyH,re=at.hitInset;for(const pe of n){const ie=pe.group.position.z;if(!(ie<h.pos.z-10||ie>h.pos.z+10))for(const xe of pe.boxes){if(xe.broken)continue;const Ue=xe.x,Ee=ie+xe.z,rt=h.dashTime>0&&xe.breakable?at.dashHitInset:re,ne=xe.w/2*rt,fe=xe.d/2*rt,I=Math.max(ne+Te,xe.w/2+Te*.55),Ge=xe.h/2,oe=xe.y+Ge,Le=xe.y-Ge,ve=Ge*(1-re);if(!xe.laser&&!xe.hazard&&!xe.bounce&&!(h.dashTime>0&&xe.breakable)&&!(h.vel.y<=.01&&h.prevY>=oe-.04&&h.pos.y<=oe+.03)&&Math.abs(h.pos.x-Ue)<xe.w/2&&Math.abs(h.pos.z-Ee)<xe.d/2&&h.pos.y<oe-.01&&h.pos.y+j>Le+.01){const T=xe.w/2-Math.abs(h.pos.x-Ue),V=xe.d/2-Math.abs(h.pos.z-Ee);if(T<V){const Z=h.pos.x>=Ue?1:-1;h.pos.x=Ue+Z*(xe.w/2+Te*.55),h.vel.x*Z<0&&(h.vel.x=0)}else{const Z=h.pos.z>=Ee?1:-1;h.pos.z=Ee+Z*(xe.d/2+Te*.55),Z>0?h.vel.z=Math.max(h.vel.z,pe.speed):h.vel.z=Math.min(h.vel.z,pe.speed)}if(Math.abs(h.pos.x-Ue)>=ne+Te||Math.abs(h.pos.z-Ee)>=fe+Te)continue}if(Math.abs(h.pos.x-Ue)>=ne+Te||Math.abs(h.pos.z-Ee)>=fe+Te)continue;const qe=h.pos.y<oe-.01&&h.pos.y+j>Le+.01,Re=h.pos.y<oe-ve&&h.pos.y+j>Le+ve;if(xe.laser){if(Re){p(h),u(h,"laser");return}continue}if(xe.hazard){h.pos.y<oe-ve+.06&&h.pos.y+j>Le+ve+.01&&y(h,pe,xe);continue}if(xe.bounce){if(qe&&h.bounceCd<=0){h.bounceCd=.25,h.vel.y=O.jump*1.58,h.grounded=!1,h.coyote=0,h.dashUsed=!1;const R=_.set(h.pos.x,h.pos.y+.35,h.pos.z);i.burst(R,1960374,12,{speed:4.5,up:7,life:.45,size:.1,glow:!0}),h.isPlayer?(s.bounce(),r.fovKick=Math.max(r.fovKick,2.2)):t.alive&&h.pos.distanceTo(t.pos)<14&&s.bounce(.35)}continue}if(qe&&h.dashTime>0&&xe.breakable){A(pe,xe,h);continue}if(h.vel.y<=.01&&h.prevY>=oe-.04&&h.pos.y<=oe+.03){h.pos.y=oe,h.vel.y=0,Q=!0,Me=Math.max(Me,pe.speed);continue}if(qe){const R=ne+Te-Math.abs(h.pos.x-Ue),T=fe+Te-Math.abs(h.pos.z-Ee);if(R<T){const V=h.pos.x>=Ue?1:-1;h.pos.x=Ue+V*I,h.vel.x*V<0&&(h.vel.x=0),H>=Ee+fe+Te?(h.pos.z=Ee+fe+Te,h.vel.z=Math.max(h.vel.z,pe.speed)):H<=Ee-fe-Te&&(h.pos.z=Ee-fe-Te,h.vel.z=Math.min(h.vel.z,pe.speed))}else{if(h.isPlayer&&h.bumpCd<=0){const V=Math.abs(h.vel.z-pe.speed);if(V>4){h.bumpCd=.4;const Z=Math.min(1,(V-4)/12);r.shake=Math.max(r.shake,.16+Z*.34),r.fovKick=Math.max(r.fovKick,1.4+Z*2),s.bump(),i.dust(h.pos,3,10475775)}}h.pos.z>=Ee?(h.pos.z=Ee+fe+Te,h.vel.z=Math.max(h.vel.z,pe.speed)):(h.pos.z=Ee-fe-Te,h.vel.z=Math.min(h.vel.z,pe.speed)),N>=Ue+I?(h.pos.x=Ue+I,h.vel.x<0&&(h.vel.x=0)):N<=Ue-I&&(h.pos.x=Ue-I,h.vel.x>0&&(h.vel.x=0))}}}}if(Me>0&&(h.pos.z+=Me*v),Math.abs(h.pos.x)<=bt.halfW&&Math.abs(h.pos.z)<=bt.halfL&&h.pos.y<=0&&(h.pos.y=0,h.vel.y<0&&(h.vel.y=0),Q=!0),h.pos.y<1.32&&Math.abs(h.pos.x)>bt.halfW-Te){p(h),u(h,"fence");return}Q?(!h.grounded&&h.isPlayer&&h.vel.y<=0&&(s.land(),i.dust(h.pos,10),i.burst(h.pos,13169919,8,{speed:3.6,up:1.2,grav:-4,drag:3,life:.3,size:.075,glow:!0})),h.grounded=!0,h.coyote=O.coyote,h.dashUsed=!1,h.jumpBuffer>0&&h.stun<=0&&h.dashTime<=0&&M(h)):(h.grounded=!1,h.coyote=Math.max(0,h.coyote-v)),p(h),h.pos.y<at.killY&&u(h)}function w(h,v){return!h||!v||!h.alive||!v.alive||h.vel.y>=-1||h.pos.y<=v.pos.y+.75||h.pos.y>=v.pos.y+1.25?!1:(h.vel.y=(h.isPlayer?at.player.jump:at.bot.jump)*1.15,h.grounded=!1,h.dashUsed=!1,v.vel.y-=3,h.isPlayer?(s.bounce(),i.burst(_.set((h.pos.x+v.pos.x)/2,h.pos.y+.05,(h.pos.z+v.pos.z)/2),3073791,10,{speed:3,up:2,life:.4,size:.1,glow:!0})):t.alive&&h.pos.distanceTo(t.pos)<14&&s.bounce(.3),!0)}function P(){const h=at.collide;for(let v=0;v<e.length;v++){const C=e[v];if(C.alive)for(let O=v+1;O<e.length;O++){const N=e[O];if(!N.alive||Math.abs(N.pos.y-C.pos.y)>1.05)continue;const H=(C.isPlayer?at.player.radius:at.bot.radius)+(N.isPlayer?at.player.radius:at.bot.radius)+h.gap,q=N.pos.x-C.pos.x,W=N.pos.z-C.pos.z,K=q*q+W*W,G=C.isPlayer?at.player.radius:at.bot.radius,ae=N.isPlayer?at.player.radius:at.bot.radius,he=G+ae+.12;if(K<he*he&&(w(C,N)||w(N,C))||K>=H*H)continue;let Q=Math.sqrt(K),Me,Te;if(Q<1e-4){const Ee=x()*Math.PI*2;Me=Math.cos(Ee),Te=Math.sin(Ee),Q=0}else Me=q/Q,Te=W/Q;const j=H-Q,re=C.dashTime>0,pe=N.dashTime>0,ie=re&&!pe?.16:pe&&!re?.84:.5,xe=1-ie;C.pos.x-=Me*j*ie,C.pos.z-=Te*j*ie,N.pos.x+=Me*j*xe,N.pos.z+=Te*j*xe;const Ue=re!==pe?h.dashImpulse:h.normalImpulse;if(C.vel.x-=Me*Ue*ie,C.vel.z-=Te*Ue*ie,N.vel.x+=Me*Ue*xe,N.vel.z+=Te*Ue*xe,re!==pe){const Ee=re?N:C,rt=re?C:N;Ee.vel.y=Math.max(Ee.vel.y,2.4),Ee.grounded=!1,(Ee.isPlayer||rt.isPlayer)&&(r.shake=Math.max(r.shake,.2),r.fovKick=Math.max(r.fovKick,1.2)),rt.isPlayer&&rt.bumpCd<=0&&(rt.bumpCd=.25,s.bump(.45)),i.burst(_.set(Ee.pos.x,Ee.pos.y+.6,Ee.pos.z),Ee.color,5,{speed:3.4,up:3,life:.35,size:.1,glow:!0})}else!re&&!pe&&(C.vel.y=Math.max(C.vel.y,1.1),N.vel.y=Math.max(N.vel.y,1.1),C.vel.x*=.9,C.vel.z*=.9,N.vel.x*=.9,N.vel.z*=.9)}}}return{tryJump:M,tryDash:S,hitHazard:y,breakBox:A,simulateCharacter:b,resolveCharacterCollisions:P,tryHeadBounce:w,resetRandom:g}}const Nb=new At(1,1,1);function kb(n){const e=[],t=new Map,i=new Map;let s=1;function r(p,M){const S=M?i:t;let y=S.get(p);return y||(y=new vt({color:new le(p).multiplyScalar(M?1.8:1.05),transparent:M,opacity:M?.9:1,blending:M?Xn:Es,depthWrite:!M,fog:!0}),S.set(p,y)),y}const o=440;for(let p=0;p<o;p++){const M=new ge(Nb,r(16777215,!1));M.visible=!1,M.frustumCulled=!1,n.add(M),e.push({mesh:M,active:!1,life:0,max:1,size:.15,grav:-18,drag:1.2,spin:new L,vel:new L})}let a=0;function c(p,M,S,y,A={}){if(s<1&&Math.random()>s)return;const b=e[a];a=(a+1)%o,b.active=!0,b.life=A.life??.8,b.max=b.life,b.size=A.size??.16,b.grav=A.grav??-18,b.drag=A.drag??1.4,b.mesh.material=r(y,!!A.glow),b.mesh.position.set(p,M,S),b.mesh.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),b.mesh.scale.setScalar(b.size),b.mesh.visible=!0;const w=A.speed??5,P=A.up??5;b.vel.set((Math.random()*2-1)*w+(A.vx||0),Math.random()*P+(A.vy||0),(Math.random()*2-1)*w+(A.vz||0)),b.spin.set((Math.random()*2-1)*9,(Math.random()*2-1)*9,(Math.random()*2-1)*9)}function l(p,M,S,y={}){for(let A=0;A<S;A++)c(p.x,p.y,p.z,M,y)}function u(p,M=6,S=10475775){for(let y=0;y<M;y++)c(p.x,p.y+.08,p.z,S,{speed:1.8,up:1.2,grav:-2.5,drag:3.2,life:.45+Math.random()*.25,size:.1+Math.random()*.08,glow:!0})}function f(p,M,S,y,A,b,w=3){for(let P=0;P<w;P++)c(p-A*Math.random()*.35,M+(Math.random()-.35)*.55,S-b*Math.random()*.35,y,{speed:.22,up:.25,grav:0,drag:7.5,life:.16+Math.random()*.14,size:.06+Math.random()*.08,glow:!0,vx:-A*(1.6+Math.random()*1.6),vz:-b*(1.6+Math.random()*1.6)})}function d(p,M,S=16){for(let y=0;y<S;y++)c(p.x,p.y,p.z,M,{speed:6.8,up:7.5,grav:-24,drag:.8,life:.75+Math.random()*.55,size:.12+Math.random()*.14,glow:!1})}function m(p){for(const M of e){if(!M.active)continue;if(M.life-=p,M.life<=0){M.active=!1,M.mesh.visible=!1;continue}M.vel.y+=M.grav*p,M.vel.multiplyScalar(Math.exp(-M.drag*p)),M.mesh.position.addScaledVector(M.vel,p),M.mesh.rotation.x+=M.spin.x*p,M.mesh.rotation.y+=M.spin.y*p,M.mesh.rotation.z+=M.spin.z*p;const S=M.life/M.max;M.mesh.scale.setScalar(M.size*(.35+S*.9))}}function _(){for(const p of e)p.active=!1,p.mesh.visible=!1}function x(){let p=0;for(const M of e)M.active&&p++;return p}function g(p){s=Math.max(0,Math.min(1,p))}return{burst:l,dust:u,emit:c,dashTrail:f,shards:d,update:m,clear:_,activeCount:x,setDensity:g}}const am="bd3d.music.volume",cm="bd3d.sfx.volume",lm="bd3d.music.open",um="bd3d.music.lastQuery",fm="https://www.youtube.com",Fb="https://www.youtube.com/iframe_api",Ll="funk mix",Yi=[{id:"K4DyBUG242c",label:"On & On — NCS"},{id:"3nQNiWdeH2Q",label:"Heroes Tonight — NCS"},{id:"jfKfPfyJRdk",label:"lo-fi hip hop radio"},{id:"4xDzrJKXOOY",label:"synthwave radio"},{id:"bM7SZ5SBzyY",label:"reserva NCS"}],Lo=/^[A-Za-z0-9_-]{11}$/,Bb=/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|live\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i,zb=/[?&]list=([A-Za-z0-9_-]{12,})/,Gb=[n=>`https://api.piped.private.coffee/search?q=${encodeURIComponent(n)}&filter=videos`,n=>`https://pipedapi.ducks.party/search?q=${encodeURIComponent(n)}&filter=videos`],Vb=4e3;let Ph=!1,qn=!1,Qt=null,Kn=!1,Mr="",Ji=.85,Zi=!1,ss={kind:"none",id:"",label:""},ws=[],If="",Ua=0,wo=0,Ih=0;const dm=10,Ye={};function Hb(){try{return localStorage.getItem(lm)==="1"}catch{return!1}}function Wb(n){try{localStorage.setItem(lm,n?"1":"0")}catch{}}function Xb(){try{const n=parseFloat(localStorage.getItem(am));return Number.isFinite(n)?Math.max(0,Math.min(1,n)):.85}catch{return .85}}function qb(n){try{localStorage.setItem(am,String(n))}catch{}}function $b(){try{const n=parseFloat(localStorage.getItem(cm));return Number.isFinite(n)?Math.max(0,Math.min(1,n)):1}catch{return 1}}function Yb(n){try{localStorage.setItem(cm,String(n))}catch{}}function Lf(){try{return localStorage.getItem(um)||""}catch{return""}}function Dl(n){try{localStorage.setItem(um,n)}catch{}}function wc(){const n=String(window.location.origin||"");return!n||n==="null"||n.startsWith("file:")?"":n}function jb(n,e){const t=Lo.test(String(n))?String(n):Yi[0].id,i=new URLSearchParams;return i.set("enablejsapi","1"),i.set("playsinline","1"),i.set("rel","0"),i.set("modestbranding","1"),e&&i.set("origin",e),`${fm}/embed/${t}?${i.toString()}`}function Kb(){const n=Lf();if(n){const e=Cc(n);if(e.kind==="video")return e.id}return Yi[0].id}function Jt(n,e=!1){Ye.status&&(Ye.status.textContent=n,Ye.status.hidden=!n,Ye.statusTimer&&(clearTimeout(Ye.statusTimer),Ye.statusTimer=0),n&&!e&&(Ye.statusTimer=setTimeout(()=>{Ye.status&&(Ye.status.hidden=!0)},2600)))}function Cc(n){const e=String(n||"").trim();if(!e)return{kind:"empty",id:""};if(Lo.test(e))return{kind:"video",id:e};const t=e.match(zb);if(t&&/playlist|list=|music\.youtube\.com/i.test(e))return{kind:"playlist",id:t[1]};const i=e.match(Bb);return i?{kind:"video",id:i[1]}:/^(PL|UU|OLAK5uy_|RD|FL)[A-Za-z0-9_-]{10,}$/.test(e)?{kind:"playlist",id:e}:{kind:"text",id:""}}function Jb(n,e){const t=new AbortController,i=setTimeout(()=>t.abort(),e);return fetch(n,{signal:t.signal,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer"}).finally(()=>clearTimeout(i))}function Zb(n,e=dm){const t=[],i=r=>{const o=String(r||"");t.length>=e||Lo.test(o)&&!t.includes(o)&&t.push(o)};if(Array.isArray(n)){for(const r of n){if(t.length>=e)break;const a=String(r?.url||r?.shortUrl||"").match(/[?&]v=([A-Za-z0-9_-]{11})/);i(a?a[1]:r?.videoId||r?.id)}return t}const s=Array.isArray(n?.items)?n.items:[];for(const r of s){if(t.length>=e)break;const a=String(r?.url||r?.shortUrl||"").match(/[?&]v=([A-Za-z0-9_-]{11})/);i(a?a[1]:r?.videoId||r?.id)}return t}function Qb(n,e=dm){const t=String(n||"").trim();if(!t)return[];if(t.startsWith("{")||t.startsWith("["))try{const r=Zb(JSON.parse(t),e);if(r.length)return r}catch{}const i=[],s=r=>{i.length<e&&Lo.test(r)&&!i.includes(r)&&i.push(r)};for(const r of t.matchAll(/"videoId":"([A-Za-z0-9_-]{11})"/g))s(r[1]);for(const r of t.matchAll(/\/watch\?v=([A-Za-z0-9_-]{11})/g))s(r[1]);return i}function Oa(n,e,t=""){ws=n.filter(i=>i!==t),If=e||""}async function Lu(n){for(const e of Gb)try{const t=await Jb(e(n),Vb);if(!t.ok)continue;const i=Qb(await t.text());if(i.length)return i}catch{}return[]}function e1(){return window.YT&&window.YT.Player?Promise.resolve(window.YT.Player):new Promise((n,e)=>{const t=()=>{window.YT&&window.YT.Player?n(window.YT.Player):e(new Error("youtube-api-not-ready"))};window.onYouTubeIframeAPIReady=t;const i=document.createElement("script");i.src=Fb,i.async=!0,i.onerror=()=>e(new Error("youtube-api-error")),document.head.appendChild(i)})}function t1(){const n=document.getElementById("music-player-embed");if(n&&n.tagName==="IFRAME")return n;const e=document.getElementById("music-player-frame");if(!e)return null;if(e.tagName==="IFRAME")return e;const t=e.querySelector("iframe");return t&&t.tagName==="IFRAME"?t:null}function Du(n=0){const e=t1();return e?(e.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),e.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen"),e.setAttribute("allowfullscreen",""),!0):(n<25&&setTimeout(()=>Du(n+1),80),!1)}function hm(n){Ji=Math.max(0,Math.min(1,Number(n)||0)),qb(Ji),Qt&&Kn&&(Qt.setVolume(Math.round(Ji*100)),Zi&&Qt.mute())}function n1(){return Ji}function pm(n){Zi=!!n,Qt&&Kn&&(Zi?Qt.mute():Qt.unMute()),Ye.musicMute&&(Ye.musicMute.textContent=Zi?"🔇":"🔊")}function mm(n){const e=Math.max(0,Math.min(1,Number(n)||0));Ot.setVolume(e),Yb(e)}function i1(){return $b()}function zr(n,{cue:e=!1}={}){if(!Qt||!Kn||!Lo.test(String(n)))return!1;try{return e?Qt.cueVideoById(n):Qt.loadVideoById(n),!0}catch{return!1}}function gm(n,{cue:e=!1}={}){if(!Qt||!Kn||!n)return!1;try{return e?Qt.cuePlaylist({list:n,listType:"playlist"}):Qt.loadPlaylist({list:n,listType:"playlist"}),!0}catch{return!1}}function Ac(n,{cue:e=!1}={}){if(!Qt||!Kn)return!1;if(wo>=Yi.length)return Jt(`${n} — FALLBACK ESGOTADO: NENHUM VÍDEO TOCOU.`,!0),!1;const t=Yi[Ua%Yi.length];return Ua=(Ua+1)%Yi.length,wo+=1,zr(t.id,{cue:e})?(ss={kind:"fallback",id:t.id,label:t.label},Jt(`${n} — tentando ${t.label}`,!0),!0):!1}const s1=new Set([100,101,150]);function _m(n){const t=`YOUTUBE ERRO ${n}: ${{2:"ID de vídeo inválido.",5:"player HTML5 indisponível neste navegador.",100:"vídeo não encontrado ou privado.",101:"o dono não permite incorporação.",150:"o dono não permite incorporação.",153:"origem/referrer ausente — sirva o jogo por http:// (file:// não funciona)."}[n]||"falha de reprodução."}`;if(!s1.has(n)){if(n===153&&wc()&&r1()){Jt("ERRO 153 — RECRIANDO O PLAYER COM A ORIGEM DO SITE…",!0);return}Jt(t,!0);return}for(;ws.length;){const i=ws.shift();if(zr(i)){ss={kind:"search",id:i,label:If},Jt(`ERRO ${n} — PRÓXIMO RESULTADO DA BUSCA (${ws.length} NA FILA)`,!0);return}}Ac(`ERRO ${n}`)||Jt(`${t} — SEM CANDIDATOS NA FILA E FALLBACK ESGOTADO.`,!0)}function vm(){const n=window.YT;if(!n||!n.Player)return null;const e=document.getElementById("music-player-frame");if(!e)return null;const t=wc(),i=document.createElement("iframe");i.id="music-player-embed",i.className="music-player-embed",i.title="YouTube Mini Player",i.setAttribute("frameborder","0"),i.setAttribute("scrolling","no"),i.referrerPolicy="strict-origin-when-cross-origin",i.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),i.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen"),i.setAttribute("allowfullscreen",""),i.src=jb(Kb(),t),e.replaceChildren(i);const s={host:fm,events:{onReady:o=>{if(Qt=o.target,Kn=!0,Du(),Zi||Qt.unMute(),Qt.setVolume(Math.round(Ji*100)),Mr){const a=Mr;Mr="",xm(a,{fromQueue:!0})}else o1()},onStateChange:o=>{Number(o?.data)===1&&(wo=0,Jt(""))},onError:o=>{_m(Number(o?.data)||0)}}};t&&(s.origin=t);const r=new n.Player(i,s);return Du(),r}function r1(){if(Ih>=2)return!1;Ih+=1;try{Qt?.destroy?.()}catch{}return Qt=null,Kn=!1,!!vm()}function Uu(n,e,{cue:t=!1}={}){for(Oa(n,e,"");ws.length;){const i=ws.shift();if(zr(i,{cue:t}))return ss={kind:"search",id:i,label:e},i}return""}async function o1(){if(!Qt||!Kn)return;const n=Lf();if(n){const t=Cc(n);if(t.kind==="video"&&zr(t.id,{cue:!0})){ss={kind:"video",id:t.id,label:n};return}if(t.kind==="playlist"&&gm(t.id,{cue:!0})){ss={kind:"playlist",id:t.id,label:n};return}if(t.kind==="text"){const i=await Lu(n);if(i.length&&Uu(i,n,{cue:!0})){Jt(`MIX: ${n}`);return}}}const e=await Lu(Ll);if(e.length&&Uu(e,Ll,{cue:!0})){Jt(`MIX: ${Ll}`);return}Ac("busca automática indisponível",{cue:!0})}async function xm(n,{fromQueue:e=!1}={}){const t=String(n||"").trim(),i=Cc(t);if(wo=0,i.kind==="empty")return Jt("DIGITE UM LINK, UM ID OU UM TERMO DE BUSCA.",!0),{ok:!1,reason:"empty"};if(i.kind==="video")return Dl(t),e||Oa([],""),Kn?zr(i.id)?(ss={kind:"video",id:i.id,label:t},Jt(`TOCANDO VÍDEO ${i.id}`),{ok:!0,kind:"video",id:i.id}):(Jt("NÃO CONSEGUI CARREGAR ESSE VÍDEO — TENTE OUTRO ID OU LINK.",!0),{ok:!1,reason:"load-failed"}):(Mr=t,Jt("PLAYER AINDA CARREGANDO — O VÍDEO ENTRA ASSIM QUE ELE ABRIR.",!0),{ok:!0,kind:"video",id:i.id,queued:!0});if(i.kind==="playlist")return Dl(t),Oa([],""),Kn?gm(i.id)?(ss={kind:"playlist",id:i.id,label:t},Jt("TOCANDO PLAYLIST"),{ok:!0,kind:"playlist",id:i.id}):(Jt("NÃO CONSEGUI CARREGAR ESSA PLAYLIST — TENTE OUTRO LINK.",!0),{ok:!1,reason:"load-failed"}):(Mr=t,Jt("PLAYER AINDA CARREGANDO — A PLAYLIST ENTRA ASSIM QUE ELE ABRIR.",!0),{ok:!0,kind:"playlist",id:i.id,queued:!0});Dl(t),Jt(`PROCURANDO: ${t}`);const s=await Lu(t);if(s.length){if(Kn){const r=Uu(s,t);if(r)return Jt(`TOCANDO: ${t}`),{ok:!0,kind:"search",id:r,candidates:s.length}}else if(!e)return Oa(s,t,s[0]),Mr=`https://www.youtube.com/watch?v=${s[0]}`,{ok:!0,kind:"search",id:s[0],queued:!0,candidates:s.length}}return Ac("busca por texto indisponível sem API key"),{ok:!1,reason:"search-unavailable"}}function ym(n){return xm(n)}function a1(){Ye.toggle&&Ye.toggle.addEventListener("click",()=>Co(!qn)),Ye.close&&Ye.close.addEventListener("click",()=>Co(!1)),Ye.musicVol&&Ye.musicVol.addEventListener("input",()=>{hm(Number(Ye.musicVol.value)/100)}),Ye.musicMute&&Ye.musicMute.addEventListener("click",()=>pm(!Zi)),Ye.sfxVol&&Ye.sfxVol.addEventListener("input",()=>{mm(Number(Ye.sfxVol.value)/100)}),Ye.searchForm&&Ye.searchForm.addEventListener("submit",n=>{n.preventDefault(),ym(Ye.searchInput?Ye.searchInput.value:"")})}function Co(n){return qn=!!n,Ye.panel&&Ye.panel.classList.toggle("music-panel-closed",!qn),Ye.toggle&&(Ye.toggle.classList.toggle("on",qn),Ye.toggle.setAttribute("aria-expanded",String(qn))),Wb(qn),qn}function c1(){if(Ph)return;const n=document.getElementById("music-panel"),e=document.getElementById("music-toggle");if(!(!n||!e)){if(Ph=!0,Ye.panel=n,Ye.toggle=e,Ye.close=document.getElementById("music-close"),Ye.musicVol=document.getElementById("music-vol"),Ye.musicMute=document.getElementById("music-mute"),Ye.sfxVol=document.getElementById("sfx-vol"),Ye.searchForm=document.getElementById("music-search-form"),Ye.searchInput=document.getElementById("music-search-input"),Ye.status=document.getElementById("music-status"),Ji=Xb(),Ye.musicVol&&(Ye.musicVol.value=String(Math.round(Ji*100))),Ye.musicMute&&(Ye.musicMute.textContent=Zi?"🔇":"🔊"),a1(),qn=Hb(),Ye.panel&&Ye.panel.classList.toggle("music-panel-closed",!qn),Ye.toggle&&(Ye.toggle.classList.toggle("on",qn),Ye.toggle.setAttribute("aria-expanded",String(qn))),!wc()){Jt("ERRO 153: ABRA O JOGO POR http:// OU https:// (Vercel ou npm run serve) — file:// NÃO TEM ORIGEM.",!0);return}e1().then(()=>vm()).catch(()=>{Jt("YOUTUBE INDISPONÍVEL — SEM REDE OU BLOQUEADO PELO NAVEGADOR.",!0)})}}function l1(){return{open:qn,musicVolume:Ji,musicMuted:Zi,ytReady:Kn,ytPlayerCreated:!!Qt,origin:wc(),lastQuery:Lf(),lastPlayback:ss,searchQueue:[...ws],searchQueueLabel:If,fallback:{cursor:Ua,tries:wo,size:Yi.length}}}window.BlockDashMusic={open:()=>Co(!0),close:()=>Co(!1),isOpen:()=>!Ye.panel?.classList.contains("music-panel-closed"),setMusicVolume:hm,getMusicVolume:n1,setMusicMuted:pm,setSfxVolume:mm,getSfxVolume:i1,audio:Ot,searchMusic:ym,playVideo:n=>zr(n),parseInput:Cc,getState:l1,getFallbacks:()=>Yi.map(n=>({...n})),playNextFallback:n=>Ac(n||"manual"),handlePlayerError:n=>_m(Number(n)||0)};window.addEventListener("keydown",n=>{n.key==="Escape"&&(!Ye.panel||Ye.panel.classList.contains("music-panel-closed")||(n.stopPropagation(),n.preventDefault(),Co(!1)))},!0);class u1{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return f1(e).buffer}}function f1(n){let e=0;for(const s of n)e+=s.byteLength;const t=new Uint8Array(e);let i=0;for(const s of n){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Mm(n){return new d1(n).unpack()}function Sm(n){const e=new h1,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class d1{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){const t={};for(let i=0;i<e;i++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class h1{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const i=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new u1,this._textEncoder=new TextEncoder}}let bm=!0,Tm=!0;function lo(n,e,t){const i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ns(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Df("Unable to polyfill events");return}const s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=u=>{const f=t(u);f&&(c.handleEvent?c.handleEvent(f):c(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function p1(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(bm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function m1(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Tm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Df(){if(typeof window=="object"){if(bm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Uf(n,e){Tm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function g1(n){const e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){const i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){const s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(lo(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(lo(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(lo(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=lo(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Lh(n){return Object.prototype.toString.call(n)==="[object Object]"}function Em(n){return Lh(n)?Object.keys(n).reduce(function(e,t){const i=Lh(n[t]),s=i?Em(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Ou(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Ou(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Ou(n,n.get(s),t)})}))}function Dh(n,e,t){const i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Ou(n,a,s)})}),s}const Uh=Df;function wm(n,e){if(e.version>=64)return;const t=n&&n.navigator;if(!t.mediaDevices)return;const i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const f=function(d,m){return d?d+m.charAt(0).toUpperCase()+m.slice(1):m==="deviceId"?"sourceId":m};if(u.ideal!==void 0){c.optional=c.optional||[];let d={};typeof u.ideal=="number"?(d[f("min",l)]=u.ideal,c.optional.push(d),d={},d[f("max",l)]=u.ideal,c.optional.push(d)):(d[f("",l)]=u.ideal,c.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[f("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[f(d,l)]=u[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(u,f,d){f in u&&!(d in u)&&(u[d]=u[f],delete u[f])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(_=>_.kind==="videoinput");let m=d.find(_=>f.some(x=>_.label.toLowerCase().includes(x)));return!m&&d.length&&f.includes("back")&&(m=d[d.length-1]),m&&(a.video.deviceId=l.exact?{exact:m.deviceId}:{ideal:m.deviceId}),a.video=i(a.video),Uh("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return Uh("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,u=>{t.webkitGetUserMedia(u,c,f=>{l&&l(r(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function Cm(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Am(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ns(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Rm(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){const e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Pm(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){const i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){const o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Dh(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){const i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){const r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ns(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Dh(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;const t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Im(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};const s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Lm(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Im(n);const t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};const i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(m=>m.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const f=new n.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}i.apply(this,[u])};const s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const _=this._streams[f.id];if(_)_.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const x=new n.MediaStream([u]);this._streams[f.id]=x,this._reverseStreams[x.id]=f,this.addStream(x)}return this.getSenders().find(x=>x.track===u)};function r(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const m=l._reverseStreams[d],_=l._streams[m.id];f=f.replace(new RegExp(_.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const m=l._reverseStreams[d],_=l._streams[m.id];f=f.replace(new RegExp(m.id,"g"),_.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){const u=n.RTCPeerConnection.prototype[l],f={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[_=>{const x=r(this,_);d[0].apply(null,[x])},_=>{d[1]&&d[1].apply(null,_)},arguments[2]]):u.apply(this,arguments).then(_=>r(this,_))}};n.RTCPeerConnection.prototype[l]=f[l]});const a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(m=>{this._streams[m].getTracks().find(x=>u.track===x)&&(d=this._streams[m])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Nu(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Dm(n,e){e.version>102||Ns(n,"negotiationneeded",t=>{const i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}const Oh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Dm,shimAddTrackRemoveTrack:Lm,shimAddTrackRemoveTrackWithNative:Im,shimGetSendersWithDtmf:Rm,shimGetUserMedia:wm,shimMediaStream:Cm,shimOnTrack:Am,shimPeerConnection:Nu,shimSenderReceiverGetStats:Pm},Symbol.toStringTag,{value:"Module"}));function Um(n,e){const t=n&&n.navigator;if(!t.mediaDevices)return;const i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Uf("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){const o=i.prototype.getSettings;i.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){const o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function _1(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Om(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ku(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Nm(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,f)=>{c.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function km(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;const e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Fm(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;const e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){const i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ns(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Bm(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Uf("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function zm(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Gm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Vm(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;const t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Hm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Wm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Nh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Gm,shimCreateAnswer:Wm,shimCreateOffer:Hm,shimGetDisplayMedia:_1,shimGetParameters:Vm,shimGetStats:Nm,shimGetUserMedia:Um,shimOnTrack:Om,shimPeerConnection:ku,shimRTCDataChannel:zm,shimReceiverGetStats:Fm,shimRemoveStream:Bm,shimSenderGetStats:km},Symbol.toStringTag,{value:"Module"}));function Xm(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function qm(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){const i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function $m(n){if(typeof n!="object"||!n.RTCPeerConnection)return;const e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d},e.createAnswer=function(l,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d};let a=function(c,l,u){const f=s.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f};e.setLocalDescription=a,a=function(c,l,u){const f=r.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f},e.setRemoteDescription=a,a=function(c,l,u){const f=o.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f},e.addIceCandidate=a}function Ym(n){const e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(jm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function jm(n){return n&&n.video!==void 0?Object.assign({},n,{video:Em(n.video)}):n}function Km(n){if(!n.RTCPeerConnection)return;const e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){const r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Uf("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Jm(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Zm(n){const e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Qm(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}const kh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Qm,shimCallbacksAPI:$m,shimConstraints:jm,shimCreateOfferLegacy:Zm,shimGetUserMedia:Ym,shimLocalStreamsAPI:Xm,shimRTCIceServerUrls:Km,shimRemoteStreamsAPI:qm,shimTrackEventTransceiver:Jm},Symbol.toStringTag,{value:"Module"}));function v1(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Ul={exports:{}},Fh;function x1(){return Fh||(Fh=1,(function(n){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(i=>i.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const i=e.splitSections(t);return i&&i[0]},e.getMediaSections=function(t){const i=e.splitSections(t);return i.shift(),i},e.matchPrefix=function(t,i){return e.splitLines(t).filter(s=>s.indexOf(i)===0)},e.parseCandidate=function(t){let i;t.indexOf("a=candidate:")===0?i=t.substring(12).split(" "):i=t.substring(10).split(" ");const s={foundation:i[0],component:{1:"rtp",2:"rtcp"}[i[1]]||i[1],protocol:i[2].toLowerCase(),priority:parseInt(i[3],10),ip:i[4],address:i[4],port:parseInt(i[5],10),type:i[7]};for(let r=8;r<i.length;r+=2)switch(i[r]){case"raddr":s.relatedAddress=i[r+1];break;case"rport":s.relatedPort=parseInt(i[r+1],10);break;case"tcptype":s.tcpType=i[r+1];break;case"ufrag":s.ufrag=i[r+1],s.usernameFragment=i[r+1];break;default:s[i[r]]===void 0&&(s[i[r]]=i[r+1]);break}return s},e.writeCandidate=function(t){const i=[];i.push(t.foundation);const s=t.component;s==="rtp"?i.push(1):s==="rtcp"?i.push(2):i.push(s),i.push(t.protocol.toUpperCase()),i.push(t.priority),i.push(t.address||t.ip),i.push(t.port);const r=t.type;return i.push("typ"),i.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(i.push("raddr"),i.push(t.relatedAddress),i.push("rport"),i.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(i.push("tcptype"),i.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(i.push("ufrag"),i.push(t.usernameFragment||t.ufrag)),"candidate:"+i.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let i=t.substring(9).split(" ");const s={payloadType:parseInt(i.shift(),10)};return i=i[0].split("/"),s.name=i[0],s.clockRate=parseInt(i[1],10),s.channels=i.length===3?parseInt(i[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let i=t.payloadType;t.preferredPayloadType!==void 0&&(i=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+i+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const i=t.substring(9).split(" ");return{id:parseInt(i[0],10),direction:i[0].indexOf("/")>0?i[0].split("/")[1]:"sendrecv",uri:i[1],attributes:i.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const i={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");i[o.trim()]=a.length?a.join("="):void 0}return i},e.writeFmtp=function(t){let i="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),i+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return i},e.parseRtcpFb=function(t){const i=t.substring(t.indexOf(" ")+1).split(" ");return{type:i.shift(),parameter:i.join(" ")}},e.writeRtcpFb=function(t){let i="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{i+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),i},e.parseSsrcMedia=function(t){const i=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,i),10)},r=t.indexOf(":",i);return r>-1?(s.attribute=t.substring(i+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(i+1),s},e.parseSsrcGroup=function(t){const i=t.substring(13).split(" ");return{semantics:i.shift(),ssrcs:i.map(s=>parseInt(s,10))}},e.getMid=function(t){const i=e.matchPrefix(t,"a=mid:")[0];if(i)return i.substring(6)},e.parseFingerprint=function(t){const i=t.substring(14).split(" ");return{algorithm:i[0].toLowerCase(),value:i[1].toUpperCase()}},e.getDtlsParameters=function(t,i){return{role:"auto",fingerprints:e.matchPrefix(t+i,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,i){let s="a=setup:"+i+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const i=t.substring(9).split(" ");return{tag:parseInt(i[0],10),cryptoSuite:i[1],keyParams:i[2],sessionParams:i.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const i=t.substring(7).split("|");return{keyMethod:"inline",keySalt:i[0],lifeTime:i[1],mkiValue:i[2]?i[2].split(":")[0]:void 0,mkiLength:i[2]?i[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,i){return e.matchPrefix(t+i,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,i){const s=e.matchPrefix(t+i,"a=ice-ufrag:")[0],r=e.matchPrefix(t+i,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let i="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(i+=`a=ice-lite\r
`),i},e.parseRtpParameters=function(t){const i={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");i.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const u=e.parseRtpMap(l),f=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(u.parameters=f.length?e.parseFmtp(f[0]):{},u.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),i.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":i.fecMechanisms.push(u.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{i.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return i.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(u=>u.type===c.type&&u.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),i},e.writeRtpDescription=function(t,i){let s="";s+="m="+t+" ",s+=i.codecs.length>0?"9":"0",s+=" "+(i.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=i.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,i.codecs.forEach(o=>{s+=e.writeRtpMap(o),s+=e.writeFmtp(o),s+=e.writeRtcpFb(o)});let r=0;return i.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),i.headerExtensions&&i.headerExtensions.forEach(o=>{s+=e.writeExtmap(o)}),s},e.parseRtpEncodingParameters=function(t){const i=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(d=>e.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const u=e.matchPrefix(t,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(_=>parseInt(_,10)));u.length>0&&u[0].length>1&&u[0][0]===c&&(l=u[0][1]),s.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let m={ssrc:c,codecPayloadType:parseInt(d.parameters.apt,10)};c&&l&&(m.rtx={ssrc:l}),i.push(m),r&&(m=JSON.parse(JSON.stringify(m)),m.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},i.push(m))}}),i.length===0&&c&&i.push({ssrc:c});let f=e.matchPrefix(t,"b=");return f.length&&(f[0].indexOf("b=TIAS:")===0?f=parseInt(f[0].substring(7),10):f[0].indexOf("b=AS:")===0?f=parseInt(f[0].substring(5),10)*1e3*.95-2e3*8:f=void 0,i.forEach(d=>{d.maxBitrate=f})),i},e.parseRtcpParameters=function(t){const i={},s=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(i.cname=s.value,i.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");i.reducedSize=r.length>0,i.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return i.mux=o.length>0,i},e.writeRtcpParameters=function(t){let i="";return t.reducedSize&&(i+=`a=rtcp-rsize\r
`),t.mux&&(i+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(i+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),i},e.parseMsid=function(t){let i;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return i=s[0].substring(7).split(" "),{stream:i[0],track:i[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return i=r[0].value.split(" "),{stream:i[0],track:i[1]}},e.parseSctpDescription=function(t){const i=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:i.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,i){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+i.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+i.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+i.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+i.port+" "+i.protocol+` 65535\r
`],i.maxMessageSize!==void 0&&s.push("a=max-message-size:"+i.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,i,s){let r;const o=i!==void 0?i:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,i){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return i?e.getDirection(i):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const i=e.splitLines(t);for(let s=0;s<i.length;s++)if(i[s].length<2||i[s].charAt(1)!=="=")return!1;return!0},n.exports=e})(Ul)),Ul.exports}var e0=x1();const Sr=v1(e0),y1=Z0({__proto__:null,default:Sr},[e0]);function Na(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;const e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){const s=new e(i),r=Sr.parseCandidate(i.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ns(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Fu(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ns(n,"icecandidate",e=>{if(e.candidate){const t=Sr.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ka(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=Sr.splitSections(a.sdp);return c.shift(),c.some(l=>{const u=Sr.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const u=Sr.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=i(arguments[0]),l=s(c),u=r(arguments[0],c);let f;l===0&&u===0?f=Number.POSITIVE_INFINITY:l===0||u===0?f=Math.max(l,u):f=Math.min(l,u);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return f}}),this._sctp=d}return o.apply(this,arguments)}}function Fa(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){const r=i.apply(this,arguments);return t(r,this),r},Ns(n,"datachannel",s=>(t(s.channel,s.target),s))}function Bu(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;const e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function zu(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Ba(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function za(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const M1=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:zu,shimAddIceCandidateNullOrEmpty:Ba,shimConnectionState:Bu,shimMaxMessageSize:ka,shimParameterlessSetLocalDescription:za,shimRTCIceCandidate:Na,shimRTCIceCandidateRelayProtocol:Fu,shimSendThrowTypeError:Fa},Symbol.toStringTag,{value:"Module"}));function S1({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Df,i=g1(n),s={browserDetails:i,commonShim:M1,extractVersion:lo,disableLog:p1,disableWarnings:m1,sdp:y1};switch(i.browser){case"chrome":if(!Oh||!Nu||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Oh,Ba(n,i),za(n),wm(n,i),Cm(n),Nu(n,i),Am(n,i),Lm(n,i),Rm(n),Pm(n,i),Dm(n,i),Na(n),Fu(n),Bu(n),ka(n,i),Fa(n,i),zu(n,i);break;case"firefox":if(!Nh||!ku||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Nh,Ba(n,i),za(n),Um(n,i),ku(n,i),Nm(n,i),Om(n),Bm(n),km(n),Fm(n),zm(n),Gm(n,i),Vm(n,i),Hm(n,i),Wm(n,i),Na(n),Bu(n),ka(n,i),Fa(n,i);break;case"safari":if(!kh||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=kh,Ba(n,i),za(n),Km(n),Zm(n),$m(n),Xm(n),qm(n),Jm(n),Ym(n),Qm(n),Na(n),Fu(n),ka(n,i),Fa(n,i),zu(n,i);break;default:t("Unsupported browser!");break}return s}const Bh=S1({window:typeof window>"u"?void 0:window});function ks(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}class t0{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU);let r=0,o=0;for(;o<i;){const a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}}function b1(n){let e=0;for(const s of n)e+=s.byteLength;const t=new Uint8Array(e);let i=0;for(const s of n)t.set(s,i),i+=s.byteLength;return t}const Ol=Bh.default||Bh,oo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Ol.browserDetails.browser}getVersion(){return Ol.browserDetails.version||0}isUnifiedPlanSupported(){const n=this.getBrowser(),e=Ol.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},T1=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),n0=()=>Math.random().toString(36).slice(2),zh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class E1 extends t0{noop(){}blobToArrayBuffer(e,t){const i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=zh,this.browser=oo.getBrowser(),this.browserVersion=oo.getVersion(),this.pack=Sm,this.unpack=Mm,this.supports=(function(){const t={browser:oo.isBrowserSupported(),webRTC:oo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(zh),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!oo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=T1,this.randomToken=n0}}const An=new E1,w1="PeerJS: ";class C1{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const i=[w1,...t];for(const s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}}var Ve=new C1,Of={},A1=Object.prototype.hasOwnProperty,En="~";function Ao(){}Object.create&&(Ao.prototype=Object.create(null),new Ao().__proto__||(En=!1));function R1(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function i0(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new R1(t,i||n,s),o=En?En+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Ga(n,e){--n._eventsCount===0?n._events=new Ao:delete n._events[e]}function _n(){this._events=new Ao,this._eventsCount=0}_n.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)A1.call(t,i)&&e.push(En?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};_n.prototype.listeners=function(e){var t=En?En+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};_n.prototype.listenerCount=function(e){var t=En?En+e:e,i=this._events[t];return i?i.fn?1:i.length:0};_n.prototype.emit=function(e,t,i,s,r,o){var a=En?En+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,f;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];c.fn.apply(c.context,u)}else{var d=c.length,m;for(f=0;f<d;f++)switch(c[f].once&&this.removeListener(e,c[f].fn,void 0,!0),l){case 1:c[f].fn.call(c[f].context);break;case 2:c[f].fn.call(c[f].context,t);break;case 3:c[f].fn.call(c[f].context,t,i);break;case 4:c[f].fn.call(c[f].context,t,i,s);break;default:if(!u)for(m=1,u=new Array(l-1);m<l;m++)u[m-1]=arguments[m];c[f].fn.apply(c[f].context,u)}}return!0};_n.prototype.on=function(e,t,i){return i0(this,e,t,i,!1)};_n.prototype.once=function(e,t,i){return i0(this,e,t,i,!0)};_n.prototype.removeListener=function(e,t,i,s){var r=En?En+e:e;if(!this._events[r])return this;if(!t)return Ga(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Ga(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Ga(this,r)}return this};_n.prototype.removeAllListeners=function(e){var t;return e?(t=En?En+e:e,this._events[t]&&Ga(this,t)):(this._events=new Ao,this._eventsCount=0),this};_n.prototype.off=_n.prototype.removeListener;_n.prototype.addListener=_n.prototype.on;_n.prefixed=En;_n.EventEmitter=_n;Of=_n;var Fs={};ks(Fs,"ConnectionType",()=>Qi);ks(Fs,"PeerErrorType",()=>Kt);ks(Fs,"BaseConnectionErrorType",()=>Gu);ks(Fs,"DataConnectionErrorType",()=>Nf);ks(Fs,"SerializationType",()=>Rc);ks(Fs,"SocketEventType",()=>ji);ks(Fs,"ServerMessageType",()=>fn);var Qi=(function(n){return n.Data="data",n.Media="media",n})({}),Kt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Gu=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Nf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Rc=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ji=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),fn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({});const s0="1.5.5";class P1 extends Of.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;const i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+s0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ve.log("Server message received:",r)}catch{Ve.log("Invalid server message",s.data);return}this.emit(ji.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ve.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ji.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ve.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ve.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:fn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ji.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class r0{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Qi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ve.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ve.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ve.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:fn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ve.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Gu.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ve.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Gu.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ve.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ve.log("Listening for data channel"),e.ondatachannel=o=>{Ve.log("Received data channel");const a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Ve.log("Listening for remote stream"),e.ontrack=o=>{Ve.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,i);if(c.type===Qi.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ve.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let i=!1;const s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createOffer(this.connection.options.constraints);Ve.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ve.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Qi.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:fn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Kt.WebRTC,s),Ve.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Kt.WebRTC,i),Ve.log("Failed to createOffer, ",i)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createAnswer();Ve.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ve.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:fn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Kt.WebRTC,s),Ve.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Kt.WebRTC,i),Ve.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const i=this.connection.peerConnection,s=this.connection.provider;Ve.log("Setting remote description",t);const r=this;try{await i.setRemoteDescription(t),Ve.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Kt.WebRTC,o),Ve.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ve.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ve.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Kt.WebRTC,t),Ve.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ve.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ve.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ve.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class o0 extends Of.EventEmitter{emitError(e,t){Ve.error("Error:",t),this.emit("error",new I1(`${e}`,t))}}class I1 extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class a0 extends o0{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}}var sf;const vo=class vo extends a0{get type(){return Qi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||vo.ID_PREFIX+An.randomToken(),this._negotiator=new r0(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ve.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,i=e.payload;switch(e.type){case fn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case fn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ve.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ve.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const i=this.provider._getMessages(this.connectionId);for(const s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};sf=new WeakMap,Yr(vo,sf,vo.ID_PREFIX="mc_");let rc=vo;class L1{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",s0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ve.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==An.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===An.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ve.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var rf,of;const Ss=class Ss extends a0{get type(){return Qi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||Ss.ID_PREFIX+n0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new r0(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ve.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Nf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case fn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case fn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ve.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};rf=new WeakMap,of=new WeakMap,Yr(Ss,rf,Ss.ID_PREFIX="dc_"),Yr(Ss,of,Ss.MAX_BUFFERED_AMOUNT=8388608);let oc=Ss;class kf extends oc{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>oc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ve.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Nl extends kf{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new t0,this.serialization=Rc.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Mm(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];const s=b1(i.data);this._handleDataMessage({data:s})}}_send(e,t){const i=Sm(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Ve.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const i of t)this.send(i,!0)}}class D1 extends kf{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Rc.None}}class U1 extends kf{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const i=this.encoder.encode(this.stringify(e));if(i.byteLength>=An.chunkedMTU){this.emitError(Nf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Rc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var af;const xo=class xo extends o0{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:D1,json:U1,binary:Nl,"binary-utf8":Nl,default:Nl},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:An.CLOUD_HOST,port:An.CLOUD_PORT,path:"/",key:xo.DEFAULT_KEY,token:An.randomToken(),config:An.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==An.CLOUD_HOST?this._options.secure=An.isSecure():this._options.host==An.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ve.setLogFunction(this._options.logFunction),Ve.logLevel=this._options.debug||0,this._api=new L1(t),this._socket=this._createServerConnection(),!An.supports.audioVideo&&!An.supports.data){this._delayedAbort(Kt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!An.validateId(i)){this._delayedAbort(Kt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Kt.ServerError,s))}_createServerConnection(){const e=new P1(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ji.Message,t=>{this._handleMessage(t)}),e.on(ji.Error,t=>{this._abort(Kt.SocketError,t)}),e.on(ji.Disconnected,()=>{this.disconnected||(this.emitError(Kt.Network,"Lost connection to server."),this.disconnect())}),e.on(ji.Close,()=>{this.disconnected||this._abort(Kt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,i=e.payload,s=e.src;switch(t){case fn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case fn.Error:this._abort(Kt.ServerError,i.msg);break;case fn.IdTaken:this._abort(Kt.UnavailableID,`ID "${this.id}" is taken`);break;case fn.InvalidKey:this._abort(Kt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case fn.Leave:Ve.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case fn.Expire:this.emitError(Kt.PeerUnavailable,`Could not connect to peer ${s}`);break;case fn.Offer:{const r=i.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Ve.warn(`Offer received for existing Connection ID:${r}`)),i.type===Qi.Media){const c=new rc(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Qi.Data){const c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ve.warn(`Received malformed connection type:${i.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!i){Ve.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ve.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Kt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ve.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new rc(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ve.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const i=this._connections.get(e);if(!i)return null;for(const s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ve.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ve.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const i of t)i.close()}disconnect(){if(this.disconnected)return;const e=this.id;Ve.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ve.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ve.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Kt.ServerError,t))}};af=new WeakMap,Yr(xo,af,xo.DEFAULT_KEY="peerjs");let ac=xo;const O1=40,N1=32,Pc=64,k1=8,F1=4095,kl=250,Va=150,c0=86400*7,B1=/^[a-z0-9_-]+$/i,z1=/^[A-Za-z0-9_]+$/,G1=new Set(["void","laser","hazard","fence"]);function ii(n,e){return typeof n=="number"&&Number.isFinite(n)&&Math.abs(n)<=e}function tn(n,e,t){return typeof n!="number"||!Number.isInteger(n)?null:n>=e&&n<=t?n:null}function Gr(n,e,t=null){return typeof n!="string"||n.length===0||n.length>e||t&&!t.test(n)?null:n}function l0(n){return Gr(n,N1,B1)}function u0(n){return!n||typeof n!="object"||!ii(n.x,kl)||!ii(n.y,kl)||!ii(n.z,kl*2)?null:{x:n.x,y:n.y,z:n.z,vx:ii(n.vx,Va)?n.vx:0,vy:ii(n.vy,Va)?n.vy:0,vz:ii(n.vz,Va)?n.vz:0,dashing:n.dashing===!0,alive:n.alive!==!1,run:ii(n.run,30)?Math.max(0,n.run):0,grounded:n.grounded===!0,facing:ii(n.facing,Math.PI*4)?n.facing:0,skin:l0(n.skin)||void 0}}function V1(n,e){const t=u0(n);if(!t)return null;const i=tn(n.slot,0,e-1);if(i==null)return null;const s=Gr(n.id,Pc);return s?{slot:i,id:s,...t}:{slot:i,...t}}function Ff(n,e){if(!n||typeof n!="object"||Array.isArray(n))return;const t={};let i=0;for(const[s,r]of Object.entries(n)){if(i>=e)break;const o=tn(Number(s),0,e-1),a=tn(r,0,999999);o!=null&&a!=null&&(t[o]=a,i+=1)}return t}function H1(n){const e=u0(n);if(!e)return null;const t=tn(n.seq,0,2147483647);return t==null?null:{type:"state",seq:t,...e}}function f0(n){const e=tn(n.wallSeq,1,2147483647),t=tn(n.boxIndex,0,F1);return e==null||t==null?null:{type:"break",wallSeq:e,boxIndex:t}}function d0(n,e){if(e==null)return null;const t=Gr(n.emoji,k1);return t==null?null:{type:"emote",slot:e,emoji:t}}function h0(n,e){if(e==null)return null;const t=Gr(n.id,Pc),i={type:"elim",slot:e,cause:G1.has(n.cause)?n.cause:"void"};return t&&(i.id=t),i}function W1(n){const e=Gr(n.name,O1,z1),t=tn(n.wave,1,9999),i=ii(n.speed,Va)?Math.max(0,n.speed):null,s=tn(n.seq,1,2147483647),r=ii(n.t,c0)&&n.t>=0?n.t:null;return e==null||t==null||i==null||s==null||r==null?null:{type:"spawn",name:e,wave:t,speed:i,seq:s,t:r}}function X1(n,e=16){const t=tn(n.seed,0,4294967295);if(t==null)return null;const i=[];if(Array.isArray(n.humans))for(const s of n.humans.slice(0,e))tn(s,0,e-1)!=null&&!i.includes(s)&&i.push(s);return{type:"start",seed:t,humans:i,scores:Ff(n.scores,e)}}function q1(n,e=16){const t=tn(n.slot,0,e-1);if(t==null)return null;const i={type:"win",slot:t,scores:Ff(n.scores,e)},s=Gr(n.id,Pc);return s&&(i.id=s),i}function $1(n,e=16){const t=tn(n.seq,0,2147483647),i=ii(n.t,c0)&&n.t>=0?n.t:null;if(t==null||i==null)return null;const s=[];if(Array.isArray(n.p))for(const r of n.p.slice(0,e)){const o=V1(r,e);o&&s.push(o)}return{type:"snap",seq:t,t:i,p:s}}function Y1(n,e=16){const t=tn(n.max,2,64)??e,i={};if(n.slots&&typeof n.slots=="object"&&!Array.isArray(n.slots)){let r=0;for(const[o,a]of Object.entries(n.slots)){if(r>=t)break;tn(a,1,t-1)!=null&&typeof o=="string"&&o.length<=Pc&&(i[o]=a,r+=1)}}return{type:"lobby",count:tn(n.count,1,t)??1+Object.keys(i).length,max:t,slots:i,scores:Ff(n.scores,t)}}function j1(n,e=16){const t=tn(n.slot,0,63);if(t==null)return null;const i=tn(n.maxPlayers,2,64)??e;return{type:"welcome",slot:t,maxPlayers:i}}const Vu="bd3d-",Gh="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function K1(){let n="";for(let e=0;e<4;e++)n+=Gh[Math.floor(Math.random()*Gh.length)];return n}function Bf(n){return String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4)}const D={role:"offline",peer:null,code:"",selfId:"",selfSlot:-1,maxPlayers:16,conns:new Map,posConns:new Map,eventConn:null,posConn:null,slotByPeer:new Map,peerBySlot:new Map,peerSkins:new Map,clientStates:new Map,scoresSnapshot:null,localSkin:()=>"cyan",handlers:{}};function J1(n){Object.assign(D.handlers,n)}function Oi(n){D.handlers.onStatus&&D.handlers.onStatus(n)}function Ro(n){if(!n||!n.open)return!1;const e=n.dataChannel;return!(e&&e.readyState&&e.readyState!=="open")}const Z1=5e3;function es(n){!n||!n.__posOpenTimer||(clearTimeout(n.__posOpenTimer),n.__posOpenTimer=0)}function p0(n,e){es(n),n.__posOpenTimer=setTimeout(()=>{if(n.__posOpenTimer=0,!Ro(n)){e&&e();try{n.close()}catch{}}},Z1)}function Fi(n,e){if(!Ro(n))return!1;try{return n.send(e),!0}catch{return!1}}function m0(){for(let n=1;n<D.maxPlayers;n++)if(!D.peerBySlot.has(n))return n;return-1}function g0(){return{type:"lobby",count:1+D.slotByPeer.size,max:D.maxPlayers,slots:Object.fromEntries(D.slotByPeer),scores:D.scoresSnapshot||void 0}}function Hu(){const n=g0();gi(n),D.handlers.onLobby&&D.handlers.onLobby(n)}function Q1(n){const e=n.metadata&&n.metadata.channel==="pos",t=n.peer;n.on("error",()=>{}),e&&p0(n,()=>{D.posConns.get(t)===n&&D.posConns.delete(t)}),n.on("open",()=>{if(D.role!=="host"||!D.peer)return;if(e){es(n),D.posConns.set(t,n);return}if(D.slotByPeer.has(t))return;const i=m0();if(i<0){Fi(n,{type:"full"}),setTimeout(()=>{try{n.close()}catch{}},60);return}D.slotByPeer.set(t,i),D.peerBySlot.set(i,t),D.conns.set(t,n),Fi(n,{type:"welcome",slot:i,maxPlayers:D.maxPlayers}),Hu()}),n.on("data",i=>{!i||typeof i!="object"||eT(t,i)}),n.on("close",()=>{if(es(n),e){D.posConns.get(t)===n&&D.posConns.delete(t);return}const i=D.slotByPeer.get(t);D.conns.delete(t),D.slotByPeer.delete(t),D.clientStates.delete(t),D.peerSkins.delete(t),i!=null&&(D.peerBySlot.delete(i),D.handlers.onPeerGone&&D.handlers.onPeerGone(t,i)),D.role==="host"&&Hu()})}function eT(n,e){const t=D.slotByPeer.has(n)?D.slotByPeer.get(n):null;switch(e.type){case"hello":{const i=l0(e.skin);i&&D.peerSkins.set(n,i),Hu();break}case"state":{const i=H1(e);if(!i)return;if(i.skin&&D.peerSkins.set(n,i.skin),D.clientStates.set(n,i),!D.slotByPeer.has(n)){const s=m0();s>=0&&(D.slotByPeer.set(n,s),D.peerBySlot.set(s,n))}D.handlers.onClientState&&D.handlers.onClientState(n,i);break}case"break":{const i=f0(e);i&&D.handlers.onRemoteBreak&&D.handlers.onRemoteBreak(i,n);break}case"elim":{const i=h0(e,t);i&&D.handlers.onRemoteElim&&D.handlers.onRemoteElim(i,n);break}case"emote":{const i=d0(e,t);i&&D.handlers.onRemoteEmote&&D.handlers.onRemoteEmote(i,n);break}}}function tT(){return D.peer&&Is(!0),new Promise((n,e)=>{let t=0;const i=()=>{t+=1;const s=K1();D.code=s,D.role="host",D.selfSlot=0;const r=new ac(Vu+s,{debug:0});D.peer=r,r.on("open",o=>{D.peer===r&&(D.selfId=o,Oi(`SALA ${s} CRIADA — MANDE O CÓDIGO PRA GALERA.`),D.handlers.onLobby&&D.handlers.onLobby(g0()),n(s))}),r.on("connection",o=>{D.peer===r&&Q1(o)}),r.on("disconnected",()=>{try{r.reconnect()}catch{}}),r.on("error",o=>{if(D.peer===r){if(o&&o.type==="unavailable-id"&&t<4){try{r.destroy()}catch{}i();return}Oi(v0(o,s)),e(o)}})};i()})}function nT(n){if(!(!n||typeof n!="object"))switch(n.type){case"welcome":{const e=j1(n,D.maxPlayers);if(!e)return;D.selfSlot=e.slot,D.maxPlayers=e.maxPlayers,Oi(`VOCÊ ENTROU NA SALA ${D.code} (VAGA ${e.slot+1}/${D.maxPlayers}).`),D.handlers.onWelcome&&D.handlers.onWelcome(e);break}case"lobby":{const e=Y1(n,D.maxPlayers);D.handlers.onLobby&&D.handlers.onLobby(e);break}case"full":Oi("SALA CHEIA (16/16) — NÃO COUBE TODO MUNDO.");break;case"start":{const e=X1(n,D.maxPlayers);e&&D.handlers.onStart&&D.handlers.onStart(e);break}case"win":{const e=q1(n,D.maxPlayers);e&&D.handlers.onWin&&D.handlers.onWin(e);break}case"spawn":{const e=W1(n);e&&D.handlers.onSpawn&&D.handlers.onSpawn(e);break}case"break":{const e=f0(n);e&&D.handlers.onBreak&&D.handlers.onBreak(e);break}case"elim":{const e=h0(n,tn(n.slot,0,D.maxPlayers-1));e&&D.handlers.onElim&&D.handlers.onElim(e);break}case"emote":{const e=d0(n,tn(n.slot,0,D.maxPlayers-1));e&&D.handlers.onEmote&&D.handlers.onEmote(e);break}case"snap":{const e=$1(n,D.maxPlayers);e&&D.handlers.onSnap&&D.handlers.onSnap(e);break}}}function Vh(n,e){n.on("error",()=>{}),e&&p0(n,()=>{D.posConn===n&&(D.posConn=null)}),n.on("open",()=>{es(n),D.role==="client"&&(e||Fi(n,{type:"hello",skin:D.localSkin()}))}),n.on("data",t=>nT(t)),n.on("close",()=>{if(es(n),D.role==="client"){if(e){D.posConn===n&&(D.posConn=null);return}D.eventConn===n&&(Oi("CONEXÃO COM O HOST CAIU."),D.handlers.onDisconnect&&D.handlers.onDisconnect())}})}function _0(n){const e=Bf(n);return e.length!==4?(Oi("CÓDIGO INVÁLIDO — SÃO 4 LETRAS/NÚMEROS."),Promise.reject(new Error("invalid-code"))):(D.peer&&Is(!0),D.code=e,D.role="client",D.selfSlot=-1,new Promise((t,i)=>{const s=new ac({debug:0});D.peer=s,s.on("open",r=>{if(D.peer!==s)return;D.selfId=r;const o=s.connect(Vu+e,{reliable:!0,metadata:{channel:"event"}});D.eventConn=o,Vh(o,!1);try{const a=s.connect(Vu+e,{reliable:!1,metadata:{channel:"pos"}});D.posConn=a,Vh(a,!0)}catch{D.posConn=null}Oi(`ENTRANDO NA SALA ${e}…`),t(e)}),s.on("disconnected",()=>{try{s.reconnect()}catch{}}),s.on("error",r=>{D.peer===s&&(r&&r.type==="peer-unavailable"&&Is(!0),Oi(v0(r,e)),i(r))})}))}function v0(n,e){const t=n&&n.type?String(n.type):"";return t==="peer-unavailable"?`SALA ${e} NÃO ENCONTRADA — CONFERE O CÓDIGO.`:t==="unavailable-id"?"CÓDIGO JÁ EM USO — TENTA CRIAR OUTRA SALA.":t==="network"||t==="server-error"||t==="socket-error"||t==="socket-closed"?"SEM CONEXÃO COM O BROKER DO PEERJS — TENTA DE NOVO.":`ERRO DE REDE (${t||"desconhecido"}).`}function zf(n){return Fi(D.eventConn,n)}function iT(n){return Ro(D.posConn)&&Fi(D.posConn,n)?!0:Fi(D.eventConn,n)}function gi(n,e=null){for(const[t,i]of D.conns)e!=null&&t===e||Fi(i,n)}function sT(n){for(const e of D.slotByPeer.keys()){const t=D.posConns.get(e);if(t){if(Ro(t)&&Fi(t,n))continue;Ro(t)||D.posConns.delete(e)}Fi(D.conns.get(e),n)}}function x0(){return D.role==="host"?[0,...D.peerBySlot.keys()].sort((n,e)=>n-e):[]}function Is(n=!1){D.handlers.onLeave&&D.handlers.onLeave();const e=D.peer;D.posConn&&es(D.posConn),D.eventConn&&es(D.eventConn);for(const t of D.posConns.values())es(t);if(D.role="offline",D.peer=null,D.code="",D.selfId="",D.selfSlot=-1,D.eventConn=null,D.posConn=null,D.conns.clear(),D.posConns.clear(),D.slotByPeer.clear(),D.peerBySlot.clear(),D.peerSkins.clear(),D.clientStates.clear(),e)try{e.destroy()}catch{}n||Oi("FORA DA SALA — MODO SOLO.")}const Gf=window.matchMedia("(pointer: coarse)").matches,cc={low:{id:"low",label:"BAIXO",pixelRatio:1.25,shadows:"off",shadowSize:0,particles:.45,bloom:.3,fixed:1/90,bots:8},medium:{id:"medium",label:"MÉDIO",pixelRatio:1.5,shadows:"basic",shadowSize:512,particles:.8,bloom:.4,fixed:1/120,bots:15},high:{id:"high",label:"ALTO",pixelRatio:2,shadows:"soft",shadowSize:2048,particles:1,bloom:.42,fixed:1/120,bots:15}},Ha=["low","medium","high"];function rT(){try{const n=localStorage.getItem(ki.quality);if(Ha.includes(n))return n}catch{}return Gf?"low":"high"}let Vr=rT();const Ic=()=>cc[Vr],Bs=Ic(),oT=Bs.bots;let ci=Bs.fixed;const lc=window.matchMedia("(prefers-reduced-motion: reduce)");function Hh(){return lc.matches?.25:1}const Lr=document.getElementById("game-canvas"),hn=new US({canvas:Lr,antialias:!Gf,powerPreference:"high-performance"});hn.setPixelRatio(Math.min(Bs.pixelRatio,window.devicePixelRatio||1));hn.setSize(window.innerWidth,window.innerHeight);hn.shadowMap.enabled=Bs.shadows!=="off";hn.shadowMap.type=Bs.shadows==="basic"?ap:lf;hn.toneMapping=uf;hn.toneMappingExposure=1;const Pn=new Np;Pn.background=new le(2568335);Pn.fog=new yf(2568335,.0085);const $n=new bn(64,window.innerWidth/window.innerHeight,.1,400),Wt=Ab(Pn),kn=kb(Pn);kn.setDensity(Bs.particles);const Wh=[new le(2568335),new le(3483023),new le(1850014),new le(4465306),new le(2047894),new le(5909138),new le(2764700),new le(4860572)],aT=new le(2834368),cT=[new le(3895208),new le(4870046),new le(3903392),new le(6965936),new le(3907706),new le(10508874),new le(4874176),new le(9063088)],lT=[new le(12576511),new le(13223679),new le(11993076),new le(15122687),new le(13041620),new le(16766134),new le(13030655),new le(15120127)],Xh=["rgba(46, 230, 255, 0.45)","rgba(125, 107, 255, 0.45)","rgba(61, 232, 208, 0.45)","rgba(192, 107, 255, 0.45)","rgba(157, 255, 107, 0.45)","rgba(255, 143, 94, 0.45)","rgba(75, 140, 255, 0.45)","rgba(255, 107, 214, 0.45)"],_i=new zS(hn);_i.setPixelRatio(Math.min(Bs.pixelRatio,window.devicePixelRatio||1));_i.setSize(window.innerWidth,window.innerHeight);_i.addPass(new GS(Pn,$n));const uT=.42,Po=new Ir(new ue(window.innerWidth,window.innerHeight),uT,.42,.86);_i.addPass(Po);_i.addPass(new WS);function Vf(){Po.enabled=Vr!=="low",Po.strength=lc.matches?.2:Ic().bloom}Vf();typeof lc.addEventListener=="function"&&lc.addEventListener("change",Vf);function fT(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createLinearGradient(0,0,128,128);i.addColorStop(0,"#fff6cf"),i.addColorStop(.42,"#ffcf3d"),i.addColorStop(1,"#e07a06"),t.fillStyle=i,t.fillRect(0,0,128,128);for(let r=0;r<24;r++){const o=Math.random()*128,a=Math.random()*128;t.fillStyle=`rgba(255, 250, 214, ${.06+Math.random()*.14})`,t.beginPath(),t.moveTo(o,a),t.lineTo(o+(Math.random()*2-1)*34,a+Math.random()*30),t.lineTo(o+(Math.random()*2-1)*30,a+(Math.random()*2-1)*34),t.closePath(),t.fill()}t.strokeStyle="rgba(22, 10, 0, 0.96)",t.lineWidth=3.8;for(let r=0;r<12;r++){let o=Math.random()*128,a=Math.random()*128;t.beginPath(),t.moveTo(o,a);for(let c=0;c<4;c++)o+=(Math.random()*2-1)*27,a+=(Math.random()*2-1)*27,t.lineTo(o,a);t.stroke()}t.strokeStyle="rgba(255, 226, 140, 0.68)",t.lineWidth=.9;for(let r=0;r<7;r++){let o=Math.random()*128,a=Math.random()*128;t.beginPath(),t.moveTo(o,a);for(let c=0;c<3;c++)o+=(Math.random()*2-1)*19,a+=(Math.random()*2-1)*19,t.lineTo(o,a);t.stroke()}t.strokeStyle="rgba(24, 13, 0, 0.98)",t.lineWidth=9,t.strokeRect(4.5,4.5,119,119),t.fillStyle="rgba(30, 16, 0, 0.9)";for(const[r,o]of[[11,11],[117,11],[11,117],[117,117]])t.beginPath(),t.arc(r,o,3.4,0,Math.PI*2),t.fill();const s=new ns(e);return s.colorSpace=Zt,s}const dT=fT();function hT(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,128,128),t.strokeStyle="rgba(96, 96, 96, 0.92)",t.lineWidth=18;for(let s=-128;s<256;s+=34)t.beginPath(),t.moveTo(s,0),t.lineTo(s-128,128),t.stroke();t.strokeStyle="rgba(215, 215, 215, 0.5)",t.lineWidth=3;for(let s=-128;s<256;s+=34)t.beginPath(),t.moveTo(s-9,0),t.lineTo(s-128-9,128),t.stroke();t.strokeStyle="rgba(18, 18, 18, 0.85)",t.lineWidth=7,t.strokeRect(3.5,3.5,121,121),t.fillStyle="rgba(10, 10, 10, 0.9)";for(const[s,r]of[[10,10],[118,10],[10,118],[118,118]])t.beginPath(),t.arc(s,r,2.8,0,Math.PI*2),t.fill();const i=new ns(e);return i.colorSpace=Zt,i.wrapS=As,i.wrapT=As,i}const pT=hT(),y0=[3073791,10309341,5439309,16724869],mT=[10483967,14264063,12910520,16757716],qh=y0.map(n=>new Gt({color:n,emissive:n,emissiveIntensity:.44,roughness:.32,metalness:.16})),Ms={break:new Gt({map:dT,color:16761402,emissive:16751122,emissiveIntensity:.72,roughness:.24,metalness:.55,transparent:!0,opacity:.97}),hazard:new Gt({map:pT,color:2031622,emissive:2031622,emissiveIntensity:.2,roughness:.62,metalness:.34}),bounce:new Gt({color:338470,emissive:1960374,emissiveIntensity:.85,roughness:.26,metalness:.35}),laser:new vt({color:new le(16723311).multiplyScalar(2.6),transparent:!0,opacity:.92,blending:Xn,depthWrite:!1}),laserCore:new vt({color:new le(16767462).multiplyScalar(2.2),transparent:!0,opacity:.95,blending:Xn,depthWrite:!1})},$h=new yr(.13,.38,6),Yh=new Lt(.19,.225,.07,10),jh=new Gt({color:3806240,emissive:5900822,emissiveIntensity:.5,roughness:.42,metalness:.7}),Wu=new Gt({color:16725576,emissive:16718382,emissiveIntensity:1.1,roughness:.3,metalness:.35});function gT(n=.09,e=.2){const t=.5-n,i=e,s=new Ef;s.moveTo(-t+i,-t),s.lineTo(t-i,-t),s.lineTo(t,-t+i),s.lineTo(t,t-i),s.lineTo(t-i,t),s.lineTo(-t+i,t),s.lineTo(-t,t-i),s.lineTo(-t,-t+i),s.closePath();const r=1-n*2,o=new xc(s,{depth:r,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:2,curveSegments:1});return o.translate(0,0,-r/2),o.computeVertexNormals(),o.computeBoundingBox(),o}const _T=y0.map(n=>new Gt({color:new le(n).lerp(new le(16777215),.22),emissive:n,emissiveIntensity:.46,roughness:.24,metalness:.3}));function vT(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createLinearGradient(0,0,128,128);i.addColorStop(0,"rgba(255, 250, 224, 0.95)"),i.addColorStop(.5,"rgba(255, 214, 120, 0.72)"),i.addColorStop(1,"rgba(255, 168, 46, 0.9)"),t.fillStyle=i,t.fillRect(0,0,128,128);for(let r=0;r<10;r++){const o=Math.random()*128,a=Math.random()*128;t.fillStyle=`rgba(255, 255, 255, ${.1+Math.random()*.22})`,t.beginPath(),t.moveTo(o,a),t.lineTo(o+(Math.random()*2-1)*46,a+(Math.random()*2-1)*46),t.lineTo(o+(Math.random()*2-1)*46,a-20-Math.random()*24),t.closePath(),t.fill()}t.lineCap="round";for(let r=0;r<9;r++){const o=r/9*Math.PI*2+Math.random()*.4;let a=128/2+Math.cos(o)*8,c=128/2+Math.sin(o)*8;t.strokeStyle="rgba(60, 26, 0, 0.95)",t.lineWidth=2.6,t.beginPath(),t.moveTo(a,c);for(let l=0;l<3;l++)a+=Math.cos(o+(Math.random()-.5)*.9)*22,c+=Math.sin(o+(Math.random()-.5)*.9)*22,t.lineTo(a,c);t.stroke()}t.strokeStyle="rgba(255, 246, 210, 0.9)",t.lineWidth=1,t.beginPath(),t.moveTo(128*.16,128*.22),t.lineTo(128*.42,128*.1),t.stroke(),t.strokeStyle="rgba(92, 44, 0, 0.95)",t.lineWidth=7,t.strokeRect(3.5,3.5,121,121);const s=new ns(e);return s.colorSpace=Zt,s}const xT=vT(),M0=new Gt({map:xT,color:16773304,emissive:16761415,emissiveIntensity:.9,roughness:.08,metalness:.1,transparent:!0,opacity:.72,depthWrite:!1}),yT=new Lt(.085,.13,.3,12),MT=new Ut(.135,.035,8,16),S0=new Gt({color:2761784,emissive:16723311,emissiveIntensity:.8,roughness:.35,metalness:.8}),ST=new vt({color:new le(16752064).multiplyScalar(1.7)});function Wa(n,e=1.8){return new ho({color:new le(n).multiplyScalar(e)})}const bT=mT.map(n=>Wa(n,1.9)),Xa={break:Wa(2758144,1),hazard:Wa(16738938,1.9),bounce:Wa(10354665,2.2)},TT=new le(16738938),Ht=[];let ET=0;const Kh={break:{mat:Ms.break,edge:Xa.break},hazard:{mat:Ms.hazard,edge:Xa.hazard},bounce:{mat:Ms.bounce,edge:Xa.bounce},laser:{mat:Ms.laser,edge:null},laserHigh:{mat:Ms.laser,edge:null}},uo=gT(.09,.2),wT=new S_(uo,35);function Lc(n,e,t=bt.spawnZ){const i=new tt;i.position.z=t,n.boxes.forEach((c,l)=>{c.boxIndex=l});const s=Math.floor(Math.random()*qh.length),r=qh[s],o=bT[s];for(const c of n.boxes){const l=Kh[c.kind]||null,u=l?l.mat:r,f=l?l.edge:o,d=new tt;d.position.set(c.x,c.y,c.z);const m=c.laser?1:c.w>=2.2?Math.max(2,Math.round(c.w/Math.max(1.25,Math.min(1.8,c.h)))):1,_=c.w/m;for(let x=0;x<m;x++){const g=new ge(uo,u);if(g.position.x=-c.w/2+(x+.5)*_,g.scale.set(_,c.h,c.d),g.castShadow=!0,g.receiveShadow=!0,f&&g.add(new Pa(wT,f)),c.laser){const p=new ge(uo,Ms.laserCore);p.scale.set(.985,.34,.3),g.add(p)}else if(l===null){const p=new ge(uo,_T[s]);p.scale.set(.8,.84,1.08),g.add(p)}else if(l===Kh.break)for(const p of[-1,1]){const M=new ge(uo,M0);M.scale.set(.62,.66,.14),M.position.z=p*.5,M.renderOrder=2,g.add(M)}d.add(g)}if(c.laser)for(const x of[-1,1]){const g=new ge(yT,S0);g.rotation.z=Math.PI/2,g.position.set(x*(c.w/2-.06),0,0);const p=new ge(MT,ST);p.rotation.y=Math.PI/2,p.position.set(x*(c.w/2-.16),0,0),d.add(g,p)}if(c.hazard){const x=Math.max(2,Math.round(c.w/.55)),g=Math.max(1,Math.round(c.d/.55));for(let p=0;p<x;p++)for(let M=0;M<g;M++){const S=-c.w/2+(p+.5)*(c.w/x),y=-c.d/2+(M+.5)*(c.d/g),A=new ge($h,Wu);A.position.set(S,c.h/2+.17,y),A.castShadow=!0,d.add(A);const b=new ge(Yh,jh);b.position.set(S,c.h/2+.03,y),d.add(b)}}if(i.add(d),c.mesh=d,c.hazard&&c.h>1.3){const x=Math.max(2,Math.round(c.w/.7)),g=Math.max(2,Math.round(c.h/.7)),p=c.d/2+.19;for(let M=0;M<x;M++)for(let S=0;S<g;S++){const y=-c.w/2+(M+.5)*(c.w/x),A=-c.h/2+(S+.5)*(c.h/g),b=new ge($h,Wu);b.rotation.x=Math.PI/2,b.position.set(y,A,p),b.castShadow=!0,d.add(b);const w=new ge(Yh,jh);w.rotation.x=Math.PI/2,w.position.set(y,A,c.d/2+.035),d.add(w)}}}Pn.add(i);const a={group:i,boxes:n.boxes,speed:e,name:n.name,fallVy:0};return a.id=`${n.name||"wall"}-${ET+=1}`,a}function Do(n){Pn.remove(n.group)}function b0(n,e,t){const i=im(e,n);Pn.add(i.group),Pn.add(i.shadow),i.dashRing&&Pn.add(i.dashRing);const s={index:t,isPlayer:n,color:e,bean:i,pos:new L,vel:new L,prevY:0,grounded:!0,coyote:0,jumpBuffer:0,dashTime:0,dashCd:0,dashReadyState:!0,dashUsed:!1,stun:0,hazardCd:0,bounceCd:0,alive:!0,deadTimer:0,runSpeed:0,facing:0,trailColor:e,skill:1,dashSkill:1,dashRisk:.25,jumpLead:2.5,jumpError:.2,reaction:.1,trailTimer:0,bumpCd:0,lastCause:"void",preferredX:0,lastDecision:null,aiTimer:0,celebrating:!1,dec:{mx:0,mz:0,jump:!1,dash:!1,dx:0,dz:-1}};return Ls(s,0,0),s}function Ls(n,e,t){n.pos.set(e,0,t),n.vel.set(0,0,0),n.prevY=0,n.grounded=!0,n.coyote=0,n.jumpBuffer=0,n.dashTime=0,n.dashCd=0,n.dashReadyState=!0,n.dashUsed=!1,n.stun=0,n.hazardCd=0,n.bounceCd=0,n.alive=!0,n.deadTimer=0,n.runSpeed=0,n.facing=0,n.aiTimer=0,n.trailTimer=0,n.bumpCd=0,n.lastCause="void",n.lastDecision=null,n.celebrating=!1,n.dec.mx=0,n.dec.mz=0,n.dec.jump=!1,n.dec.dash=!1,n.bean.group.visible=!0,n.bean.group.position.set(e,0,t),n.bean.group.rotation.set(0,0,0),n.bean.body.rotation.set(0,0,0),n.bean.body.position.y=.7,n.bean.armL.rotation.set(0,0,-.16),n.bean.armR.rotation.set(0,0,.16),n.bean.legL.rotation.x=0,n.bean.legR.rotation.x=0,n.bean.shadow.visible=!0,n.bean.shadow.position.set(e,.02,t)}const Jh=["Chunky Lamb","SparkzBloss","Orange Moose","LemonPop","NinjaBean","TurboFox","PixelKing","BouncyBee","Captain Wobble","SneakyPanda","BloopTrooper","MangoMoose","DiscoDonkey","WaffleWizard","TurboTurtle","CosmicCoyote","PicklePete","JellyJam","RocketRaccoon","SugarGlider"],Se=b0(!0,7658751,0),It=[];for(let n=0;n<oT;n++){const e=Sh[n%Sh.length],t=b0(!1,e.body,n+1);Tc(t.bean,e),t.trailColor=e.trail,t.netSkinId=e.id,It.push(t)}const xi=[Se,...It],U={mode:"menu",time:0,wave:1,spawnIndex:0,spawnTimer:kt.firstDelay,winTimer:0,deadTimer:0,deadReason:"",endless:!1,shake:0,fovKick:0,bestTime:0,bestWave:0,selectedSkin:"cyan",deaths:[],breakCombo:0,comboTimer:0,quality:Vr,autoplay:!1,spectating:!1,spectateSlot:-1,spectatePending:!1},Y={hud:document.getElementById("hud"),alive:document.getElementById("hud-alive"),wave:document.getElementById("hud-wave"),time:document.getElementById("hud-time"),best:document.getElementById("hud-best"),botGen:document.getElementById("bot-gen"),mute:document.getElementById("hud-mute"),toast:document.getElementById("toast"),killFeed:document.getElementById("kill-feed"),flash:document.getElementById("wave-flash"),impact:document.getElementById("impact-flash"),touch:document.getElementById("touch-controls"),screens:{menu:document.getElementById("screen-menu"),pause:document.getElementById("screen-pause"),win:document.getElementById("screen-win"),dead:document.getElementById("screen-dead")},menuBest:document.getElementById("menu-best"),menuWaveBest:document.getElementById("menu-wave-best"),skinHint:document.getElementById("skin-hint"),btnQuality:document.getElementById("btn-quality"),btnBotReset:document.getElementById("btn-bot-reset"),onlinePanel:document.getElementById("online-panel"),btnOnline:document.getElementById("btn-online"),btnCreateRoom:document.getElementById("btn-create-room"),btnCopyRoom:document.getElementById("btn-copy-room"),btnJoinRoom:document.getElementById("btn-join-room"),btnOnlineBack:document.getElementById("btn-online-back"),roomCode:document.getElementById("room-code"),roomCount:document.getElementById("room-count"),inputRoomCode:document.getElementById("input-room-code"),onlineStatus:document.getElementById("online-status"),btnStartOnline:document.getElementById("btn-start-online"),spectateBar:document.getElementById("spectate-bar"),spectateLabel:document.getElementById("spectate-label"),btnSpectateSwap:document.getElementById("btn-spectate-next"),btnSpectateExit:document.getElementById("btn-spectate-exit"),btnAgain:document.getElementById("btn-again"),btnRetry:document.getElementById("btn-retry"),btnLeaveWin:document.getElementById("btn-leave-win"),btnLeaveDead:document.getElementById("btn-leave-dead"),btnLeaveMatch:document.getElementById("btn-leave-match"),roomScoreboard:document.getElementById("room-scoreboard"),emoteBar:document.getElementById("emote-bar"),btnPauseLeave:document.getElementById("btn-pause-leave"),btnSkinsDrawer:document.getElementById("btn-skins-drawer"),skinDrawer:document.getElementById("skin-drawer"),btnHowto:document.getElementById("btn-howto"),howtoModal:document.getElementById("howto-modal"),btnHowtoClose:document.getElementById("btn-howto-close"),hudAliveMax:document.getElementById("hud-alive-max"),dashMeter:document.getElementById("dash-meter"),dashFill:document.getElementById("dash-fill"),winWave:document.getElementById("win-wave"),winTime:document.getElementById("win-time"),winBest:document.getElementById("win-best"),deadReason:document.getElementById("dead-reason"),deadWave:document.getElementById("dead-wave"),deadTime:document.getElementById("dead-time"),deadBest:document.getElementById("dead-best")},Xu={applyingRemoteBreak:!1},Bn=Ub({walls:Ht,bots:It,onBrainChange:()=>{Y.botGen&&vs(Y.botGen,"gen",String(Bn.getBrain().generation))}}),$t=Ob({walls:Ht,characters:xi,player:Se,fx:kn,audio:Ot,state:U,net:D,netBroadcast:gi,netSendToHost:zf,netFlags:Xu,eliminate:C0,penalizeLastDecision:Bn.penalizeLastDecision,showToast:yi,triggerImpact:w0});function qu(){return Math.min(Ic().pixelRatio,window.devicePixelRatio||1)}function Hf(n,{persist:e=!0}={}){const t=cc[n]||cc.high;Vr=t.id,ci=t.fixed,U.quality=t.id;const i=Math.min(t.pixelRatio,window.devicePixelRatio||1);hn.setPixelRatio(i),_i.setPixelRatio(i),hn.setSize(window.innerWidth,window.innerHeight),_i.setSize(window.innerWidth,window.innerHeight);const s=t.shadows!=="off";hn.shadowMap.enabled=s,hn.shadowMap.type=t.shadows==="basic"?ap:lf;const r=Wt.dir;if(r&&(r.castShadow=s,s&&r.shadow.mapSize.set(t.shadowSize,t.shadowSize),r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null)),kn.setDensity(t.particles),Vf(),hn.shadowMap.needsUpdate=!0,Y.btnQuality&&(Y.btnQuality.textContent=`GRÁFICOS: ${t.label}`),e)try{localStorage.setItem(ki.quality,t.id)}catch{}return t}function T0(){const n=Ha[(Ha.indexOf(Vr)+1)%Ha.length];Hf(n),Ot.init(),Ot.ui(),yi(`GRÁFICOS: ${cc[n].label}`,"wave")}function CT(){try{U.bestTime=parseFloat(localStorage.getItem(ki.bestTime)||"0")||0,U.bestWave=parseInt(localStorage.getItem(ki.bestWave)||"0",10)||0}catch{U.bestTime=0,U.bestWave=0}U.selectedSkin=AT()}function Wf(){try{U.time>U.bestTime&&(U.bestTime=U.time,localStorage.setItem(ki.bestTime,String(U.bestTime))),U.wave>U.bestWave&&(U.bestWave=U.wave,localStorage.setItem(ki.bestWave,String(U.bestWave)))}catch{}$f(),E0()}function AT(){try{const n=localStorage.getItem(ki.selectedSkin);if(n&&is.some(e=>e.id===n))return n}catch{}return is[0].id}function RT(n){try{localStorage.setItem(ki.selectedSkin,n)}catch{}}function Dr(n){return is.find(e=>e.id===n)||is[0]}function Xf(n){return n.unlockWave<=1||U.bestWave>=n.unlockWave}function PT(n){Tc(Se.bean,n),Se.trailColor=n.trail,Se.bean.group.rotation.y=Math.PI}function qf(n,{silent:e=!1}={}){const t=Dr(n);return Xf(t)?(U.selectedSkin=t.id,PT(t),RT(t.id),$f(),e||(Ot.init(),Ot.ui()),!0):(e||(yi(`BLOQUEADA: ONDA ${t.unlockWave}`,"wave"),Ot.init(),Ot.ui()),!1)}function $f(){const n=document.getElementById("skin-picker");if(n){for(const e of n.querySelectorAll(".skin-dot")){const t=Dr(e.dataset.skin),i=Xf(t);e.classList.toggle("locked",!i),e.classList.toggle("active",i&&U.selectedSkin===t.id),e.title=i?t.name:`${t.name} — desbloqueia na onda ${t.unlockWave}`,e.setAttribute("aria-label",i?t.name:`${t.name} (bloqueada, onda ${t.unlockWave})`);const s=e.querySelector(".skin-lock");s&&s.setAttribute("aria-hidden",i?"true":"false")}fo(Dr(U.selectedSkin))}}function fo(n){if(!Y.skinHint)return;const e=Xf(n);Y.skinHint.textContent=e?n.tier?`${n.name} · ${n.tier}`:n.name:`DESBLOQUEIA NA ONDA ${n.unlockWave}`,Y.skinHint.classList.toggle("locked",!e)}let uc={};function IT(){const n=document.getElementById("skin-picker");if(n){n.innerHTML="";for(const e of is){const t=document.createElement("button");t.type="button",t.className="skin-dot skin-card",t.dataset.skin=e.id,t.dataset.tier=e.tier||"",t.dataset.unlock=`ONDA ${e.unlockWave}`,t.style.setProperty("--skin-color",`#${e.shirt.toString(16).padStart(6,"0")}`);const i=document.createElement("span");i.className="skin-portrait";const s=uc&&uc[e.id];if(s){const a=document.createElement("img");a.className="skin-thumb",a.src=s,a.alt="",a.draggable=!1,a.decoding="async",i.appendChild(a)}else{const a=document.createElement("span");a.className="skin-swatch",i.appendChild(a)}t.appendChild(i);const r=document.createElement("span");r.className="skin-card-name",r.textContent=e.name,t.appendChild(r);const o=document.createElement("span");o.className="skin-lock",o.setAttribute("aria-hidden","true"),t.appendChild(o),t.addEventListener("click",()=>qf(e.id)),t.addEventListener("pointerenter",()=>fo(e)),t.addEventListener("pointerleave",()=>fo(Dr(U.selectedSkin))),t.addEventListener("focus",()=>fo(e)),t.addEventListener("blur",()=>fo(Dr(U.selectedSkin))),n.appendChild(t)}$f()}}function Ur(n){return`${Math.max(0,n).toFixed(1)}s`}function E0(){const n=U.bestTime>0,e=n?Ur(U.bestTime):"—";Y.menuBest.textContent=e,Y.best.textContent=e,Y.menuWaveBest&&(Y.menuWaveBest.textContent=String(U.bestWave)),Y.menuBest.classList.toggle("is-hot",n),Y.best.classList.toggle("is-hot",n)}function In(n){for(const[t,i]of Object.entries(Y.screens))i.classList.toggle("hidden",t!==n);const e=n===null||n==="pause";Y.hud.classList.toggle("hidden",!e),Y.touch&&Y.touch.classList.toggle("on",n===null),Ot.setArcadeMusic(n===null)}let _o=null;function yi(n,e=""){Y.toast.textContent=n,Y.toast.className="toast",e&&Y.toast.classList.add(e),Y.toast.offsetWidth,Y.toast.classList.add("show"),_o&&clearTimeout(_o),_o=setTimeout(()=>Y.toast.classList.remove("show"),2200)}function LT(n){const e=Y.killFeed;if(!e)return;const t=document.createElement("div");for(t.className="kill-line",t.textContent=n,e.appendChild(t);e.children.length>3;)e.removeChild(e.firstElementChild);setTimeout(()=>{t.parentNode===e&&e.removeChild(t)},2500)}function w0(){Y.impact.classList.remove("hit"),Y.impact.offsetWidth,Y.impact.classList.add("hit")}const gr={alive:"",wave:"",time:"",best:"",gen:"",dashState:"",dashFill:-1};function vs(n,e,t){gr[e]!==t&&(gr[e]=t,n.textContent=t)}function rs(){let n,e=xi.length;if(D.role!=="offline"&&di){n=0;for(const t of di)t.alive&&n++;e=di.size}else n=(Se.alive?1:0)+It.reduce((t,i)=>t+(i.alive?1:0),0);vs(Y.alive,"alive",String(n)),Y.hudAliveMax&&vs(Y.hudAliveMax,"aliveMax",`/${e}`),vs(Y.wave,"wave",String(U.wave)),vs(Y.time,"time",U.time.toFixed(1)),vs(Y.best,"best",U.bestTime>0?Ur(U.bestTime):"—"),Y.botGen&&vs(Y.botGen,"gen",String(Bn.getBrain().generation))}const $u=new L;function C0(n,e){if(!n.alive)return;n.isPlayer||Bn.penalizeLastDecision(n);const t=e||n.lastCause||"void";if(n.lastCause=t,n.alive=!1,n.deadTimer=0,n.dashTime=0,U.mode==="playing"||U.mode==="dying")if(D.role==="host"){const r=n.isPlayer?0:It.indexOf(n)+1;(n.isPlayer||r>0)&&gi({type:"elim",slot:r,id:Kf(r),cause:t})}else D.role==="client"&&n.isPlayer&&zf({type:"elim",slot:D.selfSlot,id:D.selfId,cause:t});const i=t==="fence"?16738858:t==="hazard"?16723263:n.isPlayer?15268863:n.color,s=$u.set(n.pos.x,n.pos.y+.6,n.pos.z);if(kn.burst(s,i,t==="fence"?34:22,{speed:t==="fence"?9:7,up:t==="fence"?10:8,life:1.1,size:.17,grav:-16}),t==="fence"?kn.burst(s,16773572,10,{speed:11,up:11,life:.5,size:.1,grav:-8,glow:!0}):(kn.burst(s,16777215,8,{speed:9,up:9,life:.4,size:.085,grav:-9,glow:!0}),kn.emit(n.pos.x,n.pos.y+.6,n.pos.z,i,{speed:.3,up:.5,grav:0,drag:4,life:.3,size:.55,glow:!0})),U.mode!=="menu"){if(n.isPlayer)(t==="laser"||t==="fence")&&Ot.laser(),Ot.eliminate(),U.shake=.9,U.fovKick=Math.max(U.fovKick,6),U.mode="dying",U.deadReason=t==="fence"?"você tocou na cerca de laser.":t==="laser"?"o laser te atingiu.":t==="hazard"?"você tocou nos espinhos vermelhos.":"você caiu no vazio.",(t==="fence"||t==="laser")&&w0(),U.deadTimer=1.15,D.role!=="offline"&&zs().length>0&&(U.spectatePending=!0),Wf(),rs();else{const r=Se.alive?Se.pos.distanceTo(n.pos):30;Ot.eliminate(Math.max(.1,.75-r/70));const o=t==="laser"?"LASER":t==="fence"?"CERCA":t==="hazard"?"ESPINHOS":"VAZIO";LT(`BOT #${n.index} → ${o}`),U.deaths.push({t:+U.time.toFixed(1),bot:n.index,x:+n.pos.x.toFixed(1),y:+n.pos.y.toFixed(1),z:+n.pos.z.toFixed(1),cause:t,laser:t==="laser",hazard:t==="hazard",fence:t==="fence"}),rs(),D.role==="offline"&&!U.endless&&Se.alive&&It.every(a=>!a.alive)&&(U.winTimer=1.5)}Uc()}}function Yf(n,e){n.alive||(n.deadTimer+=e,n.vel.y+=at.gravity*e,n.pos.addScaledVector(n.vel,e),n.bean.group.rotation.z+=e*2.2,n.deadTimer>2.4&&(n.bean.group.visible=!1,n.bean.shadow.visible=!1))}function DT(){Y.flash.style.setProperty("--wave-color",Xh[(U.wave-1)%Xh.length]),Y.flash.classList.remove("pulse"),Y.flash.offsetWidth,Y.flash.classList.add("pulse"),U.fovKick=Math.max(U.fovKick,3.2)}let Yu=null,qa=null,ju=null,fc=null,Ku=null,A0=0,R0=0,UT=0,Ju=-1,Ma=0;const Jn={active:!1,target:0,at:0},dc=new Map;let di=null,Zu=!1;const zn=new Map;let Fl="";const Zh=1/30;function jf(n){return n===0?Se:It[n-1]||null}function Uo(n){return n===D.selfSlot?Se:dc.get(n)||null}function P0(){dc.clear();let n=0;for(let e=0;e<D.maxPlayers;e++)e!==D.selfSlot&&n<It.length&&dc.set(e,It[n++])}function Kf(n){return n===0?"host":D.peerBySlot.get(n)||`bot:${n}`}function OT(n){if(n===0)return U.selectedSkin;const e=D.peerBySlot.get(n);return e?D.peerSkins.get(e)||"cyan":null}function I0(n,e){!n||!e||!Number.isFinite(e.x)||!Number.isFinite(e.y)||!Number.isFinite(e.z)||(n.netTarget||(n.netTarget={x:n.pos.x,y:n.pos.y,z:n.pos.z}),n.netTarget.x=e.x,n.netTarget.y=e.y,n.netTarget.z=e.z,n.netVy=e.vy||0,n.netVx=e.vx||0,n.netVz=e.vz||0,n.netAt=performance.now()/1e3,n.netRun=e.run||0,n.netFacing=e.facing||0,n.netDashing=!!e.dashing,e.alive===!1&&n.alive&&(n.alive=!1,n.deadTimer=0,n.dashTime=0))}function Qh(n,e){if(!n.netTarget)return;const t=n.netAt?Math.min(.08,Math.max(0,performance.now()/1e3-n.netAt)):0,i=n.netTarget.x+(n.netVx||0)*t,s=n.netTarget.y+(n.netVy||0)*t,r=n.netTarget.z+(n.netVz||0)*t,o=1-Math.exp(-e*12),a=1-Math.exp(-e*20);n.pos.x+=(i-n.pos.x)*o,n.pos.y+=(s-n.pos.y)*o,n.pos.z+=(r-n.pos.z)*a,n.vel.x=0,n.vel.z=0,n.vel.y=n.netVy||0,n.runSpeed=n.netRun||0,n.facing=n.netFacing||0,n.grounded=n.pos.y<=.02,n.dashTime=n.netDashing?Math.max(n.dashTime,.05):0}function ep(n){const e=at.player.radius,t=at.bodyH;for(const i of Ht){const s=i.group.position.z;if(!(Math.abs(s-n.pos.z)>9))for(const r of i.boxes){if(r.broken||r.laser||Math.abs(n.pos.x-r.x)>=r.w/2+e)continue;const o=s+r.z;if(Math.abs(n.pos.z-o)>=r.d/2+e)continue;const a=r.y+r.h/2,c=r.y-r.h/2;if(!(n.pos.y>=a||n.pos.y+t<=c)){n.pos.y>a*.7?(n.pos.y=a,n.netTarget&&(n.netTarget.y=a)):(n.pos.z=o+r.d/2+e,n.netTarget&&(n.netTarget.z=n.pos.z));return}}}}function tp(){if(D.role!=="offline")for(let n=0;n<It.length;n++){const e=It[n];e.alive&&(D.role==="client"||D.peerBySlot.has(n+1))&&ep(e)}}const os=new Set;function br(n){if(!n||!n.netTag)return;const e=n.netTag;e.parent?e.parent.remove(e):n.bean&&n.bean.group&&n.bean.group.remove(e);const t=e.material;if(t){const i=t.map;t.map=null,i&&i.dispose(),t.dispose()}n.netTag=null,n.netTagText=null,n.netTagVariant=null}function Oo(){for(const n of xi)br(n)}function ao(n,e,t="human"){if(!n||!n.bean)return;if(e==null){br(n);return}if(n.netTag&&n.netTagText===e&&n.netTagVariant===t)return;br(n);const i=Eb(e,t);n.bean.group.add(i),n.netTag=i,n.netTagText=e,n.netTagVariant=t}function NT(){if(!(U.mode==="playing"||U.mode==="dying")){Oo();return}if(D.role==="offline"){br(Se);for(let e=0;e<It.length;e++)ao(It[e],Jh[e%Jh.length],"bot");return}if(D.role==="host"){ao(Se,"HOST");for(let e=0;e<It.length;e++){const t=e+1;D.peerBySlot.has(t)?ao(It[e],`P${t+1}`):br(It[e])}return}for(let e=0;e<D.maxPlayers;e++){const t=Uo(e);t&&(e===0?ao(t,"HOST"):e===D.selfSlot||os.has(e)?ao(t,`P${e+1}`):br(t))}}function Jf(n){return D.role==="host"?jf(n):D.role==="client"?Uo(n):null}function Zf(n){return n===0?"HOST":`P${n+1}`}function Qf(){if(D.role==="host")return x0();if(D.role==="client"){const n=new Set([0]);D.selfSlot>=0&&n.add(D.selfSlot);for(const e of os)n.add(e);return[...n].sort((e,t)=>e-t)}return[]}function zs(){return Qf().filter(n=>{const e=Jf(n);return e&&e.alive})}function Ds(){if(!Y.spectateBar)return;const n=D.role!=="offline"&&U.spectating&&(U.mode==="playing"||U.mode==="dying");Y.spectateBar.classList.toggle("hidden",!n),n&&(Y.spectateLabel&&(Y.spectateLabel.textContent=`ASSISTINDO: ${Zf(U.spectateSlot)}`),Y.btnSpectateSwap&&(Y.btnSpectateSwap.style.display=zs().length>=2?"inline-flex":"none"))}function L0(n=1){if(!U.spectating)return;const e=zs();if(e.length<2)return;const t=Math.max(0,e.indexOf(U.spectateSlot));U.spectateSlot=e[(t+n+e.length)%e.length],Ds()}function kT(){const n=zs();if(U.spectatePending=!1,!n.length){Bc();return}U.spectating=!0,U.spectateSlot=n[0],U.mode="playing",In(null),Ds(),yi(`ASSISTINDO: ${Zf(U.spectateSlot)}`)}function Dc(){const n=D.role!=="offline";U.spectating=!1,U.spectateSlot=-1,U.spectatePending=!1,n&&Is(),Oo(),U.mode="menu",Fc(),In("menu"),Ds(),D0(),yi(n?"SAIU DA SALA":"VOLTOU AO MENU")}function D0(){if(!Y.btnLeaveMatch)return;const n=!U.spectating&&(U.mode==="playing"||U.mode==="dying");Y.btnLeaveMatch.style.display=n?"inline-flex":"none"}function U0(){const n=D.role!=="offline";Dc(),n&&(Hr(!0),hi())}function FT(){if(!U.spectating)return!1;const n=zs(),e=D.role==="host"?0:D.selfSlot;return!n.length||n.length===1&&!n.includes(e)?(U.spectating=!1,U.spectateSlot=-1,Ds(),Bc(),!0):(n.includes(U.spectateSlot)||(U.spectateSlot=n[0],Ds()),!1)}function O0(){const n=new Set;if(D.role==="host"){n.add(Se);for(const e of D.peerBySlot.keys()){const t=It[e-1];t&&n.add(t)}}else if(D.role==="client"){n.add(Se);const e=new Set([0]);D.selfSlot>=0&&e.add(D.selfSlot);for(const t of os)e.add(t);for(const t of e){const i=Uo(t);i&&n.add(i)}}return n}function BT(){if(D.role==="offline"){di=null;return}const n=O0();di=n;for(const e of xi)n.has(e)||(e.alive=!1,e.bean.group.visible=!1,e.bean.shadow.visible=!1)}function np(){if(D.role==="offline"){di=null;return}const n=O0(),e=di;if(di=n,!(U.mode!=="playing"&&U.mode!=="dying")){for(const t of xi){const i=n.has(t),s=e?e.has(t):i;i&&!s?(t.alive=!0,t.deadTimer=0,t.bean.group.visible=!0,t.bean.shadow.visible=!0):i||(t.alive=!1,t.bean.group.visible=!1,t.bean.shadow.visible=!1)}rs()}}function Or(){D.scoresSnapshot=Object.fromEntries(zn)}function ed(n){if(!(!n||typeof n!="object")){zn.clear();for(const[e,t]of Object.entries(n))zn.set(Number(e),Number(t)||0);Or()}}function zT(){const n=Y.roomScoreboard;if(!n)return;const e=D.role!=="offline"&&U.mode!=="menu";if(n.style.display=e?"":"none",!e){Fl="";return}const t=Qf().map(i=>`${Zf(i)} ${zn.get(i)||0}🏆`).join(" × ");t!==Fl&&(Fl=t,n.textContent=t)}function Uc(){if(D.role==="offline"||U.endless||U.mode!=="playing"&&U.mode!=="dying"||Qf().length<2)return;const n=zs();if(n.length!==1)return;const e=n[0],t=D.role==="host"?e===0:e===D.selfSlot;if(D.role==="host"){if(Zu)return;Zu=!0,zn.set(e,(zn.get(e)||0)+1),Or(),gi({type:"win",slot:e,id:Kf(e),scores:Object.fromEntries(zn)}),t&&(U.winTimer=Math.max(U.winTimer,1.5))}else t&&Se.alive&&(U.winTimer=Math.max(U.winTimer,1.5))}function GT(n){n.scores?ed(n.scores):(zn.set(n.slot,(zn.get(n.slot)||0)+1),Or()),!(U.mode==="win"||U.mode==="dead")&&(U.spectating=!1,U.spectateSlot=-1,U.spectatePending=!1,n.slot===D.selfSlot?rd():(U.deadReason||(U.deadReason="o último humano da sala venceu."),Bc()),Ds())}function N0(){const n=D.role;Y.btnAgain&&(n==="host"?(Y.btnAgain.textContent="REVANCHE",Y.btnAgain.disabled=!1):n==="client"?(Y.btnAgain.textContent="AGUARDANDO HOST...",Y.btnAgain.disabled=!0):(Y.btnAgain.textContent="JOGAR DE NOVO",Y.btnAgain.disabled=!1)),Y.btnRetry&&(n==="host"?(Y.btnRetry.textContent="REVANCHE",Y.btnRetry.disabled=!1):n==="client"?(Y.btnRetry.textContent="AGUARDANDO HOST...",Y.btnRetry.disabled=!0):(Y.btnRetry.innerHTML="TENTAR DE NOVO <kbd>R</kbd>",Y.btnRetry.disabled=!1));const e=n!=="offline";Y.btnLeaveWin&&(Y.btnLeaveWin.style.display=e?"inline-flex":"none"),Y.btnLeaveDead&&(Y.btnLeaveDead.style.display=e?"inline-flex":"none")}function k0(){if(D.role==="host"){Oc();return}D.role!=="client"&&kc()}function ip(n,e,t){if(!n.alive){if(di&&!di.has(n))return;Yf(n,t);return}if(D.role==="client"){Qh(n,t);return}if(D.role==="host"&&D.peerBySlot.has(e+1)){Qh(n,t);return}$t.simulateCharacter(n,t,Bn.botIntent(n,t))}function sp(n,e){const t=Ht.find(s=>s.netSeq===n);if(!t||!Number.isInteger(e)||e<0||e>=t.boxes.length)return!1;const i=t.boxes[e];if(!i||i.broken)return!1;Xu.applyingRemoteBreak=!0;try{$t.breakBox(t,i,null)}finally{Xu.applyingRemoteBreak=!1}return!0}function rp(n){const e=D.role==="host"?jf(n.slot):Uo(n.slot);!e||!e.alive||(e.alive=!1,e.deadTimer=0,e.dashTime=0,Uc(),rs())}const td=["😂","💀","👑","🔥"];function F0(n,e){n&&td.includes(e)&&rm(n.bean,e,ln)}function B0(n){!td.includes(n)||U.spectating||(rm(Se.bean,n,ln),D.role==="host"?gi({type:"emote",slot:0,emoji:n}):D.role==="client"&&zf({type:"emote",slot:D.selfSlot,emoji:n}))}function VT(n){F0(Uo(n.slot),n.emoji)}function HT(n,e){const t=D.slotByPeer.get(e);t!=null&&F0(jf(t),n.emoji),gi(n,e)}function WT(){Y.emoteBar&&(Y.emoteBar.style.display=U.mode==="playing"?"flex":"none")}function z0(n,e){if(!n||!e||n.netSkinId===e)return;n.netSkinId=e;const t=Dr(e);Tc(n.bean,t),n.trailColor=t.trail}function XT(n,e){const t=D.slotByPeer.get(n);if(t==null)return;const i=It[t-1];i&&(I0(i,e),z0(i,e.skin),Uc())}function qT(n){if(D.role==="client"){if(n.seq!=null){if(n.seq<=Ju)return;Ju=n.seq}Number.isFinite(n.t)&&(Jn.target=n.t,Jn.at=performance.now(),Jn.active=!0);for(const e of n.p||[]){if(e.id&&e.id!=="host"&&!String(e.id).startsWith("bot:")?os.add(e.slot):e.id&&String(e.id).startsWith("bot:")&&os.delete(e.slot),e.slot===D.selfSlot)continue;const t=dc.get(e.slot);I0(t,e),z0(t,e.skin)}Uc()}}function $T(n){if(D.role!=="client"||!qa)return;Ec(n.wave,qa,fc),fc=n.name;const e=Eo(n.name,n.wave,qa),t=Jn.active?Jn.target+Math.min(.25,Math.max(0,(performance.now()-Jn.at)/1e3)):n.t,i=Math.min(3,Math.max(0,t-n.t)),s=bt.spawnZ+n.speed*i;if(s>bt.despawnZ)return;const r=Lc(e,n.speed,s);r.netSeq=n.seq,Ht.push(r),n.wave>U.wave&&(U.wave=n.wave)}function G0(){Zu=!1,A0=0,R0=0,Ju=-1,Jn.active=!1,Jn.target=0,Jn.at=0,Nc(),U.mode="playing",Wn=0,In(null),No(),rs(),JT(),yi("ONLINE — SOBREVIVA","wave")}function Oc(){if(D.role!=="host")return;const n=Math.random()*4294967295>>>0;Yu=sc(n),$t.resetRandom(n),G0(),gi({type:"start",seed:n,humans:x0(),scores:Object.fromEntries(zn)})}function YT(n){if(D.role==="client"){if(qa=sc(n.seed>>>0),$t.resetRandom(n.seed>>>0),fc=null,os.clear(),Array.isArray(n.humans))for(const e of n.humans)os.add(e);n.scores&&ed(n.scores),P0(),G0()}}function jT(){Is(!0),Oo(),U.mode="menu",Fc(),In("menu"),Hr(!1),hi(),yi("HOST CAIU — DE VOLTA AO MENU")}function KT(n){if(D0(),WT(),zT(),NT(),D.role!=="offline"){if(Ds(),U.mode!=="playing"&&U.mode!=="dying"){Ma=0;return}if(Ma+=n,!(Ma<Zh))if(Ma%=Zh,D.role==="host"){const e=xi.map((t,i)=>({slot:i,id:Kf(i),x:+t.pos.x.toFixed(3),y:+t.pos.y.toFixed(3),z:+t.pos.z.toFixed(3),vy:+t.vel.y.toFixed(3),vx:+t.vel.x.toFixed(3),vz:+t.vel.z.toFixed(3),dashing:t.dashTime>0,alive:t.alive,run:+t.runSpeed.toFixed(2),grounded:t.grounded,facing:+t.facing.toFixed(2),skin:OT(i)}));sT({type:"snap",seq:++R0,t:+U.time.toFixed(2),p:e})}else iT({type:"state",seq:++UT,x:+Se.pos.x.toFixed(3),y:+Se.pos.y.toFixed(3),z:+Se.pos.z.toFixed(3),vy:+Se.vel.y.toFixed(3),vx:+Se.vel.x.toFixed(3),vz:+Se.vel.z.toFixed(3),dashing:Se.dashTime>0,alive:Se.alive,run:+Se.runSpeed.toFixed(2),grounded:Se.grounded,facing:+Se.facing.toFixed(2),skin:U.selectedSkin})}}function Ni(n){Y.onlineStatus&&(Y.onlineStatus.textContent=n)}function Hr(n){Y.onlinePanel&&Y.onlinePanel.classList.toggle("hidden",!n)}function JT(){Hr(!1)}function hi(n){let e=1;n&&Number.isFinite(n.count)?e=n.count:D.role==="host"&&(e=1+D.slotByPeer.size),Y.roomCount&&(Y.roomCount.textContent=`JOGADORES NA SALA: ${e}/${D.maxPlayers}`),D.code&&Y.roomCode&&(Y.roomCode.textContent=D.code),Y.btnStartOnline&&(Y.btnStartOnline.disabled=D.role!=="host")}function V0(){const n=U.wave,e=D.role==="host"&&Yu?Yu:Math.random,t=Ec(n,e,ju);ju=t;const i=Eo(t,n,e),s=Iu(U.wave),r=Math.min(kt.maxSpeed,(kt.baseSpeed+(U.wave-1)*kt.speedPerWave)*s.speedFactor),o=Lc(i,r*i.speedMult);D.role==="host"&&(o.netSeq=++A0,gi({type:"spawn",name:t,wave:n,speed:o.speed,seq:o.netSeq,t:+U.time.toFixed(3)})),Ht.push(o),U.spawnIndex+=1;const a=Math.floor(U.spawnIndex/kt.perWave)+1;if(a>U.wave){U.wave=a,Ot.wave(),DT();const u=is.find(f=>f.unlockWave===U.wave&&f.unlockWave>U.bestWave);yi(u?`NOVA SKIN: ${u.name}`:`ONDA ${U.wave}`,"wave")}const c=Iu(U.wave),l=Math.max(kt.minGap,(kt.baseGap-(U.wave-1)*kt.gapPerWave)*c.gapFactor);U.spawnTimer=l*(.85+Math.random()*.3)}const un=new Set,li={mx:0,mz:0,active:!1};let H0=()=>{};const ZT=window.matchMedia("(pointer: coarse)"),QT=window.matchMedia("(orientation: portrait)"),Cs={coarse:()=>window.matchMedia("(pointer: coarse)").matches,portrait:()=>window.matchMedia("(orientation: portrait)").matches};let _r=!1,Bl="playing";function W0(){const n=screen.orientation;!n||typeof n.lock!="function"||n.lock("landscape").catch(()=>{})}async function X0(){if(!Cs.coarse())return;const n=document.documentElement;try{!document.fullscreenElement&&typeof n.requestFullscreen=="function"&&await n.requestFullscreen({navigationUI:"hide"})}catch{}W0()}function No(){if(Cs.coarse()&&Cs.portrait()){if(_r||U.mode!=="playing"&&U.mode!=="dying")return;Bl=U.mode,_r=!0,U.mode="paused",In(null),un.clear(),H0();return}_r&&(_r=!1,U.mode==="paused"&&(U.mode=Bl,In(null)),Bl="playing")}QT.addEventListener("change",No);ZT.addEventListener("change",No);document.addEventListener("fullscreenchange",()=>{document.fullscreenElement&&Cs.coarse()&&W0()});function q0(n){return!(n instanceof Element)||!n.closest("#music-panel")?!1:n instanceof HTMLTextAreaElement?!0:n instanceof HTMLInputElement?!["range","button","checkbox","radio","submit","reset"].includes(n.type):n.isContentEditable}function nd(){let n=(un.has("KeyD")||un.has("ArrowRight")?1:0)-(un.has("KeyA")||un.has("ArrowLeft")?1:0),e=(un.has("KeyS")||un.has("ArrowDown")?1:0)-(un.has("KeyW")||un.has("ArrowUp")?1:0);if(li.active){n+=li.mx,e+=li.mz;const t=Math.hypot(n,e);t>1&&(n/=t,e/=t)}return{mx:n,mz:e}}function eE(){const n=nd();return{mx:n.mx,mz:n.mz,jump:!1,dash:!1,dx:n.mx,dz:n.mz}}function tE(n){if(n.vel.y>=0||Math.abs(n.pos.x)>bt.halfW||Math.abs(n.pos.z)>bt.halfL)return 1/0;const e=at.gravity*at.fallMultiplier,t=n.vel.y*n.vel.y-2*e*n.pos.y;return t<0?1/0:(-n.vel.y-Math.sqrt(t))/e}function id(){if(U.mode!=="playing"||!Se.alive)return;if(Ot.init(),Se.jumpBuffer=at.player.jumpBuffer,Se.grounded||Se.coyote>0){$t.tryJump(Se);return}if(tE(Se)<=at.player.jumpBuffer)return;const n=nd();$t.tryDash(Se,n.mx,n.mz)}function $0(){if(U.mode!=="playing"||!Se.alive)return;Ot.init();const n=nd();$t.tryDash(Se,n.mx,n.mz)}function nE(){Ot.init();const n=Ot.toggleMute();Y.mute.textContent=n?"SOM OFF":"SOM ON",Y.mute.classList.toggle("off",n)}function Nr(){_r||(U.mode==="playing"?(U.mode="paused",In("pause"),Ot.ui()):U.mode==="paused"&&(U.mode="playing",In(null),Ot.ui()))}window.addEventListener("keydown",n=>{const e=n.code;if(!q0(n.target)&&!(n.target instanceof HTMLInputElement&&n.target.type==="range"&&e.startsWith("Arrow"))&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&n.preventDefault(),!n.repeat)){if(e==="Space"){id();return}if(e==="ShiftLeft"||e==="ShiftRight"){$0();return}if(e==="KeyM"){nE();return}if(e==="Escape"||e==="KeyP"){Nr();return}if(e==="KeyR"){(U.mode==="dead"||U.mode==="win")&&(D.role==="host"?Oc():D.role==="offline"&&kc());return}if(U.spectating&&(e==="ArrowLeft"||e==="ArrowRight")){L0(e==="ArrowRight"?1:-1);return}if(e==="Digit1"||e==="Digit2"||e==="Digit3"||e==="Digit4"){B0(td[Number(e.slice(-1))-1]);return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&un.add(e)}});window.addEventListener("keyup",n=>{un.delete(n.code)});document.addEventListener("focusin",n=>{q0(n.target)&&un.clear()});let hc=0;function Y0(){clearTimeout(hc),hc=setTimeout(()=>{U.mode==="playing"&&(!document.hidden&&document.hasFocus()||Nr())},320)}window.addEventListener("blur",()=>{un.clear(),Y0()});window.addEventListener("focus",()=>clearTimeout(hc));document.addEventListener("visibilitychange",()=>{document.hidden?(un.clear(),Y0()):clearTimeout(hc)});Lr.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button===0&&$0()});let sd=!1,Qu=0;Lr.addEventListener("pointerdown",n=>{if(U.mode==="menu"&&!(n.pointerType==="mouse"&&n.button!==0)){sd=!0,Qu=n.clientX;try{Lr.setPointerCapture(n.pointerId)}catch{}}});Lr.addEventListener("pointermove",n=>{if(!sd||U.mode!=="menu")return;const e=n.clientX-Qu;Qu=n.clientX,Se.bean.group.rotation.y+=e*.012});for(const n of["pointerup","pointercancel","lostpointercapture"])Lr.addEventListener(n,()=>{sd=!1});function iE(){const n=document.getElementById("touch-zone-left"),e=document.getElementById("touch-stick"),t=document.getElementById("touch-knob"),i=document.getElementById("touch-jump"),s=document.getElementById("btn-pause-mobile");if(!n||!e||!t||!i)return;const r=46;let o=null,a=0,c=0;const l=(m,_)=>{const x=Math.hypot(m,_),g=x>r?r/x:1,p=m*g/r,M=_*g/r;li.mx=p,li.mz=M,li.active=!0,t.style.transform=`translate(calc(-50% + ${p*r}px), calc(-50% + ${M*r}px))`},u=(m,_)=>{e.style.left=`${m}px`,e.style.top=`${_}px`,e.style.opacity="1"},f=()=>{o=null,li.mx=0,li.mz=0,li.active=!1,t.style.transform="translate(-50%, -50%)",e.style.opacity="0"};n.addEventListener("pointerdown",m=>{if(o===null&&!(m.pointerType==="mouse"&&m.button!==0)){m.preventDefault(),o=m.pointerId;try{n.setPointerCapture(o)}catch{}a=m.clientX,c=m.clientY,u(a,c),l(0,0)}}),n.addEventListener("pointermove",m=>{m.pointerId===o&&(m.preventDefault(),l(m.clientX-a,m.clientY-c))});for(const m of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(m,_=>{_.pointerId===o&&f()});const d=(m,_)=>{m.addEventListener("pointerdown",x=>{x.preventDefault(),_()})};if(H0=f,d(i,id),s){let m=0;s.addEventListener("pointerdown",_=>{_.pointerType==="mouse"&&_.button!==0||(_.stopPropagation(),m=Date.now(),un.clear(),f(),Nr())}),s.addEventListener("click",_=>{_.stopPropagation(),!(Date.now()-m<500)&&(m=Date.now(),un.clear(),f(),Nr())})}}function Nc(){for(const e of Ht)Do(e);Ht.length=0,kn.clear(),U.time=0,U.wave=1,U.spawnIndex=0,U.spawnTimer=kt.firstDelay,U.winTimer=0,U.deadTimer=0,U.deadReason="",U.endless=!1,U.spectating=!1,U.spectateSlot=-1,U.spectatePending=!1,U.shake=0,U.fovKick=0,U.deaths.length=0,U.breakCombo=0,U.comboTimer=0,ju=null,fc=null,Y.killFeed&&(Y.killFeed.textContent=""),Y.flash.classList.remove("pulse"),Ls(Se,0,9),Se.skill=1;const n=[{x:0,z:9}];for(const e of It){let t=0,i=0;for(let o=0;o<50&&(t=(Math.random()*2-1)*8.8,i=-3+Math.random()*17,!n.every(a=>(a.x-t)**2+(a.z-i)**2>2.4));o++);n.push({x:t,z:i}),Ls(e,t,i);const s=Math.random(),r=s<.24?.3+Math.random()*.14:s<.72?.48+Math.random()*.2:.73+Math.random()*.21;e.skill=r,e.dashSkill=Math.max(.15,Math.min(.98,r+(Math.random()*.24-.12))),e.dashRisk=.12+Math.random()*.5,e.jumpLead=2.1+Math.random()*.9,e.jumpError=.18+(1-r)*.8,e.reaction=.055+(1-r)*.11+Math.random()*.035,e.preferredX=(Math.random()*2-1)*6}BT(),rs()}function kc(){D.role!=="offline"&&Is(),Oo(),X0(),Ot.init(),Ot.ui(),$t.resetRandom(),Nc(),U.mode="playing",Wn=0,In(null),No(),rs(),yi("SOBREVIVA","wave")}const ri={zHome:-9.5,zFloor:-4.2,despawnZ:-4.4,speedScale:.5,firstDelay:1.2,gapMin:2.4,gapMax:3.6,waveMax:5},On={timer:ri.firstDelay,spawnIndex:0,wave:1,clock:0};function ef(n){return ri.zHome-n.index%4*2.1}function Fc(){for(const n of Ht)Do(n);Ht.length=0,kn.clear(),On.timer=ri.firstDelay,On.spawnIndex=0,On.wave=1,On.clock=0,Ku=null,Ls(Se,0,0),Se.skill=1,It.forEach((n,e)=>{Ls(n,(e%5-2)*3.2+(Math.random()*2-1)*.8,ef(n)),n.aiTimer=0,n.preferredX=(Math.random()*2-1)*6,n.skill=.55+Math.random()*.35,n.dashSkill=.5+Math.random()*.45,n.dashRisk=.15+Math.random()*.3,n.jumpError=.2,n.reaction=.08})}function sE(){const n=On.wave,e=Ec(n,Math.random,Ku);Ku=e;const t=Eo(e,n,Math.random),i=Math.min(kt.maxSpeed,kt.baseSpeed+(n-1)*kt.speedPerWave)*ri.speedScale,s=Lc(t,i*t.speedMult);Ht.push(s),On.spawnIndex+=1,On.wave=1+Math.floor(On.spawnIndex/2)%ri.waveMax,On.timer=ri.gapMin+Math.random()*(ri.gapMax-ri.gapMin)}function j0(n){On.timer-=n,On.clock+=n,On.timer<=0&&sE(),tf(On.clock);for(const e of It)if(e.alive){const t=Bn.botIntent(e,n),i=ef(e);e.pos.z>i+1?t.mz=-1:e.pos.z<i-2.6&&(t.mz=.6),$t.simulateCharacter(e,n,t),e.pos.z>ri.zFloor&&(e.pos.z=ri.zFloor,e.vel.z>0&&(e.vel.z=0))}else Yf(e,n),e.deadTimer>1.2&&(Ls(e,(Math.random()*2-1)*8.2,ef(e)),e.lastDecision=null);$t.resolveCharacterCollisions();for(let e=Ht.length-1;e>=0;e--){const t=Ht[e];t.group.position.z+=t.speed*n,t.group.position.z>bt.halfL&&(t.fallVy-=32*n,t.group.position.y+=t.fallVy*n,t.group.rotation.x+=1.35*n),(t.group.position.y<-10||t.group.position.z>ri.despawnZ)&&(Do(t),Ht.splice(e,1))}}function Bc(){U.mode="dead",U.spectating=!1,U.spectateSlot=-1,U.spectatePending=!1,Wf(),Bn.saveBotBrain(),Y.deadReason.textContent=U.deadReason,Y.deadWave.textContent=String(U.wave),Y.deadTime.textContent=Ur(U.time),Y.deadBest.textContent=Ur(U.bestTime),In("dead"),N0()}let $a=0,hr=0;function rE(){for(const n of Ht)Do(n);Ht.length=0,kn.clear(),Oo();for(const n of xi)n!==Se&&(n.celebrating=!1,n.alive=!1,n.bean.group.visible=!1,n.bean.shadow.visible=!1,n.bean.dashRing&&(n.bean.dashRing.visible=!1));Se.alive=!0,Se.celebrating=!0,Se.pos.set(0,.44,0),Se.prevY=.44,Se.vel.set(0,0,0),Se.grounded=!0,Se.runSpeed=0,Se.dashTime=0,Se.dashCd=0,Se.stun=0,Se.hazardCd=0,Se.dec.mx=0,Se.dec.mz=0,Se.dec.jump=!1,Se.dec.dash=!1,Se.bean.group.visible=!0,Se.bean.group.position.set(0,.44,0),Se.bean.group.rotation.set(0,Math.PI,0),Se.bean.shadow.visible=!1,Se.bean.dashRing&&(Se.bean.dashRing.visible=!1),$a=0,hr=0}function rd(){U.mode="win",U.spectating=!1,U.spectateSlot=-1,U.spectatePending=!1,_o&&clearTimeout(_o),Y.toast.classList.remove("show"),Wf(),Bn.saveBotBrain(),Ot.victory(),rE(),Y.winWave.textContent=String(U.wave),Y.winTime.textContent=Ur(U.time),Y.winBest.textContent=Ur(U.bestTime),In("win"),N0()}function oE(){Ot.ui(),U.endless=!0,U.mode="playing",U.winTimer=0,U.spawnTimer=Math.min(U.spawnTimer,1.4),Wt.podium&&(Wt.podium.visible=!1),Ls(Se,0,0),Se.skill=1,Wn=0,In(null),yi("MODO INFINITO","wave")}J1({onStatus:Ni,onLobby:n=>{if(D.role==="client"&&n&&n.slots){for(const e of Object.values(n.slots))os.add(e);n.scores&&ed(n.scores)}hi(n),np()},onWin:GT,onLeave:()=>{zn.clear(),Or()},onWelcome:()=>{zn.clear(),Or(),P0(),hi(),Ni(`NA SALA ${D.code} — AGUARDANDO O HOST INICIAR.`)},onStart:YT,onSpawn:$T,onBreak:n=>sp(n.wallSeq,n.boxIndex),onElim:n=>rp(n),onEmote:VT,onRemoteEmote:HT,onSnap:qT,onClientState:XT,onRemoteBreak:(n,e)=>{sp(n.wallSeq,n.boxIndex),gi(n,e)},onRemoteElim:(n,e)=>{rp(n),gi(n,e)},onPeerGone:(n,e)=>{const t=It[e-1];t&&(t.netTarget=null),np(),hi()},onDisconnect:jT});Y.btnSkinsDrawer&&Y.btnSkinsDrawer.addEventListener("click",()=>{Y.skinDrawer&&Y.skinDrawer.classList.toggle("hidden")});Y.btnHowto&&Y.btnHowto.addEventListener("click",()=>{Y.howtoModal&&Y.howtoModal.classList.remove("hidden")});Y.btnHowtoClose&&Y.btnHowtoClose.addEventListener("click",()=>{Y.howtoModal&&Y.howtoModal.classList.add("hidden")});Y.btnOnline&&Y.btnOnline.addEventListener("click",()=>{Hr(!0),hi()});Y.btnCreateRoom&&Y.btnCreateRoom.addEventListener("click",async()=>{Y.btnCreateRoom.disabled=!0,Ni("CRIANDO SALA…");try{await tT(),zn.clear(),Or()}catch{}Y.btnCreateRoom.disabled=!1,hi()});Y.btnCopyRoom&&Y.btnCopyRoom.addEventListener("click",async()=>{if(!D.code){Ni("CRIE UMA SALA PRIMEIRO.");return}const n=`${window.location.origin}${window.location.pathname}?sala=${D.code}`;try{await navigator.clipboard.writeText(n),Ni(`LINK DA SALA ${D.code} COPIADO.`)}catch{Ni(`LINK: ${n}`)}});Y.btnJoinRoom&&Y.btnJoinRoom.addEventListener("click",()=>{const n=Y.inputRoomCode?Y.inputRoomCode.value:"";Ni("ENTRANDO…"),_0(n).catch(()=>{}),hi()});Y.inputRoomCode&&Y.inputRoomCode.addEventListener("input",()=>{Y.inputRoomCode.value=Bf(Y.inputRoomCode.value)});Y.btnStartOnline&&Y.btnStartOnline.addEventListener("click",()=>Oc());Y.btnOnlineBack&&Y.btnOnlineBack.addEventListener("click",()=>{Is(),Hr(!1),hi(),Ni("OFFLINE — CRIE UMA SALA OU ENTRE COM UM CÓDIGO.")});Y.btnSpectateSwap&&Y.btnSpectateSwap.addEventListener("click",()=>L0(1));Y.btnSpectateExit&&Y.btnSpectateExit.addEventListener("click",()=>Dc());for(const n of document.querySelectorAll(".emote-btn"))n.addEventListener("click",()=>B0(n.dataset.emoji));Y.btnLeaveWin&&Y.btnLeaveWin.addEventListener("click",()=>Dc());Y.btnLeaveDead&&Y.btnLeaveDead.addEventListener("click",()=>Dc());Y.btnLeaveMatch&&Y.btnLeaveMatch.addEventListener("click",()=>U0());Y.btnPauseLeave&&Y.btnPauseLeave.addEventListener("click",()=>U0());document.getElementById("btn-play").addEventListener("click",kc);document.getElementById("btn-resume").addEventListener("click",Nr);document.getElementById("btn-endless").addEventListener("click",oE);document.getElementById("btn-again").addEventListener("click",k0);document.getElementById("btn-retry").addEventListener("click",k0);document.getElementById("btn-quality").addEventListener("click",T0);Y.btnBotReset&&Y.btnBotReset.addEventListener("click",()=>Bn.resetBotBrain());function tf(n=U.time){for(const e of Ht)for(const t of e.boxes){if(!t.moveX&&!t.moveY)continue;t.baseX===void 0&&(t.baseX=t.x,t.baseY=t.y);const i=Math.sin(n*t.moveSpeed+t.movePhase);t.moveX&&(t.x=t.baseX+i*t.moveX),t.moveY&&(t.y=t.baseY+i*t.moveY)}}function nf(n){if(U.mode==="playing"||U.mode==="dying"){if(U.mode==="playing"){if(U.time+=n,D.role==="client"&&Jn.active){const t=Math.min(.25,Math.max(0,(performance.now()-Jn.at)/1e3)),i=Jn.target+t,s=i-U.time;Math.abs(s)>1?U.time=i:U.time+=s*.08}U.comboTimer>0&&(U.comboTimer-=n,U.comboTimer<=1e-9&&(U.comboTimer=0,U.breakCombo=0)),U.spawnTimer-=n,U.spawnTimer<=0&&D.role!=="client"&&V0(),tf(),$t.simulateCharacter(Se,n,U.autoplay?Bn.botIntent(Se,n):eE());for(let t=0;t<It.length;t++)ip(It[t],t,n);if($t.resolveCharacterCollisions(),tp(),FT())return;U.winTimer>0&&(U.winTimer-=n,U.winTimer<=0&&rd())}else{tf(),Yf(Se,n);for(let t=0;t<It.length;t++)ip(It[t],t,n);$t.resolveCharacterCollisions(),tp(),U.deadTimer-=n,U.deadTimer<=0&&(U.spectatePending?kT():Bc())}for(let t=Ht.length-1;t>=0;t--){const i=Ht[t];i.group.position.z+=i.speed*n,i.group.position.z>bt.halfL&&(i.fallVy-=32*n,i.group.position.y+=i.fallVy*n,i.group.rotation.x+=1.35*n),(i.group.position.y<-10||i.group.position.z>bt.despawnZ)&&(Do(i),Ht.splice(t,1))}}}let ln=0;function aE(n){ln+=n,Wt.clouds&&(Wt.clouds.rotation.y+=n*.006),Wt.updateCrowd&&Wt.updateCrowd(ln),Wt.updateSkyLasers&&Wt.updateSkyLasers(ln);for(const r of xi){const o=r.bean;if(o.group.position.set(r.pos.x,r.pos.y,r.pos.z),r.runSpeed>.45&&r.alive&&!r.celebrating){let a=r.facing-o.group.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;o.group.rotation.y+=a*Math.min(1,n*13)}sm(o,n,{speed:r.runSpeed,grounded:r.grounded,vy:r.vel.y,dashing:r.dashTime>0,stunned:r.stun>0,celebrating:r.celebrating===!0,dashReady:!r.celebrating&&r.dashCd<=0&&(r.grounded||!r.dashUsed),alive:r.alive,t:ln}),o.shadow.position.set(r.pos.x,.02,r.pos.z),o.dashRing&&o.dashRing.position.set(r.pos.x,.03,r.pos.z),om(o,Math.max(0,r.pos.y)),o.shadow.visible=!r.celebrating&&r.alive&&Math.abs(r.pos.x)<bt.halfW+1.2&&Math.abs(r.pos.z)<bt.halfL+1.2}if(U.mode==="win"&&($a-=n,$a<=0)){$a=.16+Math.random()*.12;const r=[16765286,16769126,16723311,3073791,10354539,12610559,16748382],o=r[hr%r.length],a=hr*2.39996,c=1.35+hr%3*.45;$u.set(Math.cos(a)*c,.15+hr%2*.35,Math.sin(a)*c),kn.burst($u,o,14,{speed:1.7,up:8.4,grav:-11,drag:1.1,life:1.05+Math.random()*.5,size:.1+Math.random()*.09,glow:!0}),hr+=1}kn.update(n);for(const r of Ht)for(const o of r.boxes)o.mesh&&(o.moveX||o.moveY)&&o.mesh.position.set(o.x,o.y,o.z);const e=.8+Math.sin(ln*9)*.14;Ms.laser.opacity=e,Wt.fenceMat.opacity=.72+Math.sin(ln*9)*.18,Wt.fenceCoreMat.opacity=.82+Math.sin(ln*9+1.2)*.12;const t=.8+Math.sin(ln*6.5)*.22;if(Xa.hazard.color.copy(TT).multiplyScalar(1.7+(t-.8)*1.1),Wu.emissiveIntensity=1.05+(t-.8)*.9,M0.emissiveIntensity=.82+Math.sin(ln*4.2)*.22,S0.emissiveIntensity=.7+(e-.8)*1.4,Y.dashMeter&&Y.dashFill){const r=at.dash.cooldown,o=!Se.grounded&&Se.dashUsed&&Se.dashCd<=0,a=Se.dashCd>0?1-Se.dashCd/r:1,c=Math.max(0,Math.min(1,o?1:a)),l=o?"air":Se.dashCd>0?"cool":"ready";gr.dashState!==l&&(gr.dashState=l,Y.dashMeter.dataset.state=l);const u=Math.round(c*1e3)/1e3;gr.dashFill!==u&&(gr.dashFill=u,Y.dashFill.style.transform=`scaleX(${u.toFixed(3)})`)}const i=(U.wave-1)%Wh.length,s=1-Math.exp(-2.4*n);Pn.background.lerp(U.mode==="menu"||U.mode==="win"?aT:Wh[i],s),Pn.fog.color.copy(Pn.background),Wt.hemi.color.lerp(cT[i],s),Wt.dir.color.lerp(lT[i],s),U.shake=Math.max(0,U.shake-n*1.7),U.fovKick=Math.max(0,U.fovKick-n*9)}const pc=new L(0,1.6,0),Sa=new L,fr=new L;function cE(n){if(U.mode==="menu"){if(Se.pos.set(0,.44,0),Se.vel.set(0,0,0),Se.runSpeed=0,Se.grounded=!0,fr.set(0,1.75,3.2),Sa.set(0,.92,0),Wt.podium){Wt.podium.visible=!0;const s=Math.sin(ln*2.2),r=Wt.podiumMats;r&&(r[0].opacity=.5+s*.16,r[1].opacity=.75+Math.sin(ln*2.2+1)*.18,r[2].opacity=.09+s*.035)}}else if(U.mode==="win"){if(Wt.podium){Wt.podium.visible=!0;const o=Math.sin(ln*2.2),a=Wt.podiumMats;a&&(a[0].opacity=.5+o*.16,a[1].opacity=.75+Math.sin(ln*2.2+1)*.18,a[2].opacity=.09+o*.035)}const s=window.innerWidth>760?1.25:0,r=Math.sin(ln*.45)*.35;fr.set(s+.32+r,2,3.8),Sa.set(s,1.34,0)}else{Wt.podium&&(Wt.podium.visible=!1);const s=U.spectating?Jf(U.spectateSlot):null,r=s&&s.alive?s.pos:Se.pos;fr.set(r.x*.55,6.4+Math.max(-1,r.y)*.28,r.z+9.8),Sa.set(r.x*.72,1.2+Math.max(0,r.y)*.4,r.z-5.5)}const e=U.shake*U.shake*Hh();e>1e-4&&(fr.x+=(Math.random()*2-1)*e*1.4,fr.y+=(Math.random()*2-1)*e*.9);const t=1-Math.exp(-8*n);$n.position.lerp(fr,t),pc.lerp(Sa,1-Math.exp(-10*n)),$n.lookAt(pc);const i=64+U.fovKick*Hh();Math.abs($n.fov-i)>.004&&($n.fov+=(i-$n.fov)*Math.min(1,n*10),$n.updateProjectionMatrix())}let Wn=0,op=performance.now();function K0(n){requestAnimationFrame(K0);let e=(n-op)/1e3;if(op=n,(!Number.isFinite(e)||e<0)&&(e=0),e>.2&&(e=.2),U.mode==="playing"||U.mode==="dying"){Wn+=e;let t=0;for(;Wn>=ci&&t<12&&(nf(ci),Wn-=ci,t+=1,!(U.mode!=="playing"&&U.mode!=="dying")););t>=12&&(Wn=0)}else if(U.mode==="menu"){Wn+=e;let t=0;for(;Wn>=ci&&t<4;)j0(ci),Wn-=ci,t+=1;t>=4&&(Wn=0)}else Wn=0;KT(e),aE(e),cE(e),rs(),_i.render()}CT();Nc();Fc();Hf(Vr,{persist:!1});In("menu");uc=Tb(hn,is);IT();qf(U.selectedSkin,{silent:!0});c1();iE();E0();D.maxPlayers=xi.length;D.localSkin=()=>U.selectedSkin;hi();const ba=Bf(new URLSearchParams(window.location.search).get("sala")||"");ba.length===4&&(Hr(!0),Y.inputRoomCode&&(Y.inputRoomCode.value=ba),Ni(`ENTRANDO NA SALA ${ba}…`),_0(ba).catch(()=>{}));pc.set(0,.92,0);$n.position.set(0,1.75,3.2);$n.lookAt(pc);window.addEventListener("resize",()=>{const n=window.innerWidth,e=window.innerHeight;$n.aspect=n/e,$n.updateProjectionMatrix(),hn.setPixelRatio(qu()),hn.setSize(n,e),_i.setPixelRatio(qu()),_i.setSize(n,e),Po.setSize(n,e)});requestAnimationFrame(K0);window.BlockDash={state:U,player:Se,bots:It,walls:Ht,characters:xi,scene:Pn,camera:$n,renderer:hn,PHYS:at,ARENA:bt,WAVE:kt,wavePace:Iu,audio:Ot,syncShadow:om,touch:li,startGame:kc,resetGame:Nc,resetDemo:Fc,menuUpdate:j0,applyQuality:Hf,cycleQuality:T0,isMobile:Gf,get fixed(){return ci},qualityState(){return{...Ic(),ratio:qu(),botCount:It.length,fixed:ci}},bloom:Po,arenaRefs:Wt,net:D,startOnlineMatch:Oc,spectateChar:Jf,aliveHumanSlots:zs,enterImmersiveMode:X0,togglePause:Nr,getBotBrain(){return JSON.parse(JSON.stringify(Bn.getBrain()))},resetBotBrain(){Bn.resetBotBrain()},botAI:Bn,physics:$t,syncRotationPause:No,mediaGate:Cs,rotationState(){return{coarse:Cs.coarse(),portrait:Cs.portrait(),rotatePause:_r,mode:U.mode}},spawnPattern:V0,tryJump:$t.tryJump,tryDash:$t.tryDash,playerSpace:id,simulateCharacter:$t.simulateCharacter,resolveCharacterCollisions:$t.resolveCharacterCollisions,breakBox:$t.breakBox,tryHeadBounce:$t.tryHeadBounce,eliminate:C0,hitHazard:$t.hitHazard,fx:kn,pickPattern:Ec,buildPattern:Eo,PLAYER_SKINS:is,selectSkin:qf,showWin:rd,skinThumbs(){return Object.keys(uc)},fixedUpdate:nf,debugWall(n,e=U.wave,t=0,i=4){const s=Eo(n,e,Math.random),r=Lc(s,i);return r.group.position.z=t,Ht.push(r),r},step(n=1){for(let e=0;e<n;e++)nf(ci)},setMode(n){U.mode=n,In(n==="playing"?null:n)}};
