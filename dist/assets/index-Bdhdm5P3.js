var h0=n=>{throw TypeError(n)};var Lr=(n,e,t)=>e.has(n)?h0("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,t);function p0(n,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const s in i)if(s!=="default"&&!(s in n)){const r=Object.getOwnPropertyDescriptor(i,s);r&&Object.defineProperty(n,s,r.get?r:{enumerable:!0,get:()=>i[s]})}}}return Object.freeze(Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pu="172",m0=0,Pf=1,g0=2,Eh=0,Ch=1,Iu=2,gi=3,Hi=0,pn=1,Nn=2,xi=0,ds=1,yi=2,If=3,Lf=4,_0=5,os=100,v0=101,x0=102,y0=103,S0=104,M0=200,b0=201,T0=202,E0=203,fl=204,dl=205,C0=206,w0=207,A0=208,R0=209,P0=210,I0=211,L0=212,D0=213,U0=214,hl=0,pl=1,ml=2,ar=3,gl=4,_l=5,vl=6,xl=7,wh=0,O0=1,N0=2,ki=0,Ah=1,Rh=2,Ph=3,Lu=4,k0=5,Ih=6,Lh=7,Dh=300,cr=301,lr=302,yl=303,Sl=304,Xa=306,no=1e3,us=1001,Ml=1002,Cn=1003,F0=1004,yo=1005,kn=1006,hc=1007,fs=1008,ii=1009,Uh=1010,Oh=1011,io=1012,Du=1013,gs=1014,ei=1015,Si=1016,Uu=1017,Ou=1018,ur=1020,Nh=35902,kh=1021,Fh=1022,Fn=1023,Bh=1024,zh=1025,nr=1026,fr=1027,Nu=1028,ku=1029,Gh=1030,Fu=1031,Bu=1033,na=33776,ia=33777,sa=33778,ra=33779,bl=35840,Tl=35841,El=35842,Cl=35843,wl=36196,Al=37492,Rl=37496,Pl=37808,Il=37809,Ll=37810,Dl=37811,Ul=37812,Ol=37813,Nl=37814,kl=37815,Fl=37816,Bl=37817,zl=37818,Gl=37819,Vl=37820,Hl=37821,oa=36492,Wl=36494,Xl=36495,Vh=36283,ql=36284,$l=36285,Yl=36286,B0=3200,z0=3201,Hh=0,G0=1,Ui="",jt="srgb",dr="srgb-linear",Ca="linear",St="srgb",Rs=7680,Df=519,V0=512,H0=513,W0=514,Wh=515,X0=516,q0=517,$0=518,Y0=519,jl=35044,Uf="300 es",vi=2e3,wa=2001;class Mr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,Aa=180/Math.PI;function Fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function j0(n,e){return(n%e+e)%e}function pc(n,e,t){return(1-t)*n+t*e}function Zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,i,s,r,o,a,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],m=i[5],_=i[8],x=s[0],g=s[3],p=s[6],y=s[1],E=s[4],M=s[7],R=s[2],b=s[5],C=s[8];return r[0]=o*x+a*y+c*R,r[3]=o*g+a*E+c*b,r[6]=o*p+a*M+c*C,r[1]=l*x+u*y+f*R,r[4]=l*g+u*E+f*b,r[7]=l*p+u*M+f*C,r[2]=d*x+m*y+_*R,r[5]=d*g+m*E+_*b,r[8]=d*p+m*M+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,m=l*r-o*c,_=t*f+i*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=f*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mc=new nt;function Xh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){const n=Ra("canvas");return n.style.display="block",n}const Of={};function Zs(n){n in Of||(Of[n]=!0,console.warn(n))}function J0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Z0(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Q0(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Nf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){const n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:e,whitePoint:i,transfer:Ca,toXYZ:Nf,fromXYZ:kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Nf,fromXYZ:kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}const ut=eg();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class tg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=Ra("canvas")),Ps.width=e.width,Ps.height=e.height;const i=Ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ra("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ng=0;class qh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ig=0;class an extends Mr{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,i=us,s=us,r=kn,o=fs,a=Fn,c=ii,l=an.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Fi(),this.name="",this.source=new qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Dh;an.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,i=0,s=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],m=c[5],_=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,M=(m+1)/2,R=(p+1)/2,b=(u+d)/4,C=(f+x)/4,P=(_+g)/4;return E>M&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=C/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=C/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(f-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sg extends Mr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new qh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends sg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class $h extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rg extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fo{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3];const d=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(f!==x||c!==d||l!==m||u!==_){let g=1-a;const p=c*d+l*m+u*_+f*x,y=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const R=Math.sqrt(E),b=Math.atan2(R,p*y);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R}const M=a*y;if(c=c*g+d*M,l=l*g+m*M,u=u*g+_*M,f=f*g+x*M,g===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+u*f+c*m-l*d,e[t+1]=c*_+u*d+l*f-a*m,e[t+2]=l*_+u*m+a*d-c*f,e[t+3]=u*_-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*m*_,this._y=l*m*f-d*u*_,this._z=l*u*_+d*m*f,this._w=l*u*f-d*m*_;break;case"YXZ":this._x=d*u*f+l*m*_,this._y=l*m*f-d*u*_,this._z=l*u*_-d*m*f,this._w=l*u*f+d*m*_;break;case"ZXY":this._x=d*u*f-l*m*_,this._y=l*m*f+d*u*_,this._z=l*u*_+d*m*f,this._w=l*u*f-d*m*_;break;case"ZYX":this._x=d*u*f-l*m*_,this._y=l*m*f+d*u*_,this._z=l*u*_-d*m*f,this._w=l*u*f+d*m*_;break;case"YZX":this._x=d*u*f+l*m*_,this._y=l*m*f+d*u*_,this._z=l*u*_-d*m*f,this._w=l*u*f-d*m*_;break;case"XZY":this._x=d*u*f-l*m*_,this._y=l*m*f-d*u*_,this._z=l*u*_+d*m*f,this._w=l*u*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _c=new I,Ff=new fo;class ys{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Mo.subVectors(this.max,Dr),Is.subVectors(e.a,Dr),Ls.subVectors(e.b,Dr),Ds.subVectors(e.c,Dr),wi.subVectors(Ls,Is),Ai.subVectors(Ds,Ls),Ji.subVectors(Is,Ds);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Ji.z,Ji.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Ji.z,0,-Ji.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Ji.y,Ji.x,0];return!vc(t,Is,Ls,Ds,Mo)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Is,Ls,Ds,Mo))?!1:(bo.crossVectors(wi,Ai),t=[bo.x,bo.y,bo.z],vc(t,Is,Ls,Ds,Mo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ui=[new I,new I,new I,new I,new I,new I,new I,new I],Hn=new I,So=new ys,Is=new I,Ls=new I,Ds=new I,wi=new I,Ai=new I,Ji=new I,Dr=new I,Mo=new I,bo=new I,Zi=new I;function vc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const og=new ys,Ur=new I,xc=new I;class Ss{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):og.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);const t=Ur.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(xc)),this.expandByPoint(Ur.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new I,yc=new I,To=new I,Ri=new I,Sc=new I,Eo=new I,Mc=new I;class zu{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yc.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(yc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(To),a=Ri.dot(this.direction),c=-Ri.dot(To),l=Ri.lengthSq(),u=Math.abs(1-o*o);let f,d,m,_;if(u>0)if(f=o*c-a,d=o*a-c,_=r*u,f>=0)if(d>=-_)if(d<=_){const x=1/u;f*=x,d*=x,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=_?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yc).addScaledVector(To,d),m}intersectSphere(e,t){fi.subVectors(e.center,this.origin);const i=fi.dot(this.direction),s=fi.dot(fi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,s,r){Sc.subVectors(t,e),Eo.subVectors(i,e),Mc.crossVectors(Sc,Eo);let o=this.direction.dot(Mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const c=a*this.direction.dot(Eo.crossVectors(Ri,Eo));if(c<0)return null;const l=a*this.direction.dot(Sc.cross(Ri));if(l<0||c+l>o)return null;const u=-a*Ri.dot(Mc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,i,s,r,o,a,c,l,u,f,d,m,_,x,g){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,f,d,m,_,x,g)}set(e,t,i,s,r,o,a,c,l,u,f,d,m,_,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=m,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=o*u,m=o*f,_=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+_*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=_+m*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,m=c*f,_=l*u,x=l*f;t[0]=d+x*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,m=c*f,_=l*u,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,m=o*f,_=a*u,x=a*f;t[0]=c*u,t[4]=_*l-m,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,m=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=x-d*f,t[8]=_*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+_,t[10]=d-x*f}else if(e.order==="XZY"){const d=o*c,m=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=o*u,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,cg)}lookAt(e,t,i){const s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Pi.crossVectors(i,Sn),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Pi.crossVectors(i,Sn)),Pi.normalize(),Co.crossVectors(Sn,Pi),s[0]=Pi.x,s[4]=Co.x,s[8]=Sn.x,s[1]=Pi.y,s[5]=Co.y,s[9]=Sn.y,s[2]=Pi.z,s[6]=Co.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],m=i[13],_=i[2],x=i[6],g=i[10],p=i[14],y=i[3],E=i[7],M=i[11],R=i[15],b=s[0],C=s[4],P=s[8],h=s[12],v=s[1],w=s[5],U=s[9],N=s[13],H=s[2],W=s[6],z=s[10],q=s[14],B=s[3],ne=s[7],re=s[11],me=s[15];return r[0]=o*b+a*v+c*H+l*B,r[4]=o*C+a*w+c*W+l*ne,r[8]=o*P+a*U+c*z+l*re,r[12]=o*h+a*N+c*q+l*me,r[1]=u*b+f*v+d*H+m*B,r[5]=u*C+f*w+d*W+m*ne,r[9]=u*P+f*U+d*z+m*re,r[13]=u*h+f*N+d*q+m*me,r[2]=_*b+x*v+g*H+p*B,r[6]=_*C+x*w+g*W+p*ne,r[10]=_*P+x*U+g*z+p*re,r[14]=_*h+x*N+g*q+p*me,r[3]=y*b+E*v+M*H+R*B,r[7]=y*C+E*w+M*W+R*ne,r[11]=y*P+E*U+M*z+R*re,r[15]=y*h+E*N+M*q+R*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],m=e[14],_=e[3],x=e[7],g=e[11],p=e[15];return _*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*m-i*c*m)+x*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+i*o*m+r*a*u-i*l*u)+p*(-s*a*u-t*c*f+t*a*d+s*o*f-i*o*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],m=e[11],_=e[12],x=e[13],g=e[14],p=e[15],y=f*g*l-x*d*l+x*c*m-a*g*m-f*c*p+a*d*p,E=_*d*l-u*g*l-_*c*m+o*g*m+u*c*p-o*d*p,M=u*x*l-_*f*l+_*a*m-o*x*m-u*a*p+o*f*p,R=_*f*c-u*x*c-_*a*d+o*x*d+u*a*g-o*f*g,b=t*y+i*E+s*M+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=y*C,e[1]=(x*d*r-f*g*r-x*s*m+i*g*m+f*s*p-i*d*p)*C,e[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*C,e[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*m-i*c*m)*C,e[4]=E*C,e[5]=(u*g*r-_*d*r+_*s*m-t*g*m-u*s*p+t*d*p)*C,e[6]=(_*c*r-o*g*r-_*s*l+t*g*l+o*s*p-t*c*p)*C,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*m+t*c*m)*C,e[8]=M*C,e[9]=(_*f*r-u*x*r-_*i*m+t*x*m+u*i*p-t*f*p)*C,e[10]=(o*x*r-_*a*r+_*i*l-t*x*l-o*i*p+t*a*p)*C,e[11]=(u*a*r-o*f*r-u*i*l+t*f*l+o*i*m-t*a*m)*C,e[12]=R*C,e[13]=(u*x*s-_*f*s+_*i*d-t*x*d-u*i*g+t*f*g)*C,e[14]=(_*a*s-o*x*s-_*i*c+t*x*c+o*i*g-t*a*g)*C,e[15]=(o*f*s-u*a*s+u*i*c-t*f*c-o*i*d+t*a*d)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,m=r*u,_=r*f,x=o*u,g=o*f,p=a*f,y=c*l,E=c*u,M=c*f,R=i.x,b=i.y,C=i.z;return s[0]=(1-(x+p))*R,s[1]=(m+M)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(d+p))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(_+E)*C,s[9]=(g-y)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);const l=1/r,u=1/o,f=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,t.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=vi){const c=this.elements,l=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let m,_;if(a===vi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===wa)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=vi){const c=this.elements,l=1/(t-e),u=1/(i-s),f=1/(o-r),d=(t+e)*l,m=(i+s)*u;let _,x;if(a===vi)_=(o+r)*f,x=-2*f;else if(a===wa)_=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Us=new I,Wn=new yt,ag=new I(0,0,0),cg=new I(1,1,1),Pi=new I,Co=new I,Sn=new I,Bf=new yt,zf=new fo;class si{constructor(e=0,t=0,i=0,s=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lg=0;const Gf=new I,Os=new fo,di=new yt,wo=new I,Or=new I,ug=new I,fg=new fo,Vf=new I(1,0,0),Hf=new I(0,1,0),Wf=new I(0,0,1),Xf={type:"added"},dg={type:"removed"},Ns={type:"childadded",child:null},bc={type:"childremoved",child:null};class It extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new I,t=new si,i=new fo,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new nt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Wf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wo.copy(e):wo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Or,wo,this.up):di.lookAt(wo,Or,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(di),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}It.DEFAULT_UP=new I(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new I,hi=new I,Tc=new I,pi=new I,ks=new I,Fs=new I,qf=new I,Ec=new I,Cc=new I,wc=new I,Ac=new Tt,Rc=new Tt,Pc=new Tt;class Tn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xn.subVectors(e,t),s.cross(Xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xn.subVectors(s,t),hi.subVectors(i,t),Tc.subVectors(e,t);const o=Xn.dot(Xn),a=Xn.dot(hi),c=Xn.dot(Tc),l=hi.dot(hi),u=hi.dot(Tc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(l*c-a*u)*d,_=(o*u-a*c)*d;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ac.setScalar(0),Rc.setScalar(0),Pc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Pc,r.z),o}static isFrontFacing(e,t,i,s){return Xn.subVectors(i,t),hi.subVectors(e,t),Xn.cross(hi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Xn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Tn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;ks.subVectors(s,i),Fs.subVectors(r,i),Ec.subVectors(e,i);const c=ks.dot(Ec),l=Fs.dot(Ec);if(c<=0&&l<=0)return t.copy(i);Cc.subVectors(e,s);const u=ks.dot(Cc),f=Fs.dot(Cc);if(u>=0&&f<=u)return t.copy(s);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(ks,o);wc.subVectors(e,r);const m=ks.dot(wc),_=Fs.dot(wc);if(_>=0&&m<=_)return t.copy(r);const x=m*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(Fs,a);const g=u*_-m*f;if(g<=0&&f-u>=0&&m-_>=0)return qf.subVectors(r,s),a=(f-u)/(f-u+(m-_)),t.copy(s).addScaledVector(qf,a);const p=1/(g+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(ks,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ae{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=j0(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return ut.fromWorkingColorSpace(tn.copy(this),e),Math.round(rt(tn.r*255,0,255))*65536+Math.round(rt(tn.g*255,0,255))*256+Math.round(rt(tn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(tn.copy(this),t);const i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=jt){ut.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,i=tn.g,s=tn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ao);const i=pc(Ii.h,Ao.h,t),s=pc(Ii.s,Ao.s,t),r=pc(Ii.l,Ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new ae;ae.NAMES=jh;let hg=0;class Yi extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=ds,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fl&&(i.blendSrc=this.blendSrc),this.blendDst!==dl&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rt extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new I,Ro=new he;class wn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}}class Kh extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jh extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let pg=0;const Ln=new yt,Lc=new It,Bs=new I,Mn=new ys,Nr=new ys,Yt=new I;class Nt extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xh(e)?Jh:Kh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Mn.min,Nr.min),Mn.expandByPoint(Yt),Yt.addVectors(Mn.max,Nr.max),Mn.expandByPoint(Yt)):(Mn.expandByPoint(Nr.min),Mn.expandByPoint(Nr.max))}Mn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(Bs.fromBufferAttribute(e,l),Yt.add(Bs)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new I,c[P]=new I;const l=new I,u=new I,f=new I,d=new he,m=new he,_=new he,x=new I,g=new I;function p(P,h,v){l.fromBufferAttribute(i,P),u.fromBufferAttribute(i,h),f.fromBufferAttribute(i,v),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,h),_.fromBufferAttribute(r,v),u.sub(l),f.sub(l),m.sub(d),_.sub(d);const w=1/(m.x*_.y-_.x*m.y);isFinite(w)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(w),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(w),a[P].add(x),a[h].add(x),a[v].add(x),c[P].add(g),c[h].add(g),c[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,h=y.length;P<h;++P){const v=y[P],w=v.start,U=v.count;for(let N=w,H=w+U;N<H;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const E=new I,M=new I,R=new I,b=new I;function C(P){R.fromBufferAttribute(s,P),b.copy(R);const h=a[P];E.copy(h),E.sub(R.multiplyScalar(R.dot(h))).normalize(),M.crossVectors(b,h);const w=M.dot(c[P])<0?-1:1;o.setXYZW(P,E.x,E.y,E.z,w)}for(let P=0,h=y.length;P<h;++P){const v=y[P],w=v.start,U=v.count;for(let N=w,H=w+U;N<H;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,f=new I;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let m=0,_=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let p=0;p<u;p++)d[_++]=l[m++]}return new wn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $f=new yt,Qi=new zu,Po=new Ss,Yf=new I,Io=new I,Lo=new I,Do=new I,Dc=new I,Uo=new I,jf=new I,Oo=new I;class Pe extends It{constructor(e=new Nt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Dc.fromBufferAttribute(f,e),o?Uo.addScaledVector(Dc,u):Uo.addScaledVector(Dc.sub(t),u))}t.add(Uo)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Po.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Po,Yf)===null||Qi.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&($f.copy(r).invert(),Qi.copy(e.ray).applyMatrix4($f),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],p=o[g.materialIndex],y=Math.max(g.start,m.start),E=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=y,R=E;M<R;M+=3){const b=a.getX(M),C=a.getX(M+1),P=a.getX(M+2);s=No(this,p,e,i,l,u,f,b,C,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){const y=a.getX(g),E=a.getX(g+1),M=a.getX(g+2);s=No(this,o,e,i,l,u,f,y,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],p=o[g.materialIndex],y=Math.max(g.start,m.start),E=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=y,R=E;M<R;M+=3){const b=M,C=M+1,P=M+2;s=No(this,p,e,i,l,u,f,b,C,P),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){const y=g,E=g+1,M=g+2;s=No(this,o,e,i,l,u,f,y,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function mg(n,e,t,i,s,r,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Hi,a),c===null)return null;Oo.copy(a),Oo.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Oo);return l<t.near||l>t.far?null:{distance:l,point:Oo.clone(),object:n}}function No(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Io),n.getVertexPosition(c,Lo),n.getVertexPosition(l,Do);const u=mg(n,e,t,i,Io,Lo,Do,jf);if(u){const f=new I;Tn.getBarycoord(jf,Io,Lo,Do,f),s&&(u.uv=Tn.getInterpolatedAttribute(s,a,c,l,f,new he)),r&&(u.uv1=Tn.getInterpolatedAttribute(r,a,c,l,f,new he)),o&&(u.normal=Tn.getInterpolatedAttribute(o,a,c,l,f,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new I,materialIndex:0};Tn.getNormal(Io,Lo,Do,d.normal),u.face=d,u.barycoord=f}return u}class pt extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let d=0,m=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2));function _(x,g,p,y,E,M,R,b,C,P,h){const v=M/C,w=R/P,U=M/2,N=R/2,H=b/2,W=C+1,z=P+1;let q=0,B=0;const ne=new I;for(let re=0;re<z;re++){const me=re*w-N;for(let Ue=0;Ue<W;Ue++){const Be=Ue*v-U;ne[x]=Be*y,ne[g]=me*E,ne[p]=H,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[g]=0,ne[p]=b>0?1:-1,u.push(ne.x,ne.y,ne.z),f.push(Ue/C),f.push(1-re/P),q+=1}}for(let re=0;re<P;re++)for(let me=0;me<C;me++){const Ue=d+me+W*re,Be=d+me+W*(re+1),J=d+(me+1)+W*(re+1),ie=d+(me+1)+W*re;c.push(Ue,Be,ie),c.push(Be,J,ie),B+=6}a.addGroup(m,B,h),m+=B,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function hr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function fn(n){const e={};for(let t=0;t<n.length;t++){const i=hr(n[t]);for(const s in i)e[s]=i[s]}return e}function gg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const so={clone:hr,merge:fn};var _g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=gg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Qh extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new I,Kf=new he,Jf=new he;class hn extends Qh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Jf),t.subVectors(Jf,Kf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zs=-90,Gs=1;class xg extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(zs,Gs,e,t);s.layers=this.layers,this.add(s);const r=new hn(zs,Gs,e,t);r.layers=this.layers,this.add(r);const o=new hn(zs,Gs,e,t);o.layers=this.layers,this.add(o);const a=new hn(zs,Gs,e,t);a.layers=this.layers,this.add(a);const c=new hn(zs,Gs,e,t);c.layers=this.layers,this.add(c);const l=new hn(zs,Gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ep extends an{constructor(e,t,i,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:cr,super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yg extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ep(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:xi});r.uniforms.tEquirect.value=t;const o=new Pe(s,r),a=t.minFilter;return t.minFilter===fs&&(t.minFilter=kn),new xg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class Gu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(e),this.density=t}clone(){return new Gu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tp extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Sg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const un=new I;class Pa{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ia extends Yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vs;const kr=new I,Hs=new I,Ws=new I,Xs=new he,Fr=new he,np=new yt,ko=new I,Br=new I,Fo=new I,Zf=new he,Uc=new he,Qf=new he;class Kl extends It{constructor(e=new Ia){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sg(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Pa(i,3,0,!1)),Vs.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Bo(ko.set(-.5,-.5,0),Ws,o,Hs,s,r),Bo(Br.set(.5,-.5,0),Ws,o,Hs,s,r),Bo(Fo.set(.5,.5,0),Ws,o,Hs,s,r),Zf.set(0,0),Uc.set(1,0),Qf.set(1,1);let a=e.ray.intersectTriangle(ko,Br,Fo,!1,kr);if(a===null&&(Bo(Br.set(-.5,.5,0),Ws,o,Hs,s,r),Uc.set(0,1),a=e.ray.intersectTriangle(ko,Fo,Br,!1,kr),a===null))return;const c=e.ray.origin.distanceTo(kr);c<e.near||c>e.far||t.push({distance:c,point:kr.clone(),uv:Tn.getInterpolation(kr,ko,Br,Fo,Zf,Uc,Qf,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Bo(n,e,t,i,s,r){Xs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*Xs.x-s*Xs.y,Fr.y=s*Xs.x+r*Xs.y):Fr.copy(Xs),n.copy(e),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(np)}class Mg extends an{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Cn,u=Cn,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ed extends wn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new yt,td=new yt,zo=[],nd=new ys,bg=new yt,zr=new Pe,Gr=new Ss;class Tg extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ed(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),nd.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(nd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Gr.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),td.multiplyMatrices(i,qs),zr.matrixWorld=td,zr.raycast(e,zo);for(let o=0,a=zo.length;o<a;o++){const c=zo[o];c.instanceId=r,c.object=this,t.push(c)}zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ed(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mg(new Float32Array(s*this.count),s,this.count,Nu,ei));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Oc=new I,Eg=new I,Cg=new nt;class is{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Oc.subVectors(i,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Cg.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Ss,Go=new I;class Vu{constructor(e=new is,t=new is,i=new is,s=new is,r=new is,o=new is){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],d=s[7],m=s[8],_=s[9],x=s[10],g=s[11],p=s[12],y=s[13],E=s[14],M=s[15];if(i[0].setComponents(c-r,d-l,g-m,M-p).normalize(),i[1].setComponents(c+r,d+l,g+m,M+p).normalize(),i[2].setComponents(c+o,d+u,g+_,M+y).normalize(),i[3].setComponents(c-o,d-u,g-_,M-y).normalize(),i[4].setComponents(c-a,d-f,g-x,M-E).normalize(),t===vi)i[5].setComponents(c+a,d+f,g+x,M+E).normalize();else if(t===wa)i[5].setComponents(a,f,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kr extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const La=new I,Da=new I,id=new yt,Vr=new zu,Vo=new Ss,Nc=new I,sd=new I;class wg extends It{constructor(e=new Nt,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)La.fromBufferAttribute(t,s-1),Da.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=La.distanceTo(Da);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;id.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(id);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=l){const p=u.getX(x),y=u.getX(x+1),E=Ho(this,e,Vr,c,p,y);E&&t.push(E)}if(this.isLineLoop){const x=u.getX(_-1),g=u.getX(m),p=Ho(this,e,Vr,c,x,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=l){const p=Ho(this,e,Vr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=Ho(this,e,Vr,c,_-1,m);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ho(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(La.fromBufferAttribute(o,s),Da.fromBufferAttribute(o,r),t.distanceSqToSegment(La,Da,Nc,sd)>i)return;Nc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Nc);if(!(c<e.near||c>e.far))return{distance:c,point:sd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const rd=new I,od=new I;class ca extends wg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)rd.fromBufferAttribute(t,s),od.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rd.distanceTo(od);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ip extends Yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ad=new yt,Jl=new zu,Wo=new Ss,Xo=new I;class Ag extends It{constructor(e=new Nt,t=new ip){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;ad.copy(s).invert(),Jl.copy(e.ray).applyMatrix4(ad);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=d,x=m;_<x;_++){const g=l.getX(_);Xo.fromBufferAttribute(f,g),cd(Xo,g,c,s,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,x=m;_<x;_++)Xo.fromBufferAttribute(f,_),cd(Xo,_,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cd(n,e,t,i,s,r,o){const a=Jl.distanceSqToPoint(n);if(a<t){const c=new I;Jl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Je extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}class pr extends an{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sp extends an{constructor(e,t,i,s,r,o,a,c,l,u=nr){if(u!==nr&&u!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===nr&&(i=gs),i===void 0&&u===fr&&(i=ur),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new I,s=[],r=[],o=[],a=new I,c=new yt;for(let m=0;m<=e;m++){const _=m/e;s[m]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(rt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(rt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Hu extends ai{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*u-m*f+this.aX,l=d*f+m*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Rg extends Hu{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,m*=u,s(o,a,d,m)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const qo=new I,kc=new Wu,Fc=new Wu,Bc=new Wu;class Pg extends ai{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),l=qo);const f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),kc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,_,x,g),Fc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,_,x,g),Bc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,_,x,g)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Fc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Bc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(kc.calc(c),Fc.calc(c),Bc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ld(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Ig(n,e){const t=1-n;return t*t*e}function Lg(n,e){return 2*(1-n)*n*e}function Dg(n,e){return n*n*e}function Jr(n,e,t,i){return Ig(n,e)+Lg(n,t)+Dg(n,i)}function Ug(n,e){const t=1-n;return t*t*t*e}function Og(n,e){const t=1-n;return 3*t*t*n*e}function Ng(n,e){return 3*(1-n)*n*n*e}function kg(n,e){return n*n*n*e}function Zr(n,e,t,i,s){return Ug(n,e)+Og(n,t)+Ng(n,i)+kg(n,s)}class rp extends ai{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fg extends ai{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y),Zr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class op extends ai{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bg extends ai{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends ai{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zg extends ai{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Jr(e,s.x,r.x,o.x),Jr(e,s.y,r.y,o.y),Jr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cp extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(ld(a,c.x,l.x,u.x,f.x),ld(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var ud=Object.freeze({__proto__:null,ArcCurve:Rg,CatmullRomCurve3:Pg,CubicBezierCurve:rp,CubicBezierCurve3:Fg,EllipseCurve:Hu,LineCurve:op,LineCurve3:Bg,QuadraticBezierCurve:ap,QuadraticBezierCurve3:zg,SplineCurve:cp});class Gg extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new ud[s.type]().fromJSON(s))}return this}}class Vg extends Gg{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new op(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new ap(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new rp(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new cp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){const l=new Hu(e,t,i,s,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xu extends Nt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,f=new I,d=new he,m=new I,_=new I,x=new I;let g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,m.x=p*1,m.y=-g,m.z=p*0,_.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(_)}for(let y=0;y<=t;y++){const E=i+y*u*s,M=Math.sin(E),R=Math.cos(E);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*M,f.y=e[b].y,f.z=e[b].x*R,o.push(f.x,f.y,f.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);const C=c[3*b+0]*M,P=c[3*b+1],h=c[3*b+0]*R;l.push(C,P,h)}}for(let y=0;y<t;y++)for(let E=0;E<e.length-1;E++){const M=E+y*e.length,R=M,b=M+e.length,C=M+e.length+1,P=M+1;r.push(R,b,P),r.push(C,P,b)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xu(e.points,e.segments,e.phiStart,e.phiLength)}}class hs extends Xu{constructor(e=1,t=1,i=4,s=8){const r=new Vg;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new hs(e.radius,e.length,e.capSegments,e.radialSegments)}}class qa extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new I,u=new he;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const m=i+f/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gt extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],d=[],m=[];let _=0;const x=[],g=i/2;let p=0;y(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(m,2));function y(){const M=new I,R=new I;let b=0;const C=(t-e)/i;for(let P=0;P<=r;P++){const h=[],v=P/r,w=v*(t-e)+e;for(let U=0;U<=s;U++){const N=U/s,H=N*c+a,W=Math.sin(H),z=Math.cos(H);R.x=w*W,R.y=-v*i+g,R.z=w*z,f.push(R.x,R.y,R.z),M.set(W,C,z).normalize(),d.push(M.x,M.y,M.z),m.push(N,1-v),h.push(_++)}x.push(h)}for(let P=0;P<s;P++)for(let h=0;h<r;h++){const v=x[h][P],w=x[h+1][P],U=x[h+1][P+1],N=x[h][P+1];(e>0||h!==0)&&(u.push(v,w,N),b+=3),(t>0||h!==r-1)&&(u.push(w,U,N),b+=3)}l.addGroup(p,b,0),p+=b}function E(M){const R=_,b=new he,C=new I;let P=0;const h=M===!0?e:t,v=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*v,0),d.push(0,v,0),m.push(.5,.5),_++;const w=_;for(let U=0;U<=s;U++){const H=U/s*c+a,W=Math.cos(H),z=Math.sin(H);C.x=h*z,C.y=g*v,C.z=h*W,f.push(C.x,C.y,C.z),d.push(0,v,0),b.x=W*.5+.5,b.y=z*.5*v+.5,m.push(b.x,b.y),_++}for(let U=0;U<s;U++){const N=R+U,H=w+U;M===!0?u.push(H,H+1,N):u.push(H+1,H,N),P+=3}l.addGroup(p,P,M===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _i extends Gt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new _i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qu extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const E=new I,M=new I,R=new I;for(let b=0;b<t.length;b+=3)m(t[b+0],E),m(t[b+1],M),m(t[b+2],R),c(E,M,R,y)}function c(y,E,M,R){const b=R+1,C=[];for(let P=0;P<=b;P++){C[P]=[];const h=y.clone().lerp(M,P/b),v=E.clone().lerp(M,P/b),w=b-P;for(let U=0;U<=w;U++)U===0&&P===b?C[P][U]=h:C[P][U]=h.clone().lerp(v,U/w)}for(let P=0;P<b;P++)for(let h=0;h<2*(b-P)-1;h++){const v=Math.floor(h/2);h%2===0?(d(C[P][v+1]),d(C[P+1][v]),d(C[P][v])):(d(C[P][v+1]),d(C[P+1][v+1]),d(C[P+1][v]))}}function l(y){const E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function u(){const y=new I;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];const M=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(M,1-R)}_(),f()}function f(){for(let y=0;y<o.length;y+=6){const E=o[y+0],M=o[y+2],R=o[y+4],b=Math.max(E,M,R),C=Math.min(E,M,R);b>.9&&C<.1&&(E<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,E){const M=y*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function _(){const y=new I,E=new I,M=new I,R=new I,b=new he,C=new he,P=new he;for(let h=0,v=0;h<r.length;h+=9,v+=6){y.set(r[h+0],r[h+1],r[h+2]),E.set(r[h+3],r[h+4],r[h+5]),M.set(r[h+6],r[h+7],r[h+8]),b.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),R.copy(y).add(E).add(M).divideScalar(3);const w=g(R);x(b,v+0,y,w),x(C,v+2,E,w),x(P,v+4,M,w)}}function x(y,E,M,R){R<0&&y.x===1&&(o[E]=y.x-1),M.x===0&&M.z===0&&(o[E]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qu(e.vertices,e.indices,e.radius,e.details)}}const $o=new I,Yo=new I,zc=new I,jo=new Tn;class Hg extends Nt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(aa*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let _=0;_<c;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);const{a:x,b:g,c:p}=jo;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),jo.getNormal(zc),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const E=(y+1)%3,M=f[y],R=f[E],b=jo[u[y]],C=jo[u[E]],P=`${M}_${R}`,h=`${R}_${M}`;h in d&&d[h]?(zc.dot(d[h].normal)<=r&&(m.push(b.x,b.y,b.z),m.push(C.x,C.y,C.z)),d[h]=null):P in d||(d[P]={index0:l[y],index1:l[E],normal:zc.clone()})}}for(const _ in d)if(d[_]){const{index0:x,index1:g}=d[_];$o.fromBufferAttribute(a,x),Yo.fromBufferAttribute(a,g),m.push($o.x,$o.y,$o.z),m.push(Yo.x,Yo.y,Yo.z)}this.setAttribute("position",new ft(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ho extends qu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ho(e.radius,e.detail)}}class $a extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,m=[],_=[],x=[],g=[];for(let p=0;p<u;p++){const y=p*d-o;for(let E=0;E<l;E++){const M=E*f-r;_.push(M,-y,0),x.push(0,0,1),g.push(E/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const E=y+l*p,M=y+l*(p+1),R=y+1+l*(p+1),b=y+1+l*p;m.push(E,M,b),m.push(M,R,b)}this.setIndex(m),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ut extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new I,d=new I,m=[],_=[],x=[],g=[];for(let p=0;p<=i;p++){const y=[],E=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){const b=R/t;f.x=-e*Math.cos(s+b*r)*Math.sin(o+E*a),f.y=e*Math.cos(o+E*a),f.z=e*Math.sin(s+b*r)*Math.sin(o+E*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(b+M,1-E),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const E=u[p][y+1],M=u[p][y],R=u[p+1][y],b=u[p+1][y+1];(p!==0||o>0)&&m.push(E,M,b),(p!==i-1||c<Math.PI)&&m.push(M,R,b)}this.setIndex(m),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zt extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new I,f=new I,d=new I;for(let m=0;m<=i;m++)for(let _=0;_<=s;_++){const x=_/s*r,g=m/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=s;_++){const x=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,y=(s+1)*m+_;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wg extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pt extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xg extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qg extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ya extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class lp extends Ya{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Gc=new yt,fd=new I,dd=new I;class $u{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vu,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $g extends $u{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Aa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Yg extends Ya{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $g}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const hd=new yt,Hr=new I,Vc=new I;class jg extends $u{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Hr),Vc.copy(i.position),Vc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vc),i.updateMatrixWorld(),s.makeTranslation(-Hr.x,-Hr.y,-Hr.z),hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hd)}}class pd extends Ya{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Yu extends Qh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Kg extends $u{constructor(){super(new Yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class la extends Ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Kg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jg extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=md(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=md();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function md(){return performance.now()}function gd(n,e,t,i){const s=Qg(i);switch(t){case kh:return n*e;case Bh:return n*e;case zh:return n*e*2;case Nu:return n*e/s.components*s.byteLength;case ku:return n*e/s.components*s.byteLength;case Gh:return n*e*2/s.components*s.byteLength;case Fu:return n*e*2/s.components*s.byteLength;case Fh:return n*e*3/s.components*s.byteLength;case Fn:return n*e*4/s.components*s.byteLength;case Bu:return n*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Cl:return Math.max(n,16)*Math.max(e,8)/4;case bl:case El:return Math.max(n,8)*Math.max(e,8)/2;case wl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oa:case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vh:case ql:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $l:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qg(n){switch(n){case ii:case Uh:return{byteLength:1,components:1};case io:case Oh:case Si:return{byteLength:2,components:1};case Uu:case Ou:return{byteLength:2,components:4};case gs:case Du:case ei:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function up(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function e_(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){const _=f[d],x=f[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){const x=f[m];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var t_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n_=`#ifdef USE_ALPHAHASH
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
#endif`,i_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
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
#endif`,c_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p_=`#ifdef USE_IRIDESCENCE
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
#endif`,m_=`#ifdef USE_BUMPMAP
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T_=`#define PI 3.141592653589793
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
} // validated`,E_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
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
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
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
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z_=`PhysicalMaterial material;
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
#endif`,Q_=`struct PhysicalMaterial {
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
}`,ev=`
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bv=`#ifdef USE_NORMALMAP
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
#endif`,Tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,ax=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`uniform float scale;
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
}`,hx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ex=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:t_,alphahash_pars_fragment:n_,alphamap_fragment:i_,alphamap_pars_fragment:s_,alphatest_fragment:r_,alphatest_pars_fragment:o_,aomap_fragment:a_,aomap_pars_fragment:c_,batching_pars_vertex:l_,batching_vertex:u_,begin_vertex:f_,beginnormal_vertex:d_,bsdfs:h_,iridescence_fragment:p_,bumpmap_pars_fragment:m_,clipping_planes_fragment:g_,clipping_planes_pars_fragment:__,clipping_planes_pars_vertex:v_,clipping_planes_vertex:x_,color_fragment:y_,color_pars_fragment:S_,color_pars_vertex:M_,color_vertex:b_,common:T_,cube_uv_reflection_fragment:E_,defaultnormal_vertex:C_,displacementmap_pars_vertex:w_,displacementmap_vertex:A_,emissivemap_fragment:R_,emissivemap_pars_fragment:P_,colorspace_fragment:I_,colorspace_pars_fragment:L_,envmap_fragment:D_,envmap_common_pars_fragment:U_,envmap_pars_fragment:O_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:$_,envmap_vertex:k_,fog_vertex:F_,fog_pars_vertex:B_,fog_fragment:z_,fog_pars_fragment:G_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:H_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:X_,lights_pars_begin:q_,lights_toon_fragment:Y_,lights_toon_pars_fragment:j_,lights_phong_fragment:K_,lights_phong_pars_fragment:J_,lights_physical_fragment:Z_,lights_physical_pars_fragment:Q_,lights_fragment_begin:ev,lights_fragment_maps:tv,lights_fragment_end:nv,logdepthbuf_fragment:iv,logdepthbuf_pars_fragment:sv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:ov,map_fragment:av,map_pars_fragment:cv,map_particle_fragment:lv,map_particle_pars_fragment:uv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:dv,morphinstance_vertex:hv,morphcolor_vertex:pv,morphnormal_vertex:mv,morphtarget_pars_vertex:gv,morphtarget_vertex:_v,normal_fragment_begin:vv,normal_fragment_maps:xv,normal_pars_fragment:yv,normal_pars_vertex:Sv,normal_vertex:Mv,normalmap_pars_fragment:bv,clearcoat_normal_fragment_begin:Tv,clearcoat_normal_fragment_maps:Ev,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:wv,opaque_fragment:Av,packing:Rv,premultiplied_alpha_fragment:Pv,project_vertex:Iv,dithering_fragment:Lv,dithering_pars_fragment:Dv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Ov,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:kv,shadowmap_vertex:Fv,shadowmask_pars_fragment:Bv,skinbase_vertex:zv,skinning_pars_vertex:Gv,skinning_vertex:Vv,skinnormal_vertex:Hv,specularmap_fragment:Wv,specularmap_pars_fragment:Xv,tonemapping_fragment:qv,tonemapping_pars_fragment:$v,transmission_fragment:Yv,transmission_pars_fragment:jv,uv_pars_fragment:Kv,uv_pars_vertex:Jv,uv_vertex:Zv,worldpos_vertex:Qv,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ox,depth_frag:ax,distanceRGBA_vert:cx,distanceRGBA_frag:lx,equirect_vert:ux,equirect_frag:fx,linedashed_vert:dx,linedashed_frag:hx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:_x,meshmatcap_vert:vx,meshmatcap_frag:xx,meshnormal_vert:yx,meshnormal_frag:Sx,meshphong_vert:Mx,meshphong_frag:bx,meshphysical_vert:Tx,meshphysical_frag:Ex,meshtoon_vert:Cx,meshtoon_frag:wx,points_vert:Ax,points_frag:Rx,shadow_vert:Px,shadow_frag:Ix,sprite_vert:Lx,sprite_frag:Dx},ge={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},jn={basic:{uniforms:fn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:fn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ae(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:fn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:fn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:fn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ae(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:fn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:fn([ge.points,ge.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:fn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:fn([ge.common,ge.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:fn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:fn([ge.sprite,ge.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:fn([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:fn([ge.lights,ge.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};jn.physical={uniforms:fn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Ko={r:0,b:0,g:0},ts=new si,Ux=new yt;function Ox(n,e,t,i,s,r,o){const a=new ae(0);let c=r===!0?0:1,l,u,f=null,d=0,m=null;function _(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function x(E){let M=!1;const R=_(E);R===null?p(a,c):R&&R.isColor&&(p(R,1),M=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,M){const R=_(M);R&&(R.isCubeTexture||R.mapping===Xa)?(u===void 0&&(u=new Pe(new pt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:hr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ts.copy(M.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(ts)),u.material.toneMapped=ut.getTransfer(R.colorSpace)!==St,(f!==R||d!==R.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=R,d=R.version,m=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Pe(new $a(2,2),new on({name:"BackgroundMaterial",uniforms:hr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(R.colorSpace)!==St,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=R,d=R.version,m=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,M){E.getRGB(Ko,Zh(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,M,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:x,addToRenderList:g,dispose:y}}function Nx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(v,w,U,N,H){let W=!1;const z=f(N,U,w);r!==z&&(r=z,l(r.object)),W=m(v,N,U,H),W&&_(v,N,U,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(v,w,U,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,w,U){const N=U.wireframe===!0;let H=i[v.id];H===void 0&&(H={},i[v.id]=H);let W=H[w.id];W===void 0&&(W={},H[w.id]=W);let z=W[N];return z===void 0&&(z=d(c()),W[N]=z),z}function d(v){const w=[],U=[],N=[];for(let H=0;H<t;H++)w[H]=0,U[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:N,object:v,attributes:{},index:null}}function m(v,w,U,N){const H=r.attributes,W=w.attributes;let z=0;const q=U.getAttributes();for(const B in q)if(q[B].location>=0){const re=H[B];let me=W[B];if(me===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),re===void 0||re.attribute!==me||me&&re.data!==me.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function _(v,w,U,N){const H={},W=w.attributes;let z=0;const q=U.getAttributes();for(const B in q)if(q[B].location>=0){let re=W[B];re===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(re=v.instanceColor));const me={};me.attribute=re,re&&re.data&&(me.data=re.data),H[B]=me,z++}r.attributes=H,r.attributesNum=z,r.index=N}function x(){const v=r.newAttributes;for(let w=0,U=v.length;w<U;w++)v[w]=0}function g(v){p(v,0)}function p(v,w){const U=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;U[v]=1,N[v]===0&&(n.enableVertexAttribArray(v),N[v]=1),H[v]!==w&&(n.vertexAttribDivisor(v,w),H[v]=w)}function y(){const v=r.newAttributes,w=r.enabledAttributes;for(let U=0,N=w.length;U<N;U++)w[U]!==v[U]&&(n.disableVertexAttribArray(U),w[U]=0)}function E(v,w,U,N,H,W,z){z===!0?n.vertexAttribIPointer(v,w,U,H,W):n.vertexAttribPointer(v,w,U,N,H,W)}function M(v,w,U,N){x();const H=N.attributes,W=U.getAttributes(),z=w.defaultAttributeValues;for(const q in W){const B=W[q];if(B.location>=0){let ne=H[q];if(ne===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),ne!==void 0){const re=ne.normalized,me=ne.itemSize,Ue=e.get(ne);if(Ue===void 0)continue;const Be=Ue.buffer,J=Ue.type,ie=Ue.bytesPerElement,ce=J===n.INT||J===n.UNSIGNED_INT||ne.gpuType===Du;if(ne.isInterleavedBufferAttribute){const oe=ne.data,de=oe.stride,be=ne.offset;if(oe.isInstancedInterleavedBuffer){for(let Te=0;Te<B.locationSize;Te++)p(B.location+Te,oe.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Te=0;Te<B.locationSize;Te++)g(B.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Te=0;Te<B.locationSize;Te++)E(B.location+Te,me/B.locationSize,J,re,de*ie,(be+me/B.locationSize*Te)*ie,ce)}else{if(ne.isInstancedBufferAttribute){for(let oe=0;oe<B.locationSize;oe++)p(B.location+oe,ne.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let oe=0;oe<B.locationSize;oe++)g(B.location+oe);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let oe=0;oe<B.locationSize;oe++)E(B.location+oe,me/B.locationSize,J,re,me*ie,me/B.locationSize*oe*ie,ce)}}else if(z!==void 0){const re=z[q];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(B.location,re);break;case 3:n.vertexAttrib3fv(B.location,re);break;case 4:n.vertexAttrib4fv(B.location,re);break;default:n.vertexAttrib1fv(B.location,re)}}}}y()}function R(){P();for(const v in i){const w=i[v];for(const U in w){const N=w[U];for(const H in N)u(N[H].object),delete N[H];delete w[U]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;const w=i[v.id];for(const U in w){const N=w[U];for(const H in N)u(N[H].object),delete N[H];delete w[U]}delete i[v.id]}function C(v){for(const w in i){const U=i[w];if(U[v.id]===void 0)continue;const N=U[v.id];for(const H in N)u(N[H].object),delete N[H];delete U[v.id]}}function P(){h(),o=!0,r!==s&&(r=s,l(r.object))}function h(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:h,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function kx(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=u[_];t.update(m,i,1)}function c(l,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],u[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=u[x]*d[x];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Fn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ii&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ei&&!P)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=_>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:R,maxSamples:b}}function Bx(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new is,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||_===null||_.length===0||r&&!g)r?u(null):l();else{const y=r?0:i,E=y*4;let M=p.clippingState||null;c.value=M,M=u(_,d,E,m);for(let R=0;R!==E;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,_){const x=f!==null?f.length:0;let g=null;if(x!==0){if(g=c.value,_!==!0||g===null){const p=m+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,M=m;E!==x;++E,M+=4)o.copy(f[E]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function zx(n){let e=new WeakMap;function t(o,a){return a===yl?o.mapping=cr:a===Sl&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===yl||a===Sl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new yg(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const er=4,_d=[.125,.215,.35,.446,.526,.582],as=20,Hc=new Yu,vd=new ae;let Wc=null,Xc=0,qc=0,$c=!1;const ss=(1+Math.sqrt(5))/2,$s=1/ss,xd=[new I(-ss,$s,0),new I(ss,$s,0),new I(-$s,0,ss),new I($s,0,ss),new I(0,ss,-$s),new I(0,ss,$s),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class yd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wc,Xc,qc),this._renderer.xr.enabled=$c,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wc=this._renderer.getRenderTarget(),Xc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Si,format:Fn,colorSpace:dr,depthBuffer:!1},s=Sd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Vx(r,e,t)}return s}_compileMaterial(e){const t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Hc)}_sceneToCubeUV(e,t,i,s){const a=new hn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(vd),u.toneMapping=ki,u.autoClear=!1;const m=new Rt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),_=new Pe(new pt,m);let x=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,x=!0):(m.color.copy(vd),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const E=this._cubeSize;Jo(s,y*E,p>2?E:0,E,E),u.setRenderTarget(s),x&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===cr||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Jo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Hc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xd[(s-r-1)%xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Pe(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*as-1),x=r/_,g=isFinite(r)?1+Math.floor(u*x):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);const p=[];let y=0;for(let C=0;C<as;++C){const P=C/x,h=Math.exp(-P*P/2);p.push(h),C===0?y+=h:C<g&&(y+=2*h)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=_,d.mipInt.value=E-i;const M=this._sizeLods[s],R=3*M*(s>E-er?s-E+er:0),b=4*(this._cubeSize-M);Jo(t,R,b,3*M,2*M),c.setRenderTarget(t),c.render(f,Hc)}}function Gx(n){const e=[],t=[],i=[];let s=n;const r=n-er+1+_d.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>n-er?c=_d[o-n+er-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,x=3,g=2,p=1,y=new Float32Array(x*_*m),E=new Float32Array(g*_*m),M=new Float32Array(p*_*m);for(let b=0;b<m;b++){const C=b%3*2/3-1,P=b>2?0:-1,h=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(h,x*_*b),E.set(d,g*_*b);const v=[b,b,b,b,b,b];M.set(v,p*_*b)}const R=new Nt;R.setAttribute("position",new wn(y,x)),R.setAttribute("uv",new wn(E,g)),R.setAttribute("faceIndex",new wn(M,p)),e.push(R),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Sd(n,e,t){const i=new Bn(n,e,t);return i.texture.mapping=Xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Vx(n,e,t){const i=new Float32Array(as),s=new I(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ju(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Md(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ju(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function bd(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ju(){return`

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
	`}function Hx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===yl||c===Sl,u=c===cr||c===lr;if(l||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yd(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new yd(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Wx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Zs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xx(n,e,t,i){const s={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(f){const d=[],m=f.index,_=f.attributes.position;let x=0;if(m!==null){const y=m.array;x=m.version;for(let E=0,M=y.length;E<M;E+=3){const R=y[E+0],b=y[E+1],C=y[E+2];d.push(R,b,b,C,C,R)}}else if(_!==void 0){const y=_.array;x=_.version;for(let E=0,M=y.length/3-1;E<M;E+=3){const R=E+0,b=E+1,C=E+2;d.push(R,b,b,C,C,R)}}else return;const g=new(Xh(d)?Jh:Kh)(d,1);g.version=x;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function qx(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function l(d,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,d*o,_),t.update(m,i,_))}function u(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];t.update(g,i,1)}function f(d,m,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,x,0,_);let p=0;for(let y=0;y<_;y++)p+=m[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function $x(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Yx(n,e,t){const i=new WeakMap,s=new Tt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let v=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var m=v;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let R=a.attributes.position.count*M,b=1;R>e.maxTextureSize&&(b=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const C=new Float32Array(R*b*4*f),P=new $h(C,R,b,f);P.type=ei,P.needsUpdate=!0;const h=M*4;for(let w=0;w<f;w++){const U=p[w],N=y[w],H=E[w],W=R*b*4*w;for(let z=0;z<U.count;z++){const q=z*h;_===!0&&(s.fromBufferAttribute(U,z),C[W+q+0]=s.x,C[W+q+1]=s.y,C[W+q+2]=s.z,C[W+q+3]=0),x===!0&&(s.fromBufferAttribute(N,z),C[W+q+4]=s.x,C[W+q+5]=s.y,C[W+q+6]=s.z,C[W+q+7]=0),g===!0&&(s.fromBufferAttribute(H,z),C[W+q+8]=s.x,C[W+q+9]=s.y,C[W+q+10]=s.z,C[W+q+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new he(R,b)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<l.length;g++)_+=l[g];const x=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jx(n,e,t,i){let s=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const fp=new an,Td=new sp(1,1),dp=new $h,hp=new rg,pp=new ep,Ed=[],Cd=[],wd=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function br(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ja(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function Qx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function ey(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,i))return;Rd.set(i),n.uniformMatrix2fv(this.addr,!1,Rd),$t(t,i)}}function ty(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,i))return;Ad.set(i),n.uniformMatrix3fv(this.addr,!1,Ad),$t(t,i)}}function ny(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),$t(t,i)}}function iy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function ry(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function oy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function ay(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function ly(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function uy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function fy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=Wh,r=Td):r=fp,t.setTexture2D(e||r,s)}function dy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hp,s)}function hy(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pp,s)}function py(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dp,s)}function my(n){switch(n){case 5126:return Kx;case 35664:return Jx;case 35665:return Zx;case 35666:return Qx;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,e){n.uniform1fv(this.addr,e)}function _y(n,e){const t=br(e,this.size,2);n.uniform2fv(this.addr,t)}function vy(n,e){const t=br(e,this.size,3);n.uniform3fv(this.addr,t)}function xy(n,e){const t=br(e,this.size,4);n.uniform4fv(this.addr,t)}function yy(n,e){const t=br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sy(n,e){const t=br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function My(n,e){const t=br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function by(n,e){n.uniform1iv(this.addr,e)}function Ty(n,e){n.uniform2iv(this.addr,e)}function Ey(n,e){n.uniform3iv(this.addr,e)}function Cy(n,e){n.uniform4iv(this.addr,e)}function wy(n,e){n.uniform1uiv(this.addr,e)}function Ay(n,e){n.uniform2uiv(this.addr,e)}function Ry(n,e){n.uniform3uiv(this.addr,e)}function Py(n,e){n.uniform4uiv(this.addr,e)}function Iy(n,e,t){const i=this.cache,s=e.length,r=ja(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fp,r[o])}function Ly(n,e,t){const i=this.cache,s=e.length,r=ja(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hp,r[o])}function Dy(n,e,t){const i=this.cache,s=e.length,r=ja(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pp,r[o])}function Uy(n,e,t){const i=this.cache,s=e.length,r=ja(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function Oy(n){switch(n){case 5126:return gy;case 35664:return _y;case 35665:return vy;case 35666:return xy;case 35674:return yy;case 35675:return Sy;case 35676:return My;case 5124:case 35670:return by;case 35667:case 35671:return Ty;case 35668:case 35672:return Ey;case 35669:case 35673:return Cy;case 5125:return wy;case 36294:return Ay;case 36295:return Ry;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Uy}}class Ny{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=my(t.type)}}class ky{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Oy(t.type)}}class Fy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Yc=/(\w+)(\])?(\[|\.)?/g;function Pd(n,e){n.seq.push(e),n.map[e.id]=e}function By(n,e,t){const i=n.name,s=i.length;for(Yc.lastIndex=0;;){const r=Yc.exec(i),o=Yc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pd(t,l===void 0?new Ny(a,n,e):new ky(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Fy(a),Pd(t,f)),t=f}}}class ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);By(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Id(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const zy=37297;let Gy=0;function Vy(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ld=new nt;function Hy(n){ut._getMatrix(Ld,ut.workingColorSpace,n);const e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ca:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dd(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Vy(n.getShaderSource(e),o)}else return s}function Wy(n,e){const t=Hy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xy(n,e){let t;switch(e){case Ah:t="Linear";break;case Rh:t="Reinhard";break;case Ph:t="Cineon";break;case Lu:t="ACESFilmic";break;case Ih:t="AgX";break;case Lh:t="Neutral";break;case k0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zo=new I;function qy(){ut.getLuminanceCoefficients(Zo);const n=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Yy(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $r(n){return n!==""}function Ud(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(Ky,Zy)}const Jy=new Map;function Zy(n,e){let t=st[e];if(t===void 0){const i=Jy.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}const Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(Qy,eS)}function eS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function tS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function nS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function sS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wh:e="ENVMAP_BLENDING_MULTIPLY";break;case O0:e="ENVMAP_BLENDING_MIX";break;case N0:e="ENVMAP_BLENDING_ADD";break}return e}function rS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function oS(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=tS(t),l=nS(t),u=iS(t),f=sS(t),d=rS(t),m=$y(t),_=Yy(r),x=s.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter($r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter($r).join(`
`),p.length>0&&(p+=`
`)):(g=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?st.tonemapping_pars_fragment:"",t.toneMapping!==ki?Xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Wy("linearToOutputTexel",t.outputColorSpace),qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),o=Zl(o),o=Ud(o,t),o=Od(o,t),a=Zl(a),a=Ud(a,t),a=Od(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=y+g+o,M=y+p+a,R=Id(s,s.VERTEX_SHADER,E),b=Id(s,s.FRAGMENT_SHADER,M);s.attachShader(x,R),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(w){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(R).trim(),H=s.getShaderInfoLog(b).trim();let W=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,b);else{const q=Dd(s,R,"vertex"),B=Dd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+q+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||H==="")&&(z=!1);z&&(w.diagnostics={runnable:W,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(R),s.deleteShader(b),P=new ua(s,x),h=jy(s,x)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let h;this.getAttributes=function(){return h===void 0&&C(this),h};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,zy)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}let aS=0;class cS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new lS(e),t.set(e,i)),i}}class lS{constructor(e){this.id=aS++,this.code=e,this.usedTimes=0}}function uS(n,e,t,i,s,r,o){const a=new Yh,c=new cS,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return l.add(h),h===0?"uv":`uv${h}`}function g(h,v,w,U,N){const H=U.fog,W=N.geometry,z=h.isMeshStandardMaterial?U.environment:null,q=(h.isMeshStandardMaterial?t:e).get(h.envMap||z),B=q&&q.mapping===Xa?q.image.height:null,ne=_[h.type];h.precision!==null&&(m=s.getMaxPrecision(h.precision),m!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",m,"instead."));const re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=re!==void 0?re.length:0;let Ue=0;W.morphAttributes.position!==void 0&&(Ue=1),W.morphAttributes.normal!==void 0&&(Ue=2),W.morphAttributes.color!==void 0&&(Ue=3);let Be,J,ie,ce;if(ne){const Se=jn[ne];Be=Se.vertexShader,J=Se.fragmentShader}else Be=h.vertexShader,J=h.fragmentShader,c.update(h),ie=c.getVertexShaderID(h),ce=c.getFragmentShaderID(h);const oe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,at=!!h.map,Ze=!!h.matcap,ct=!!q,O=!!h.aoMap,Wt=!!h.lightMap,Xe=!!h.bumpMap,Qe=!!h.normalMap,Ie=!!h.displacementMap,dt=!!h.emissiveMap,Oe=!!h.metalnessMap,A=!!h.roughnessMap,S=h.anisotropy>0,V=h.clearcoat>0,Z=h.dispersion>0,te=h.iridescence>0,Q=h.sheen>0,Le=h.transmission>0,pe=S&&!!h.anisotropyMap,Ee=V&&!!h.clearcoatMap,it=V&&!!h.clearcoatNormalMap,le=V&&!!h.clearcoatRoughnessMap,Ce=te&&!!h.iridescenceMap,Ne=te&&!!h.iridescenceThicknessMap,We=Q&&!!h.sheenColorMap,ve=Q&&!!h.sheenRoughnessMap,ot=!!h.specularMap,Ke=!!h.specularColorMap,Mt=!!h.specularIntensityMap,k=Le&&!!h.transmissionMap,xe=Le&&!!h.thicknessMap,K=!!h.gradientMap,ee=!!h.alphaMap,ue=h.alphaTest>0,ye=!!h.alphaHash,qe=!!h.extensions;let j=ki;h.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(j=n.toneMapping);const fe={shaderID:ne,shaderType:h.type,shaderName:h.name,vertexShader:Be,fragmentShader:J,defines:h.defines,customVertexShaderID:ie,customFragmentShaderID:ce,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:m,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?n.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:dr,alphaToCoverage:!!h.alphaToCoverage,map:at,matcap:Ze,envMap:ct,envMapMode:ct&&q.mapping,envMapCubeUVHeight:B,aoMap:O,lightMap:Wt,bumpMap:Xe,normalMap:Qe,displacementMap:d&&Ie,emissiveMap:dt,normalMapObjectSpace:Qe&&h.normalMapType===G0,normalMapTangentSpace:Qe&&h.normalMapType===Hh,metalnessMap:Oe,roughnessMap:A,anisotropy:S,anisotropyMap:pe,clearcoat:V,clearcoatMap:Ee,clearcoatNormalMap:it,clearcoatRoughnessMap:le,dispersion:Z,iridescence:te,iridescenceMap:Ce,iridescenceThicknessMap:Ne,sheen:Q,sheenColorMap:We,sheenRoughnessMap:ve,specularMap:ot,specularColorMap:Ke,specularIntensityMap:Mt,transmission:Le,transmissionMap:k,thicknessMap:xe,gradientMap:K,opaque:h.transparent===!1&&h.blending===ds&&h.alphaToCoverage===!1,alphaMap:ee,alphaTest:ue,alphaHash:ye,combine:h.combine,mapUv:at&&x(h.map.channel),aoMapUv:O&&x(h.aoMap.channel),lightMapUv:Wt&&x(h.lightMap.channel),bumpMapUv:Xe&&x(h.bumpMap.channel),normalMapUv:Qe&&x(h.normalMap.channel),displacementMapUv:Ie&&x(h.displacementMap.channel),emissiveMapUv:dt&&x(h.emissiveMap.channel),metalnessMapUv:Oe&&x(h.metalnessMap.channel),roughnessMapUv:A&&x(h.roughnessMap.channel),anisotropyMapUv:pe&&x(h.anisotropyMap.channel),clearcoatMapUv:Ee&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(h.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(h.sheenRoughnessMap.channel),specularMapUv:ot&&x(h.specularMap.channel),specularColorMapUv:Ke&&x(h.specularColorMap.channel),specularIntensityMapUv:Mt&&x(h.specularIntensityMap.channel),transmissionMapUv:k&&x(h.transmissionMap.channel),thicknessMapUv:xe&&x(h.thicknessMap.channel),alphaMapUv:ee&&x(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Qe||S),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(at||ee),fog:!!H,useFog:h.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:h.flatShading===!0,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:de,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:at&&h.map.isVideoTexture===!0&&ut.getTransfer(h.map.colorSpace)===St,decodeVideoTextureEmissive:dt&&h.emissiveMap.isVideoTexture===!0&&ut.getTransfer(h.emissiveMap.colorSpace)===St,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Nn,flipSided:h.side===pn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:qe&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&h.extensions.multiDraw===!0||Te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(h){const v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(const w in h.defines)v.push(w),v.push(h.defines[w]);return h.isRawShaderMaterial===!1&&(y(v,h),E(v,h),v.push(n.outputColorSpace)),v.push(h.customProgramCacheKey),v.join()}function y(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapCubeUVHeight),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.morphAttributeCount),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbes),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function E(h,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),h.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),h.push(a.mask)}function M(h){const v=_[h.type];let w;if(v){const U=jn[v];w=so.clone(U.uniforms)}else w=h.uniforms;return w}function R(h,v){let w;for(let U=0,N=u.length;U<N;U++){const H=u[U];if(H.cacheKey===v){w=H,++w.usedTimes;break}}return w===void 0&&(w=new oS(n,v,h,r),u.push(w)),w}function b(h){if(--h.usedTimes===0){const v=u.indexOf(h);u[v]=u[u.length-1],u.pop(),h.destroy()}}function C(h){c.remove(h)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:P}}function fS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bd(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,d,m,_,x,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function a(f,d,m,_,x,g){const p=o(f,d,m,_,x,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(f,d,m,_,x,g){const p=o(f,d,m,_,x,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||dS),i.length>1&&i.sort(d||Fd),s.length>1&&s.sort(d||Fd)}function u(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function hS(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Bd,n.set(i,[o])):s>=r.length?(o=new Bd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ae};break;case"SpotLight":t={position:new I,direction:new I,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function mS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gS=0;function _S(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vS(n){const e=new pS,t=mS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new yt,o=new yt;function a(l){let u=0,f=0,d=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let m=0,_=0,x=0,g=0,p=0,y=0,E=0,M=0,R=0,b=0,C=0;l.sort(_S);for(let h=0,v=l.length;h<v;h++){const w=l[h],U=w.color,N=w.intensity,H=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=U.r*N,f+=U.g*N,d+=U.b*N;else if(w.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(w.sh.coefficients[z],N);C++}else if(w.isDirectionalLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const q=w.shadow,B=t.get(w);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=w.shadow.matrix,y++}i.directional[m]=z,m++}else if(w.isSpotLight){const z=e.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(U).multiplyScalar(N),z.distance=H,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,i.spot[x]=z;const q=w.shadow;if(w.map&&(i.spotLightMap[R]=w.map,R++,q.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[x]=q.matrix,w.castShadow){const B=t.get(w);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=W,M++}x++}else if(w.isRectAreaLight){const z=e.get(w);z.color.copy(U).multiplyScalar(N),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=z,g++}else if(w.isPointLight){const z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){const q=w.shadow,B=t.get(w);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=W,i.pointShadowMatrix[_]=w.shadow.matrix,E++}i.point[_]=z,_++}else if(w.isHemisphereLight){const z=e.get(w);z.skyColor.copy(w.color).multiplyScalar(N),z.groundColor.copy(w.groundColor).multiplyScalar(N),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==E||P.numSpotShadows!==M||P.numSpotMaps!==R||P.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+R-b,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=C,P.directionalLength=m,P.pointLength=_,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=E,P.numSpotShadows=M,P.numSpotMaps=R,P.numLightProbes=C,i.version=gS++)}function c(l,u){let f=0,d=0,m=0,_=0,x=0;const g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const E=l[p];if(E.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(E.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(E.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),d++}else if(E.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function zd(n){const e=new vS(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function xS(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new zd(n),e.set(s,[a])):r>=o.length?(a=new zd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const yS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SS=`uniform sampler2D shadow_pass;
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
}`;function MS(n,e,t){let i=new Vu;const s=new he,r=new he,o=new Tt,a=new Xg({depthPacking:z0}),c=new qg,l={},u=t.maxTextureSize,f={[Hi]:pn,[pn]:Hi,[Nn]:Nn},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:yS,fragmentShader:SS}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Nt;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pe(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(b,C,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const h=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),U=n.state;U.setBlending(xi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==gi&&this.type===gi,H=p===gi&&this.type!==gi;for(let W=0,z=b.length;W<z;W++){const q=b[W],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const ne=B.getFrameExtents();if(s.multiply(ne),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,B.mapSize.y=r.y)),B.map===null||N===!0||H===!0){const me=this.type!==gi?{minFilter:Cn,magFilter:Cn}:{};B.map!==null&&B.map.dispose(),B.map=new Bn(s.x,s.y,me),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const re=B.getViewportCount();for(let me=0;me<re;me++){const Ue=B.getViewport(me);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),U.viewport(o),B.updateMatrices(q,me),i=B.getFrustum(),M(C,P,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===gi&&y(B,P),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(h,v,w)};function y(b,C){const P=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(C,null,P,d,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(C,null,P,m,x,null)}function E(b,C,P,h){let v=null;const w=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)v=w;else if(v=P.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const U=v.uuid,N=C.uuid;let H=l[U];H===void 0&&(H={},l[U]=H);let W=H[N];W===void 0&&(W=v.clone(),H[N]=W,C.addEventListener("dispose",R)),v=W}if(v.visible=C.visible,v.wireframe=C.wireframe,h===gi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=n.properties.get(v);U.light=P}return v}function M(b,C,P,h,v){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===gi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const N=e.update(b),H=b.material;if(Array.isArray(H)){const W=N.groups;for(let z=0,q=W.length;z<q;z++){const B=W[z],ne=H[B.materialIndex];if(ne&&ne.visible){const re=E(b,ne,h,v);b.onBeforeShadow(n,b,C,P,N,re,B),n.renderBufferDirect(P,null,N,re,b,B),b.onAfterShadow(n,b,C,P,N,re,B)}}}else if(H.visible){const W=E(b,H,h,v);b.onBeforeShadow(n,b,C,P,N,W,null),n.renderBufferDirect(P,null,N,W,b,null),b.onAfterShadow(n,b,C,P,N,W,null)}}const U=b.children;for(let N=0,H=U.length;N<H;N++)M(U[N],C,P,h,v)}function R(b){b.target.removeEventListener("dispose",R);for(const P in l){const h=l[P],v=b.target.uuid;v in h&&(h[v].dispose(),delete h[v])}}}const bS={[hl]:pl,[ml]:vl,[gl]:xl,[ar]:_l,[pl]:hl,[vl]:ml,[xl]:gl,[_l]:ar};function TS(n,e){function t(){let k=!1;const xe=new Tt;let K=null;const ee=new Tt(0,0,0,0);return{setMask:function(ue){K!==ue&&!k&&(n.colorMask(ue,ue,ue,ue),K=ue)},setLocked:function(ue){k=ue},setClear:function(ue,ye,qe,j,fe){fe===!0&&(ue*=j,ye*=j,qe*=j),xe.set(ue,ye,qe,j),ee.equals(xe)===!1&&(n.clearColor(ue,ye,qe,j),ee.copy(xe))},reset:function(){k=!1,K=null,ee.set(-1,0,0,0)}}}function i(){let k=!1,xe=!1,K=null,ee=null,ue=null;return{setReversed:function(ye){if(xe!==ye){const qe=e.get("EXT_clip_control");xe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const j=ue;ue=null,this.setClear(j)}xe=ye},getReversed:function(){return xe},setTest:function(ye){ye?oe(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(ye){K!==ye&&!k&&(n.depthMask(ye),K=ye)},setFunc:function(ye){if(xe&&(ye=bS[ye]),ee!==ye){switch(ye){case hl:n.depthFunc(n.NEVER);break;case pl:n.depthFunc(n.ALWAYS);break;case ml:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case gl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=ye}},setLocked:function(ye){k=ye},setClear:function(ye){ue!==ye&&(xe&&(ye=1-ye),n.clearDepth(ye),ue=ye)},reset:function(){k=!1,K=null,ee=null,ue=null,xe=!1}}}function s(){let k=!1,xe=null,K=null,ee=null,ue=null,ye=null,qe=null,j=null,fe=null;return{setTest:function(Se){k||(Se?oe(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(Se){xe!==Se&&!k&&(n.stencilMask(Se),xe=Se)},setFunc:function(Se,Ve,et){(K!==Se||ee!==Ve||ue!==et)&&(n.stencilFunc(Se,Ve,et),K=Se,ee=Ve,ue=et)},setOp:function(Se,Ve,et){(ye!==Se||qe!==Ve||j!==et)&&(n.stencilOp(Se,Ve,et),ye=Se,qe=Ve,j=et)},setLocked:function(Se){k=Se},setClear:function(Se){fe!==Se&&(n.clearStencil(Se),fe=Se)},reset:function(){k=!1,xe=null,K=null,ee=null,ue=null,ye=null,qe=null,j=null,fe=null}}}const r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,m=[],_=null,x=!1,g=null,p=null,y=null,E=null,M=null,R=null,b=null,C=new ae(0,0,0),P=0,h=!1,v=null,w=null,U=null,N=null,H=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=q>=2);let ne=null,re={};const me=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Be=new Tt().fromArray(me),J=new Tt().fromArray(Ue);function ie(k,xe,K,ee){const ue=new Uint8Array(4),ye=n.createTexture();n.bindTexture(k,ye),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<K;qe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(xe+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return ye}const ce={};ce[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(n.DEPTH_TEST),o.setFunc(ar),Xe(!1),Qe(Pf),oe(n.CULL_FACE),O(xi);function oe(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function de(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function be(k,xe){return f[k]!==xe?(n.bindFramebuffer(k,xe),f[k]=xe,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xe),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function Te(k,xe){let K=m,ee=!1;if(k){K=d.get(xe),K===void 0&&(K=[],d.set(xe,K));const ue=k.textures;if(K.length!==ue.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,qe=ue.length;ye<qe;ye++)K[ye]=n.COLOR_ATTACHMENT0+ye;K.length=ue.length,ee=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ee=!0);ee&&n.drawBuffers(K)}function at(k){return _!==k?(n.useProgram(k),_=k,!0):!1}const Ze={[os]:n.FUNC_ADD,[v0]:n.FUNC_SUBTRACT,[x0]:n.FUNC_REVERSE_SUBTRACT};Ze[y0]=n.MIN,Ze[S0]=n.MAX;const ct={[M0]:n.ZERO,[b0]:n.ONE,[T0]:n.SRC_COLOR,[fl]:n.SRC_ALPHA,[P0]:n.SRC_ALPHA_SATURATE,[A0]:n.DST_COLOR,[C0]:n.DST_ALPHA,[E0]:n.ONE_MINUS_SRC_COLOR,[dl]:n.ONE_MINUS_SRC_ALPHA,[R0]:n.ONE_MINUS_DST_COLOR,[w0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[L0]:n.ONE_MINUS_CONSTANT_COLOR,[D0]:n.CONSTANT_ALPHA,[U0]:n.ONE_MINUS_CONSTANT_ALPHA};function O(k,xe,K,ee,ue,ye,qe,j,fe,Se){if(k===xi){x===!0&&(de(n.BLEND),x=!1);return}if(x===!1&&(oe(n.BLEND),x=!0),k!==_0){if(k!==g||Se!==h){if((p!==os||M!==os)&&(n.blendEquation(n.FUNC_ADD),p=os,M=os),Se)switch(k){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,E=null,R=null,b=null,C.set(0,0,0),P=0,g=k,h=Se}return}ue=ue||xe,ye=ye||K,qe=qe||ee,(xe!==p||ue!==M)&&(n.blendEquationSeparate(Ze[xe],Ze[ue]),p=xe,M=ue),(K!==y||ee!==E||ye!==R||qe!==b)&&(n.blendFuncSeparate(ct[K],ct[ee],ct[ye],ct[qe]),y=K,E=ee,R=ye,b=qe),(j.equals(C)===!1||fe!==P)&&(n.blendColor(j.r,j.g,j.b,fe),C.copy(j),P=fe),g=k,h=!1}function Wt(k,xe){k.side===Nn?de(n.CULL_FACE):oe(n.CULL_FACE);let K=k.side===pn;xe&&(K=!K),Xe(K),k.blending===ds&&k.transparent===!1?O(xi):O(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ee=k.stencilWrite;a.setTest(ee),ee&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(k){v!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),v=k)}function Qe(k){k!==m0?(oe(n.CULL_FACE),k!==w&&(k===Pf?n.cullFace(n.BACK):k===g0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),w=k}function Ie(k){k!==U&&(z&&n.lineWidth(k),U=k)}function dt(k,xe,K){k?(oe(n.POLYGON_OFFSET_FILL),(N!==xe||H!==K)&&(n.polygonOffset(xe,K),N=xe,H=K)):de(n.POLYGON_OFFSET_FILL)}function Oe(k){k?oe(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function A(k){k===void 0&&(k=n.TEXTURE0+W-1),ne!==k&&(n.activeTexture(k),ne=k)}function S(k,xe,K){K===void 0&&(ne===null?K=n.TEXTURE0+W-1:K=ne);let ee=re[K];ee===void 0&&(ee={type:void 0,texture:void 0},re[K]=ee),(ee.type!==k||ee.texture!==xe)&&(ne!==K&&(n.activeTexture(K),ne=K),n.bindTexture(k,xe||ce[k]),ee.type=k,ee.texture=xe)}function V(){const k=re[ne];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(k){Be.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Be.copy(k))}function ve(k){J.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function ot(k,xe){let K=l.get(xe);K===void 0&&(K=new WeakMap,l.set(xe,K));let ee=K.get(k);ee===void 0&&(ee=n.getUniformBlockIndex(xe,k.name),K.set(k,ee))}function Ke(k,xe){const ee=l.get(xe).get(k);c.get(xe)!==ee&&(n.uniformBlockBinding(xe,ee,k.__bindingPointIndex),c.set(xe,ee))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,re={},f={},d=new WeakMap,m=[],_=null,x=!1,g=null,p=null,y=null,E=null,M=null,R=null,b=null,C=new ae(0,0,0),P=0,h=!1,v=null,w=null,U=null,N=null,H=null,Be.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:de,bindFramebuffer:be,drawBuffers:Te,useProgram:at,setBlending:O,setMaterial:Wt,setFlipSided:Xe,setCullFace:Qe,setLineWidth:Ie,setPolygonOffset:dt,setScissorTest:Oe,activeTexture:A,bindTexture:S,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:te,texImage2D:Ce,texImage3D:Ne,updateUBOMapping:ot,uniformBlockBinding:Ke,texStorage2D:it,texStorage3D:le,texSubImage2D:Q,texSubImage3D:Le,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ee,scissor:We,viewport:ve,reset:Mt}}function ES(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,S){return m?new OffscreenCanvas(A,S):Ra("canvas")}function x(A,S,V){let Z=1;const te=Oe(A);if((te.width>V||te.height>V)&&(Z=V/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Q=Math.floor(Z*te.width),Le=Math.floor(Z*te.height);f===void 0&&(f=_(Q,Le));const pe=S?_(Q,Le):f;return pe.width=Q,pe.height=Le,pe.getContext("2d").drawImage(A,0,0,Q,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Q+"x"+Le+")."),pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,S,V,Z,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=S;if(S===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),S===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),S===n.RGBA){const Le=te?Ca:ut.getTransfer(Z);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Le===St?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(A,S){let V;return A?S===null||S===gs||S===ur?V=n.DEPTH24_STENCIL8:S===ei?V=n.DEPTH32F_STENCIL8:S===io&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gs||S===ur?V=n.DEPTH_COMPONENT24:S===ei?V=n.DEPTH_COMPONENT32F:S===io&&(V=n.DEPTH_COMPONENT16),V}function R(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Cn&&A.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function b(A){const S=A.target;S.removeEventListener("dispose",b),P(S),S.isVideoTexture&&u.delete(S)}function C(A){const S=A.target;S.removeEventListener("dispose",C),v(S)}function P(A){const S=i.get(A);if(S.__webglInit===void 0)return;const V=A.source,Z=d.get(V);if(Z){const te=Z[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&h(A),Object.keys(Z).length===0&&d.delete(V)}i.remove(A)}function h(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const V=A.source,Z=d.get(V);delete Z[S.__cacheKey],o.memory.textures--}function v(A){const S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let te=0;te<S.__webglFramebuffer[Z].length;te++)n.deleteFramebuffer(S.__webglFramebuffer[Z][te]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=A.textures;for(let Z=0,te=V.length;Z<te;Z++){const Q=i.get(V[Z]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(A)}let w=0;function U(){w=0}function N(){const A=w;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),w+=1,A}function H(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function W(A,S){const V=i.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,A,S);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function z(A,S){const V=i.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function q(A,S){const V=i.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,S);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function B(A,S){const V=i.get(A);if(A.version>0&&V.__version!==A.version){ie(V,A,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}const ne={[no]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},re={[Cn]:n.NEAREST,[F0]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[hc]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},me={[V0]:n.NEVER,[Y0]:n.ALWAYS,[H0]:n.LESS,[Wh]:n.LEQUAL,[W0]:n.EQUAL,[$0]:n.GEQUAL,[X0]:n.GREATER,[q0]:n.NOTEQUAL};function Ue(A,S){if(S.type===ei&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===hc||S.magFilter===yo||S.magFilter===fs||S.minFilter===kn||S.minFilter===hc||S.minFilter===yo||S.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ne[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ne[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ne[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,re[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Cn||S.minFilter!==yo&&S.minFilter!==fs||S.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Be(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",b));const Z=S.source;let te=d.get(Z);te===void 0&&(te={},d.set(Z,te));const Q=H(S);if(Q!==A.__cacheKey){te[Q]===void 0&&(te[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),te[Q].usedTimes++;const Le=te[A.__cacheKey];Le!==void 0&&(te[A.__cacheKey].usedTimes--,Le.usedTimes===0&&h(S)),A.__cacheKey=Q,A.__webglTexture=te[Q].texture}return V}function J(A,S,V){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);const te=Be(A,S),Q=S.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+V);const Le=i.get(Q);if(Q.version!==Le.__version||te===!0){t.activeTexture(n.TEXTURE0+V);const pe=ut.getPrimaries(ut.workingColorSpace),Ee=S.colorSpace===Ui?null:ut.getPrimaries(S.colorSpace),it=S.colorSpace===Ui||pe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let le=x(S.image,!1,s.maxTextureSize);le=dt(S,le);const Ce=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type);let We=E(S.internalFormat,Ce,Ne,S.colorSpace,S.isVideoTexture);Ue(Z,S);let ve;const ot=S.mipmaps,Ke=S.isVideoTexture!==!0,Mt=Le.__version===void 0||te===!0,k=Q.dataReady,xe=R(S,le);if(S.isDepthTexture)We=M(S.format===fr,S.type),Mt&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,We,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,We,le.width,le.height,0,Ce,Ne,null));else if(S.isDataTexture)if(ot.length>0){Ke&&Mt&&t.texStorage2D(n.TEXTURE_2D,xe,We,ot[0].width,ot[0].height);for(let K=0,ee=ot.length;K<ee;K++)ve=ot[K],Ke?k&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ve.width,ve.height,Ce,Ne,ve.data):t.texImage2D(n.TEXTURE_2D,K,We,ve.width,ve.height,0,Ce,Ne,ve.data);S.generateMipmaps=!1}else Ke?(Mt&&t.texStorage2D(n.TEXTURE_2D,xe,We,le.width,le.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le.width,le.height,Ce,Ne,le.data)):t.texImage2D(n.TEXTURE_2D,0,We,le.width,le.height,0,Ce,Ne,le.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ke&&Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,We,ot[0].width,ot[0].height,le.depth);for(let K=0,ee=ot.length;K<ee;K++)if(ve=ot[K],S.format!==Fn)if(Ce!==null)if(Ke){if(k)if(S.layerUpdates.size>0){const ue=gd(ve.width,ve.height,S.format,S.type);for(const ye of S.layerUpdates){const qe=ve.data.subarray(ye*ue/ve.data.BYTES_PER_ELEMENT,(ye+1)*ue/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ye,ve.width,ve.height,1,Ce,qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ve.width,ve.height,le.depth,Ce,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,We,ve.width,ve.height,le.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ve.width,ve.height,le.depth,Ce,Ne,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,We,ve.width,ve.height,le.depth,0,Ce,Ne,ve.data)}else{Ke&&Mt&&t.texStorage2D(n.TEXTURE_2D,xe,We,ot[0].width,ot[0].height);for(let K=0,ee=ot.length;K<ee;K++)ve=ot[K],S.format!==Fn?Ce!==null?Ke?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ve.width,ve.height,Ce,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,K,We,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?k&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ve.width,ve.height,Ce,Ne,ve.data):t.texImage2D(n.TEXTURE_2D,K,We,ve.width,ve.height,0,Ce,Ne,ve.data)}else if(S.isDataArrayTexture)if(Ke){if(Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,We,le.width,le.height,le.depth),k)if(S.layerUpdates.size>0){const K=gd(le.width,le.height,S.format,S.type);for(const ee of S.layerUpdates){const ue=le.data.subarray(ee*K/le.data.BYTES_PER_ELEMENT,(ee+1)*K/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,Ce,Ne,ue)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ce,Ne,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,le.width,le.height,le.depth,0,Ce,Ne,le.data);else if(S.isData3DTexture)Ke?(Mt&&t.texStorage3D(n.TEXTURE_3D,xe,We,le.width,le.height,le.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ce,Ne,le.data)):t.texImage3D(n.TEXTURE_3D,0,We,le.width,le.height,le.depth,0,Ce,Ne,le.data);else if(S.isFramebufferTexture){if(Mt)if(Ke)t.texStorage2D(n.TEXTURE_2D,xe,We,le.width,le.height);else{let K=le.width,ee=le.height;for(let ue=0;ue<xe;ue++)t.texImage2D(n.TEXTURE_2D,ue,We,K,ee,0,Ce,Ne,null),K>>=1,ee>>=1}}else if(ot.length>0){if(Ke&&Mt){const K=Oe(ot[0]);t.texStorage2D(n.TEXTURE_2D,xe,We,K.width,K.height)}for(let K=0,ee=ot.length;K<ee;K++)ve=ot[K],Ke?k&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ce,Ne,ve):t.texImage2D(n.TEXTURE_2D,K,We,Ce,Ne,ve);S.generateMipmaps=!1}else if(Ke){if(Mt){const K=Oe(le);t.texStorage2D(n.TEXTURE_2D,xe,We,K.width,K.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ne,le)}else t.texImage2D(n.TEXTURE_2D,0,We,Ce,Ne,le);g(S)&&p(Z),Le.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ie(A,S,V){if(S.image.length!==6)return;const Z=Be(A,S),te=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);const Q=i.get(te);if(te.version!==Q.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);const Le=ut.getPrimaries(ut.workingColorSpace),pe=S.colorSpace===Ui?null:ut.getPrimaries(S.colorSpace),Ee=S.colorSpace===Ui||Le===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const it=S.isCompressedTexture||S.image[0].isCompressedTexture,le=S.image[0]&&S.image[0].isDataTexture,Ce=[];for(let ee=0;ee<6;ee++)!it&&!le?Ce[ee]=x(S.image[ee],!0,s.maxCubemapSize):Ce[ee]=le?S.image[ee].image:S.image[ee],Ce[ee]=dt(S,Ce[ee]);const Ne=Ce[0],We=r.convert(S.format,S.colorSpace),ve=r.convert(S.type),ot=E(S.internalFormat,We,ve,S.colorSpace),Ke=S.isVideoTexture!==!0,Mt=Q.__version===void 0||Z===!0,k=te.dataReady;let xe=R(S,Ne);Ue(n.TEXTURE_CUBE_MAP,S);let K;if(it){Ke&&Mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,ot,Ne.width,Ne.height);for(let ee=0;ee<6;ee++){K=Ce[ee].mipmaps;for(let ue=0;ue<K.length;ue++){const ye=K[ue];S.format!==Fn?We!==null?Ke?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,0,0,ye.width,ye.height,We,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,ot,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,0,0,ye.width,ye.height,We,ve,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue,ot,ye.width,ye.height,0,We,ve,ye.data)}}}else{if(K=S.mipmaps,Ke&&Mt){K.length>0&&xe++;const ee=Oe(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,ot,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){Ke?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ce[ee].width,Ce[ee].height,We,ve,Ce[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ot,Ce[ee].width,Ce[ee].height,0,We,ve,Ce[ee].data);for(let ue=0;ue<K.length;ue++){const qe=K[ue].image[ee].image;Ke?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,0,0,qe.width,qe.height,We,ve,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,ot,qe.width,qe.height,0,We,ve,qe.data)}}else{Ke?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,We,ve,Ce[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ot,We,ve,Ce[ee]);for(let ue=0;ue<K.length;ue++){const ye=K[ue];Ke?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,0,0,We,ve,ye.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ue+1,ot,We,ve,ye.image[ee])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),Q.__version=te.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ce(A,S,V,Z,te,Q){const Le=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Ee=E(V.internalFormat,Le,pe,V.colorSpace),it=i.get(S),le=i.get(V);if(le.__renderTarget=S,!it.__hasExternalTextures){const Ce=Math.max(1,S.width>>Q),Ne=Math.max(1,S.height>>Q);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Q,Ee,Ce,Ne,S.depth,0,Le,pe,null):t.texImage2D(te,Q,Ee,Ce,Ne,0,Le,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,te,le.__webglTexture,0,Xe(S)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,te,le.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(A,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const Z=S.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,Q=M(S.stencilBuffer,te),Le=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Xe(S);Qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Q,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,A)}else{const Z=S.textures;for(let te=0;te<Z.length;te++){const Q=Z[te],Le=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),Ee=E(Q.internalFormat,Le,pe,Q.colorSpace),it=Xe(S);V&&Qe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,Ee,S.width,S.height):Qe(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,Ee,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const te=Z.__webglTexture,Q=Xe(S);if(S.depthTexture.format===nr)Qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(S.depthTexture.format===fr)Qe(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function be(A){const S=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=Z}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");de(S.__webglFramebuffer,A)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),oe(S.__webglDepthbuffer[Z],A,!1);else{const te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),oe(S.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(A,S,V){const Z=i.get(A);S!==void 0&&ce(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&be(A)}function at(A){const S=A.texture,V=i.get(A),Z=i.get(S);A.addEventListener("dispose",C);const te=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Le=te.length>1;if(Le||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)V.__webglFramebuffer[pe][Ee]=n.createFramebuffer()}else V.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)V.__webglFramebuffer[pe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Le)for(let pe=0,Ee=te.length;pe<Ee;pe++){const it=i.get(te[pe]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Qe(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){const Ee=te[pe];V.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);const it=r.convert(Ee.format,Ee.colorSpace),le=r.convert(Ee.type),Ce=E(Ee.internalFormat,it,le,Ee.colorSpace,A.isXRRenderTarget===!0),Ne=Xe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)ce(V.__webglFramebuffer[pe][Ee],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee);else ce(V.__webglFramebuffer[pe],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let pe=0,Ee=te.length;pe<Ee;pe++){const it=te[pe],le=i.get(it);t.bindTexture(n.TEXTURE_2D,le.__webglTexture),Ue(n.TEXTURE_2D,it),ce(V.__webglFramebuffer,A,it,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),g(it)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),Ue(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)ce(V.__webglFramebuffer[Ee],A,S,n.COLOR_ATTACHMENT0,pe,Ee);else ce(V.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,pe,0);g(S)&&p(pe),t.unbindTexture()}A.depthBuffer&&be(A)}function Ze(A){const S=A.textures;for(let V=0,Z=S.length;V<Z;V++){const te=S[V];if(g(te)){const Q=y(A),Le=i.get(te).__webglTexture;t.bindTexture(Q,Le),p(Q),t.unbindTexture()}}}const ct=[],O=[];function Wt(A){if(A.samples>0){if(Qe(A)===!1){const S=A.textures,V=A.width,Z=A.height;let te=n.COLOR_BUFFER_BIT;const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(A),pe=S.length>1;if(pe)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);const it=i.get(S[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,te,n.NEAREST),c===!0&&(ct.length=0,O.length=0,ct.push(n.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(Q),O.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);const it=i.get(S[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,it,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Xe(A){return Math.min(s.maxSamples,A.samples)}function Qe(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(A){const S=o.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function dt(A,S){const V=A.colorSpace,Z=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==dr&&V!==Ui&&(ut.getTransfer(V)===St?(Z!==Fn||te!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=Te,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Qe}function CS(n,e){function t(i,s=Ui){let r;const o=ut.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===io)return n.UNSIGNED_SHORT;if(i===Du)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===kh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===Fn)return n.RGBA;if(i===Bh)return n.LUMINANCE;if(i===zh)return n.LUMINANCE_ALPHA;if(i===nr)return n.DEPTH_COMPONENT;if(i===fr)return n.DEPTH_STENCIL;if(i===Nu)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===Gh)return n.RG;if(i===Fu)return n.RG_INTEGER;if(i===Bu)return n.RGBA_INTEGER;if(i===na||i===ia||i===sa||i===ra)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Tl||i===El||i===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===Al||i===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wl||i===Al)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===Ul||i===Ol||i===Nl||i===kl||i===Fl||i===Bl||i===zl||i===Gl||i===Vl||i===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oa||i===Wl||i===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===oa)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===ql||i===$l||i===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const wS={type:"move"};class jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wS)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const AS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RS=`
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

}`;class PS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new on({vertexShader:AS,fragmentShader:RS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new $a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IS extends Mr{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,m=null,_=null;const x=new PS,g=t.getContextAttributes();let p=null,y=null;const E=[],M=[],R=new he;let b=null;const C=new hn;C.viewport=new Tt;const P=new hn;P.viewport=new Tt;const h=[C,P],v=new Jg;let w=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=E[J];return ie===void 0&&(ie=new jc,E[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=E[J];return ie===void 0&&(ie=new jc,E[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=E[J];return ie===void 0&&(ie=new jc,E[J]=ie),ie.getHandSpace()};function N(J){const ie=M.indexOf(J.inputSource);if(ie===-1)return;const ce=E[ie];ce!==void 0&&(ce.update(J.inputSource,J.frame,l||o),ce.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",W);for(let J=0;J<E.length;J++){const ie=M[J];ie!==null&&(M[J]=null,E[J].disconnect(ie))}w=null,U=null,x.reset(),e.setRenderTarget(p),m=null,d=null,f=null,s=null,y=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ce=null,oe=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=g.stencil?fr:nr,oe=g.stencil?ur:gs);const be={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Bn(d.textureWidth,d.textureHeight,{format:Fn,type:ii,depthTexture:new sp(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Bn(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(J){for(let ie=0;ie<J.removed.length;ie++){const ce=J.removed[ie],oe=M.indexOf(ce);oe>=0&&(M[oe]=null,E[oe].disconnect(ce))}for(let ie=0;ie<J.added.length;ie++){const ce=J.added[ie];let oe=M.indexOf(ce);if(oe===-1){for(let be=0;be<E.length;be++)if(be>=M.length){M.push(ce),oe=be;break}else if(M[be]===null){M[be]=ce,oe=be;break}if(oe===-1)break}const de=E[oe];de&&de.connect(ce)}}const z=new I,q=new I;function B(J,ie,ce){z.setFromMatrixPosition(ie.matrixWorld),q.setFromMatrixPosition(ce.matrixWorld);const oe=z.distanceTo(q),de=ie.projectionMatrix.elements,be=ce.projectionMatrix.elements,Te=de[14]/(de[10]-1),at=de[14]/(de[10]+1),Ze=(de[9]+1)/de[5],ct=(de[9]-1)/de[5],O=(de[8]-1)/de[0],Wt=(be[8]+1)/be[0],Xe=Te*O,Qe=Te*Wt,Ie=oe/(-O+Wt),dt=Ie*-O;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(dt),J.translateZ(Ie),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),de[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Oe=Te+Ie,A=at+Ie,S=Xe-dt,V=Qe+(oe-dt),Z=Ze*at/A*Oe,te=ct*at/A*Oe;J.projectionMatrix.makePerspective(S,V,Z,te,Oe,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ne(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ie=J.near,ce=J.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),v.near=P.near=C.near=ie,v.far=P.far=C.far=ce,(w!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,U=v.far),C.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,v.layers.mask=C.layers.mask|P.layers.mask;const oe=J.parent,de=v.cameras;ne(v,oe);for(let be=0;be<de.length;be++)ne(de[be],oe);de.length===2?B(v,C,P):v.projectionMatrix.copy(C.projectionMatrix),re(J,v,oe)};function re(J,ie,ce){ce===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Aa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let me=null;function Ue(J,ie){if(u=ie.getViewerPose(l||o),_=ie,u!==null){const ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let oe=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,oe=!0);for(let be=0;be<ce.length;be++){const Te=ce[be];let at=null;if(m!==null)at=m.getViewport(Te);else{const ct=f.getViewSubImage(d,Te);at=ct.viewport,be===0&&(e.setRenderTargetTextures(y,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(y))}let Ze=h[be];Ze===void 0&&(Ze=new hn,Ze.layers.enable(be),Ze.viewport=new Tt,h[be]=Ze),Ze.matrix.fromArray(Te.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Te.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(at.x,at.y,at.width,at.height),be===0&&(v.matrix.copy(Ze.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),oe===!0&&v.cameras.push(Ze)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){const be=f.getDepthInformation(ce[0]);be&&be.isValid&&be.texture&&x.init(e,be,s.renderState)}}for(let ce=0;ce<E.length;ce++){const oe=M[ce],de=E[ce];oe!==null&&de!==void 0&&de.update(oe,ie,l||o)}me&&me(J,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),_=null}const Be=new up;Be.setAnimationLoop(Ue),this.setAnimationLoop=function(J){me=J},this.dispose=function(){}}}const ns=new si,LS=new yt;function DS(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Zh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,E,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),E=y.envMap,M=y.envMapRotation;E&&(g.envMap.value=E,ns.copy(M),ns.x*=-1,ns.y*=-1,ns.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(LS.makeRotationFromEuler(ns)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function US(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,E){const M=E.program;i.uniformBlockBinding(y,M)}function l(y,E){let M=s[y.id];M===void 0&&(_(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",g));const R=E.program;i.updateUBOMapping(y,R);const b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function u(y){const E=f();y.__bindingPointIndex=E;const M=n.createBuffer(),R=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const E=s[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,C=M.length;b<C;b++){const P=Array.isArray(M[b])?M[b]:[M[b]];for(let h=0,v=P.length;h<v;h++){const w=P[h];if(m(w,b,h,R)===!0){const U=w.__offset,N=Array.isArray(w.value)?w.value:[w.value];let H=0;for(let W=0;W<N.length;W++){const z=N[W],q=x(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,U+H,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,E,M,R){const b=y.value,C=E+"_"+M;if(R[C]===void 0)return typeof b=="number"||typeof b=="boolean"?R[C]=b:R[C]=b.clone(),!0;{const P=R[C];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[C]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function _(y){const E=y.uniforms;let M=0;const R=16;for(let C=0,P=E.length;C<P;C++){const h=Array.isArray(E[C])?E[C]:[E[C]];for(let v=0,w=h.length;v<w;v++){const U=h[v],N=Array.isArray(U.value)?U.value:[U.value];for(let H=0,W=N.length;H<W;H++){const z=N[H],q=x(z),B=M%R,ne=B%q.boundary,re=B+ne;M+=ne,re!==0&&R-re<q.storage&&(M+=R-re),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=q.storage}}}const b=M%R;return b>0&&(M+=R-b),y.__size=M,y.__cache={},this}function x(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function g(y){const E=y.target;E.removeEventListener("dispose",g);const M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class OS{constructor(e={}){const{canvas:t=K0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=ki,this.toneMappingExposure=1;const M=this;let R=!1,b=0,C=0,P=null,h=-1,v=null;const w=new Tt,U=new Tt;let N=null;const H=new ae(0);let W=0,z=t.width,q=t.height,B=1,ne=null,re=null;const me=new Tt(0,0,z,q),Ue=new Tt(0,0,z,q);let Be=!1;const J=new Vu;let ie=!1,ce=!1;this.transmissionResolutionScale=1;const oe=new yt,de=new yt,be=new I,Te=new Tt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function ct(){return P===null?B:1}let O=i;function Wt(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pu}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){const F="webgl2";if(O=Wt(F,T),O===null)throw Wt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Xe,Qe,Ie,dt,Oe,A,S,V,Z,te,Q,Le,pe,Ee,it,le,Ce,Ne,We,ve,ot,Ke,Mt,k;function xe(){Xe=new Wx(O),Xe.init(),Ke=new CS(O,Xe),Qe=new Fx(O,Xe,e,Ke),Ie=new TS(O,Xe),Qe.reverseDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),dt=new $x(O),Oe=new fS,A=new ES(O,Xe,Ie,Oe,Qe,Ke,dt),S=new zx(M),V=new Hx(M),Z=new e_(O),Mt=new Nx(O,Z),te=new Xx(O,Z,dt,Mt),Q=new jx(O,te,Z,dt),We=new Yx(O,Qe,A),le=new Bx(Oe),Le=new uS(M,S,V,Xe,Qe,Mt,le),pe=new DS(M,Oe),Ee=new hS,it=new xS(Xe),Ne=new Ox(M,S,V,Ie,Q,m,c),Ce=new MS(M,Q,Qe),k=new US(O,dt,Qe,Ie),ve=new kx(O,Xe,dt),ot=new qx(O,Xe,dt),dt.programs=Le.programs,M.capabilities=Qe,M.extensions=Xe,M.properties=Oe,M.renderLists=Ee,M.shadowMap=Ce,M.state=Ie,M.info=dt}xe();const K=new IS(M,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const T=Xe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Xe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(z,q,!1))},this.getSize=function(T){return T.set(z,q)},this.setSize=function(T,F,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,q=F,t.width=Math.floor(T*B),t.height=Math.floor(F*B),X===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(z*B,q*B).floor()},this.setDrawingBufferSize=function(T,F,X){z=T,q=F,B=X,t.width=Math.floor(T*X),t.height=Math.floor(F*X),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(me)},this.setViewport=function(T,F,X,$){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,F,X,$),Ie.viewport(w.copy(me).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Ue)},this.setScissor=function(T,F,X,$){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,F,X,$),Ie.scissor(U.copy(Ue).multiplyScalar(B).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(T){Ie.setScissorTest(Be=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){re=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,F=!0,X=!0){let $=0;if(T){let G=!1;if(P!==null){const se=P.texture.format;G=se===Bu||se===Fu||se===ku}if(G){const se=P.texture.type,Me=se===ii||se===gs||se===io||se===ur||se===Uu||se===Ou,we=Ne.getClearColor(),Ae=Ne.getClearAlpha(),$e=we.r,je=we.g,Ge=we.b;Me?(_[0]=$e,_[1]=je,_[2]=Ge,_[3]=Ae,O.clearBufferuiv(O.COLOR,0,_)):(x[0]=$e,x[1]=je,x[2]=Ge,x[3]=Ae,O.clearBufferiv(O.COLOR,0,x))}else $|=O.COLOR_BUFFER_BIT}F&&($|=O.DEPTH_BUFFER_BIT),X&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ne.dispose(),Ee.dispose(),it.dispose(),Oe.dispose(),S.dispose(),V.dispose(),Q.dispose(),Mt.dispose(),k.dispose(),Le.dispose(),K.dispose(),K.removeEventListener("sessionstart",gt),K.removeEventListener("sessionend",Qt),Kt.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=dt.autoReset,F=Ce.enabled,X=Ce.autoUpdate,$=Ce.needsUpdate,G=Ce.type;xe(),dt.autoReset=T,Ce.enabled=F,Ce.autoUpdate=X,Ce.needsUpdate=$,Ce.type=G}function ye(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){const F=T.target;F.removeEventListener("dispose",qe),j(F)}function j(T){fe(T),Oe.remove(T)}function fe(T){const F=Oe.get(T).programs;F!==void 0&&(F.forEach(function(X){Le.releaseProgram(X)}),T.isShaderMaterial&&Le.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,X,$,G,se){F===null&&(F=at);const Me=G.isMesh&&G.matrixWorld.determinant()<0,we=a0(T,F,X,$,G);Ie.setMaterial($,Me);let Ae=X.index,$e=1;if($.wireframe===!0){if(Ae=te.getWireframeAttribute(X),Ae===void 0)return;$e=2}const je=X.drawRange,Ge=X.attributes.position;let lt=je.start*$e,_t=(je.start+je.count)*$e;se!==null&&(lt=Math.max(lt,se.start*$e),_t=Math.min(_t,(se.start+se.count)*$e)),Ae!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Ae.count)):Ge!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,Ge.count));const Ft=_t-lt;if(Ft<0||Ft===1/0)return;Mt.setup(G,$,we,X,Ae);let Dt,ht=ve;if(Ae!==null&&(Dt=Z.get(Ae),ht=ot,ht.setIndex(Dt)),G.isMesh)$.wireframe===!0?(Ie.setLineWidth($.wireframeLinewidth*ct()),ht.setMode(O.LINES)):ht.setMode(O.TRIANGLES);else if(G.isLine){let He=$.linewidth;He===void 0&&(He=1),Ie.setLineWidth(He*ct()),G.isLineSegments?ht.setMode(O.LINES):G.isLineLoop?ht.setMode(O.LINE_LOOP):ht.setMode(O.LINE_STRIP)}else G.isPoints?ht.setMode(O.POINTS):G.isSprite&&ht.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ht.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const He=G._multiDrawStarts,Jt=G._multiDrawCounts,vt=G._multiDrawCount,Vn=Ae?Z.get(Ae).bytesPerElement:1,As=Oe.get($).currentProgram.getUniforms();for(let yn=0;yn<vt;yn++)As.setValue(O,"_gl_DrawID",yn),ht.render(He[yn]/Vn,Jt[yn])}else if(G.isInstancedMesh)ht.renderInstances(lt,Ft,G.count);else if(X.isInstancedBufferGeometry){const He=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Jt=Math.min(X.instanceCount,He);ht.renderInstances(lt,Ft,Jt)}else ht.render(lt,Ft)};function Se(T,F,X){T.transparent===!0&&T.side===Nn&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,xo(T,F,X),T.side=Hi,T.needsUpdate=!0,xo(T,F,X),T.side=Nn):xo(T,F,X)}this.compile=function(T,F,X=null){X===null&&(X=T),p=it.get(X),p.init(F),E.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==X&&T.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const $=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const se=G.material;if(se)if(Array.isArray(se))for(let Me=0;Me<se.length;Me++){const we=se[Me];Se(we,X,G),$.add(we)}else Se(se,X,G),$.add(se)}),E.pop(),p=null,$},this.compileAsync=function(T,F,X=null){const $=this.compile(T,F,X);return new Promise(G=>{function se(){if($.forEach(function(Me){Oe.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){G(T);return}setTimeout(se,10)}Xe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ve=null;function et(T){Ve&&Ve(T)}function gt(){Kt.stop()}function Qt(){Kt.start()}const Kt=new up;Kt.setAnimationLoop(et),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(T){Ve=T,K.setAnimationLoop(T),T===null?Kt.stop():Kt.start()},K.addEventListener("sessionstart",gt),K.addEventListener("sessionend",Qt),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,P),p=it.get(T,E.length),p.init(F),E.push(p),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(de),ce=this.localClippingEnabled,ie=le.init(this.clippingPlanes,ce),g=Ee.get(T,y.length),g.init(),y.push(g),K.enabled===!0&&K.isPresenting===!0){const se=M.xr.getDepthSensingMesh();se!==null&&ws(se,F,-1/0,M.sortObjects)}ws(T,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ne,re),Ze=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ze&&Ne.addToRenderList(g,T),this.info.render.frame++,ie===!0&&le.beginShadows();const X=p.state.shadowsArray;Ce.render(X,T,F),ie===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,G=g.transmissive;if(p.setupLights(),F.isArrayCamera){const se=F.cameras;if(G.length>0)for(let Me=0,we=se.length;Me<we;Me++){const Ae=se[Me];Pr($,G,T,Ae)}Ze&&Ne.render(T);for(let Me=0,we=se.length;Me<we;Me++){const Ae=se[Me];Rr(g,T,Ae,Ae.viewport)}}else G.length>0&&Pr($,G,T,F),Ze&&Ne.render(T),Rr(g,T,F);P!==null&&C===0&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(M,T,F),Mt.resetDefaultState(),h=-1,v=null,E.pop(),E.length>0?(p=E[E.length-1],ie===!0&&le.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ws(T,F,X,$){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){$&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(de);const Me=Q.update(T),we=T.material;we.visible&&g.push(T,Me,we,X,Te.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){const Me=Q.update(T),we=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Te.copy(Me.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(de)),Array.isArray(we)){const Ae=Me.groups;for(let $e=0,je=Ae.length;$e<je;$e++){const Ge=Ae[$e],lt=we[Ge.materialIndex];lt&&lt.visible&&g.push(T,Me,lt,X,Te.z,Ge)}}else we.visible&&g.push(T,Me,we,X,Te.z,null)}}const se=T.children;for(let Me=0,we=se.length;Me<we;Me++)ws(se[Me],F,X,$)}function Rr(T,F,X,$){const G=T.opaque,se=T.transmissive,Me=T.transparent;p.setupLightsView(X),ie===!0&&le.setGlobalState(M.clippingPlanes,X),$&&Ie.viewport(w.copy($)),G.length>0&&ji(G,F,X),se.length>0&&ji(se,F,X),Me.length>0&&ji(Me,F,X),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Pr(T,F,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Bn(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Si:ii,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const se=p.state.transmissionRenderTarget[$.id],Me=$.viewport||w;se.setSize(Me.z*M.transmissionResolutionScale,Me.w*M.transmissionResolutionScale);const we=M.getRenderTarget();M.setRenderTarget(se),M.getClearColor(H),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),Ze&&Ne.render(X);const Ae=M.toneMapping;M.toneMapping=ki;const $e=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ie===!0&&le.setGlobalState(M.clippingPlanes,$),ji(T,X,$),A.updateMultisampleRenderTarget(se),A.updateRenderTargetMipmap(se),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ge=0,lt=F.length;Ge<lt;Ge++){const _t=F[Ge],Ft=_t.object,Dt=_t.geometry,ht=_t.material,He=_t.group;if(ht.side===Nn&&Ft.layers.test($.layers)){const Jt=ht.side;ht.side=pn,ht.needsUpdate=!0,wf(Ft,X,$,Dt,ht,He),ht.side=Jt,ht.needsUpdate=!0,je=!0}}je===!0&&(A.updateMultisampleRenderTarget(se),A.updateRenderTargetMipmap(se))}M.setRenderTarget(we),M.setClearColor(H,W),$e!==void 0&&($.viewport=$e),M.toneMapping=Ae}function ji(T,F,X){const $=F.isScene===!0?F.overrideMaterial:null;for(let G=0,se=T.length;G<se;G++){const Me=T[G],we=Me.object,Ae=Me.geometry,$e=$===null?Me.material:$,je=Me.group;we.layers.test(X.layers)&&wf(we,F,X,Ae,$e,je)}}function wf(T,F,X,$,G,se){T.onBeforeRender(M,F,X,$,G,se),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(M,F,X,$,T,se),G.transparent===!0&&G.side===Nn&&G.forceSinglePass===!1?(G.side=pn,G.needsUpdate=!0,M.renderBufferDirect(X,F,$,G,T,se),G.side=Hi,G.needsUpdate=!0,M.renderBufferDirect(X,F,$,G,T,se),G.side=Nn):M.renderBufferDirect(X,F,$,G,T,se),T.onAfterRender(M,F,X,$,G,se)}function xo(T,F,X){F.isScene!==!0&&(F=at);const $=Oe.get(T),G=p.state.lights,se=p.state.shadowsArray,Me=G.state.version,we=Le.getParameters(T,G.state,se,F,X),Ae=Le.getProgramCacheKey(we);let $e=$.programs;$.environment=T.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(T.isMeshStandardMaterial?V:S).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",qe),$e=new Map,$.programs=$e);let je=$e.get(Ae);if(je!==void 0){if($.currentProgram===je&&$.lightsStateVersion===Me)return Rf(T,we),je}else we.uniforms=Le.getUniforms(T),T.onBeforeCompile(we,M),je=Le.acquireProgram(we,Ae),$e.set(Ae,je),$.uniforms=we.uniforms;const Ge=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=le.uniform),Rf(T,we),$.needsLights=l0(T),$.lightsStateVersion=Me,$.needsLights&&(Ge.ambientLightColor.value=G.state.ambient,Ge.lightProbe.value=G.state.probe,Ge.directionalLights.value=G.state.directional,Ge.directionalLightShadows.value=G.state.directionalShadow,Ge.spotLights.value=G.state.spot,Ge.spotLightShadows.value=G.state.spotShadow,Ge.rectAreaLights.value=G.state.rectArea,Ge.ltc_1.value=G.state.rectAreaLTC1,Ge.ltc_2.value=G.state.rectAreaLTC2,Ge.pointLights.value=G.state.point,Ge.pointLightShadows.value=G.state.pointShadow,Ge.hemisphereLights.value=G.state.hemi,Ge.directionalShadowMap.value=G.state.directionalShadowMap,Ge.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ge.spotShadowMap.value=G.state.spotShadowMap,Ge.spotLightMatrix.value=G.state.spotLightMatrix,Ge.spotLightMap.value=G.state.spotLightMap,Ge.pointShadowMap.value=G.state.pointShadowMap,Ge.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=je,$.uniformsList=null,je}function Af(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=ua.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Rf(T,F){const X=Oe.get(T);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function a0(T,F,X,$,G){F.isScene!==!0&&(F=at),A.resetTextureUnits();const se=F.fog,Me=$.isMeshStandardMaterial?F.environment:null,we=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:dr,Ae=($.isMeshStandardMaterial?V:S).get($.envMap||Me),$e=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,_t=!!X.morphAttributes.color;let Ft=ki;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ft=M.toneMapping);const Dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=Dt!==void 0?Dt.length:0,He=Oe.get($),Jt=p.state.lights;if(ie===!0&&(ce===!0||T!==v)){const ln=T===v&&$.id===h;le.setState($,T,ln)}let vt=!1;$.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Jt.state.version||He.outputColorSpace!==we||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==Ae||$.fog===!0&&He.fog!==se||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==le.numPlanes||He.numIntersection!==le.numIntersection)||He.vertexAlphas!==$e||He.vertexTangents!==je||He.morphTargets!==Ge||He.morphNormals!==lt||He.morphColors!==_t||He.toneMapping!==Ft||He.morphTargetsCount!==ht)&&(vt=!0):(vt=!0,He.__version=$.version);let Vn=He.currentProgram;vt===!0&&(Vn=xo($,F,G));let As=!1,yn=!1,Ir=!1;const wt=Vn.getUniforms(),Pn=He.uniforms;if(Ie.useProgram(Vn.program)&&(As=!0,yn=!0,Ir=!0),$.id!==h&&(h=$.id,yn=!0),As||v!==T){Ie.buffers.depth.getReversed()?(oe.copy(T.projectionMatrix),Z0(oe),Q0(oe),wt.setValue(O,"projectionMatrix",oe)):wt.setValue(O,"projectionMatrix",T.projectionMatrix),wt.setValue(O,"viewMatrix",T.matrixWorldInverse);const gn=wt.map.cameraPosition;gn!==void 0&&gn.setValue(O,be.setFromMatrixPosition(T.matrixWorld)),Qe.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&wt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,yn=!0,Ir=!0)}if(G.isSkinnedMesh){wt.setOptional(O,G,"bindMatrix"),wt.setOptional(O,G,"bindMatrixInverse");const ln=G.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),wt.setValue(O,"boneTexture",ln.boneTexture,A))}G.isBatchedMesh&&(wt.setOptional(O,G,"batchingTexture"),wt.setValue(O,"batchingTexture",G._matricesTexture,A),wt.setOptional(O,G,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",G._indirectTexture,A),wt.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",G._colorsTexture,A));const In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&We.update(G,X,Vn),(yn||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,wt.setValue(O,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pn.envMap.value=Ae,Pn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(Pn.envMapIntensity.value=F.environmentIntensity),yn&&(wt.setValue(O,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&c0(Pn,Ir),se&&$.fog===!0&&pe.refreshFogUniforms(Pn,se),pe.refreshMaterialUniforms(Pn,$,B,q,p.state.transmissionRenderTarget[T.id]),ua.upload(O,Af(He),Pn,A)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ua.upload(O,Af(He),Pn,A),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&wt.setValue(O,"center",G.center),wt.setValue(O,"modelViewMatrix",G.modelViewMatrix),wt.setValue(O,"normalMatrix",G.normalMatrix),wt.setValue(O,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ln=$.uniformsGroups;for(let gn=0,dc=ln.length;gn<dc;gn++){const Ki=ln[gn];k.update(Ki,Vn),k.bind(Ki,Vn)}}return Vn}function c0(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function l0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,F,X){Oe.get(T.texture).__webglTexture=F,Oe.get(T.depthTexture).__webglTexture=X;const $=Oe.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const X=Oe.get(T);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const u0=O.createFramebuffer();this.setRenderTarget=function(T,F=0,X=0){P=T,b=F,C=X;let $=!0,G=null,se=!1,Me=!1;if(T){const Ae=Oe.get(T);if(Ae.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(O.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ae.__hasExternalTextures)A.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ge=T.depthTexture;if(Ae.__boundDepthTexture!==Ge){if(Ge!==null&&Oe.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}const $e=T.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Me=!0);const je=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[F])?G=je[F][X]:G=je[F],se=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?G=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?G=je[X]:G=je,w.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else w.copy(me).multiplyScalar(B).floor(),U.copy(Ue).multiplyScalar(B).floor(),N=Be;if(X!==0&&(G=u0),Ie.bindFramebuffer(O.FRAMEBUFFER,G)&&$&&Ie.drawBuffers(T,G),Ie.viewport(w),Ie.scissor(U),Ie.setScissorTest(N),se){const Ae=Oe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,X)}else if(Me){const Ae=Oe.get(T.texture),$e=F;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ae.__webglTexture,X,$e)}else if(T!==null&&X!==0){const Ae=Oe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,X)}h=-1},this.readRenderTargetPixels=function(T,F,X,$,G,se,Me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){Ie.bindFramebuffer(O.FRAMEBUFFER,we);try{const Ae=T.texture,$e=Ae.format,je=Ae.type;if(!Qe.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-$&&X>=0&&X<=T.height-G&&O.readPixels(F,X,$,G,Ke.convert($e),Ke.convert(je),se)}finally{const Ae=P!==null?Oe.get(P).__webglFramebuffer:null;Ie.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,F,X,$,G,se,Me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){const Ae=T.texture,$e=Ae.format,je=Ae.type;if(!Qe.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-$&&X>=0&&X<=T.height-G){Ie.bindFramebuffer(O.FRAMEBUFFER,we);const Ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.bufferData(O.PIXEL_PACK_BUFFER,se.byteLength,O.STREAM_READ),O.readPixels(F,X,$,G,Ke.convert($e),Ke.convert(je),0);const lt=P!==null?Oe.get(P).__webglFramebuffer:null;Ie.bindFramebuffer(O.FRAMEBUFFER,lt);const _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await J0(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,se),O.deleteBuffer(Ge),O.deleteSync(_t),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,X=0){T.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const $=Math.pow(2,-X),G=Math.floor(T.image.width*$),se=Math.floor(T.image.height*$),Me=F!==null?F.x:0,we=F!==null?F.y:0;A.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Me,we,G,se),Ie.unbindTexture()};const f0=O.createFramebuffer(),d0=O.createFramebuffer();this.copyTextureToTexture=function(T,F,X=null,$=null,G=0,se=null){T.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],F=arguments[2],se=arguments[3]||0,X=null),se===null&&(G!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=G,G=0):se=0);let Me,we,Ae,$e,je,Ge,lt,_t,Ft;const Dt=T.isCompressedTexture?T.mipmaps[se]:T.image;if(X!==null)Me=X.max.x-X.min.x,we=X.max.y-X.min.y,Ae=X.isBox3?X.max.z-X.min.z:1,$e=X.min.x,je=X.min.y,Ge=X.isBox3?X.min.z:0;else{const In=Math.pow(2,-G);Me=Math.floor(Dt.width*In),we=Math.floor(Dt.height*In),T.isDataArrayTexture?Ae=Dt.depth:T.isData3DTexture?Ae=Math.floor(Dt.depth*In):Ae=1,$e=0,je=0,Ge=0}$!==null?(lt=$.x,_t=$.y,Ft=$.z):(lt=0,_t=0,Ft=0);const ht=Ke.convert(F.format),He=Ke.convert(F.type);let Jt;F.isData3DTexture?(A.setTexture3D(F,0),Jt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Jt=O.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Jt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);const vt=O.getParameter(O.UNPACK_ROW_LENGTH),Vn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),As=O.getParameter(O.UNPACK_SKIP_PIXELS),yn=O.getParameter(O.UNPACK_SKIP_ROWS),Ir=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$e),O.pixelStorei(O.UNPACK_SKIP_ROWS,je),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ge);const wt=T.isDataArrayTexture||T.isData3DTexture,Pn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const In=Oe.get(T),ln=Oe.get(F),gn=Oe.get(In.__renderTarget),dc=Oe.get(ln.__renderTarget);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let Ki=0;Ki<Ae;Ki++)wt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,G,Ge+Ki),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Oe.get(F).__webglTexture,se,Ft+Ki)),O.blitFramebuffer($e,je,Me,we,lt,_t,Me,we,O.DEPTH_BUFFER_BIT,O.NEAREST);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Oe.has(T)){const In=Oe.get(T),ln=Oe.get(F);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,f0),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,d0);for(let gn=0;gn<Ae;gn++)wt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,In.__webglTexture,G,Ge+gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,In.__webglTexture,G),Pn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,se,Ft+gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,se),G!==0?O.blitFramebuffer($e,je,Me,we,lt,_t,Me,we,O.COLOR_BUFFER_BIT,O.NEAREST):Pn?O.copyTexSubImage3D(Jt,se,lt,_t,Ft+gn,$e,je,Me,we):O.copyTexSubImage2D(Jt,se,lt,_t,$e,je,Me,we);Ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Pn?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Jt,se,lt,_t,Ft,Me,we,Ae,ht,He,Dt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Jt,se,lt,_t,Ft,Me,we,Ae,ht,Dt.data):O.texSubImage3D(Jt,se,lt,_t,Ft,Me,we,Ae,ht,He,Dt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,se,lt,_t,Me,we,ht,He,Dt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,se,lt,_t,Dt.width,Dt.height,ht,Dt.data):O.texSubImage2D(O.TEXTURE_2D,se,lt,_t,Me,we,ht,He,Dt);O.pixelStorei(O.UNPACK_ROW_LENGTH,vt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Vn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,As),O.pixelStorei(O.UNPACK_SKIP_ROWS,yn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ir),se===0&&F.generateMipmaps&&O.generateMipmap(Jt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,F,X=null,$=null,G=0){return T.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,T=arguments[2],F=arguments[3],G=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,X,$,G)},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){b=0,C=0,P=null,Ie.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const mp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const NS=new Yu(-1,1,1,-1,0,1);class kS extends Nt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const FS=new kS;class Ku{constructor(e){this._mesh=new Pe(FS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,NS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class BS extends Tr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=so.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ku(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Gd extends Tr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class zS extends Tr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class GS{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new he);this._width=i.width,this._height=i.height,t=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new BS(mp),this.copyPass.material.blending=xi,this.clock=new Zg}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gd!==void 0&&(o instanceof Gd?i=!0:o instanceof zS&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class VS extends Tr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const HS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class mr extends Tr{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bn(r,o,{type:Si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Bn(r,o,{type:Si});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new Bn(r,o,{type:Si});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}const a=HS;this.highPassUniforms=so.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new he(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=mp;this.copyUniforms=so.clone(u.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new Rt,this.fsQuad=new Ku(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=mr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=mr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new on({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}mr.BlurDirectionX=new he(1,0);mr.BlurDirectionY=new he(0,1);const WS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class XS extends Tr{constructor(){super();const e=WS;this.uniforms=so.clone(e.uniforms),this.material=new Wg({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ku(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ah?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Rh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ih?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const xt={halfW:11,halfL:22,thickness:.9,spawnZ:-27,despawnZ:27},tt={gravity:-30,killY:-6,fallMultiplier:1.6,hitInset:.88,dashHitInset:1.1,bodyH:1.14,player:{radius:.42,height:1.15,speed:7.6,accelGround:16,accelAir:6,jump:12.2,coyote:.18,jumpBuffer:.1},bot:{radius:.42,height:1.15,speed:6.6,accelGround:14,accelAir:5,jump:11,coyote:.08},dash:{speed:21,time:.24,cooldown:.85},collide:{radius:.42,gap:.03,dashImpulse:6.4,normalImpulse:1.8},hazard:{knockZ:6.5,knockY:6.5,stun:.5,cooldown:.9}},At={perWave:5,baseSpeed:6.4,speedPerWave:.72,maxSpeed:21,baseGap:2.9,gapPerWave:.075,minGap:1.18,firstDelay:2.8,earlySpeedFactor:.82,earlyGapFactor:1.12,easeWaves:3,rampEndWave:8};function Ql(n){if(n>At.rampEndWave)return{speedFactor:1,gapFactor:1};if(n<=At.easeWaves)return{speedFactor:At.earlySpeedFactor,gapFactor:At.earlyGapFactor};const e=(n-At.easeWaves)/(At.rampEndWave-At.easeWaves),t=e*e*(3-2*e);return{speedFactor:At.earlySpeedFactor+(1-At.earlySpeedFactor)*t,gapFactor:At.earlyGapFactor+(1-At.earlyGapFactor)*t}}const qS={edgeAccent:16723311},Ei={bestTime:"blockdash3d.bestTime",bestWave:"blockdash3d.bestWave",selectedSkin:"blockdash3d.selectedSkin",quality:"blockdash3d.quality",botBrain:"blockdash_bot_brain_v1"},Wi=[{id:"cyan",name:"STREET BLUE",tier:"COMUM",unlockWave:1,body:16765619,shirt:3073791,pants:15398655,shoes:561592,trail:9236223,hat:"cap",back:null},{id:"ninja",name:"NINJA SOMBRIO",tier:"RARO",unlockWave:1,body:1777708,shirt:1316898,pants:987674,shoes:16723311,trail:16735882,hat:"ninja",back:"katana"},{id:"cyber",name:"CYBER BOT",tier:"RARO",unlockWave:1,body:12113123,shirt:932690,pants:2372679,shoes:3073791,trail:4970239,hat:"visor",back:"jetpack"},{id:"knight",name:"CAVALEIRO",tier:"ÉPICO",unlockWave:1,body:13621475,shirt:16761402,pants:4871528,shoes:14251782,trail:16765286,hat:"knight",back:"shield"},{id:"astro",name:"ASTRONAUTA",tier:"ÉPICO",unlockWave:1,body:15857145,shirt:10309341,pants:14870768,shoes:8141549,trail:12610559,hat:"astro",back:"jetpack"},{id:"dragon",name:"DRAGÃO NEON",tier:"LENDÁRIO",unlockWave:1,body:1709605,shirt:16721464,pants:1117723,shoes:16739125,trail:16723311,hat:"horns",back:"wings"},{id:"king",name:"REI SUPREMO",tier:"MÍTICO",unlockWave:1,body:16766648,shirt:16765286,pants:8330525,shoes:16096779,trail:16769126,hat:"crown",back:"cape"},{id:"pirate",name:"PIRATA NEON",tier:"RARO",unlockWave:1,body:16040607,shirt:12131356,pants:1976635,shoes:988970,trail:16735866,hat:"pirate",back:"katana"},{id:"samurai",name:"SAMURAI",tier:"ÉPICO",unlockWave:1,body:16765619,shirt:14427686,pants:1579035,shoes:16498468,trail:16727406,hat:"samurai",back:"katana"},{id:"wizard",name:"MAGO ARCANA",tier:"ÉPICO",unlockWave:1,body:14870768,shirt:7153881,pants:3868516,shoes:11032055,trail:12610559,hat:"wizard",back:"cape"},{id:"yeti",name:"YETI ÁRTICO",tier:"LENDÁRIO",unlockWave:1,body:16317180,shirt:14742270,pants:3718648,shoes:165063,trail:8246268,hat:"yeti",back:null},{id:"thunder",name:"DEUS DO TROVÃO",tier:"MÍTICO",unlockWave:1,body:16772565,shirt:16707722,pants:1920728,shoes:16096779,trail:3718648,hat:"halo",back:"wings"}],Vd=[{id:"bot-crimson",name:"BOT CRIMSON",tier:"COMUM",unlockWave:1,body:16757690,shirt:15087942,pants:1914199,shoes:16766474,trail:16735882,hat:"cap",back:null},{id:"bot-mint",name:"BOT MINT",tier:"COMUM",unlockWave:1,body:13170652,shirt:3065014,pants:1192754,shoes:15400938,trail:4980656,hat:"visor",back:"jetpack"},{id:"bot-grape",name:"BOT GRAPE",tier:"RARO",unlockWave:1,body:14723839,shirt:8072383,pants:2359366,shoes:16740518,trail:12610559,hat:"horns",back:"wings"},{id:"bot-forest",name:"BOT FOREST",tier:"RARO",unlockWave:1,body:12051655,shirt:2976335,pants:531477,shoes:14218204,trail:5420936,hat:"ninja",back:"katana"},{id:"bot-steel",name:"BOT STEEL",tier:"ÉPICO",unlockWave:1,body:14673646,shirt:9279918,pants:2829634,shoes:15672124,trail:10205140,hat:"knight",back:"shield"},{id:"bot-bubble",name:"BOT BUBBLE",tier:"ÉPICO",unlockWave:1,body:16766688,shirt:16740518,pants:16777215,shoes:10309341,trail:16757721,hat:"astro",back:"jetpack"},{id:"bot-sunset",name:"BOT SUNSET",tier:"LENDÁRIO",unlockWave:1,body:16760952,shirt:16745728,pants:3804323,shoes:16196997,trail:16752222,hat:"cap",back:"wings"},{id:"bot-royal",name:"BOT ROYAL",tier:"MÍTICO",unlockWave:1,body:16770484,shirt:3835647,pants:8599788,shoes:16760331,trail:16765286,hat:"crown",back:"cape"},{id:"bot-pirate",name:"BOT PIRATE",tier:"RARO",unlockWave:1,body:16040607,shirt:12131356,pants:1976635,shoes:988970,trail:16735866,hat:"pirate",back:"katana"},{id:"bot-samurai",name:"BOT SAMURAI",tier:"ÉPICO",unlockWave:1,body:16765619,shirt:14427686,pants:1579035,shoes:16498468,trail:16727406,hat:"samurai",back:"katana"},{id:"bot-wizard",name:"BOT WIZARD",tier:"ÉPICO",unlockWave:1,body:14870768,shirt:7153881,pants:3868516,shoes:11032055,trail:12610559,hat:"wizard",back:"cape"},{id:"bot-yeti",name:"BOT YETI",tier:"LENDÁRIO",unlockWave:1,body:16317180,shirt:14742270,pants:3718648,shoes:165063,trail:8246268,hat:"yeti",back:null},{id:"bot-thunder",name:"BOT THUNDER",tier:"MÍTICO",unlockWave:1,body:16772565,shirt:16707722,pants:1920728,shoes:16096779,trail:3718648,hat:"halo",back:"wings"}],Kc=.55,$S=[76,0,79,84,79,0,81,79,69,0,72,76,81,0,76,72,65,0,69,72,77,0,72,69,67,0,71,74,79,0,74,71],YS=[36,33,29,31],Hd=60/142/2;function Wd(n){return 440*Math.pow(2,(n-69)/12)}class jS{constructor(){this.ctx=null,this.master=null,this.noise=null,this.muted=!1,this.started=!1,this.volume=1,this.musicOn=!1,this._musicWanted=!1,this._musicTimer=null,this._musicGain=null,this._beat=0,this._nextNote=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:Kc*this.volume,this.master.connect(this.ctx.destination),this.noise=this._noiseBuffer(),this.started=!0,this._ambience(),this._musicWanted&&this.setArcadeMusic(!0))}setVolume(e){const t=Number(e);if(this.volume=Number.isFinite(t)?Math.max(0,Math.min(1,t)):1,this.master&&this.ctx){const i=this.muted?0:Kc*this.volume;this.master.gain.setTargetAtTime(i,this.ctx.currentTime,.03)}return this.volume}setMuted(e){if(this.muted=e,this.master&&this.ctx){const t=e?0:Kc*this.volume;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.03)}}toggleMute(){return this.setMuted(!this.muted),this.muted}_noiseBuffer(){const e=Math.floor(this.ctx.sampleRate*2),t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;return t}_ambience(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createGain();t.gain.value=.035;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=260,i.Q.value=.7,i.connect(t).connect(this.master);for(const o of[55,82.5,110]){const a=this.ctx.createOscillator();a.type="triangle",a.frequency.value=o,a.detune.value=(Math.random()-.5)*8,a.connect(i),a.start(e)}const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.frequency.value=.06,r.gain.value=70,s.connect(r).connect(i.frequency),s.start(e)}_tone({freq:e,to:t,dur:i=.15,type:s="sine",gain:r=.2,delay:o=0,attack:a=.006}){if(!this.ctx||this.muted)return;const c=this.ctx.currentTime+o,l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(Math.max(1,e),c),t&&l.frequency.exponentialRampToValueAtTime(Math.max(1,t),c+i),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(u).connect(this.master),l.start(c),l.stop(c+i+.03)}_noise({dur:e=.2,gain:t=.2,freq:i=1200,q:s=1.2,type:r="bandpass",delay:o=0,sweepTo:a=null}){if(!this.ctx||this.muted)return;const c=this.ctx.currentTime+o,l=this.ctx.createBufferSource();l.buffer=this.noise,l.loop=!0;const u=this.ctx.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(i,c),u.Q.value=s,a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,a),c+e);const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),c+.008),f.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u).connect(f).connect(this.master),l.start(c),l.stop(c+e+.03)}setArcadeMusic(e){this._musicWanted=!!e,this.ctx&&(e&&!this.musicOn?(this.musicOn=!0,this._musicGain||(this._musicGain=this.ctx.createGain(),this._musicGain.gain.value=.5,this._musicGain.connect(this.master)),this._beat=0,this._nextNote=this.ctx.currentTime+.06,this._musicTimer=setInterval(()=>this._scheduleMusic(),80),this._scheduleMusic()):!e&&this.musicOn&&(this.musicOn=!1,clearInterval(this._musicTimer),this._musicTimer=null))}_scheduleMusic(){if(!(!this.musicOn||!this.ctx))for(;this._nextNote<this.ctx.currentTime+.18;)this._playStep(this._beat,this._nextNote),this._nextNote+=Hd,this._beat=(this._beat+1)%32}_playStep(e,t){if(this.muted)return;const i=Hd*.95,s=e/8|0,r=YS[s],o=e%8,a=o%2===0?r:r+7,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.value=Wd(a),l.gain.setValueAtTime(.2,t),l.gain.exponentialRampToValueAtTime(.001,t+i),c.connect(l).connect(this._musicGain),c.start(t),c.stop(t+i+.02);const u=$S[e];if(u>0){const f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type="square",f.frequency.value=Wd(u),d.gain.setValueAtTime(.055,t),d.gain.exponentialRampToValueAtTime(.001,t+i*.9),f.connect(d).connect(this._musicGain),f.start(t),f.stop(t+i)}if(o%2===1&&this.noise){const f=this.ctx.createBufferSource();f.buffer=this.noise,f.loop=!0;const d=this.ctx.createBiquadFilter();d.type="highpass",d.frequency.value=6e3;const m=this.ctx.createGain();m.gain.setValueAtTime(.025,t),m.gain.exponentialRampToValueAtTime(.001,t+.03),f.connect(d).connect(m).connect(this._musicGain),f.start(t),f.stop(t+.05)}}jump(){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(300,e),t.frequency.exponentialRampToValueAtTime(640,e+.09),t.frequency.setValueAtTime(420,e+.11),t.frequency.exponentialRampToValueAtTime(880,e+.24),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.16,e+.012),i.gain.exponentialRampToValueAtTime(1e-4,e+.26),t.connect(i).connect(this.master),t.start(e),t.stop(e+.3),this._noise({dur:.09,gain:.05,freq:2400,q:.8})}dash(){this._noise({dur:.22,gain:.2,freq:2200,sweepTo:260,type:"bandpass",q:.9}),this._tone({freq:220,to:70,dur:.16,type:"sawtooth",gain:.12}),this._tone({freq:150,to:45,dur:.2,type:"sine",gain:.22}),this._noise({dur:.3,gain:.14,freq:500,sweepTo:120,type:"lowpass",q:.7,delay:.02})}dashReady(){this._tone({freq:880,to:1180,dur:.055,type:"sine",gain:.06})}bounce(e=1){this._tone({freq:240,to:720,dur:.16,type:"sine",gain:.14*e}),this._tone({freq:480,to:1180,dur:.1,type:"triangle",gain:.07*e,delay:.02}),this._noise({dur:.16,gain:.09*e,freq:700,sweepTo:2600,q:.9})}land(){this._tone({freq:130,to:55,dur:.09,type:"sine",gain:.12}),this._noise({dur:.07,gain:.06,freq:700,q:1.4})}bump(e=1){this._tone({freq:105,to:42,dur:.14,type:"square",gain:.1*e}),this._noise({dur:.11,gain:.08*e,freq:520,q:1.1})}spike(){this._tone({freq:170,to:46,dur:.3,type:"sawtooth",gain:.2}),this._tone({freq:94,to:38,dur:.36,type:"square",gain:.1,delay:.02}),this._noise({dur:.24,gain:.16,freq:1500,sweepTo:170,q:1.1})}breakBlock(e=1){this._noise({dur:.24,gain:.24*e,freq:1700,sweepTo:220,type:"bandpass",q:.8}),this._tone({freq:190,to:58,dur:.2,type:"square",gain:.1*e})}comboBreak(e=1){this.breakBlock();const t=520+Math.min(e,8)*90;this._tone({freq:t,to:t*1.28,dur:.13,type:"triangle",gain:.11})}eliminate(e=1){this._tone({freq:420,to:65,dur:.55,type:"sawtooth",gain:.16*e}),this._noise({dur:.5,gain:.14*e,freq:900,sweepTo:110,q:.8})}laser(){this._noise({dur:.24,gain:.22,freq:2600,sweepTo:500,type:"highpass",q:.7}),this._tone({freq:940,to:120,dur:.2,type:"square",gain:.08})}wave(){this._tone({freq:660,dur:.1,type:"triangle",gain:.16,delay:0}),this._tone({freq:880,dur:.14,type:"triangle",gain:.16,delay:.12}),this._noise({dur:.16,gain:.05,freq:3e3,q:1.2,delay:.02})}victory(){[523.25,659.25,783.99,1046.5].forEach((t,i)=>{this._tone({freq:t,dur:.34,type:"triangle",gain:.2,delay:i*.13}),this._tone({freq:t/2,dur:.34,type:"sine",gain:.08,delay:i*.13})}),this._noise({dur:.7,gain:.06,freq:4200,q:.6,delay:.1})}ui(){this._tone({freq:720,to:980,dur:.06,type:"triangle",gain:.1})}}const Ct=new jS,Ys={body:new hs(.34,.46,6,14),arm:new hs(.09,.2,4,8),leg:new hs(.1,.12,4,8),eye:new Ut(.072,12,10),glint:new Ut(.024,8,6),shadow:new qa(.58,32)},js={head:new Ut(.335,20,16),torso:new hs(.355,.3,6,16),hips:new Gt(.335,.3,.26,16),glove:new Ut(.115,12,10),shoe:new pt(.19,.11,.32),brow:new pt(.17,.04,.035)},mt={steel:new Pt({color:13818854,metalness:.32,roughness:.42,emissive:2503753,emissiveIntensity:.55}),dark:new Pt({color:1316895,roughness:.6,metalness:.2}),leather:new Pt({color:8013362,metalness:.08,roughness:.55,emissive:2757388,emissiveIntensity:.55}),crest:new Pt({color:12592696,roughness:.5}),glass:new Pt({color:14677247,transparent:!0,opacity:.28,roughness:.08,metalness:0,depthWrite:!1}),visor:new Rt({color:3073791,transparent:!0,opacity:.92}),brow:new Pt({color:1316895,roughness:.7})},gr=[1,.94,.96],ke={capDome:new Ut(.35,24,12,0,Math.PI*2,0,Math.PI*.235),band:new Ut(.362,24,4,0,Math.PI*2,Math.PI*.16,Math.PI*.08),bandLow:new Ut(.362,24,4,0,Math.PI*2,Math.PI*.25,Math.PI*.08),capBrim:new Gt(.26,.26,.04,24,1,!1,Math.PI*.5,Math.PI),button:new Ut(.05,10,8),plate:new pt(.2,.08,.035),tail:new pt(.08,.34,.03),visorGlow:new Zt(.225,.018,8,24,2.4),antenna:new Gt(.018,.018,.26,8),antennaBase:new Gt(.055,.07,.05,12),tip:new Ut(.045,10,8),earPod:new Gt(.07,.07,.05,14),helmDome:new Ut(.385,28,14,0,Math.PI*2,0,Math.PI*.26),helmSkirt:new Ut(.385,28,12,Math.PI*1.5+.95,Math.PI*2-1.9,Math.PI*.26,Math.PI*.34),helmRim:new Zt(.281,.02,8,32),crestKnight:new pt(.05,.26,.5),crescent:new Zt(.16,.035,8,20,Math.PI*1.25),collar:new Zt(.37,.04,10,32),glassBall:new Ut(.4,24,16),horn:new _i(.085,.42,12),blade:new pt(.07,.85,.03),handle:new Gt(.035,.035,.22,8),guard:new Zt(.07,.03,6,14),tank:new Gt(.1,.1,.4,14),tankCap:new _i(.1,.12,14),nozzle:new Gt(.045,.08,.12,10),pack:new pt(.28,.34,.1),shieldFace:new Gt(.32,.32,.05,24),shieldRim:new Zt(.32,.045,8,28),shieldBoss:new Ut(.1,12,10),wingBlade:new pt(.085,.48,.035),wingJoint:new Ut(.07,12,10),cape:new pt(.78,.88,.04),capeCollar:new pt(.46,.12,.06),brimDisc:new Gt(.48,.5,.045,28),trim:new Zt(.495,.022,8,32),hatCrown:new Ut(.38,24,12,0,Math.PI*2,0,Math.PI*.27),emblem:new Ut(.07,10,8),patch:new Gt(.105,.105,.045,20),wizardCone:new _i(.3,.62,22),wizardTip:new _i(.09,.28,14),wizardBrim:new Gt(.48,.5,.04,28),wizardBand:new Zt(.288,.028,8,26),iceHorn:new _i(.07,.46,12),furCap:new Ut(.36,24,12,0,Math.PI*2,0,Math.PI*.27),halo:new Zt(.24,.035,10,28),gem:new ho(.05,0)};function Fe(n,e,t=0,i=0,s=0){const r=new Pe(n,e);return r.position.set(t,i,s),r}function KS(n){const e=new Je,t=Fe(ke.capDome,n.shirt,0,-.3,0);t.scale.set(...gr),e.add(t);const i=Fe(ke.capBrim,n.shoes,0,-.07,-.2);return i.rotation.x=-.12,e.add(i),e.add(Fe(ke.button,n.shoes,0,.04,0)),e}function JS(n){const e=new Je,t=Fe(ke.capDome,n.shirt,0,-.3,0);t.scale.set(...gr),e.add(t);const i=Fe(ke.band,n.shirt,0,-.3,0);i.scale.set(...gr),e.add(i),e.add(Fe(ke.plate,mt.steel,0,-.03,-.215));for(const s of[-1,1]){const r=Fe(ke.tail,n.shoes,s*.07,-.22,.3);r.rotation.set(-.42,0,s*.1),e.add(r)}return e}function ZS(){const n=new Je,e=Fe(ke.band,mt.dark,0,-.3,0);e.scale.set(...gr),n.add(e);const t=new Je;t.position.y=-.03;const i=Fe(ke.visorGlow,mt.visor,0,0,0);i.rotation.x=Math.PI/2,i.rotation.z=-Math.PI/2-1.2,i.scale.set(1,.96,1),t.add(i),n.add(t);for(const s of[-1,1]){const r=Fe(ke.earPod,mt.dark,s*.335,-.3,0);r.rotation.z=Math.PI/2,n.add(r);const o=Fe(ke.tip,mt.visor,s*.365,-.3,0);o.scale.setScalar(.55),n.add(o)}return n.add(Fe(ke.antennaBase,mt.steel,0,.03,0)),n.add(Fe(ke.antenna,mt.steel,0,.18,0)),n.add(Fe(ke.tip,mt.visor,0,.33,0)),n}function QS(){const n=new Je;n.add(Fe(ke.helmDome,mt.steel,0,-.3,0)),n.add(Fe(ke.helmSkirt,mt.steel,0,-.3,0));const e=Fe(ke.helmRim,mt.steel,0,-.036,0);e.rotation.x=Math.PI/2,n.add(e);const t=Fe(ke.crestKnight,mt.crest,0,.09,.02);return t.rotation.x=.04,n.add(t),n}function eM(n){const e=new Je;e.add(Fe(ke.glassBall,mt.glass,0,-.28,0));const t=Fe(ke.collar,mt.steel,0,-.431,0);t.rotation.x=Math.PI/2,e.add(t);const i=Fe(ke.antenna,n.shoes,.24,.1,-.08);return i.rotation.z=-.35,e.add(i),e.add(Fe(ke.tip,n.shoes,.285,.228,-.08)),e}function tM(n){const e=new Je;for(const t of[-1,1]){const i=Fe(ke.horn,n.shoes,t*.2,.04,-.02);i.rotation.z=-t*.42,i.rotation.x=-.25,e.add(i)}return e}function nM(n){const e=new Je,t=Fe(ke.bandLow,n.shirt,0,-.3,0);t.scale.set(...gr),e.add(t),e.add(Fe(ke.hatCrown,mt.leather,0,-.3,0)),e.add(Fe(ke.brimDisc,mt.leather,0,-.03,0));const i=Fe(ke.trim,Qn,0,-.012,0);i.rotation.x=Math.PI/2,e.add(i);const s=Fe(ke.emblem,Qn,0,-.01,-.27);s.scale.set(1.4,1.4,.5),e.add(s);const r=Fe(ke.patch,mt.dark,.125,-.26,-.338);return r.rotation.x=Math.PI/2,r.scale.set(1.08,1.7,1.15),e.add(r),e}function iM(){const n=new Je;n.add(Fe(ke.helmDome,mt.steel,0,-.3,0)),n.add(Fe(ke.helmSkirt,mt.steel,0,-.3,0));const e=Fe(ke.helmRim,mt.steel,0,-.036,0);e.rotation.x=Math.PI/2,n.add(e);const t=Fe(ke.crescent,Qn,0,.02,-.26);return t.rotation.z=Math.PI*.87,n.add(t),n}function sM(n){const e=new Je;e.add(Fe(ke.wizardBrim,n.shirt,0,-.035,0));const t=new Je;t.position.y=-.05,t.rotation.z=.12,t.add(Fe(ke.wizardCone,n.shirt,0,.31,0));const i=Fe(ke.wizardBand,n.shoes,0,.04,0);i.rotation.x=Math.PI/2,t.add(i),e.add(t);const s=Fe(ke.wizardTip,n.shirt,-.143,.605,0);return s.rotation.z=1.05,e.add(s),e}function rM(n){const e=new Je,t=Fe(ke.furCap,n.skin,0,-.3,0);t.scale.set(...gr),e.add(t);for(const i of[-1,1]){const s=Fe(ke.iceHorn,n.pants,i*.22,.02,0);s.rotation.z=-i*.55,s.rotation.x=-.12,e.add(s)}return e}function oM(){const n=new Je,e=new Je;e.position.y=.17,e.rotation.x=-.3,n.add(e);const t=Fe(ke.halo,Qn,0,0,0);t.rotation.x=Math.PI/2,e.add(t);for(let i=0;i<3;i++){const s=i/3*Math.PI*2;e.add(Fe(ke.gem,Qn,Math.cos(s)*.24,0,Math.sin(s)*.24))}return n}function aM(){const n=new Je;n.position.set(.1,.8,.38),n.rotation.z=.5,n.add(Fe(ke.blade,mt.steel,0,.18,0));const e=Fe(ke.guard,mt.dark,0,-.28,0);return e.rotation.x=Math.PI/2,n.add(e),n.add(Fe(ke.handle,mt.crest,0,-.4,0)),n}function cM(){const n=new Je;n.position.set(0,.78,.38),n.add(Fe(ke.pack,mt.dark,0,0,0));for(const e of[-1,1])n.add(Fe(ke.tank,mt.steel,e*.18,.02,.02)),n.add(Fe(ke.tankCap,mt.steel,e*.18,.28,.02)),n.add(Fe(ke.nozzle,mt.dark,e*.18,-.27,.02)),n.add(Fe(ke.tip,mt.visor,e*.08,.1,.06));return n}function lM(n){const e=new Je;e.position.set(-.28,.82,.26),e.rotation.y=.4;const t=Fe(ke.shieldFace,n.shirt,0,0,0);return t.rotation.x=Math.PI/2,e.add(t),e.add(Fe(ke.shieldRim,mt.steel,0,0,.03)),e.add(Fe(ke.shieldBoss,mt.steel,0,0,.06)),e}function uM(n){const e=new Je;for(const t of[-1,1]){const i=new Je;i.position.set(t*.16,.86,.35),i.add(Fe(ke.wingJoint,mt.dark,0,0,0));for(let s=0;s<3;s++){const r=.5+s*.35,o=Fe(ke.wingBlade,n.shoes,0,0,0);o.scale.y=1+s*.12;const a=.24*o.scale.y;o.position.set(t*Math.sin(r)*a,Math.cos(r)*a,s*.025),o.rotation.z=-t*r,i.add(o)}e.add(i)}return e}function fM(n){const e=new Je;e.position.set(0,.7,.34);const t=Fe(ke.cape,n.pants,0,-.1,.02);return t.rotation.x=.1,e.add(t),e.add(Fe(ke.capeCollar,n.shoes,0,.3,-.02)),e}function dM(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,3,128/2,128/2,128/2);i.addColorStop(0,"rgba(0, 0, 0, 0.92)"),i.addColorStop(.52,"rgba(0, 0, 0, 0.5)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128);const s=new pr(e);return s.colorSpace=jt,s}const hM=dM(),Ks={bandOuter:new Gt(.295,.325,.18,28,1,!0),bandInner:new Gt(.262,.292,.18,28,1,!0),rimTop:new Zt(.279,.03,10,32),rimBottom:new Zt(.31,.026,10,32),spike:new _i(.082,.3,4,1),gem:new ho(.075,0)},Qn=new Pt({color:16762939,metalness:.5,roughness:.3,emissive:7028480,emissiveIntensity:.55,flatShading:!0,side:Nn}),pM=new Pt({color:3073791,emissive:3073791,emissiveIntensity:1.2,metalness:.1,roughness:.18,flatShading:!0});function mM(){const n=new Je,e=new Je;e.position.y=-.05,e.add(new Pe(Ks.bandOuter,Qn)),e.add(new Pe(Ks.bandInner,Qn));const t=new Pe(Ks.rimTop,Qn);t.position.y=.09,t.rotation.x=Math.PI/2,e.add(t);const i=new Pe(Ks.rimBottom,Qn);i.position.y=-.09,i.rotation.x=Math.PI/2,e.add(i),n.add(e);for(let r=0;r<8;r++){const o=r/8*Math.PI*2,a=new Pe(Ks.spike,Qn);a.position.set(Math.sin(o)*.255,.17,Math.cos(o)*.255),a.rotation.y=o,n.add(a)}const s=[[0,-.305,1,.55],[0,.305,1,.55],[-.305,0,.55,1],[.305,0,.55,1]];for(const[r,o,a,c]of s){const l=new Pe(Ks.gem,pM);l.position.set(r,-.05,o),l.scale.set(a,1,c),n.add(l)}return n}const gM=new Pt({color:659480,roughness:.25,metalness:.1}),_M=new Rt({color:16777215}),vM=new Rt({color:16777215,transparent:!0,opacity:.55}),xM=new ho(.055,0),yM=new Rt({color:new ae(16765286).multiplyScalar(1.7)});function Ye(n,e,t){return n+(e-n)*t}function gp(n,e=!1){const t=new Je,i=(z,q,B=.5)=>new Pt({color:z,roughness:B,metalness:.05,emissive:new ae(z).multiplyScalar(q),emissiveIntensity:1}),s=i(n,e?.22:.16,.55),r=i(n,e?.18:.12,.45),o=i(n,.1,.6),a=i(n,.25,.4),c=i(n,.2,.45),l={skin:s,shirt:r,pants:o,shoes:a},u=new Je;t.add(u);const f=new Pe(js.torso,r);f.position.y=.66,f.castShadow=e,u.add(f);const d=new Pe(js.hips,o);d.position.y=.3,u.add(d);const m=new Pe(js.head,s);m.position.y=1.04,m.scale.set(1,.94,.96),u.add(m);const _=new ae(n).multiplyScalar(1.6),x=_.clone().multiplyScalar(.28),g=new Rt({color:_.clone()}),p=new Pe(new Zt(.355,.03,6,20),g);p.position.set(0,.48,0),p.rotation.x=Math.PI/2,u.add(p);const y=new Je;for(const z of[-1,1]){const q=new Pe(Ys.eye,gM);q.position.set(z*.125,1.08,-.295),q.scale.set(1.3,1.45,.72),y.add(q);const B=new Pe(Ys.glint,_M);B.position.set(z*.125+.03,1.115,-.35),y.add(B);const ne=new Pe(Ys.glint,vM);ne.position.set(z*.125-.032,1.05,-.35),ne.scale.setScalar(.6),y.add(ne);const re=new Pe(js.brow,mt.brow);re.position.set(z*.13,1.235,-.3),re.rotation.z=-z*.28,re.rotation.x=-.2,y.add(re)}u.add(y);const E=new Je,M=new Je;for(const[z,q]of[[E,-1],[M,1]]){z.position.set(q*.375,.93,0),z.rotation.z=q*.16;const B=new Pe(Ys.arm,r);B.position.y=-.16,B.castShadow=e,z.add(B);const ne=new Pe(js.glove,c);ne.position.y=-.38,ne.scale.set(1,.9,1.15),z.add(ne),t.add(z)}const R=new Je,b=new Je;for(const[z,q]of[[R,-1],[b,1]]){z.position.set(q*.165,.3,0);const B=new Pe(Ys.leg,o);B.position.y=-.13,B.castShadow=e,z.add(B);const ne=new Pe(js.shoe,a);ne.position.set(0,-.25,-.05),z.add(ne),t.add(z)}const C=new Je;for(let z=0;z<3;z++){const q=new Pe(xM,yM),B=z/3*Math.PI*2;q.position.set(Math.cos(B)*.23,0,Math.sin(B)*.23),C.add(q)}C.position.y=1.52,C.visible=!1,t.add(C);const P=new Je;P.position.y=1.34;const h={cap:KS(l),ninja:JS(l),visor:ZS(),knight:QS(),astro:eM(l),horns:tM(l),crown:mM(),pirate:nM(l),samurai:iM(),wizard:sM(l),yeti:rM(l),halo:oM()};for(const z of Object.values(h))z.visible=!1,P.add(z);u.add(P);const v={katana:aM(),jetpack:cM(),shield:lM(l),wings:uM(l),cape:fM(l)};for(const z of Object.values(v))z.visible=!1,u.add(z);const w=new Rt({map:hM,color:0,transparent:!0,opacity:.6,depthWrite:!1}),U=new Pe(Ys.shadow,w);U.rotation.x=-Math.PI/2,U.position.y=.02,U.renderOrder=2;let N=null,H=null;e&&(H=new Rt({color:3073791,transparent:!0,opacity:.7,depthWrite:!1}),N=new Pe(new Zt(.5,.022,8,40),H),N.rotation.x=-Math.PI/2,N.position.y=.03,N.renderOrder=3,N.visible=!1);const W={group:t,upper:u,body:f,head:m,skinMat:s,shirtMat:r,pantsMat:o,shoesMat:a,gloveMat:c,bodyMat:r,beltMat:g,beltReadyColor:_,beltCooldownColor:x,beltReady:!0,armL:E,armR:M,legL:R,legR:b,eyes:y,stars:C,hatGroup:P,hats:h,backs:v,crownMesh:h.crown,shadow:U,shadowMat:w,dashRing:N,dashRingMat:H,phase:Math.random()*Math.PI*2,isPlayer:e,skinId:null,wasGrounded:!0,landTimer:0};return _p(W,0,{speed:0,grounded:!0,vy:0,dashing:!1,alive:!0,t:0}),W}function _p(n,e,t){const{speed:i=0,grounded:s=!0,vy:r=0,dashing:o=!1,stunned:a=!1,alive:c=!0,dashReady:l=!0,celebrating:u=!1,t:f=0}=t,d=Math.min(1,i/7.6);if(n.beltReady=l&&c,n.beltMat.color.copy(n.beltReady?n.beltReadyColor:n.beltCooldownColor),n.dashRing){const R=l&&c;if(n.dashRing.visible=R,R){const b=Math.sin(f*6+n.phase);n.dashRing.scale.setScalar(1+b*.07),n.dashRingMat.opacity=.55+b*.22}}if(n.stars.visible=c&&a,n.stars.visible&&(n.stars.rotation.y+=e*10,n.stars.position.y=1.52+Math.sin(f*14)*.04),n.emoteSprite&&n.emoteSprite.visible){const R=f-(n.emoteStart||0);if(R>=2.2||R<0)n.emoteSprite.visible=!1;else{const b=R<.18?.55+R/.18*.55:1.1-Math.min(.1,(R-.18)*.55);n.emoteSprite.scale.set(1.15*b,.575*b,1),n.emoteSprite.position.y=2.45+Math.sin(R*6)*.03,n.emoteSprite.material.opacity=R>1.7?Math.max(0,(2.2-R)/.5):1}}n.crownMesh.visible&&(n.hatGroup.rotation.y+=e*.9,n.hatGroup.position.y=1.34+Math.sin(f*3.5)*.025),s&&!n.wasGrounded&&(n.landTimer=.18),n.wasGrounded=s;let m=1,_=1;if(c&&!s&&r>2)m=.86,_=1.22;else if(c&&n.landTimer>0){n.landTimer=Math.max(0,n.landTimer-e);const R=n.landTimer/.18;m=1+.24*R,_=1-.24*R}const x=1-Math.exp(-16*e);if(n.upper.scale.x=Ye(n.upper.scale.x,m,x),n.upper.scale.y=Ye(n.upper.scale.y,_,x),n.upper.scale.z=n.upper.scale.x,!c){const R=1-Math.exp(-6*e);n.upper.rotation.x=Ye(n.upper.rotation.x,1.15,R),n.armL.rotation.x=Ye(n.armL.rotation.x,-2.5,R),n.armR.rotation.x=Ye(n.armR.rotation.x,-2.5,R),n.legL.rotation.x=Ye(n.legL.rotation.x,.55,R),n.legR.rotation.x=Ye(n.legR.rotation.x,-.55,R),n.upper.position.y=Ye(n.upper.position.y,0,R),n.upper.position.z=Ye(n.upper.position.z,0,R),n.eyes.rotation.x=Ye(n.eyes.rotation.x,.4,R);return}n.phase+=e*(2.4+i*1.35);const g=Math.sin(n.phase),p=1-Math.exp(-14*e);if(u){const R=f*6.6,b=Math.abs(Math.sin(R)),P=.5+.5*Math.sin(f*5.2),h=1-P,v=1-Math.exp(-16*e);n.group.position.y+=b*.3,n.group.rotation.y+=e*.85,n.armL.rotation.x=Ye(n.armL.rotation.x,-.85-P*1.95,v),n.armR.rotation.x=Ye(n.armR.rotation.x,-.85-h*1.95,v),n.armL.rotation.z=Ye(n.armL.rotation.z,-(.16+P*.5),v),n.armR.rotation.z=Ye(n.armR.rotation.z,.16+h*.5,v),n.legL.rotation.x=Ye(n.legL.rotation.x,Math.sin(R)*.26,v),n.legR.rotation.x=Ye(n.legR.rotation.x,-Math.sin(R)*.26,v),n.eyes.rotation.x=Ye(n.eyes.rotation.x,-.05,v);const w=1+(b-.5)*.1,U=1-(b-.5)*.055;n.upper.scale.x=Ye(n.upper.scale.x,U,v),n.upper.scale.y=Ye(n.upper.scale.y,w,v),n.upper.scale.z=n.upper.scale.x,n.upper.rotation.x=Ye(n.upper.rotation.x,-.06+Math.sin(f*3.3)*.05,v),n.upper.position.y=Ye(n.upper.position.y,0,v),n.upper.position.z=Ye(n.upper.position.z,0,v),n.landTimer=0,n.wasGrounded=!0;return}let y=0,E=Math.sin(f*2.1+n.phase*.5)*.012,M=0;if(a)y=.42+Math.sin(f*20)*.18,n.armL.rotation.x=Ye(n.armL.rotation.x,-2.4,p),n.armR.rotation.x=Ye(n.armR.rotation.x,-2.4,p),n.legL.rotation.x=Ye(n.legL.rotation.x,-.5,p),n.legR.rotation.x=Ye(n.legR.rotation.x,.5,p),n.eyes.rotation.x=Ye(n.eyes.rotation.x,.15,p);else if(o)y=-1.38,n.armL.rotation.x=Ye(n.armL.rotation.x,-1.55,p),n.armR.rotation.x=Ye(n.armR.rotation.x,-1.55,p),n.legL.rotation.x=Ye(n.legL.rotation.x,.95,p),n.legR.rotation.x=Ye(n.legR.rotation.x,.8,p),n.eyes.rotation.x=Ye(n.eyes.rotation.x,-.2,p),E=-.34,M=-.3;else if(s){const R=.95*d;n.legL.rotation.x=Ye(n.legL.rotation.x,g*R,1-Math.exp(-18*e)),n.legR.rotation.x=Ye(n.legR.rotation.x,-g*R,1-Math.exp(-18*e)),n.armL.rotation.x=Ye(n.armL.rotation.x,-g*R*.85,1-Math.exp(-18*e)),n.armR.rotation.x=Ye(n.armR.rotation.x,g*R*.85,1-Math.exp(-18*e)),n.eyes.rotation.x=Ye(n.eyes.rotation.x,0,p),y=-d*.12,E+=Math.abs(g)*.035*d}else{const R=Math.max(-1,Math.min(1,r/11));y=-.12,n.armL.rotation.x=Ye(n.armL.rotation.x,2.15+R*.2,p),n.armR.rotation.x=Ye(n.armR.rotation.x,2.15+R*.2,p),n.legL.rotation.x=Ye(n.legL.rotation.x,-.62-R*.18,p),n.legR.rotation.x=Ye(n.legR.rotation.x,.38+R*.18,p),n.eyes.rotation.x=Ye(n.eyes.rotation.x,-.1,p)}n.upper.rotation.x=Ye(n.upper.rotation.x,y,p),n.upper.position.y=Ye(n.upper.position.y,E,1-Math.exp(-18*e)),n.upper.position.z=Ye(n.upper.position.z,M,1-Math.exp(-14*e)),n.eyes.rotation.x=n.upper.rotation.x*.7}const Jc=new ae,Zc=.14,SM=new ae(9078448);function MM(n,e){e.setHex(n);const t=.2126*e.r+.7152*e.g+.0722*e.b;return t<Zc&&e.lerp(SM,(Zc-t)/Zc),e}function Ka(n,e){if(!n||!e)return;n.skinId=e.id||null,MM(e.body,Jc),n.skinMat.color.copy(Jc),n.skinMat.emissive.copy(Jc).multiplyScalar(n.isPlayer?.22:.16),n.shirtMat.color.setHex(e.shirt),n.shirtMat.emissive.setHex(e.shirt).multiplyScalar(n.isPlayer?.18:.12),n.pantsMat.color.setHex(e.pants),n.pantsMat.emissive.setHex(e.pants).multiplyScalar(.1),n.shoesMat.color.setHex(e.shoes),n.shoesMat.emissive.setHex(e.shoes).multiplyScalar(.25),n.gloveMat.color.setHex(e.shoes),n.gloveMat.emissive.setHex(e.shoes).multiplyScalar(.2);const t=e.trail??e.shoes;n.beltReadyColor.setHex(t).multiplyScalar(1.6),n.beltCooldownColor.setHex(t).multiplyScalar(.45),n.beltMat.color.copy(n.beltReady?n.beltReadyColor:n.beltCooldownColor);for(const[s,r]of Object.entries(n.hats))r.visible=e.hat===s;for(const[s,r]of Object.entries(n.backs))r.visible=e.back===s;const i=n.backs.jetpack;i&&(e.hat==="astro"?i.position.set(0,.52,.38):i.position.set(0,.78,.38))}const Qc=n=>{const e=Math.max(0,n);return Math.min(1,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14))},el=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055;function bM(n){const e=new hn(30,n,.1,30);return e.position.set(.35,1.35,-4.95),e.lookAt(0,.98,0),e.updateMatrixWorld(!0),e.updateProjectionMatrix(),e}function TM(n,e){const t={};if(!n||!Array.isArray(e)||e.length===0)return t;const i=256,s=320,r=new tp,o=.14,a=bM(i/s),c=new lp(16777215,2568781,1.5),l=new la(16774374,2.9);l.position.set(2.6,4.4,-4.6);const u=new la(9427199,1.2);u.position.set(-3.6,2,-2.4);const f=new la(16765286,1.7);f.position.set(-1.4,3.2,4.2),r.add(c,l,u,f);const d=gp(16777215,!1);d.shadow.visible=!1,d.dashRing&&(d.dashRing.visible=!1),d.stars.visible=!1,d.group.position.set(0,0,0),d.group.rotation.y=o,r.add(d.group);let m=null;const _=new Uint8Array(i*s*4),x=document.createElement("canvas");x.width=i,x.height=s;const g=x.getContext("2d"),p=g?g.createImageData(i,s):null,y=n.getRenderTarget(),E=n.getClearColor(new ae),M=n.getClearAlpha();try{m=new Bn(i,s,{minFilter:kn,magFilter:kn,format:Fn,type:ii,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1,samples:n.capabilities&&n.capabilities.isWebGL2?4:0}),n.setClearColor(0,0);for(const R of e)if(Ka(d,R),d.upper.position.set(0,0,0),d.upper.rotation.set(0,0,0),d.upper.scale.set(1,1,1),d.armL.rotation.set(0,0,-.16),d.armR.rotation.set(0,0,.16),d.legL.rotation.set(0,0,0),d.legR.rotation.set(0,0,0),d.eyes.rotation.x=0,d.hatGroup.rotation.y=0,d.hatGroup.position.y=1.34,d.group.position.set(0,0,0),d.group.rotation.set(0,o,0),n.setRenderTarget(m),n.clear(),n.render(r,a),n.readRenderTargetPixels(m,0,0,i,s,_),g&&p){const b=p.data;for(let C=0;C<s;C++){const P=(s-1-C)*i*4,h=C*i*4;for(let v=0;v<i;v++){const w=P+v*4,U=h+v*4,N=_[w+3];if(N===0){b[U]=b[U+1]=b[U+2]=b[U+3]=0;continue}b[U]=Math.round(el(Qc(_[w]/255*1.2))*255),b[U+1]=Math.round(el(Qc(_[w+1]/255*1.2))*255),b[U+2]=Math.round(el(Qc(_[w+2]/255*1.2))*255),b[U+3]=N}}g.putImageData(p,0,0),t[R.id]=x.toDataURL("image/png")}}catch{}finally{n.setRenderTarget(y),n.setClearColor(E,M),m&&m.dispose(),r.remove(d.group);for(const R of[d.skinMat,d.shirtMat,d.pantsMat,d.shoesMat,d.gloveMat,d.beltMat,d.shadowMat])R&&R.dispose()}return t}function vp(n,e,t=0){if(!n||!e)return;if(!n.emoteSprite){const a=document.createElement("canvas");a.width=320,a.height=160;const c=new pr(a);c.colorSpace=jt;const l=new Ia({map:c,transparent:!0,depthWrite:!1}),u=new Kl(l);u.scale.set(1.15,.575,1),u.renderOrder=25,u.visible=!1,n.group.add(u),n.emoteSprite=u,n.emoteCanvas=a,n.emoteTex=c}const i=n.emoteCanvas.getContext("2d"),s=320,r=160,o=44;i.clearRect(0,0,s,r),i.beginPath(),i.moveTo(10+o,10),i.lineTo(s-10-o,10),i.arcTo(s-10,10,s-10,10+o,o),i.lineTo(s-10,r-10-o),i.arcTo(s-10,r-10,s-10-o,r-10,o),i.lineTo(10+o,r-10),i.arcTo(10,r-10,10,r-10-o,o),i.lineTo(10,10+o),i.arcTo(10,10,10+o,10,o),i.closePath(),i.fillStyle="rgba(6, 14, 24, 0.88)",i.fill(),i.strokeStyle="#2ee6ff",i.lineWidth=6,i.stroke(),i.font="92px serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,s/2,r/2+4),n.emoteTex.needsUpdate=!0,n.emoteSprite.visible=!0,n.emoteSprite.material.opacity=1,n.emoteStart=t}function xp(n,e){const t=Math.max(.35,1-e*.11);n.shadow.scale.setScalar(t),n.shadowMat.opacity=.6*Math.max(.12,1-e*.13)}function EM(n,e="human"){const t=document.createElement("canvas");t.width=256,t.height=72;const i=t.getContext("2d");if(e==="bot"){i.font="700 42px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",i.textAlign="center",i.textBaseline="middle",i.lineWidth=9,i.strokeStyle="rgba(8, 12, 22, 0.9)",i.strokeText(n,128,38),i.fillStyle="#ffffff",i.fillText(n,128,38);const c=new pr(t);c.colorSpace=jt;const l=new Ia({map:c,transparent:!0,depthTest:!1}),u=new Kl(l);return u.scale.set(1.05,.28,1),u.renderOrder=20,u.position.y=1.9,u}const s=30;i.beginPath(),i.moveTo(10+s,8),i.lineTo(246-s,8),i.arcTo(246,8,246,8+s,s),i.lineTo(246,64-s),i.arcTo(246,64,246-s,64,s),i.lineTo(10+s,64),i.arcTo(10,64,10,64-s,s),i.lineTo(10,8+s),i.arcTo(10,8,10+s,8,s),i.closePath(),i.fillStyle="rgba(4, 12, 20, 0.78)",i.fill(),i.strokeStyle="rgba(46, 230, 255, 0.9)",i.lineWidth=4,i.stroke(),i.fillStyle="#dffbff",i.font="700 40px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",i.textAlign="center",i.textBaseline="middle",i.fillText(String(n||""),128,38);const r=new pr(t);r.colorSpace=jt;const o=new Ia({map:r,transparent:!0,depthTest:!1}),a=new Kl(o);return a.scale.set(1.5,.42,1),a.renderOrder=20,a.position.y=1.95,a}function Wr(n,e=1.6){return new Rt({color:new ae(n).multiplyScalar(e)})}function bn(n,e,t,i,s,r,o){const a=new Pe(new pt(n,e,t),o);return a.position.set(i,s,r),a}function CM(n){const e=new Je;n.add(e);const t=new Pe(new Ut(240,24,14),new on({side:pn,depthWrite:!1,uniforms:{top:{value:new ae(460052)},mid:{value:new ae(854050)},bot:{value:new ae(1313323)}},vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying vec3 vPos;
        uniform vec3 top;
        uniform vec3 mid;
        uniform vec3 bot;
        void main() {
          float h = normalize(vPos).y;
          vec3 c = h > 0.22
            ? mix(mid, top, smoothstep(0.22, 0.72, h))
            : mix(bot, mid, smoothstep(-0.28, 0.22, h));
          gl_FragColor = vec4(c, 1.0);
        }`}));e.add(t);const i=new Je,s=new Ut(1,10,8),r=new Pt({color:16777215,roughness:1,flatShading:!0,emissive:12440575,emissiveIntensity:.6});for(let j=0;j<0;j++){const fe=new Je,Se=3+j%3;for(let gt=0;gt<Se;gt++){const Qt=new Pe(s,r);Qt.position.set(gt*1.5-Se*.7,gt%2*.3,(gt%3-1)*.5),Qt.scale.set(2.1-gt*.25,.75,1.25),fe.add(Qt)}const Ve=j/10*Math.PI*2+j*.37,et=62+j%4*9;fe.position.set(Math.cos(Ve)*et,17+j%5*3.2,Math.sin(Ve)*et),fe.scale.setScalar(1.6+j%3*.5),i.add(fe)}e.add(i);const o=xt.halfW,a=xt.halfL,c=new Pe(new pt(o*2,xt.thickness,a*2),new Pt({color:859441,roughness:.82,metalness:.22}));c.position.y=-.6-xt.thickness/2,c.receiveShadow=!0,e.add(c);const l=5,u=8,f=o*2/l,d=a*2/u,m=-.054,_=new pt(f-.07,.12,d-.07),x=[];for(let j=0;j<u;j++)for(let fe=0;fe<l;fe++){const Se=-o+fe*f,Ve=-a+j*d,et=new Pt({color:859441,roughness:.55,metalness:.28,emissive:0,emissiveIntensity:0}),gt=new Pe(_,et);gt.position.set(Se+f/2,m,Ve+d/2),gt.receiveShadow=!0,e.add(gt),x.push({x1:Se,x2:Se+f,z1:Ve,z2:Ve+d,cx:Se+f/2,cz:Ve+d/2,state:"solid",timer:0,mesh:gt,mat:et,baseY:m,tiltDir:(j+fe)%2===0?1:-1})}function g(j,fe){if(j<-o||j>o||fe<-a||fe>a)return null;const Se=Math.max(0,Math.min(l-1,Math.floor((j+o)/f))),Ve=Math.max(0,Math.min(u-1,Math.floor((fe+a)/d)));return x[Ve*l+Se]}function p(){for(const j of x)j.state="solid",j.timer=0,j.mesh.visible=!0,j.mesh.position.y=j.baseY,j.mesh.rotation.set(0,0,0),j.mat.emissive.setHex(0),j.mat.emissiveIntensity=0}const y=[],E=2;for(let j=-o;j<=o;j+=E)y.push(j,.02,-a,j,.02,a);for(let j=-a;j<=a;j+=E)y.push(-o,.02,j,o,.02,j);const M=new Nt;M.setAttribute("position",new ft(y,3));const R=new Kr({color:10309341,transparent:!0,opacity:.78}),b=new ca(M,R);e.add(b);const C=[0,.03,-a,0,.03,a,-o,.03,0,o,.03,0],P=new Nt;P.setAttribute("position",new ft(C,3));const h=new ca(P,new Kr({color:new ae(qS.edgeAccent).multiplyScalar(1.4),transparent:!0,opacity:.55}));e.add(h);const v=Wr(16723311,1.7),w=Wr(5439309,1.8),U=.055;e.add(bn(o*2+.26,.11,.24,0,U,-a,v)),e.add(bn(o*2+.26,.11,.24,0,U,a,v)),e.add(bn(.24,.11,a*2+.26,-o,U,0,v)),e.add(bn(.24,.11,a*2+.26,o,U,0,v));const N=.2,H=U+.04;e.add(bn(o*2-N*2,.08,.16,0,H,-a+N,w)),e.add(bn(o*2-N*2,.08,.16,0,H,a-N,w)),e.add(bn(.16,.08,a*2-N*2,-o+N,H,0,w)),e.add(bn(.16,.08,a*2-N*2,o-N,H,0,w));const W=new Rt({color:new ae(1401732).multiplyScalar(1.2),transparent:!0,opacity:.85});e.add(bn(o*2,.14,.12,0,-xt.thickness+.05,-a,W)),e.add(bn(o*2,.14,.12,0,-xt.thickness+.05,a,W)),e.add(bn(.12,.14,a*2,-o,-xt.thickness+.05,0,W)),e.add(bn(.12,.14,a*2,o,-xt.thickness+.05,0,W));const z=new Rt({color:13893660,transparent:!0,opacity:.85,depthWrite:!1}),q=new Rt({color:new ae(16722474).multiplyScalar(.75),transparent:!0,opacity:.9,blending:yi,depthWrite:!1}),B=[.45,1.15],ne=.05,re=j=>j+.2,me=new Ut(.24,14,12);function Ue(j,fe,Se,Ve,et,gt){const Qt=new Pe(new pt(j,fe,Se),z);Qt.position.set(Ve,et,gt),e.add(Qt);const Kt=new Pe(new pt(j>Se?j*.995:.018,.016,Se>j?Se*.995:.018),q);Kt.position.set(Ve,et,gt),e.add(Kt)}for(const j of[-1,1])for(const fe of B){Ue(.06,ne,re(a*2),j*o,fe,0);for(const Se of[-1,1]){const Ve=new Pe(me,q);Ve.position.set(j*o,fe,Se*a),e.add(Ve)}}const Be=new Rt({color:new ae(10476799).multiplyScalar(1.35),transparent:!0,opacity:.35,blending:yi,depthWrite:!1,fog:!1});for(const j of[-1,1])for(const fe of[-1,1]){const Se=fe<0?v:w,Ve=j*(o+.34),et=fe*(a+.34),gt=6.6;e.add(bn(.26,gt,.26,Ve,-gt/2-.08,et,Se));const Qt=new Pe(new pt(.52,.52,.52),Se);Qt.position.set(Ve,.14,et),e.add(Qt);const Kt=new Pe(new pt(.1,3.6,.1),Be);Kt.position.set(Ve,2.2,et),e.add(Kt)}const J=[],ie=120;for(let j=-ie;j<=ie;j+=8)J.push(j,-18,-ie,j,-18,ie);for(let j=-ie;j<=ie;j+=8)J.push(-ie,-18,j,ie,-18,j);const ce=new Nt;ce.setAttribute("position",new ft(J,3));const oe=new ca(ce,new Kr({color:1194581,transparent:!0,opacity:.3}));e.add(oe);const de=900,be=new Float32Array(de*3);for(let j=0;j<de;j++){const fe=70+Math.random()*130,Se=Math.random()*Math.PI*2,Ve=Math.acos(2*Math.random()-1);be[j*3]=Math.sin(Ve)*Math.cos(Se)*fe,be[j*3+1]=Math.cos(Ve)*fe*.7+10,be[j*3+2]=Math.sin(Ve)*Math.sin(Se)*fe}const Te=new Nt;Te.setAttribute("position",new wn(be,3));const at=new Ag(Te,new ip({color:10476799,size:.62,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}));e.add(at);const Ze=new Je,ct=new pt(1,1,1),O=[5439309,3073791].map(j=>new Rt({color:new ae(j).multiplyScalar(1.5),transparent:!0,opacity:.5,blending:yi,depthWrite:!1,fog:!1})),Wt=[];for(let j=0;j<6;j++){const fe=new Pe(ct,O[j%2]);fe.scale.set(90+j%3*25,.16,.16),fe.position.set((j%3-1)*12,15+j*2,-38-j*4),fe.rotation.z=(j%2===0?1:-1)*(.42+j%3*.12),fe.rotation.y=(j%3-1)*.22,fe.userData.baseZ=fe.rotation.z,fe.userData.phase=j*1.37,fe.renderOrder=1,Wt.push(fe),Ze.add(fe)}e.add(Ze);function Xe(j){for(const fe of Wt)fe.rotation.z=fe.userData.baseZ+Math.sin(j*.45+fe.userData.phase)*.07}const Qe=[Wr(3073791,1.2),Wr(16723311,1.1),Wr(8018943,1.15)];for(let j=0;j<16;j++){const fe=j/16*Math.PI*2+Math.random()*.18,Se=48+Math.random()*44,Ve=3+Math.random()*6,et=8+Math.random()*28,gt=3+Math.random()*6,Qt=Math.cos(fe)*Se,Kt=Math.sin(fe)*Se,ws=new Pe(new pt(Ve,et,gt),new Pt({color:396054,roughness:.9,metalness:.2}));ws.position.set(Qt,et/2-12,Kt),e.add(ws);const Rr=Qe[j%Qe.length],Pr=new Pe(new pt(Ve*1.02,.18,gt*1.02),Rr);if(Pr.position.set(Qt,et-12,Kt),e.add(Pr),j%3===0){const ji=new Pe(new pt(.12,et*.7,.12),Rr);ji.position.set(Qt+Ve/2,et*.4-12,Kt+gt/2),e.add(ji)}}const Ie=new Rt({color:3073791,transparent:!0,opacity:.55,side:Nn,depthWrite:!1}),dt=new Rt({color:new ae(16765286).multiplyScalar(1.25),transparent:!0,opacity:.85,side:Nn,depthWrite:!1}),Oe=new Rt({color:3073791,transparent:!0,opacity:.1,depthWrite:!1}),A=new Je,S=new Pt({color:859441,roughness:.55,metalness:.35}),V=new Pe(new Gt(1.55,1.7,.22,40),S);V.position.y=.11,V.receiveShadow=!0;const Z=new Pe(new Gt(1.15,1.3,.22,40),S);Z.position.y=.33,Z.receiveShadow=!0,A.add(V,Z);const te=new Pe(new qa(1.15,48),Oe);te.rotation.x=-Math.PI/2,te.position.y=.445,te.renderOrder=2;const Q=new Pe(new Zt(1.53,.035,8,56),Ie);Q.rotation.x=Math.PI/2,Q.position.y=.22,Q.renderOrder=3;const Le=new Pe(new Zt(1.13,.035,8,48),dt);Le.rotation.x=Math.PI/2,Le.position.y=.44,Le.renderOrder=3,A.add(te,Q,Le);const pe=new Yg(16777215,70,30,.55,.7,1.8);pe.position.set(2.5,6.5,5),pe.target.position.set(0,1,0),A.add(pe),A.add(pe.target),A.visible=!1,e.add(A);const Ee=new Pt({color:1452367,roughness:.85,metalness:.15}),it=[];for(const j of[-1,1])for(let fe=0;fe<3;fe++){const Se=.9+fe*1.15,Ve=j*(o+11+fe*2.6),et=new Pe(new pt(2.3,Se+5,a*1.72),Ee);et.position.set(Ve,Se-(Se+5)/2,0),e.add(et);for(let gt=0;gt<26;gt++)it.push({x:Ve,y:Se+.26,z:-a*.8+gt*(a*1.6/25),phase:(gt*1.37+fe*2.1)%(Math.PI*2),speed:4.5+(gt*7+fe*3)%5*.5,scale:.85+(gt+fe)%3*.15})}for(let j=0;j<3;j++){const fe=.9+j*1.15,Se=-(a+11+j*2.6),Ve=new Pe(new pt(o*1.72,fe+5,2.3),Ee);Ve.position.set(0,fe-(fe+5)/2,Se),e.add(Ve);for(let et=0;et<20;et++)it.push({x:-o*.8+et*(o*1.6/19),y:fe+.26,z:Se,phase:(et*1.91+j*1.3)%(Math.PI*2),speed:4.5+(et*5+j*2)%5*.5,scale:.85+(et+j)%3*.15})}const le=new hs(.16,.22,3,8),Ce=new Pt({roughness:.7,metalness:.05}),Ne=new Tg(le,Ce,it.length),We=[16735650,16765286,3073791,5439309,16747069,11820799,16777215,16723311].map(j=>new ae(j)),ve=new It;it.forEach((j,fe)=>{ve.position.set(j.x,j.y,j.z),ve.rotation.set(0,0,0),ve.scale.setScalar(j.scale),ve.updateMatrix(),Ne.setMatrixAt(fe,ve.matrix),Ne.setColorAt(fe,We[fe%We.length])}),Ne.instanceMatrix.needsUpdate=!0,Ne.instanceColor&&(Ne.instanceColor.needsUpdate=!0),e.add(Ne);function ot(j){for(let fe=0;fe<it.length;fe++){const Se=it[fe];ve.position.set(Se.x,Se.y+Math.abs(Math.sin(j*Se.speed+Se.phase))*.17,Se.z),ve.rotation.set(0,Math.sin(j*2.4+Se.phase)*.18,0),ve.scale.setScalar(Se.scale),ve.updateMatrix(),Ne.setMatrixAt(fe,ve.matrix)}Ne.instanceMatrix.needsUpdate=!0}const Ke=new Pt({color:2767452,roughness:.6,metalness:.4}),Mt=new Rt({color:new ae(16777215).multiplyScalar(1.8)}),k=new Gt(.12,.18,7.5,8),xe=new pt(1.7,.65,.28),K=new pt(1.45,.45,.08);for(const j of[-1,1])for(const fe of[-1,1]){const Se=new Pe(k,Ke);Se.position.set(j*(o+11),3.2,fe*(a+11)),e.add(Se);const Ve=new Je;Ve.position.set(j*(o+11),7.2,fe*(a+11)),Ve.add(new Pe(xe,Ke));const et=new Pe(K,Mt);et.position.z=.18,Ve.add(et),Ve.lookAt(0,1.2,0),e.add(Ve)}const ee=new lp(10475775,2767470,1.55);n.add(ee);const ue=new la(16769971,2.7);ue.position.set(11,26,14),ue.castShadow=!0,ue.shadow.mapSize.set(1024,1024),ue.shadow.camera.left=-26,ue.shadow.camera.right=26,ue.shadow.camera.top=34,ue.shadow.camera.bottom=-34,ue.shadow.camera.near=1,ue.shadow.camera.far=90,ue.shadow.bias=-4e-4,ue.shadow.normalBias=.02,ue.shadow.radius=2,ue.target.position.set(0,0,0),n.add(ue.target),n.add(ue);const ye=new pd(16723311,120,60,2);ye.position.set(-16,7,-15),n.add(ye);const qe=new pd(3073791,120,60,2);return qe.position.set(17,7,12),n.add(qe),{group:e,platform:c,hemi:ee,dir:ue,pink:ye,cyan:qe,gridMat:R,fenceMat:z,fenceCoreMat:q,podium:A,podiumMats:[Ie,dt,Oe],tiles:x,tileAt:g,resetTiles:p,clouds:i,updateCrowd:ot,skyLasers:Ze,updateSkyLasers:Xe}}const Xd={low:{speedMult:1},gap:{speedMult:1},breakable:{speedMult:.95},highhole:{speedMult:.95},laser:{speedMult:1.05},double:{speedMult:.92},gauntlet:{speedMult:.9},glassgate:{speedMult:.9},spikes:{speedMult:.95},hazardgate:{speedMult:.92},trampoline:{speedMult:.92},slalom:{speedMult:.96},sliding:{speedMult:.94},sweeper:{speedMult:1},stairs:{speedMult:.9},floatingSpike:{speedMult:.92},maze:{speedMult:.9},mix:{speedMult:.94},skybridge:{speedMult:.92},tunnel:{speedMult:.9},lasergrid:{speedMult:1}};function De(n,e,t,i,s,r={}){return{x:(n+e)/2,y:(t+i)/2,z:r.z||0,w:Math.abs(e-n),h:Math.abs(i-t),d:s,breakable:!!r.breakable,hazard:!!r.hazard,laser:!!r.laser,bounce:r.bounce===!0,moveX:r.moveX||0,moveSpeed:r.moveSpeed||0,movePhase:r.movePhase||0,moveY:r.moveY||0,kind:r.kind||(r.hazard?"hazard":"solid")}}function Ua(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const qd=new Set(["gauntlet","maze","tunnel"]);function Ja(n,e=Math.random,t=null){const i=[],s=(c,l)=>{for(let u=0;u<l;u++)i.push(c)};s("low",4),s("gap",4),s("breakable",3),n>=2&&(s("highhole",2),s("spikes",3),s("stairs",2)),n>=3&&(s("laser",3),s("glassgate",2),s("trampoline",2),s("skybridge",2)),n>=4&&(s("double",3),s("hazardgate",3),s("sliding",3),s("floatingSpike",2),s("tunnel",2)),n>=5&&(s("mix",2),s("slalom",2),s("maze",2),s("lasergrid",2)),n>=6&&s("sweeper",2),n>=7&&s("gauntlet",2);const r=c=>c===t||qd.has(c)&&qd.has(t),o=()=>i[Math.floor(e()*i.length)];let a=o();for(let c=0;c<8&&r(a);c++)a=o();if(r(a)){const c=i.find(l=>!r(l));c&&(a=c)}return a}function ro(n,e,t=Math.random){const i=xt.halfW,s=[],r=(Xd[n]||Xd.low).speedMult;switch(n){case"low":{const o=Math.min(1.1,.85+Math.max(0,e-3)*.02);s.push(De(-i,i,0,o,1.7,{kind:"low"}));break}case"gap":{const o=Math.max(2.35,3.3-Math.max(0,e-1)*.055),l=[...e>=6?[-i*.56,i*.56]:[(t()*2-1)*(i-o/2-1.2)]].sort((f,d)=>f-d),u=[-i];for(const f of l)u.push(f-o/2,f+o/2);u.push(i);for(let f=0;f<u.length;f+=2){const d=u[f],m=u[f+1];m-d>.06&&s.push(De(d,m,0,2.65,1.55,{kind:"tall"}))}break}case"breakable":{const a=i*2/5;for(let c=0;c<5;c++){const l=-i+c*a+.02,u=l+a-.04;s.push(De(l,u,0,1.9,1.9,{breakable:!0,kind:"break"}))}break}case"highhole":{s.push(De(-i,i,0,1,1.25,{kind:"holeBottom"})),s.push(De(-i,i,2.65,3.55,1.15,{kind:"holeTop"})),s.push(De(-i,i,0,1.05,1.5,{z:-3.3,kind:"low"}));break}case"laser":{s.push({x:0,y:.52,z:0,w:i*2,h:.2,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laser"}),e>=6&&s.push({x:0,y:1.5,z:-3.4,w:i*2,h:.18,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laserHigh"});break}case"double":{s.push(De(-i,i,0,.85,1.35,{kind:"low"})),s.push(De(-i,i,0,1.08,1.35,{z:-2.7,kind:"low"}));break}case"gauntlet":{const o=Math.max(2.5,3.2-Math.max(0,e-7)*.05),a=(t()*2-1)*(i-o/2-1.4),c=[-i,a-o/2,a+o/2,i];for(let l=0;l<c.length;l+=2){const u=c[l],f=c[l+1];f-u>.06&&s.push(De(u,f,0,2.65,1.5,{kind:"tall"}))}s.push(De(-i,i,0,1,1.5,{z:-3.6,kind:"low"}));break}case"glassgate":{const a=Math.max(3.2,4.9-e*.07)/2;s.push(De(-i,-a,0,2.65,1.5,{kind:"tall"})),s.push(De(-a,a,0,2.5,1.45,{breakable:!0,kind:"break"})),s.push(De(a,i,0,2.65,1.5,{kind:"tall"}));break}case"spikes":{const o=e>=6?4:3,a=i*2/(o+1);for(let c=0;c<o;c++){const l=-i+a*(c+1)+(t()*2-1)*.35,u=Math.min(2.4,a*.58);s.push(De(l-u/2,l+u/2,0,1.02,1.15,{z:3.2,hazard:!0,kind:"hazard"}))}s.push(De(-i,i,0,.92,1.35,{kind:"low"}));break}case"hazardgate":{const o=Math.max(4,5-e*.035),a=(t()*2-1)*(i-o/2-1.2),c=[-i,a-o/2,a+o/2,i];for(let d=0;d<c.length;d+=2){const m=c[d],_=c[d+1];_-m>.06&&s.push(De(m,_,0,2.65,1.5,{kind:"tall"}))}const l=t()<.5?-1:1,u=o*.44,f=a+l*(o/2-u/2);s.push(De(f-u/2,f+u/2,0,2.6,1.42,{hazard:!0,kind:"hazard"}));break}case"trampoline":{s.push(De(-i,i,0,.35,1.6,{bounce:!0,kind:"bounce"})),s.push(De(-i,i,0,2.35,1.5,{z:-3.2,kind:"tall"}));break}case"slalom":{s.push(De(-i,.4,0,2.65,1.45,{z:1.8,kind:"tall"})),s.push(De(-.4,i,0,2.65,1.45,{z:-2.2,kind:"tall"}));break}case"sliding":{const a=Math.max(3.6,4.8-Math.max(0,e-4)*.05)/2;s.push(De(-i,-a,0,2.65,1.5,{kind:"tall"})),s.push(De(a,i,0,2.65,1.5,{kind:"tall"}));const l={z:2.2,moveX:4.5,moveSpeed:2.2,movePhase:t()*Math.PI*2};t()<.5?s.push(De(-1,1,0,2.35,1.35,{...l,kind:"tall"})):s.push(De(-1,1,0,1.02,1.15,{...l,hazard:!0,kind:"hazard"}));break}case"sweeper":{s.push(De(-i,i,1.1,1.3,.45,{laser:!0,moveY:.75,moveSpeed:2.6,kind:"laser"}));break}case"stairs":{for(let c=0;c<3;c++){const l=c+1;s.push(De(-i,i,0,l,1.3,{z:2.2-c*1.3,kind:"tall"}))}break}case"floatingSpike":{const o=Math.max(4.4,5.6-e*.06),a=(t()*2-1)*(i-o/2-1.2),c=[-i,a-o/2,a+o/2,i];for(let u=0;u<c.length;u+=2){const f=c[u],d=c[u+1];d-f>.06&&s.push(De(f,d,0,2.65,1.5,{kind:"tall"}))}const l=o*.46;s.push(De(a-l/2,a+l/2,1.25,2.65,1.3,{hazard:!0,kind:"hazard"}));break}case"maze":{const o=Math.max(3.6,4.4-Math.max(0,e-5)*.05),c=2.6*(t()<.5?1:-1),l=c-o/2,u=c+o/2,f=-u,d=-l;s.push(De(-i,l,0,2.65,1.45,{z:2.6,kind:"tall"})),s.push(De(u,i,0,2.65,1.45,{z:2.6,kind:"tall"})),s.push(De(-i,f,0,2.65,1.45,{z:-2.6,kind:"tall"})),s.push(De(d,i,0,2.65,1.45,{z:-2.6,kind:"tall"}));const m=2.2;for(let _=-1;_<=1;_++)s.push(De(_*m-m/2+.02,_*m+m/2-.02,0,2.62,.8,{breakable:!0,kind:"break"}));break}case"mix":{const o=[-6.6,-2.2,2.2,6.6],a=Math.floor(t()*o.length);o.forEach((c,l)=>{l!==a&&s.push(De(c-1.05,c+1.05,0,1.04,1.15,{z:3.2,hazard:!0,kind:"hazard"}))}),s.push(De(-i,i,0,.9,1.35,{kind:"low"}));break}case"skybridge":{s.push(De(-1.7,1.7,0,.8,1.4,{z:3.4,kind:"low"})),s.push(De(-1.7,1.7,0,1.45,1.4,{z:2.1,kind:"low"})),s.push(De(-1.7,1.7,0,1.95,1.4,{z:.8,kind:"low"})),s.push(De(-1.7,1.7,1.95,2.35,9.5,{z:-1.6,kind:"low"})),s.push(De(-i,-1.7,0,2.65,9.5,{z:-1.6,kind:"tall"})),s.push(De(1.7,i,0,2.65,9.5,{z:-1.6,kind:"tall"})),s.push(De(-i,-1.7,0,.85,2.6,{z:4.4,hazard:!0,kind:"hazard"})),s.push(De(1.7,i,0,.85,2.6,{z:4.4,hazard:!0,kind:"hazard"}));break}case"tunnel":{s.push(De(-i,-3.2,0,2.65,1.5,{z:1.4,kind:"tall"})),s.push(De(-3.2,-1.4,0,2.2,1.5,{z:1.4,breakable:!0,kind:"break"})),s.push(De(-1.4,1.4,0,2.65,1.5,{z:1.4,kind:"tall"})),s.push(De(1.4,3.2,0,2.2,1.5,{z:1.4,breakable:!0,kind:"break"})),s.push(De(3.2,i,0,2.65,1.5,{z:1.4,kind:"tall"})),s.push(De(-i,-1.6,0,2.65,1.5,{z:-1.4,kind:"tall"})),s.push(De(-1.6,.2,0,2.2,1.5,{z:-1.4,breakable:!0,kind:"break"})),s.push(De(.2,3.4,0,2.65,1.5,{z:-1.4,kind:"tall"})),s.push(De(3.4,5.2,0,2.2,1.5,{z:-1.4,breakable:!0,kind:"break"})),s.push(De(5.2,i,0,2.65,1.5,{z:-1.4,kind:"tall"})),s.push(De(-3.2,-1.4,0,.85,1.3,{z:0,hazard:!0,kind:"hazard"})),s.push(De(1.4,3.2,0,.85,1.3,{z:0,hazard:!0,kind:"hazard"}));break}case"lasergrid":{s.push({x:0,y:.52,z:1.8,w:i*2,h:.2,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laser"}),s.push(De(-i,-3.5,0,2.65,1.2,{kind:"tall"})),s.push(De(-3.5,3.5,0,2.3,1.2,{breakable:!0,kind:"break"})),s.push(De(3.5,i,0,2.65,1.2,{kind:"tall"})),s.push({x:0,y:1.65,z:-1.8,w:i*2,h:.2,d:.45,laser:!0,breakable:!1,hazard:!1,kind:"laserHigh"});break}default:{s.push(De(-i,i,0,.85,1.7,{kind:"low"}));break}}return{name:n,boxes:s,speedMult:r}}const fa=tt.player.height,$d=fa+.1,Yd=Ei.botBrain,Di=["jump","dash","dodgeX","stayLow"],mi=1,tl=.15,nl=3.5,wM=.25,AM=.08,RM=.14,PM=1.5,IM=["low","gap","breakable","spikes","laser","hazardgate","sliding","sweeper","gauntlet","highhole","double","glassgate","trampoline","slalom","stairs","floatingSpike","maze","mix","solid"];function LM({walls:n,bots:e,onBrainChange:t=()=>{}}){function i(){const b={};for(const C of Di)b[C]=mi;return b}function s(){const b={};for(const C of IM)b[C]=i();return{generation:0,successCount:0,weights:b}}function r(){try{const b=localStorage.getItem(Yd);if(b){const C=JSON.parse(b);if(C&&typeof C=="object"){const P=s();if(Number.isFinite(C.generation)&&(P.generation=C.generation),Number.isFinite(C.successCount)&&(P.successCount=C.successCount),C.weights&&typeof C.weights=="object")for(const[h,v]of Object.entries(C.weights)){if(!v||typeof v!="object")continue;const w=i();for(const U of Di)Number.isFinite(v[U])&&(w[U]=Math.max(tl,Math.min(nl,v[U])));P.weights[h]=w}return P}}}catch{}return s()}let o=r();function a(b){if(!o.weights[b]){const P={};for(const h of Di)P[h]=mi;o.weights[b]=P}const C=o.weights[b];for(const P of Di)typeof C[P]!="number"&&(C[P]=mi);return C}function c(b,C){const P=a(b);return typeof P[C]=="number"?P[C]:mi}function l(b,C,P){const h=a(b);h[C]=Math.max(tl,Math.min(nl,P))}function u(b,C){const P=a(b);for(const h of Di){const v=typeof P[h]=="number"?P[h]:mi;h===C?P[h]=Math.max(tl,v-wM):P[h]=Math.min(nl,v+AM)}o.generation++,g()}function f(b,C){l(b,C,c(b,C)+RM),o.successCount++,g()}function d(b,C,P=Di){const h=P.filter(W=>Di.includes(W)),v=h.length?h:Di,w=a(C),U=Math.max(0,Math.min(1,Number(b.skill)||0));if(Math.random()<U){let W=-1/0;for(const q of v){const B=typeof w[q]=="number"?w[q]:mi;B>W&&(W=B)}const z=v.filter(q=>(typeof w[q]=="number"?w[q]:mi)===W);return z[Math.floor(Math.random()*z.length)]}let N=0;for(const W of v)N+=typeof w[W]=="number"?w[W]:mi;if(N<=0)return v[0];let H=Math.random()*N;for(const W of v)if(H-=typeof w[W]=="number"?w[W]:mi,H<0)return W;return v[v.length-1]}function m(b,C=null){const P=b?b.lastDecision:null;return!P||C!=null&&P.wallId!=null&&P.wallId!==C?!1:(u(P.kind||"solid",P.action||"stayLow"),b.lastDecision=null,!0)}function _(b){if(!b||b.isPlayer)return;const C=b.lastDecision;if(!C||C.wallId==null)return;const P=C.wallRef;!P||!P.group||!P.group.parent||P.group.position.z>b.pos.z+PM&&(f(C.kind||"solid",C.action||"stayLow"),b.lastDecision=null)}let x=null;function g(){x&&clearTimeout(x),x=setTimeout(p,2e3)}function p(){x=null;try{localStorage.setItem(Yd,JSON.stringify(o))}catch{}}function y(){o=s();for(const b of e)b.lastDecision=null;p(),t()}function E(b,C,P,h){let v=b,w=1/0;for(let U=-xt.halfW+.75;U<=xt.halfW-.75;U+=.55){let N=!1;for(const W of n){const z=W.group.position.z;if(!(z>C+2.5||z<C-8)){for(const q of W.boxes){if(q.broken||q.laser)continue;if(q.hazard){if(q.y+q.h/2>.5&&Math.abs(U-q.x)<q.w/2+P+.1){N=!0;break}continue}if(q.breakable){if(!(h.dashSkill>=.34&&!(W.speed>18&&h.dashSkill<.62))){N=!0;break}continue}if(!(q.bounce||q.y+q.h/2<1.1)&&Math.abs(U-q.x)<q.w/2+P+.12){N=!0;break}}if(N)break}}if(N)continue;const H=Math.abs(U-b)+Math.abs(U-h.preferredX)*.22;H<w&&(w=H,v=U)}return Math.random()>h.skill&&(v+=(Math.random()*2-1)*1.6,v=Math.max(-xt.halfW+.75,Math.min(xt.halfW-.75,v))),v}function M(b,C){C.mx=0,C.mz=0,C.jump=!1,C.dash=!1,C.dx=0,C.dz=-1;const P=b.pos.x,h=b.pos.z,v=tt.bot.radius+.1;let w=null,U=1/0;for(const B of n){const ne=B.group.position.z;if(!(ne>h+2.5||ne<h-12))for(const re of B.boxes){if(re.broken||Math.abs(P-re.x)>re.w/2+v+.5)continue;const me=ne+re.z,Ue=h-(me+re.d/2);Ue<-2||Ue>9||Ue<U&&(U=Ue,w={b:re,bz:me,wall:B})}}let N=P;w&&(w.b.bounce?N=Math.max(-xt.halfW+.75,Math.min(xt.halfW-.75,w.b.x)):N=E(P,h,v,b));let H="stayLow";if(w){const B=w.b,ne=B.y+B.h/2,re=B.laser?B.y-B.h/2:1/0,me=[];!B.bounce&&b.grounded&&(ne<=$d||B.laser&&re<=fa||B.kind==="holeBottom")&&me.push("jump"),b.dashCd<=0&&(B.breakable||B.kind==="holeBottom"&&!b.grounded)&&me.push("dash"),Math.abs(N-P)>.35&&me.push("dodgeX"),(B.laser&&re>fa||me.length===0)&&me.push("stayLow");const Ue=w.wall.name||B.kind||"solid";H=d(b,Ue,me),b.lastDecision={kind:Ue,action:H,wallId:w.wall.id,wallRef:w.wall}}const W=1.5+b.index%5*1.5;if(!w||U>4.5?h>W+1?C.mz=-1:h<W-2.5&&(C.mz=.6):h>xt.halfL-4?C.mz=-1:C.mz=0,C.mx=Math.max(-1,Math.min(1,(N-P)*1.8)),!w)return;const z=w.b;if(z.laser){if(z.y-z.h/2>fa)return;U<2.5&&U>-.5&&b.grounded&&H==="jump"&&(C.jump=!0);return}if(z.kind==="holeBottom"){U<3.9&&U>1.2&&b.grounded&&H==="jump"?C.jump=!0:!b.grounded&&b.dashCd<=0&&U<1.1&&H==="dash"&&(C.dash=!0,C.dx=0,C.dz=-1);return}if(z.breakable){U<2.9&&U>-.1&&b.dashCd<=0&&H==="dash"&&(C.dash=!0,C.dx=0,C.dz=-1);return}if(z.hazard){if(z.y+z.h/2<=$d){const ne=.11*w.wall.speed+1,re=b.jumpError*(Math.random()*2-1);U<ne+re&&U>-.15&&b.grounded&&H==="jump"&&(C.jump=!0)}return}if(z.bounce)return;if(z.y+z.h/2<=1.2){const B=2.5+b.jumpError*(Math.random()*2-1);U<B&&U>-.4&&b.grounded&&H==="jump"&&(C.jump=!0)}}function R(b,C){return b.aiTimer-=C,b.aiTimer<=0&&(b.aiTimer=b.reaction*(.75+Math.random()*.55),M(b,b.dec)),_(b),b.dec}return{getBrain(){return o},saveBotBrain:p,resetBotBrain:y,penalizeLastDecision:m,reinforcePassedWalls:_,findSafeX:E,decideBot:M,botIntent:R}}const jd=1374496523;function DM({walls:n,characters:e,player:t,fx:i,audio:s,state:r,net:o,netBroadcast:a,netSendToHost:c,netFlags:l,eliminate:u,penalizeLastDecision:f,showToast:d,triggerImpact:m}){const _=new I;let x=Ua(jd);function g(h=jd){x=Ua(h>>>0)}function p(h){h.runSpeed=Math.hypot(h.vel.x,h.vel.z),h.runSpeed>.45&&(h.facing=Math.atan2(-h.vel.x,-h.vel.z))}function y(h){if(!h.alive||h.dashTime>0||h.stun>0||!(h.grounded||h.coyote>0))return!1;const v=h.isPlayer?tt.player:tt.bot;return h.vel.y=v.jump,h.grounded=!1,h.coyote=0,h.jumpBuffer=0,h.isPlayer?(s.jump(),i.dust(h.pos,8,14220287),i.burst(h.pos,10483967,6,{speed:2.2,up:1.5,grav:-5,drag:2.6,life:.4,size:.08,glow:!0})):Math.abs(h.pos.z-t.pos.z)<24&&i.dust(h.pos,2,h.color),!0}function E(h,v,w){if(!h.alive||h.dashCd>0||!h.grounded&&h.dashUsed||h.stun>0)return!1;let U=Math.hypot(v,w);U<1e-4&&(v=0,w=-1,U=1),v/=U,w/=U;const N=!h.grounded;return h.vel.x=v*tt.dash.speed,h.vel.z=w*tt.dash.speed,h.vel.y=0,h.dashTime=tt.dash.time,h.dashCd=tt.dash.cooldown,h.trailTimer=0,N&&(h.dashUsed=!0),h.grounded=!1,h.isPlayer&&(s.dash(),i.dust(h.pos,9),r.shake=Math.max(r.shake,.2),r.fovKick=Math.max(r.fovKick,3.4)),!0}function M(h,v,w){if(h.hazardCd>0)return;h.isPlayer||f(h,v.id),h.hazardCd=tt.hazard.cooldown,h.stun=tt.hazard.stun,h.dashTime=0,h.grounded=!1,h.dashUsed=!1;const U=v.group.position.z+w.z,N=h.isPlayer?tt.player.radius:tt.bot.radius,H=U+w.d/2+N+.03;h.pos.z<H&&(h.pos.z=H),h.vel.z=Math.max(h.vel.z,v.speed+tt.hazard.knockZ),h.vel.y=Math.max(h.vel.y,tt.hazard.knockY),h.vel.x+=(x()*2-1)*2.2;const W=_.set(h.pos.x,h.pos.y+.55,h.pos.z);i.burst(W,16724805,16,{speed:7,up:6,life:.5,size:.14,glow:!0}),i.burst(W,16773312,8,{speed:4,up:5,life:.3,size:.09,glow:!0}),h.isPlayer&&(s.spike(),r.shake=Math.max(r.shake,.55),r.fovKick=Math.max(r.fovKick,4.2),m())}function R(h,v,w){if(v.broken)return;if(v.broken=!0,v.mesh&&(v.mesh.visible=!1),h.netSeq!=null&&!l.applyingRemoteBreak){const H=Number.isInteger(v.boxIndex)?v.boxIndex:h.boxes.indexOf(v),W={type:"break",wallSeq:h.netSeq,boxIndex:H};o.role==="host"?a(W):o.role==="client"&&c(W)}const U=_.set(v.x,v.y,h.group.position.z+v.z);i.shards(U,16761402,18),i.burst(U,16774084,8,{speed:9,up:8,life:.45,size:.07,vz:h.speed*.35,grav:-10,glow:!0});const N=t.alive?t.pos.distanceTo(U):20;w&&w.isPlayer?(r.breakCombo+=1,r.comboTimer=3.2,s.comboBreak(r.breakCombo),r.breakCombo>=2&&d(`COMBO ${r.breakCombo}X`),r.shake=Math.max(r.shake,.34),r.fovKick=Math.max(r.fovKick,2.4)):r.mode!=="menu"&&(s.breakBlock(Math.max(.18,1-N/45)),t.alive&&N<14&&(r.shake=Math.max(r.shake,.1)))}function b(h,v,w){if(!h.alive)return;const U=h.isPlayer?tt.player:tt.bot;h.prevY=h.pos.y;const N=h.pos.x,H=h.pos.z,W=h.dashReadyState;h.dashCd>0&&(h.dashCd=Math.max(0,h.dashCd-v));const z=h.dashCd<=0&&(h.grounded||!h.dashUsed);h.dashReadyState=z,z&&!W&&h.isPlayer&&s.dashReady(),h.hazardCd>0&&(h.hazardCd=Math.max(0,h.hazardCd-v)),h.bounceCd>0&&(h.bounceCd=Math.max(0,h.bounceCd-v)),h.jumpBuffer>0&&(h.jumpBuffer=Math.max(0,h.jumpBuffer-v)),h.bumpCd>0&&(h.bumpCd-=v);const q=h.stun>0;q&&(h.stun=Math.max(0,h.stun-v)),h.jumpBuffer>0&&h.stun<=0&&h.dashTime<=0&&(h.grounded||h.coyote>0)&&y(h),q||(w.jump&&y(h),w.dash&&E(h,w.dx,w.dz));let B=q?0:w.mx,ne=q?0:w.mz;const re=Math.hypot(B,ne);if(re>1e-4?(B/=re,ne/=re):(B=0,ne=0),h.dashTime>0){if(h.trailTimer-=v,h.trailTimer<=0){h.trailTimer=.026;const ce=Math.hypot(h.vel.x,h.vel.z);if(ce>1&&(h.isPlayer||Math.abs(h.pos.z-t.pos.z)<24)){const oe=1/ce;i.dashTrail(h.pos.x,h.pos.y+.55,h.pos.z,h.isPlayer?h.trailColor:h.color,h.vel.x*oe,h.vel.z*oe,h.isPlayer?3:1),h.isPlayer&&i.dust(h.pos,2,14220287)}}h.dashTime-=v}else{const ce=h.grounded?U.accelGround:U.accelAir,oe=1-Math.exp(-ce*v);h.vel.x+=(B*U.speed-h.vel.x)*oe,h.vel.z+=(ne*U.speed-h.vel.z)*oe}if(h.dashTime<=0){const ce=h.vel.y<0?tt.fallMultiplier:1;h.vel.y+=tt.gravity*ce*v}h.pos.x+=h.vel.x*v,h.pos.z+=h.vel.z*v,h.pos.y+=h.vel.y*v;let me=!1,Ue=0;const Be=U.radius,J=tt.bodyH,ie=tt.hitInset;for(const ce of n){const oe=ce.group.position.z;if(!(oe<h.pos.z-10||oe>h.pos.z+10))for(const de of ce.boxes){if(de.broken)continue;const be=de.x,Te=oe+de.z,at=h.dashTime>0&&de.breakable?tt.dashHitInset:ie,Ze=de.w/2*at,ct=de.d/2*at,O=Math.max(Ze+Be,de.w/2+Be*.55),Wt=de.h/2,Xe=de.y+Wt,Qe=de.y-Wt,Ie=Wt*(1-ie);if(!de.laser&&!de.hazard&&!de.bounce&&!(h.dashTime>0&&de.breakable)&&!(h.vel.y<=.01&&h.prevY>=Xe-.04&&h.pos.y<=Xe+.03)&&Math.abs(h.pos.x-be)<de.w/2&&Math.abs(h.pos.z-Te)<de.d/2&&h.pos.y<Xe-.01&&h.pos.y+J>Qe+.01){const S=de.w/2-Math.abs(h.pos.x-be),V=de.d/2-Math.abs(h.pos.z-Te);if(S<V){const Z=h.pos.x>=be?1:-1;h.pos.x=be+Z*(de.w/2+Be*.55),h.vel.x*Z<0&&(h.vel.x=0)}else{const Z=h.pos.z>=Te?1:-1;h.pos.z=Te+Z*(de.d/2+Be*.55),Z>0?h.vel.z=Math.max(h.vel.z,ce.speed):h.vel.z=Math.min(h.vel.z,ce.speed)}if(Math.abs(h.pos.x-be)>=Ze+Be||Math.abs(h.pos.z-Te)>=ct+Be)continue}if(Math.abs(h.pos.x-be)>=Ze+Be||Math.abs(h.pos.z-Te)>=ct+Be)continue;const dt=h.pos.y<Xe-.01&&h.pos.y+J>Qe+.01,Oe=h.pos.y<Xe-Ie&&h.pos.y+J>Qe+Ie;if(de.laser){if(Oe){p(h),u(h,"laser");return}continue}if(de.hazard){h.pos.y<Xe-Ie+.06&&h.pos.y+J>Qe+Ie+.01&&M(h,ce,de);continue}if(de.bounce){if(dt&&h.bounceCd<=0){h.bounceCd=.25,h.vel.y=U.jump*1.58,h.grounded=!1,h.coyote=0,h.dashUsed=!1;const A=_.set(h.pos.x,h.pos.y+.35,h.pos.z);i.burst(A,1960374,12,{speed:4.5,up:7,life:.45,size:.1,glow:!0}),h.isPlayer?(s.bounce(),r.fovKick=Math.max(r.fovKick,2.2)):t.alive&&h.pos.distanceTo(t.pos)<14&&s.bounce(.35)}continue}if(dt&&h.dashTime>0&&de.breakable){R(ce,de,h);continue}if(h.vel.y<=.01&&h.prevY>=Xe-.04&&h.pos.y<=Xe+.03){h.pos.y=Xe,h.vel.y=0,me=!0,Ue=Math.max(Ue,ce.speed);continue}if(dt){const A=Ze+Be-Math.abs(h.pos.x-be),S=ct+Be-Math.abs(h.pos.z-Te);if(A<S){const V=h.pos.x>=be?1:-1;h.pos.x=be+V*O,h.vel.x*V<0&&(h.vel.x=0),H>=Te+ct+Be?(h.pos.z=Te+ct+Be,h.vel.z=Math.max(h.vel.z,ce.speed)):H<=Te-ct-Be&&(h.pos.z=Te-ct-Be,h.vel.z=Math.min(h.vel.z,ce.speed))}else{if(h.isPlayer&&h.bumpCd<=0){const V=Math.abs(h.vel.z-ce.speed);if(V>4){h.bumpCd=.4;const Z=Math.min(1,(V-4)/12);r.shake=Math.max(r.shake,.16+Z*.34),r.fovKick=Math.max(r.fovKick,1.4+Z*2),s.bump(),i.dust(h.pos,3,10475775)}}h.pos.z>=Te?(h.pos.z=Te+ct+Be,h.vel.z=Math.max(h.vel.z,ce.speed)):(h.pos.z=Te-ct-Be,h.vel.z=Math.min(h.vel.z,ce.speed)),N>=be+O?(h.pos.x=be+O,h.vel.x<0&&(h.vel.x=0)):N<=be-O&&(h.pos.x=be-O,h.vel.x>0&&(h.vel.x=0))}}}}if(Ue>0&&(h.pos.z+=Ue*v),Math.abs(h.pos.x)<=xt.halfW&&Math.abs(h.pos.z)<=xt.halfL&&h.pos.y<=0&&(h.pos.y=0,h.vel.y<0&&(h.vel.y=0),me=!0),h.pos.y<1.32&&Math.abs(h.pos.x)>xt.halfW-Be){p(h),u(h,"fence");return}me?(!h.grounded&&h.isPlayer&&h.vel.y<=0&&(s.land(),i.dust(h.pos,6)),h.grounded=!0,h.coyote=U.coyote,h.dashUsed=!1,h.jumpBuffer>0&&h.stun<=0&&h.dashTime<=0&&y(h)):(h.grounded=!1,h.coyote=Math.max(0,h.coyote-v)),p(h),h.pos.y<tt.killY&&u(h)}function C(h,v){return!h||!v||!h.alive||!v.alive||h.vel.y>=-1||h.pos.y<=v.pos.y+.75||h.pos.y>=v.pos.y+1.25?!1:(h.vel.y=(h.isPlayer?tt.player.jump:tt.bot.jump)*1.15,h.grounded=!1,h.dashUsed=!1,v.vel.y-=3,h.isPlayer?(s.bounce(),i.burst(_.set((h.pos.x+v.pos.x)/2,h.pos.y+.05,(h.pos.z+v.pos.z)/2),3073791,10,{speed:3,up:2,life:.4,size:.1,glow:!0})):t.alive&&h.pos.distanceTo(t.pos)<14&&s.bounce(.3),!0)}function P(){const h=tt.collide;for(let v=0;v<e.length;v++){const w=e[v];if(w.alive)for(let U=v+1;U<e.length;U++){const N=e[U];if(!N.alive||Math.abs(N.pos.y-w.pos.y)>1.05)continue;const H=(w.isPlayer?tt.player.radius:tt.bot.radius)+(N.isPlayer?tt.player.radius:tt.bot.radius)+h.gap,W=N.pos.x-w.pos.x,z=N.pos.z-w.pos.z,q=W*W+z*z,B=w.isPlayer?tt.player.radius:tt.bot.radius,ne=N.isPlayer?tt.player.radius:tt.bot.radius,re=B+ne+.12;if(q<re*re&&(C(w,N)||C(N,w))||q>=H*H)continue;let me=Math.sqrt(q),Ue,Be;if(me<1e-4){const Te=x()*Math.PI*2;Ue=Math.cos(Te),Be=Math.sin(Te),me=0}else Ue=W/me,Be=z/me;const J=H-me,ie=w.dashTime>0,ce=N.dashTime>0,oe=ie&&!ce?.16:ce&&!ie?.84:.5,de=1-oe;w.pos.x-=Ue*J*oe,w.pos.z-=Be*J*oe,N.pos.x+=Ue*J*de,N.pos.z+=Be*J*de;const be=ie!==ce?h.dashImpulse:h.normalImpulse;if(w.vel.x-=Ue*be*oe,w.vel.z-=Be*be*oe,N.vel.x+=Ue*be*de,N.vel.z+=Be*be*de,ie!==ce){const Te=ie?N:w,at=ie?w:N;Te.vel.y=Math.max(Te.vel.y,2.4),Te.grounded=!1,(Te.isPlayer||at.isPlayer)&&(r.shake=Math.max(r.shake,.2),r.fovKick=Math.max(r.fovKick,1.2)),at.isPlayer&&at.bumpCd<=0&&(at.bumpCd=.25,s.bump(.45)),i.burst(_.set(Te.pos.x,Te.pos.y+.6,Te.pos.z),Te.color,5,{speed:3.4,up:3,life:.35,size:.1,glow:!0})}else!ie&&!ce&&(w.vel.y=Math.max(w.vel.y,1.1),N.vel.y=Math.max(N.vel.y,1.1),w.vel.x*=.9,w.vel.z*=.9,N.vel.x*=.9,N.vel.z*=.9)}}}return{tryJump:y,tryDash:E,hitHazard:M,breakBox:R,simulateCharacter:b,resolveCharacterCollisions:P,tryHeadBounce:C,resetRandom:g}}const UM=new pt(1,1,1);function OM(n){const e=[],t=new Map,i=new Map;let s=1;function r(p,y){const E=y?i:t;let M=E.get(p);return M||(M=new Rt({color:new ae(p).multiplyScalar(y?1.8:1.05),transparent:y,opacity:y?.9:1,blending:y?yi:ds,depthWrite:!y,fog:!0}),E.set(p,M)),M}const o=300;for(let p=0;p<o;p++){const y=new Pe(UM,r(16777215,!1));y.visible=!1,y.frustumCulled=!1,n.add(y),e.push({mesh:y,active:!1,life:0,max:1,size:.15,grav:-18,drag:1.2,spin:new I,vel:new I})}let a=0;function c(p,y,E,M,R={}){if(s<1&&Math.random()>s)return;const b=e[a];a=(a+1)%o,b.active=!0,b.life=R.life??.8,b.max=b.life,b.size=R.size??.16,b.grav=R.grav??-18,b.drag=R.drag??1.4,b.mesh.material=r(M,!!R.glow),b.mesh.position.set(p,y,E),b.mesh.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),b.mesh.scale.setScalar(b.size),b.mesh.visible=!0;const C=R.speed??5,P=R.up??5;b.vel.set((Math.random()*2-1)*C+(R.vx||0),Math.random()*P+(R.vy||0),(Math.random()*2-1)*C+(R.vz||0)),b.spin.set((Math.random()*2-1)*9,(Math.random()*2-1)*9,(Math.random()*2-1)*9)}function l(p,y,E,M={}){for(let R=0;R<E;R++)c(p.x,p.y,p.z,y,M)}function u(p,y=6,E=10475775){for(let M=0;M<y;M++)c(p.x,p.y+.08,p.z,E,{speed:1.8,up:1.2,grav:-2.5,drag:3.2,life:.45+Math.random()*.25,size:.1+Math.random()*.08,glow:!0})}function f(p,y,E,M,R,b,C=2){for(let P=0;P<C;P++)c(p-R*Math.random()*.35,y+(Math.random()-.35)*.55,E-b*Math.random()*.35,M,{speed:.22,up:.25,grav:0,drag:7.5,life:.16+Math.random()*.14,size:.06+Math.random()*.08,glow:!0,vx:-R*(1.6+Math.random()*1.6),vz:-b*(1.6+Math.random()*1.6)})}function d(p,y,E=16){for(let M=0;M<E;M++)c(p.x,p.y,p.z,y,{speed:6.8,up:7.5,grav:-24,drag:.8,life:.75+Math.random()*.55,size:.12+Math.random()*.14,glow:!1})}function m(p){for(const y of e){if(!y.active)continue;if(y.life-=p,y.life<=0){y.active=!1,y.mesh.visible=!1;continue}y.vel.y+=y.grav*p,y.vel.multiplyScalar(Math.exp(-y.drag*p)),y.mesh.position.addScaledVector(y.vel,p),y.mesh.rotation.x+=y.spin.x*p,y.mesh.rotation.y+=y.spin.y*p,y.mesh.rotation.z+=y.spin.z*p;const E=y.life/y.max;y.mesh.scale.setScalar(y.size*(.35+E*.9))}}function _(){for(const p of e)p.active=!1,p.mesh.visible=!1}function x(){let p=0;for(const y of e)y.active&&p++;return p}function g(p){s=Math.max(0,Math.min(1,p))}return{burst:l,dust:u,emit:c,dashTrail:f,shards:d,update:m,clear:_,activeCount:x,setDensity:g}}const yp="bd3d.music.volume",Sp="bd3d.sfx.volume",Mp="bd3d.music.open",bp="bd3d.music.lastQuery",Tp="https://www.youtube.com",NM="https://www.youtube.com/iframe_api",il="funk mix",Oi=[{id:"K4DyBUG242c",label:"On & On — NCS"},{id:"3nQNiWdeH2Q",label:"Heroes Tonight — NCS"},{id:"jfKfPfyJRdk",label:"lo-fi hip hop radio"},{id:"4xDzrJKXOOY",label:"synthwave radio"},{id:"bM7SZ5SBzyY",label:"reserva NCS"}],po=/^[A-Za-z0-9_-]{11}$/,kM=/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|live\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i,FM=/[?&]list=([A-Za-z0-9_-]{12,})/,BM=[n=>`https://api.piped.private.coffee/search?q=${encodeURIComponent(n)}&filter=videos`,n=>`https://pipedapi.ducks.party/search?q=${encodeURIComponent(n)}&filter=videos`],zM=4e3;let Kd=!1,Un=!1,Ht=null,zn=!1,sr="",Bi=.85,zi=!1,Xi={kind:"none",id:"",label:""},ps=[],Ju="",da=0,oo=0,Jd=0;const Ep=10,ze={};function GM(){try{return localStorage.getItem(Mp)==="1"}catch{return!1}}function VM(n){try{localStorage.setItem(Mp,n?"1":"0")}catch{}}function HM(){try{const n=parseFloat(localStorage.getItem(yp));return Number.isFinite(n)?Math.max(0,Math.min(1,n)):.85}catch{return .85}}function WM(n){try{localStorage.setItem(yp,String(n))}catch{}}function XM(){try{const n=parseFloat(localStorage.getItem(Sp));return Number.isFinite(n)?Math.max(0,Math.min(1,n)):1}catch{return 1}}function qM(n){try{localStorage.setItem(Sp,String(n))}catch{}}function Zu(){try{return localStorage.getItem(bp)||""}catch{return""}}function sl(n){try{localStorage.setItem(bp,n)}catch{}}function Za(){const n=String(window.location.origin||"");return!n||n==="null"||n.startsWith("file:")?"":n}function $M(n,e){const t=po.test(String(n))?String(n):Oi[0].id,i=new URLSearchParams;return i.set("enablejsapi","1"),i.set("playsinline","1"),i.set("rel","0"),i.set("modestbranding","1"),e&&i.set("origin",e),`${Tp}/embed/${t}?${i.toString()}`}function YM(){const n=Zu();if(n){const e=Qa(n);if(e.kind==="video")return e.id}return Oi[0].id}function Vt(n,e=!1){ze.status&&(ze.status.textContent=n,ze.status.hidden=!n,ze.statusTimer&&(clearTimeout(ze.statusTimer),ze.statusTimer=0),n&&!e&&(ze.statusTimer=setTimeout(()=>{ze.status&&(ze.status.hidden=!0)},2600)))}function Qa(n){const e=String(n||"").trim();if(!e)return{kind:"empty",id:""};if(po.test(e))return{kind:"video",id:e};const t=e.match(FM);if(t&&/playlist|list=|music\.youtube\.com/i.test(e))return{kind:"playlist",id:t[1]};const i=e.match(kM);return i?{kind:"video",id:i[1]}:/^(PL|UU|OLAK5uy_|RD|FL)[A-Za-z0-9_-]{10,}$/.test(e)?{kind:"playlist",id:e}:{kind:"text",id:""}}function jM(n,e){const t=new AbortController,i=setTimeout(()=>t.abort(),e);return fetch(n,{signal:t.signal,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer"}).finally(()=>clearTimeout(i))}function KM(n,e=Ep){const t=[],i=r=>{const o=String(r||"");t.length>=e||po.test(o)&&!t.includes(o)&&t.push(o)};if(Array.isArray(n)){for(const r of n){if(t.length>=e)break;const a=String(r?.url||r?.shortUrl||"").match(/[?&]v=([A-Za-z0-9_-]{11})/);i(a?a[1]:r?.videoId||r?.id)}return t}const s=Array.isArray(n?.items)?n.items:[];for(const r of s){if(t.length>=e)break;const a=String(r?.url||r?.shortUrl||"").match(/[?&]v=([A-Za-z0-9_-]{11})/);i(a?a[1]:r?.videoId||r?.id)}return t}function JM(n,e=Ep){const t=String(n||"").trim();if(!t)return[];if(t.startsWith("{")||t.startsWith("["))try{const r=KM(JSON.parse(t),e);if(r.length)return r}catch{}const i=[],s=r=>{i.length<e&&po.test(r)&&!i.includes(r)&&i.push(r)};for(const r of t.matchAll(/"videoId":"([A-Za-z0-9_-]{11})"/g))s(r[1]);for(const r of t.matchAll(/\/watch\?v=([A-Za-z0-9_-]{11})/g))s(r[1]);return i}function ha(n,e,t=""){ps=n.filter(i=>i!==t),Ju=e||""}async function eu(n){for(const e of BM)try{const t=await jM(e(n),zM);if(!t.ok)continue;const i=JM(await t.text());if(i.length)return i}catch{}return[]}function ZM(){return window.YT&&window.YT.Player?Promise.resolve(window.YT.Player):new Promise((n,e)=>{const t=()=>{window.YT&&window.YT.Player?n(window.YT.Player):e(new Error("youtube-api-not-ready"))};window.onYouTubeIframeAPIReady=t;const i=document.createElement("script");i.src=NM,i.async=!0,i.onerror=()=>e(new Error("youtube-api-error")),document.head.appendChild(i)})}function QM(){const n=document.getElementById("music-player-embed");if(n&&n.tagName==="IFRAME")return n;const e=document.getElementById("music-player-frame");if(!e)return null;if(e.tagName==="IFRAME")return e;const t=e.querySelector("iframe");return t&&t.tagName==="IFRAME"?t:null}function tu(n=0){const e=QM();return e?(e.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),e.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen"),e.setAttribute("allowfullscreen",""),!0):(n<25&&setTimeout(()=>tu(n+1),80),!1)}function Cp(n){Bi=Math.max(0,Math.min(1,Number(n)||0)),WM(Bi),Ht&&zn&&(Ht.setVolume(Math.round(Bi*100)),zi&&Ht.mute())}function eb(){return Bi}function wp(n){zi=!!n,Ht&&zn&&(zi?Ht.mute():Ht.unMute()),ze.musicMute&&(ze.musicMute.textContent=zi?"🔇":"🔊")}function Ap(n){const e=Math.max(0,Math.min(1,Number(n)||0));Ct.setVolume(e),qM(e)}function tb(){return XM()}function Er(n,{cue:e=!1}={}){if(!Ht||!zn||!po.test(String(n)))return!1;try{return e?Ht.cueVideoById(n):Ht.loadVideoById(n),!0}catch{return!1}}function Rp(n,{cue:e=!1}={}){if(!Ht||!zn||!n)return!1;try{return e?Ht.cuePlaylist({list:n,listType:"playlist"}):Ht.loadPlaylist({list:n,listType:"playlist"}),!0}catch{return!1}}function ec(n,{cue:e=!1}={}){if(!Ht||!zn)return!1;if(oo>=Oi.length)return Vt(`${n} — FALLBACK ESGOTADO: NENHUM VÍDEO TOCOU.`,!0),!1;const t=Oi[da%Oi.length];return da=(da+1)%Oi.length,oo+=1,Er(t.id,{cue:e})?(Xi={kind:"fallback",id:t.id,label:t.label},Vt(`${n} — tentando ${t.label}`,!0),!0):!1}const nb=new Set([100,101,150]);function Pp(n){const t=`YOUTUBE ERRO ${n}: ${{2:"ID de vídeo inválido.",5:"player HTML5 indisponível neste navegador.",100:"vídeo não encontrado ou privado.",101:"o dono não permite incorporação.",150:"o dono não permite incorporação.",153:"origem/referrer ausente — sirva o jogo por http:// (file:// não funciona)."}[n]||"falha de reprodução."}`;if(!nb.has(n)){if(n===153&&Za()&&ib()){Vt("ERRO 153 — RECRIANDO O PLAYER COM A ORIGEM DO SITE…",!0);return}Vt(t,!0);return}for(;ps.length;){const i=ps.shift();if(Er(i)){Xi={kind:"search",id:i,label:Ju},Vt(`ERRO ${n} — PRÓXIMO RESULTADO DA BUSCA (${ps.length} NA FILA)`,!0);return}}ec(`ERRO ${n}`)||Vt(`${t} — SEM CANDIDATOS NA FILA E FALLBACK ESGOTADO.`,!0)}function Ip(){const n=window.YT;if(!n||!n.Player)return null;const e=document.getElementById("music-player-frame");if(!e)return null;const t=Za(),i=document.createElement("iframe");i.id="music-player-embed",i.className="music-player-embed",i.title="YouTube Mini Player",i.setAttribute("frameborder","0"),i.setAttribute("scrolling","no"),i.referrerPolicy="strict-origin-when-cross-origin",i.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),i.setAttribute("allow","autoplay; encrypted-media; picture-in-picture; fullscreen"),i.setAttribute("allowfullscreen",""),i.src=$M(YM(),t),e.replaceChildren(i);const s={host:Tp,events:{onReady:o=>{if(Ht=o.target,zn=!0,tu(),zi||Ht.unMute(),Ht.setVolume(Math.round(Bi*100)),sr){const a=sr;sr="",Lp(a,{fromQueue:!0})}else sb()},onStateChange:o=>{Number(o?.data)===1&&(oo=0,Vt(""))},onError:o=>{Pp(Number(o?.data)||0)}}};t&&(s.origin=t);const r=new n.Player(i,s);return tu(),r}function ib(){if(Jd>=2)return!1;Jd+=1;try{Ht?.destroy?.()}catch{}return Ht=null,zn=!1,!!Ip()}function nu(n,e,{cue:t=!1}={}){for(ha(n,e,"");ps.length;){const i=ps.shift();if(Er(i,{cue:t}))return Xi={kind:"search",id:i,label:e},i}return""}async function sb(){if(!Ht||!zn)return;const n=Zu();if(n){const t=Qa(n);if(t.kind==="video"&&Er(t.id,{cue:!0})){Xi={kind:"video",id:t.id,label:n};return}if(t.kind==="playlist"&&Rp(t.id,{cue:!0})){Xi={kind:"playlist",id:t.id,label:n};return}if(t.kind==="text"){const i=await eu(n);if(i.length&&nu(i,n,{cue:!0})){Vt(`MIX: ${n}`);return}}}const e=await eu(il);if(e.length&&nu(e,il,{cue:!0})){Vt(`MIX: ${il}`);return}ec("busca automática indisponível",{cue:!0})}async function Lp(n,{fromQueue:e=!1}={}){const t=String(n||"").trim(),i=Qa(t);if(oo=0,i.kind==="empty")return Vt("DIGITE UM LINK, UM ID OU UM TERMO DE BUSCA.",!0),{ok:!1,reason:"empty"};if(i.kind==="video")return sl(t),e||ha([],""),zn?Er(i.id)?(Xi={kind:"video",id:i.id,label:t},Vt(`TOCANDO VÍDEO ${i.id}`),{ok:!0,kind:"video",id:i.id}):(Vt("NÃO CONSEGUI CARREGAR ESSE VÍDEO — TENTE OUTRO ID OU LINK.",!0),{ok:!1,reason:"load-failed"}):(sr=t,Vt("PLAYER AINDA CARREGANDO — O VÍDEO ENTRA ASSIM QUE ELE ABRIR.",!0),{ok:!0,kind:"video",id:i.id,queued:!0});if(i.kind==="playlist")return sl(t),ha([],""),zn?Rp(i.id)?(Xi={kind:"playlist",id:i.id,label:t},Vt("TOCANDO PLAYLIST"),{ok:!0,kind:"playlist",id:i.id}):(Vt("NÃO CONSEGUI CARREGAR ESSA PLAYLIST — TENTE OUTRO LINK.",!0),{ok:!1,reason:"load-failed"}):(sr=t,Vt("PLAYER AINDA CARREGANDO — A PLAYLIST ENTRA ASSIM QUE ELE ABRIR.",!0),{ok:!0,kind:"playlist",id:i.id,queued:!0});sl(t),Vt(`PROCURANDO: ${t}`);const s=await eu(t);if(s.length){if(zn){const r=nu(s,t);if(r)return Vt(`TOCANDO: ${t}`),{ok:!0,kind:"search",id:r,candidates:s.length}}else if(!e)return ha(s,t,s[0]),sr=`https://www.youtube.com/watch?v=${s[0]}`,{ok:!0,kind:"search",id:s[0],queued:!0,candidates:s.length}}return ec("busca por texto indisponível sem API key"),{ok:!1,reason:"search-unavailable"}}function Dp(n){return Lp(n)}function rb(){ze.toggle&&ze.toggle.addEventListener("click",()=>ao(!Un)),ze.close&&ze.close.addEventListener("click",()=>ao(!1)),ze.musicVol&&ze.musicVol.addEventListener("input",()=>{Cp(Number(ze.musicVol.value)/100)}),ze.musicMute&&ze.musicMute.addEventListener("click",()=>wp(!zi)),ze.sfxVol&&ze.sfxVol.addEventListener("input",()=>{Ap(Number(ze.sfxVol.value)/100)}),ze.searchForm&&ze.searchForm.addEventListener("submit",n=>{n.preventDefault(),Dp(ze.searchInput?ze.searchInput.value:"")})}function ao(n){return Un=!!n,ze.panel&&ze.panel.classList.toggle("music-panel-closed",!Un),ze.toggle&&(ze.toggle.classList.toggle("on",Un),ze.toggle.setAttribute("aria-expanded",String(Un))),VM(Un),Un}function ob(){if(Kd)return;const n=document.getElementById("music-panel"),e=document.getElementById("music-toggle");if(!(!n||!e)){if(Kd=!0,ze.panel=n,ze.toggle=e,ze.close=document.getElementById("music-close"),ze.musicVol=document.getElementById("music-vol"),ze.musicMute=document.getElementById("music-mute"),ze.sfxVol=document.getElementById("sfx-vol"),ze.searchForm=document.getElementById("music-search-form"),ze.searchInput=document.getElementById("music-search-input"),ze.status=document.getElementById("music-status"),Bi=HM(),ze.musicVol&&(ze.musicVol.value=String(Math.round(Bi*100))),ze.musicMute&&(ze.musicMute.textContent=zi?"🔇":"🔊"),rb(),Un=GM(),ze.panel&&ze.panel.classList.toggle("music-panel-closed",!Un),ze.toggle&&(ze.toggle.classList.toggle("on",Un),ze.toggle.setAttribute("aria-expanded",String(Un))),!Za()){Vt("ERRO 153: ABRA O JOGO POR http:// OU https:// (Vercel ou npm run serve) — file:// NÃO TEM ORIGEM.",!0);return}ZM().then(()=>Ip()).catch(()=>{Vt("YOUTUBE INDISPONÍVEL — SEM REDE OU BLOQUEADO PELO NAVEGADOR.",!0)})}}function ab(){return{open:Un,musicVolume:Bi,musicMuted:zi,ytReady:zn,ytPlayerCreated:!!Ht,origin:Za(),lastQuery:Zu(),lastPlayback:Xi,searchQueue:[...ps],searchQueueLabel:Ju,fallback:{cursor:da,tries:oo,size:Oi.length}}}window.BlockDashMusic={open:()=>ao(!0),close:()=>ao(!1),isOpen:()=>!ze.panel?.classList.contains("music-panel-closed"),setMusicVolume:Cp,getMusicVolume:eb,setMusicMuted:wp,setSfxVolume:Ap,getSfxVolume:tb,audio:Ct,searchMusic:Dp,playVideo:n=>Er(n),parseInput:Qa,getState:ab,getFallbacks:()=>Oi.map(n=>({...n})),playNextFallback:n=>ec(n||"manual"),handlePlayerError:n=>Pp(Number(n)||0)};window.addEventListener("keydown",n=>{n.key==="Escape"&&(!ze.panel||ze.panel.classList.contains("music-panel-closed")||(n.stopPropagation(),n.preventDefault(),ao(!1)))},!0);class cb{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return lb(e).buffer}}function lb(n){let e=0;for(const s of n)e+=s.byteLength;const t=new Uint8Array(e);let i=0;for(const s of n){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Up(n){return new ub(n).unpack()}function Op(n){const e=new fb,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class ub{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){const t={};for(let i=0;i<e;i++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class fb{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const i=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new cb,this._textEncoder=new TextEncoder}}let Np=!0,kp=!0;function Yr(n,e,t){const i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ms(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Qu("Unable to polyfill events");return}const s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=u=>{const f=t(u);f&&(c.handleEvent?c.handleEvent(f):c(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function db(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Np=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function hb(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(kp=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Qu(){if(typeof window=="object"){if(Np)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ef(n,e){kp&&console.warn(n+" is deprecated, please use "+e+" instead.")}function pb(n){const e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){const i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){const s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Yr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Yr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Yr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Yr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Zd(n){return Object.prototype.toString.call(n)==="[object Object]"}function Fp(n){return Zd(n)?Object.keys(n).reduce(function(e,t){const i=Zd(n[t]),s=i?Fp(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function iu(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?iu(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{iu(n,n.get(s),t)})}))}function Qd(n,e,t){const i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&iu(n,a,s)})}),s}const eh=Qu;function Bp(n,e){if(e.version>=64)return;const t=n&&n.navigator;if(!t.mediaDevices)return;const i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const f=function(d,m){return d?d+m.charAt(0).toUpperCase()+m.slice(1):m==="deviceId"?"sourceId":m};if(u.ideal!==void 0){c.optional=c.optional||[];let d={};typeof u.ideal=="number"?(d[f("min",l)]=u.ideal,c.optional.push(d),d={},d[f("max",l)]=u.ideal,c.optional.push(d)):(d[f("",l)]=u.ideal,c.optional.push(d))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[f("",l)]=u.exact):["min","max"].forEach(d=>{u[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[f(d,l)]=u[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(u,f,d){f in u&&!(d in u)&&(u[d]=u[f],delete u[f])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(_=>_.kind==="videoinput");let m=d.find(_=>f.some(x=>_.label.toLowerCase().includes(x)));return!m&&d.length&&f.includes("back")&&(m=d[d.length-1]),m&&(a.video.deviceId=l.exact?{exact:m.deviceId}:{ideal:m.deviceId}),a.video=i(a.video),eh("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return eh("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,u=>{t.webkitGetUserMedia(u,c,f=>{l&&l(r(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function zp(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Gp(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ms(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Vp(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){const e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){const i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Hp(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){const i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){const o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Qd(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){const i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){const r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ms(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Qd(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;const t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Wp(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};const s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Xp(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Wp(n);const t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(f=>this._reverseStreams[f.id])};const i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(f=>{if(this.getSenders().find(m=>m.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const f=new n.MediaStream(u.getTracks());this._streams[u.id]=f,this._reverseStreams[f.id]=u,u=f}i.apply(this,[u])};const s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(x=>x===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const _=this._streams[f.id];if(_)_.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const x=new n.MediaStream([u]);this._streams[f.id]=x,this._reverseStreams[x.id]=f,this.addStream(x)}return this.getSenders().find(x=>x.track===u)};function r(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const m=l._reverseStreams[d],_=l._streams[m.id];f=f.replace(new RegExp(_.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:f})}function o(l,u){let f=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const m=l._reverseStreams[d],_=l._streams[m.id];f=f.replace(new RegExp(m.id,"g"),_.id)}),new RTCSessionDescription({type:u.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){const u=n.RTCPeerConnection.prototype[l],f={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[_=>{const x=r(this,_);d[0].apply(null,[x])},_=>{d[1]&&d[1].apply(null,_)},arguments[2]]):u.apply(this,arguments).then(_=>r(this,_))}};n.RTCPeerConnection.prototype[l]=f[l]});const a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(m=>{this._streams[m].getTracks().find(x=>u.track===x)&&(d=this._streams[m])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function su(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function qp(n,e){e.version>102||Ms(n,"negotiationneeded",t=>{const i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}const th=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:qp,shimAddTrackRemoveTrack:Xp,shimAddTrackRemoveTrackWithNative:Wp,shimGetSendersWithDtmf:Vp,shimGetUserMedia:Bp,shimMediaStream:zp,shimOnTrack:Gp,shimPeerConnection:su,shimSenderReceiverGetStats:Hp},Symbol.toStringTag,{value:"Module"}));function $p(n,e){const t=n&&n.navigator;if(!t.mediaDevices)return;const i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){ef("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){const o=i.prototype.getSettings;i.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){const o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function mb(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Yp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ru(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function jp(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,f)=>{c.set(f,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function Kp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;const e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Jp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;const e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){const i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ms(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Zp(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){ef("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Qp(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function em(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function tm(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;const t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function nm(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function im(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;const t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const nh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:em,shimCreateAnswer:im,shimCreateOffer:nm,shimGetDisplayMedia:mb,shimGetParameters:tm,shimGetStats:jp,shimGetUserMedia:$p,shimOnTrack:Yp,shimPeerConnection:ru,shimRTCDataChannel:Qp,shimReceiverGetStats:Jp,shimRemoveStream:Zp,shimSenderGetStats:Kp},Symbol.toStringTag,{value:"Module"}));function sm(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){const e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function rm(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){const i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function om(n){if(typeof n!="object"||!n.RTCPeerConnection)return;const e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d},e.createAnswer=function(l,u){const f=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[f]);return u?(d.then(l,u),Promise.resolve()):d};let a=function(c,l,u){const f=s.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f};e.setLocalDescription=a,a=function(c,l,u){const f=r.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f},e.setRemoteDescription=a,a=function(c,l,u){const f=o.apply(this,[c]);return u?(f.then(l,u),Promise.resolve()):f},e.addIceCandidate=a}function am(n){const e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(cm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function cm(n){return n&&n.video!==void 0?Object.assign({},n,{video:Fp(n.video)}):n}function lm(n){if(!n.RTCPeerConnection)return;const e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){const r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(ef("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function um(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function fm(n){const e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function dm(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}const ih=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:dm,shimCallbacksAPI:om,shimConstraints:cm,shimCreateOfferLegacy:fm,shimGetUserMedia:am,shimLocalStreamsAPI:sm,shimRTCIceServerUrls:lm,shimRemoteStreamsAPI:rm,shimTrackEventTransceiver:um},Symbol.toStringTag,{value:"Module"}));function gb(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var rl={exports:{}},sh;function _b(){return sh||(sh=1,(function(n){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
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
`},e.getDirection=function(t,i){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return i?e.getDirection(i):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const i=e.splitLines(t);for(let s=0;s<i.length;s++)if(i[s].length<2||i[s].charAt(1)!=="=")return!1;return!0},n.exports=e})(rl)),rl.exports}var hm=_b();const rr=gb(hm),vb=p0({__proto__:null,default:rr},[hm]);function pa(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;const e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){const s=new e(i),r=rr.parseCandidate(i.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ms(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ou(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ms(n,"icecandidate",e=>{if(e.candidate){const t=rr.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ma(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=rr.splitSections(a.sdp);return c.shift(),c.some(l=>{const u=rr.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const u=rr.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=i(arguments[0]),l=s(c),u=r(arguments[0],c);let f;l===0&&u===0?f=Number.POSITIVE_INFINITY:l===0||u===0?f=Math.max(l,u):f=Math.min(l,u);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return f}}),this._sctp=d}return o.apply(this,arguments)}}function ga(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){const r=i.apply(this,arguments);return t(r,this),r},Ms(n,"datachannel",s=>(t(s.channel,s.target),s))}function au(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;const e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function cu(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function _a(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function va(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;const t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const xb=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:cu,shimAddIceCandidateNullOrEmpty:_a,shimConnectionState:au,shimMaxMessageSize:ma,shimParameterlessSetLocalDescription:va,shimRTCIceCandidate:pa,shimRTCIceCandidateRelayProtocol:ou,shimSendThrowTypeError:ga},Symbol.toStringTag,{value:"Module"}));function yb({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Qu,i=pb(n),s={browserDetails:i,commonShim:xb,extractVersion:Yr,disableLog:db,disableWarnings:hb,sdp:vb};switch(i.browser){case"chrome":if(!th||!su||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=th,_a(n,i),va(n),Bp(n,i),zp(n),su(n,i),Gp(n,i),Xp(n,i),Vp(n),Hp(n,i),qp(n,i),pa(n),ou(n),au(n),ma(n,i),ga(n,i),cu(n,i);break;case"firefox":if(!nh||!ru||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=nh,_a(n,i),va(n),$p(n,i),ru(n,i),jp(n,i),Yp(n),Zp(n),Kp(n),Jp(n),Qp(n),em(n,i),tm(n,i),nm(n,i),im(n,i),pa(n),au(n),ma(n,i),ga(n,i);break;case"safari":if(!ih||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=ih,_a(n,i),va(n),lm(n),fm(n),om(n),sm(n),rm(n),um(n),am(n),dm(n),pa(n),ou(n),ma(n,i),ga(n,i),cu(n,i);break;default:t("Unsupported browser!");break}return s}const rh=yb({window:typeof window>"u"?void 0:window});function bs(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}class pm{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU);let r=0,o=0;for(;o<i;){const a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}}function Sb(n){let e=0;for(const s of n)e+=s.byteLength;const t=new Uint8Array(e);let i=0;for(const s of n)t.set(s,i),i+=s.byteLength;return t}const ol=rh.default||rh,Xr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return ol.browserDetails.browser}getVersion(){return ol.browserDetails.version||0}isUnifiedPlanSupported(){const n=this.getBrowser(),e=ol.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Mb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),mm=()=>Math.random().toString(36).slice(2),oh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class bb extends pm{noop(){}blobToArrayBuffer(e,t){const i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=oh,this.browser=Xr.getBrowser(),this.browserVersion=Xr.getVersion(),this.pack=Op,this.unpack=Up,this.supports=(function(){const t={browser:Xr.isBrowserSupported(),webRTC:Xr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(oh),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Xr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Mb,this.randomToken=mm}}const _n=new bb,Tb="PeerJS: ";class Eb{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const i=[Tb,...t];for(const s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}}var Re=new Eb,tf={},Cb=Object.prototype.hasOwnProperty,mn="~";function co(){}Object.create&&(co.prototype=Object.create(null),new co().__proto__||(mn=!1));function wb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function gm(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new wb(t,i||n,s),o=mn?mn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function xa(n,e){--n._eventsCount===0?n._events=new co:delete n._events[e]}function cn(){this._events=new co,this._eventsCount=0}cn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Cb.call(t,i)&&e.push(mn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};cn.prototype.listeners=function(e){var t=mn?mn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};cn.prototype.listenerCount=function(e){var t=mn?mn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};cn.prototype.emit=function(e,t,i,s,r,o){var a=mn?mn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,f;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];c.fn.apply(c.context,u)}else{var d=c.length,m;for(f=0;f<d;f++)switch(c[f].once&&this.removeListener(e,c[f].fn,void 0,!0),l){case 1:c[f].fn.call(c[f].context);break;case 2:c[f].fn.call(c[f].context,t);break;case 3:c[f].fn.call(c[f].context,t,i);break;case 4:c[f].fn.call(c[f].context,t,i,s);break;default:if(!u)for(m=1,u=new Array(l-1);m<l;m++)u[m-1]=arguments[m];c[f].fn.apply(c[f].context,u)}}return!0};cn.prototype.on=function(e,t,i){return gm(this,e,t,i,!1)};cn.prototype.once=function(e,t,i){return gm(this,e,t,i,!0)};cn.prototype.removeListener=function(e,t,i,s){var r=mn?mn+e:e;if(!this._events[r])return this;if(!t)return xa(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&xa(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:xa(this,r)}return this};cn.prototype.removeAllListeners=function(e){var t;return e?(t=mn?mn+e:e,this._events[t]&&xa(this,t)):(this._events=new co,this._eventsCount=0),this};cn.prototype.off=cn.prototype.removeListener;cn.prototype.addListener=cn.prototype.on;cn.prefixed=mn;cn.EventEmitter=cn;tf=cn;var Ts={};bs(Ts,"ConnectionType",()=>Gi);bs(Ts,"PeerErrorType",()=>zt);bs(Ts,"BaseConnectionErrorType",()=>lu);bs(Ts,"DataConnectionErrorType",()=>nf);bs(Ts,"SerializationType",()=>tc);bs(Ts,"SocketEventType",()=>Ni);bs(Ts,"ServerMessageType",()=>sn);var Gi=(function(n){return n.Data="data",n.Media="media",n})({}),zt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),lu=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),nf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),tc=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Ni=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),sn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({});const _m="1.5.5";class Ab extends tf.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;const i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+_m),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Re.log("Server message received:",r)}catch{Re.log("Invalid server message",s.data);return}this.emit(Ni.Message,r)},this._socket.onclose=s=>{this._disconnected||(Re.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Ni.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Re.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Re.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:sn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ni.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class vm{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Gi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Re.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Re.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Re.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:sn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Re.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(lu.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Re.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(lu.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Re.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Re.log("Listening for data channel"),e.ondatachannel=o=>{Re.log("Received data channel");const a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Re.log("Listening for remote stream"),e.ontrack=o=>{Re.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,i);if(c.type===Gi.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Re.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let i=!1;const s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createOffer(this.connection.options.constraints);Re.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Re.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Gi.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:sn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(zt.WebRTC,s),Re.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(zt.WebRTC,i),Re.log("Failed to createOffer, ",i)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const i=await e.createAnswer();Re.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Re.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:sn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(zt.WebRTC,s),Re.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(zt.WebRTC,i),Re.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const i=this.connection.peerConnection,s=this.connection.provider;Re.log("Setting remote description",t);const r=this;try{await i.setRemoteDescription(t),Re.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(zt.WebRTC,o),Re.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Re.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Re.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(zt.WebRTC,t),Re.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Re.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Re.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Re.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class xm extends tf.EventEmitter{emitError(e,t){Re.error("Error:",t),this.emit("error",new Rb(`${e}`,t))}}class Rb extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class ym extends xm{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}}var Cu;const eo=class eo extends ym{get type(){return Gi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||eo.ID_PREFIX+_n.randomToken(),this._negotiator=new vm(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Re.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Re.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Re.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,i=e.payload;switch(e.type){case sn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case sn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Re.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Re.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const i=this.provider._getMessages(this.connectionId);for(const s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Cu=new WeakMap,Lr(eo,Cu,eo.ID_PREFIX="mc_");let Oa=eo;class Pb{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",_m),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Re.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==_n.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===_n.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Re.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var wu,Au;const ls=class ls extends ym{get type(){return Gi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||ls.ID_PREFIX+mm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new vm(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Re.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Re.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Re.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(nf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case sn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case sn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Re.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};wu=new WeakMap,Au=new WeakMap,Lr(ls,wu,ls.ID_PREFIX="dc_"),Lr(ls,Au,ls.MAX_BUFFERED_AMOUNT=8388608);let Na=ls;class sf extends Na{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Na.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Re.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class al extends sf{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new pm,this.serialization=tc.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Up(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];const s=Sb(i.data);this._handleDataMessage({data:s})}}_send(e,t){const i=Op(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Re.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const i of t)this.send(i,!0)}}class Ib extends sf{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=tc.None}}class Lb extends sf{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const i=this.encoder.encode(this.stringify(e));if(i.byteLength>=_n.chunkedMTU){this.emitError(nf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=tc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var Ru;const to=class to extends xm{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Ib,json:Lb,binary:al,"binary-utf8":al,default:al},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:_n.CLOUD_HOST,port:_n.CLOUD_PORT,path:"/",key:to.DEFAULT_KEY,token:_n.randomToken(),config:_n.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==_n.CLOUD_HOST?this._options.secure=_n.isSecure():this._options.host==_n.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Re.setLogFunction(this._options.logFunction),Re.logLevel=this._options.debug||0,this._api=new Pb(t),this._socket=this._createServerConnection(),!_n.supports.audioVideo&&!_n.supports.data){this._delayedAbort(zt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!_n.validateId(i)){this._delayedAbort(zt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(zt.ServerError,s))}_createServerConnection(){const e=new Ab(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ni.Message,t=>{this._handleMessage(t)}),e.on(Ni.Error,t=>{this._abort(zt.SocketError,t)}),e.on(Ni.Disconnected,()=>{this.disconnected||(this.emitError(zt.Network,"Lost connection to server."),this.disconnect())}),e.on(Ni.Close,()=>{this.disconnected||this._abort(zt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,i=e.payload,s=e.src;switch(t){case sn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case sn.Error:this._abort(zt.ServerError,i.msg);break;case sn.IdTaken:this._abort(zt.UnavailableID,`ID "${this.id}" is taken`);break;case sn.InvalidKey:this._abort(zt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case sn.Leave:Re.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case sn.Expire:this.emitError(zt.PeerUnavailable,`Could not connect to peer ${s}`);break;case sn.Offer:{const r=i.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Re.warn(`Offer received for existing Connection ID:${r}`)),i.type===Gi.Media){const c=new Oa(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Gi.Data){const c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Re.warn(`Received malformed connection type:${i.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!i){Re.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Re.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Re.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(zt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Re.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(zt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Re.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new Oa(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Re.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const i=this._connections.get(e);if(!i)return null;for(const s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Re.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Re.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const i of t)i.close()}disconnect(){if(this.disconnected)return;const e=this.id;Re.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Re.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Re.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(zt.ServerError,t))}};Ru=new WeakMap,Lr(to,Ru,to.DEFAULT_KEY="peerjs");let ka=to;const Db=40,Ub=32,nc=64,Ob=8,Nb=4095,cl=250,ya=150,Sm=86400*7,kb=/^[a-z0-9_-]+$/i,Fb=/^[A-Za-z0-9_]+$/,Bb=new Set(["void","laser","hazard","fence"]);function qn(n,e){return typeof n=="number"&&Number.isFinite(n)&&Math.abs(n)<=e}function Xt(n,e,t){return typeof n!="number"||!Number.isInteger(n)?null:n>=e&&n<=t?n:null}function Cr(n,e,t=null){return typeof n!="string"||n.length===0||n.length>e||t&&!t.test(n)?null:n}function Mm(n){return Cr(n,Ub,kb)}function bm(n){return!n||typeof n!="object"||!qn(n.x,cl)||!qn(n.y,cl)||!qn(n.z,cl*2)?null:{x:n.x,y:n.y,z:n.z,vx:qn(n.vx,ya)?n.vx:0,vy:qn(n.vy,ya)?n.vy:0,vz:qn(n.vz,ya)?n.vz:0,dashing:n.dashing===!0,alive:n.alive!==!1,run:qn(n.run,30)?Math.max(0,n.run):0,grounded:n.grounded===!0,facing:qn(n.facing,Math.PI*4)?n.facing:0,skin:Mm(n.skin)||void 0}}function zb(n,e){const t=bm(n);if(!t)return null;const i=Xt(n.slot,0,e-1);if(i==null)return null;const s=Cr(n.id,nc);return s?{slot:i,id:s,...t}:{slot:i,...t}}function rf(n,e){if(!n||typeof n!="object"||Array.isArray(n))return;const t={};let i=0;for(const[s,r]of Object.entries(n)){if(i>=e)break;const o=Xt(Number(s),0,e-1),a=Xt(r,0,999999);o!=null&&a!=null&&(t[o]=a,i+=1)}return t}function Gb(n){const e=bm(n);if(!e)return null;const t=Xt(n.seq,0,2147483647);return t==null?null:{type:"state",seq:t,...e}}function Tm(n){const e=Xt(n.wallSeq,1,2147483647),t=Xt(n.boxIndex,0,Nb);return e==null||t==null?null:{type:"break",wallSeq:e,boxIndex:t}}function Em(n,e){if(e==null)return null;const t=Cr(n.emoji,Ob);return t==null?null:{type:"emote",slot:e,emoji:t}}function Cm(n,e){if(e==null)return null;const t=Cr(n.id,nc),i={type:"elim",slot:e,cause:Bb.has(n.cause)?n.cause:"void"};return t&&(i.id=t),i}function Vb(n){const e=Cr(n.name,Db,Fb),t=Xt(n.wave,1,9999),i=qn(n.speed,ya)?Math.max(0,n.speed):null,s=Xt(n.seq,1,2147483647),r=qn(n.t,Sm)&&n.t>=0?n.t:null;return e==null||t==null||i==null||s==null||r==null?null:{type:"spawn",name:e,wave:t,speed:i,seq:s,t:r}}function Hb(n,e=16){const t=Xt(n.seed,0,4294967295);if(t==null)return null;const i=[];if(Array.isArray(n.humans))for(const s of n.humans.slice(0,e))Xt(s,0,e-1)!=null&&!i.includes(s)&&i.push(s);return{type:"start",seed:t,humans:i,scores:rf(n.scores,e)}}function Wb(n,e=16){const t=Xt(n.slot,0,e-1);if(t==null)return null;const i={type:"win",slot:t,scores:rf(n.scores,e)},s=Cr(n.id,nc);return s&&(i.id=s),i}function Xb(n,e=16){const t=Xt(n.seq,0,2147483647),i=qn(n.t,Sm)&&n.t>=0?n.t:null;if(t==null||i==null)return null;const s=[];if(Array.isArray(n.p))for(const r of n.p.slice(0,e)){const o=zb(r,e);o&&s.push(o)}return{type:"snap",seq:t,t:i,p:s}}function qb(n,e=16){const t=Xt(n.max,2,64)??e,i={};if(n.slots&&typeof n.slots=="object"&&!Array.isArray(n.slots)){let r=0;for(const[o,a]of Object.entries(n.slots)){if(r>=t)break;Xt(a,1,t-1)!=null&&typeof o=="string"&&o.length<=nc&&(i[o]=a,r+=1)}}return{type:"lobby",count:Xt(n.count,1,t)??1+Object.keys(i).length,max:t,slots:i,scores:rf(n.scores,t)}}function $b(n,e=16){const t=Xt(n.slot,0,63);if(t==null)return null;const i=Xt(n.maxPlayers,2,64)??e;return{type:"welcome",slot:t,maxPlayers:i}}const uu="bd3d-",ah="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Yb(){let n="";for(let e=0;e<4;e++)n+=ah[Math.floor(Math.random()*ah.length)];return n}function of(n){return String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4)}const L={role:"offline",peer:null,code:"",selfId:"",selfSlot:-1,maxPlayers:16,conns:new Map,posConns:new Map,eventConn:null,posConn:null,slotByPeer:new Map,peerBySlot:new Map,peerSkins:new Map,clientStates:new Map,scoresSnapshot:null,localSkin:()=>"cyan",handlers:{}};function jb(n){Object.assign(L.handlers,n)}function bi(n){L.handlers.onStatus&&L.handlers.onStatus(n)}function lo(n){if(!n||!n.open)return!1;const e=n.dataChannel;return!(e&&e.readyState&&e.readyState!=="open")}const Kb=5e3;function Vi(n){!n||!n.__posOpenTimer||(clearTimeout(n.__posOpenTimer),n.__posOpenTimer=0)}function wm(n,e){Vi(n),n.__posOpenTimer=setTimeout(()=>{if(n.__posOpenTimer=0,!lo(n)){e&&e();try{n.close()}catch{}}},Kb)}function Ci(n,e){if(!lo(n))return!1;try{return n.send(e),!0}catch{return!1}}function Am(){for(let n=1;n<L.maxPlayers;n++)if(!L.peerBySlot.has(n))return n;return-1}function Rm(){return{type:"lobby",count:1+L.slotByPeer.size,max:L.maxPlayers,slots:Object.fromEntries(L.slotByPeer),scores:L.scoresSnapshot||void 0}}function fu(){const n=Rm();ri(n),L.handlers.onLobby&&L.handlers.onLobby(n)}function Jb(n){const e=n.metadata&&n.metadata.channel==="pos",t=n.peer;n.on("error",()=>{}),e&&wm(n,()=>{L.posConns.get(t)===n&&L.posConns.delete(t)}),n.on("open",()=>{if(L.role!=="host"||!L.peer)return;if(e){Vi(n),L.posConns.set(t,n);return}if(L.slotByPeer.has(t))return;const i=Am();if(i<0){Ci(n,{type:"full"}),setTimeout(()=>{try{n.close()}catch{}},60);return}L.slotByPeer.set(t,i),L.peerBySlot.set(i,t),L.conns.set(t,n),Ci(n,{type:"welcome",slot:i,maxPlayers:L.maxPlayers}),fu()}),n.on("data",i=>{!i||typeof i!="object"||Zb(t,i)}),n.on("close",()=>{if(Vi(n),e){L.posConns.get(t)===n&&L.posConns.delete(t);return}const i=L.slotByPeer.get(t);L.conns.delete(t),L.slotByPeer.delete(t),L.clientStates.delete(t),L.peerSkins.delete(t),i!=null&&(L.peerBySlot.delete(i),L.handlers.onPeerGone&&L.handlers.onPeerGone(t,i)),L.role==="host"&&fu()})}function Zb(n,e){const t=L.slotByPeer.has(n)?L.slotByPeer.get(n):null;switch(e.type){case"hello":{const i=Mm(e.skin);i&&L.peerSkins.set(n,i),fu();break}case"state":{const i=Gb(e);if(!i)return;if(i.skin&&L.peerSkins.set(n,i.skin),L.clientStates.set(n,i),!L.slotByPeer.has(n)){const s=Am();s>=0&&(L.slotByPeer.set(n,s),L.peerBySlot.set(s,n))}L.handlers.onClientState&&L.handlers.onClientState(n,i);break}case"break":{const i=Tm(e);i&&L.handlers.onRemoteBreak&&L.handlers.onRemoteBreak(i,n);break}case"elim":{const i=Cm(e,t);i&&L.handlers.onRemoteElim&&L.handlers.onRemoteElim(i,n);break}case"emote":{const i=Em(e,t);i&&L.handlers.onRemoteEmote&&L.handlers.onRemoteEmote(i,n);break}}}function Qb(){return L.peer&&_s(!0),new Promise((n,e)=>{let t=0;const i=()=>{t+=1;const s=Yb();L.code=s,L.role="host",L.selfSlot=0;const r=new ka(uu+s,{debug:0});L.peer=r,r.on("open",o=>{L.peer===r&&(L.selfId=o,bi(`SALA ${s} CRIADA — MANDE O CÓDIGO PRA GALERA.`),L.handlers.onLobby&&L.handlers.onLobby(Rm()),n(s))}),r.on("connection",o=>{L.peer===r&&Jb(o)}),r.on("disconnected",()=>{try{r.reconnect()}catch{}}),r.on("error",o=>{if(L.peer===r){if(o&&o.type==="unavailable-id"&&t<4){try{r.destroy()}catch{}i();return}bi(Im(o,s)),e(o)}})};i()})}function e1(n){if(!(!n||typeof n!="object"))switch(n.type){case"welcome":{const e=$b(n,L.maxPlayers);if(!e)return;L.selfSlot=e.slot,L.maxPlayers=e.maxPlayers,bi(`VOCÊ ENTROU NA SALA ${L.code} (VAGA ${e.slot+1}/${L.maxPlayers}).`),L.handlers.onWelcome&&L.handlers.onWelcome(e);break}case"lobby":{const e=qb(n,L.maxPlayers);L.handlers.onLobby&&L.handlers.onLobby(e);break}case"full":bi("SALA CHEIA (16/16) — NÃO COUBE TODO MUNDO.");break;case"start":{const e=Hb(n,L.maxPlayers);e&&L.handlers.onStart&&L.handlers.onStart(e);break}case"win":{const e=Wb(n,L.maxPlayers);e&&L.handlers.onWin&&L.handlers.onWin(e);break}case"spawn":{const e=Vb(n);e&&L.handlers.onSpawn&&L.handlers.onSpawn(e);break}case"break":{const e=Tm(n);e&&L.handlers.onBreak&&L.handlers.onBreak(e);break}case"elim":{const e=Cm(n,Xt(n.slot,0,L.maxPlayers-1));e&&L.handlers.onElim&&L.handlers.onElim(e);break}case"emote":{const e=Em(n,Xt(n.slot,0,L.maxPlayers-1));e&&L.handlers.onEmote&&L.handlers.onEmote(e);break}case"snap":{const e=Xb(n,L.maxPlayers);e&&L.handlers.onSnap&&L.handlers.onSnap(e);break}}}function ch(n,e){n.on("error",()=>{}),e&&wm(n,()=>{L.posConn===n&&(L.posConn=null)}),n.on("open",()=>{Vi(n),L.role==="client"&&(e||Ci(n,{type:"hello",skin:L.localSkin()}))}),n.on("data",t=>e1(t)),n.on("close",()=>{if(Vi(n),L.role==="client"){if(e){L.posConn===n&&(L.posConn=null);return}L.eventConn===n&&(bi("CONEXÃO COM O HOST CAIU."),L.handlers.onDisconnect&&L.handlers.onDisconnect())}})}function Pm(n){const e=of(n);return e.length!==4?(bi("CÓDIGO INVÁLIDO — SÃO 4 LETRAS/NÚMEROS."),Promise.reject(new Error("invalid-code"))):(L.peer&&_s(!0),L.code=e,L.role="client",L.selfSlot=-1,new Promise((t,i)=>{const s=new ka({debug:0});L.peer=s,s.on("open",r=>{if(L.peer!==s)return;L.selfId=r;const o=s.connect(uu+e,{reliable:!0,metadata:{channel:"event"}});L.eventConn=o,ch(o,!1);try{const a=s.connect(uu+e,{reliable:!1,metadata:{channel:"pos"}});L.posConn=a,ch(a,!0)}catch{L.posConn=null}bi(`ENTRANDO NA SALA ${e}…`),t(e)}),s.on("disconnected",()=>{try{s.reconnect()}catch{}}),s.on("error",r=>{L.peer===s&&(r&&r.type==="peer-unavailable"&&_s(!0),bi(Im(r,e)),i(r))})}))}function Im(n,e){const t=n&&n.type?String(n.type):"";return t==="peer-unavailable"?`SALA ${e} NÃO ENCONTRADA — CONFERE O CÓDIGO.`:t==="unavailable-id"?"CÓDIGO JÁ EM USO — TENTA CRIAR OUTRA SALA.":t==="network"||t==="server-error"||t==="socket-error"||t==="socket-closed"?"SEM CONEXÃO COM O BROKER DO PEERJS — TENTA DE NOVO.":`ERRO DE REDE (${t||"desconhecido"}).`}function af(n){return Ci(L.eventConn,n)}function t1(n){return lo(L.posConn)&&Ci(L.posConn,n)?!0:Ci(L.eventConn,n)}function ri(n,e=null){for(const[t,i]of L.conns)e!=null&&t===e||Ci(i,n)}function n1(n){for(const e of L.slotByPeer.keys()){const t=L.posConns.get(e);if(t){if(lo(t)&&Ci(t,n))continue;lo(t)||L.posConns.delete(e)}Ci(L.conns.get(e),n)}}function Lm(){return L.role==="host"?[0,...L.peerBySlot.keys()].sort((n,e)=>n-e):[]}function _s(n=!1){L.handlers.onLeave&&L.handlers.onLeave();const e=L.peer;L.posConn&&Vi(L.posConn),L.eventConn&&Vi(L.eventConn);for(const t of L.posConns.values())Vi(t);if(L.role="offline",L.peer=null,L.code="",L.selfId="",L.selfSlot=-1,L.eventConn=null,L.posConn=null,L.conns.clear(),L.posConns.clear(),L.slotByPeer.clear(),L.peerBySlot.clear(),L.peerSkins.clear(),L.clientStates.clear(),e)try{e.destroy()}catch{}n||bi("FORA DA SALA — MODO SOLO.")}const cf=window.matchMedia("(pointer: coarse)").matches,Fa={low:{id:"low",label:"BAIXO",pixelRatio:1.25,shadows:"off",shadowSize:0,particles:.45,bloom:.5,fixed:1/90,bots:8},medium:{id:"medium",label:"MÉDIO",pixelRatio:1.5,shadows:"basic",shadowSize:512,particles:.8,bloom:.62,fixed:1/120,bots:15},high:{id:"high",label:"ALTO",pixelRatio:2,shadows:"soft",shadowSize:2048,particles:1,bloom:.7,fixed:1/120,bots:15}},Sa=["low","medium","high"];function i1(){try{const n=localStorage.getItem(Ei.quality);if(Sa.includes(n))return n}catch{}return cf?"low":"high"}let wr=i1();const ic=()=>Fa[wr],Es=ic(),s1=Es.bots;let Kn=Es.fixed;const Ba=window.matchMedia("(prefers-reduced-motion: reduce)");function lh(){return Ba.matches?.25:1}const _r=document.getElementById("game-canvas"),rn=new OS({canvas:_r,antialias:!cf,powerPreference:"high-performance"});rn.setPixelRatio(Math.min(Es.pixelRatio,window.devicePixelRatio||1));rn.setSize(window.innerWidth,window.innerHeight);rn.shadowMap.enabled=Es.shadows!=="off";rn.shadowMap.type=Es.shadows==="basic"?Eh:Iu;rn.toneMapping=Lu;rn.toneMappingExposure=1.2;const vn=new tp;vn.background=new ae(263693);vn.fog=new Gu(263693,.014);const On=new hn(64,window.innerWidth/window.innerHeight,.1,400),Ot=CM(vn),Yn=OM(vn);Yn.setDensity(Es.particles);const uh=[new ae(263693),new ae(460308),new ae(266266),new ae(722196),new ae(135695),new ae(919568),new ae(264730),new ae(656402)],r1=new ae(793402),o1=[new ae(3895208),new ae(4870046),new ae(3903392),new ae(6965936),new ae(3907706),new ae(10508874),new ae(4874176),new ae(9063088)],a1=[new ae(12576511),new ae(13223679),new ae(11993076),new ae(15122687),new ae(13041620),new ae(16766134),new ae(13030655),new ae(15120127)],fh=["rgba(46, 230, 255, 0.45)","rgba(125, 107, 255, 0.45)","rgba(61, 232, 208, 0.45)","rgba(192, 107, 255, 0.45)","rgba(157, 255, 107, 0.45)","rgba(255, 143, 94, 0.45)","rgba(75, 140, 255, 0.45)","rgba(255, 107, 214, 0.45)"],oi=new GS(rn);oi.setPixelRatio(Math.min(Es.pixelRatio,window.devicePixelRatio||1));oi.setSize(window.innerWidth,window.innerHeight);oi.addPass(new VS(vn,On));const c1=.7,uo=new mr(new he(window.innerWidth,window.innerHeight),c1,.5,.62);oi.addPass(uo);oi.addPass(new XS);function lf(){uo.enabled=wr!=="low",uo.strength=Ba.matches?.32:ic().bloom}lf();typeof Ba.addEventListener=="function"&&Ba.addEventListener("change",lf);function l1(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),i=t.createLinearGradient(0,0,128,128);i.addColorStop(0,"#fff6cf"),i.addColorStop(.42,"#ffcf3d"),i.addColorStop(1,"#e07a06"),t.fillStyle=i,t.fillRect(0,0,128,128);for(let r=0;r<24;r++){const o=Math.random()*128,a=Math.random()*128;t.fillStyle=`rgba(255, 250, 214, ${.06+Math.random()*.14})`,t.beginPath(),t.moveTo(o,a),t.lineTo(o+(Math.random()*2-1)*34,a+Math.random()*30),t.lineTo(o+(Math.random()*2-1)*30,a+(Math.random()*2-1)*34),t.closePath(),t.fill()}t.strokeStyle="rgba(22, 10, 0, 0.96)",t.lineWidth=3.8;for(let r=0;r<12;r++){let o=Math.random()*128,a=Math.random()*128;t.beginPath(),t.moveTo(o,a);for(let c=0;c<4;c++)o+=(Math.random()*2-1)*27,a+=(Math.random()*2-1)*27,t.lineTo(o,a);t.stroke()}t.strokeStyle="rgba(255, 226, 140, 0.68)",t.lineWidth=.9;for(let r=0;r<7;r++){let o=Math.random()*128,a=Math.random()*128;t.beginPath(),t.moveTo(o,a);for(let c=0;c<3;c++)o+=(Math.random()*2-1)*19,a+=(Math.random()*2-1)*19,t.lineTo(o,a);t.stroke()}t.strokeStyle="rgba(24, 13, 0, 0.98)",t.lineWidth=9,t.strokeRect(4.5,4.5,119,119),t.fillStyle="rgba(30, 16, 0, 0.9)";for(const[r,o]of[[11,11],[117,11],[11,117],[117,117]])t.beginPath(),t.arc(r,o,3.4,0,Math.PI*2),t.fill();const s=new pr(e);return s.colorSpace=jt,s}const u1=l1();function f1(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,128,128),t.strokeStyle="rgba(96, 96, 96, 0.92)",t.lineWidth=18;for(let s=-128;s<256;s+=34)t.beginPath(),t.moveTo(s,0),t.lineTo(s-128,128),t.stroke();t.strokeStyle="rgba(215, 215, 215, 0.5)",t.lineWidth=3;for(let s=-128;s<256;s+=34)t.beginPath(),t.moveTo(s-9,0),t.lineTo(s-128-9,128),t.stroke();t.strokeStyle="rgba(18, 18, 18, 0.85)",t.lineWidth=7,t.strokeRect(3.5,3.5,121,121),t.fillStyle="rgba(10, 10, 10, 0.9)";for(const[s,r]of[[10,10],[118,10],[10,118],[118,118]])t.beginPath(),t.arc(s,r,2.8,0,Math.PI*2),t.fill();const i=new pr(e);return i.colorSpace=jt,i.wrapS=no,i.wrapT=no,i}const d1=f1(),h1=[3073791,10309341,5439309,16724869],p1=[10483967,14264063,12910520,16757716],dh=h1.map(n=>new Pt({color:n,emissive:n,emissiveIntensity:.44,roughness:.32,metalness:.16})),cs={break:new Pt({map:u1,color:16761402,emissive:16751122,emissiveIntensity:.72,roughness:.24,metalness:.55,transparent:!0,opacity:.97}),hazard:new Pt({map:d1,color:2031622,emissive:2031622,emissiveIntensity:.2,roughness:.62,metalness:.34}),bounce:new Pt({color:338470,emissive:1960374,emissiveIntensity:.85,roughness:.26,metalness:.35}),laser:new Rt({color:new ae(16723311).multiplyScalar(2.6),transparent:!0,opacity:.92,blending:yi,depthWrite:!1}),laserCore:new Rt({color:new ae(16767462).multiplyScalar(2.2),transparent:!0,opacity:.95,blending:yi,depthWrite:!1})},hh=new _i(.13,.38,6),du=new Pt({color:16725576,emissive:16718382,emissiveIntensity:1.1,roughness:.3,metalness:.35});function Ma(n,e=1.8){return new Kr({color:new ae(n).multiplyScalar(e)})}const m1=p1.map(n=>Ma(n,1.9)),ba={break:Ma(2758144,1),hazard:Ma(16738938,1.9),bounce:Ma(10354665,2.2)},g1=new ae(16738938),Lt=[];let _1=0;const v1={break:{mat:cs.break,edge:ba.break},hazard:{mat:cs.hazard,edge:ba.hazard},bounce:{mat:cs.bounce,edge:ba.bounce},laser:{mat:cs.laser,edge:null},laserHigh:{mat:cs.laser,edge:null}},hu=new pt(1,1,1),x1=new Hg(hu);function sc(n,e,t=xt.spawnZ){const i=new Je;i.position.z=t,n.boxes.forEach((c,l)=>{c.boxIndex=l});const s=Math.floor(Math.random()*dh.length),r=dh[s],o=m1[s];for(const c of n.boxes){const l=v1[c.kind]||null,u=l?l.mat:r,f=l?l.edge:o,d=new Je;d.position.set(c.x,c.y,c.z);const m=c.laser?1:c.w>=2.2?Math.max(2,Math.round(c.w/Math.max(1.25,Math.min(1.8,c.h)))):1,_=c.w/m;for(let x=0;x<m;x++){const g=new Pe(hu,u);if(g.position.x=-c.w/2+(x+.5)*_,g.scale.set(_,c.h,c.d),g.castShadow=!0,g.receiveShadow=!0,f&&g.add(new ca(x1,f)),c.laser){const p=new Pe(hu,cs.laserCore);p.scale.set(.985,.34,.3),g.add(p)}d.add(g)}if(c.hazard){const x=Math.max(2,Math.round(c.w/.55)),g=Math.max(1,Math.round(c.d/.55));for(let p=0;p<x;p++)for(let y=0;y<g;y++){const E=new Pe(hh,du);E.position.set(-c.w/2+(p+.5)*(c.w/x),c.h/2+.17,-c.d/2+(y+.5)*(c.d/g)),E.castShadow=!0,d.add(E)}}if(i.add(d),c.mesh=d,c.hazard&&c.h>1.3){const x=Math.max(2,Math.round(c.w/.7)),g=Math.max(2,Math.round(c.h/.7)),p=c.d/2+.19;for(let y=0;y<x;y++)for(let E=0;E<g;E++){const M=new Pe(hh,du);M.rotation.x=Math.PI/2,M.position.set(-c.w/2+(y+.5)*(c.w/x),-c.h/2+(E+.5)*(c.h/g),p),M.castShadow=!0,d.add(M)}}}vn.add(i);const a={group:i,boxes:n.boxes,speed:e,name:n.name,fallVy:0};return a.id=`${n.name||"wall"}-${_1+=1}`,a}function mo(n){vn.remove(n.group)}function Dm(n,e,t){const i=gp(e,n);vn.add(i.group),vn.add(i.shadow),i.dashRing&&vn.add(i.dashRing);const s={index:t,isPlayer:n,color:e,bean:i,pos:new I,vel:new I,prevY:0,grounded:!0,coyote:0,jumpBuffer:0,dashTime:0,dashCd:0,dashReadyState:!0,dashUsed:!1,stun:0,hazardCd:0,bounceCd:0,alive:!0,deadTimer:0,runSpeed:0,facing:0,trailColor:e,skill:1,dashSkill:1,dashRisk:.25,jumpLead:2.5,jumpError:.2,reaction:.1,trailTimer:0,bumpCd:0,lastCause:"void",preferredX:0,lastDecision:null,aiTimer:0,celebrating:!1,dec:{mx:0,mz:0,jump:!1,dash:!1,dx:0,dz:-1}};return vs(s,0,0),s}function vs(n,e,t){n.pos.set(e,0,t),n.vel.set(0,0,0),n.prevY=0,n.grounded=!0,n.coyote=0,n.jumpBuffer=0,n.dashTime=0,n.dashCd=0,n.dashReadyState=!0,n.dashUsed=!1,n.stun=0,n.hazardCd=0,n.bounceCd=0,n.alive=!0,n.deadTimer=0,n.runSpeed=0,n.facing=0,n.aiTimer=0,n.trailTimer=0,n.bumpCd=0,n.lastCause="void",n.lastDecision=null,n.celebrating=!1,n.dec.mx=0,n.dec.mz=0,n.dec.jump=!1,n.dec.dash=!1,n.bean.group.visible=!0,n.bean.group.position.set(e,0,t),n.bean.group.rotation.set(0,0,0),n.bean.body.rotation.set(0,0,0),n.bean.body.position.y=.7,n.bean.armL.rotation.set(0,0,-.16),n.bean.armR.rotation.set(0,0,.16),n.bean.legL.rotation.x=0,n.bean.legR.rotation.x=0,n.bean.shadow.visible=!0,n.bean.shadow.position.set(e,.02,t)}const ph=["Chunky Lamb","SparkzBloss","Orange Moose","LemonPop","NinjaBean","TurboFox","PixelKing","BouncyBee","Captain Wobble","SneakyPanda","BloopTrooper","MangoMoose","DiscoDonkey","WaffleWizard","TurboTurtle","CosmicCoyote","PicklePete","JellyJam","RocketRaccoon","SugarGlider"],_e=Dm(!0,7658751,0),Et=[];for(let n=0;n<s1;n++){const e=Vd[n%Vd.length],t=Dm(!1,e.body,n+1);Ka(t.bean,e),t.trailColor=e.trail,t.netSkinId=e.id,Et.push(t)}const ci=[_e,...Et],D={mode:"menu",time:0,wave:1,spawnIndex:0,spawnTimer:At.firstDelay,winTimer:0,deadTimer:0,deadReason:"",endless:!1,shake:0,fovKick:0,bestTime:0,bestWave:0,selectedSkin:"cyan",deaths:[],breakCombo:0,comboTimer:0,quality:wr,autoplay:!1,spectating:!1,spectateSlot:-1,spectatePending:!1},Y={hud:document.getElementById("hud"),alive:document.getElementById("hud-alive"),wave:document.getElementById("hud-wave"),time:document.getElementById("hud-time"),best:document.getElementById("hud-best"),botGen:document.getElementById("bot-gen"),mute:document.getElementById("hud-mute"),toast:document.getElementById("toast"),killFeed:document.getElementById("kill-feed"),flash:document.getElementById("wave-flash"),impact:document.getElementById("impact-flash"),touch:document.getElementById("touch-controls"),screens:{menu:document.getElementById("screen-menu"),pause:document.getElementById("screen-pause"),win:document.getElementById("screen-win"),dead:document.getElementById("screen-dead")},menuBest:document.getElementById("menu-best"),menuWaveBest:document.getElementById("menu-wave-best"),skinHint:document.getElementById("skin-hint"),btnQuality:document.getElementById("btn-quality"),btnBotReset:document.getElementById("btn-bot-reset"),onlinePanel:document.getElementById("online-panel"),btnOnline:document.getElementById("btn-online"),btnCreateRoom:document.getElementById("btn-create-room"),btnCopyRoom:document.getElementById("btn-copy-room"),btnJoinRoom:document.getElementById("btn-join-room"),btnOnlineBack:document.getElementById("btn-online-back"),roomCode:document.getElementById("room-code"),roomCount:document.getElementById("room-count"),inputRoomCode:document.getElementById("input-room-code"),onlineStatus:document.getElementById("online-status"),btnStartOnline:document.getElementById("btn-start-online"),spectateBar:document.getElementById("spectate-bar"),spectateLabel:document.getElementById("spectate-label"),btnSpectateSwap:document.getElementById("btn-spectate-next"),btnSpectateExit:document.getElementById("btn-spectate-exit"),btnAgain:document.getElementById("btn-again"),btnRetry:document.getElementById("btn-retry"),btnLeaveWin:document.getElementById("btn-leave-win"),btnLeaveDead:document.getElementById("btn-leave-dead"),btnLeaveMatch:document.getElementById("btn-leave-match"),roomScoreboard:document.getElementById("room-scoreboard"),emoteBar:document.getElementById("emote-bar"),btnPauseLeave:document.getElementById("btn-pause-leave"),btnSkinsDrawer:document.getElementById("btn-skins-drawer"),skinDrawer:document.getElementById("skin-drawer"),btnHowto:document.getElementById("btn-howto"),howtoModal:document.getElementById("howto-modal"),btnHowtoClose:document.getElementById("btn-howto-close"),hudAliveMax:document.getElementById("hud-alive-max"),winWave:document.getElementById("win-wave"),winTime:document.getElementById("win-time"),winBest:document.getElementById("win-best"),deadReason:document.getElementById("dead-reason"),deadWave:document.getElementById("dead-wave"),deadTime:document.getElementById("dead-time"),deadBest:document.getElementById("dead-best")},pu={applyingRemoteBreak:!1},An=LM({walls:Lt,bots:Et,onBrainChange:()=>{Y.botGen&&rs(Y.botGen,"gen",String(An.getBrain().generation))}}),kt=DM({walls:Lt,characters:ci,player:_e,fx:Yn,audio:Ct,state:D,net:L,netBroadcast:ri,netSendToHost:af,netFlags:pu,eliminate:km,penalizeLastDecision:An.penalizeLastDecision,showToast:li,triggerImpact:Nm});function mu(){return Math.min(ic().pixelRatio,window.devicePixelRatio||1)}function uf(n,{persist:e=!0}={}){const t=Fa[n]||Fa.high;wr=t.id,Kn=t.fixed,D.quality=t.id;const i=Math.min(t.pixelRatio,window.devicePixelRatio||1);rn.setPixelRatio(i),oi.setPixelRatio(i),rn.setSize(window.innerWidth,window.innerHeight),oi.setSize(window.innerWidth,window.innerHeight);const s=t.shadows!=="off";rn.shadowMap.enabled=s,rn.shadowMap.type=t.shadows==="basic"?Eh:Iu;const r=Ot.dir;if(r&&(r.castShadow=s,s&&r.shadow.mapSize.set(t.shadowSize,t.shadowSize),r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null)),Yn.setDensity(t.particles),lf(),rn.shadowMap.needsUpdate=!0,Y.btnQuality&&(Y.btnQuality.textContent=`GRÁFICOS: ${t.label}`),e)try{localStorage.setItem(Ei.quality,t.id)}catch{}return t}function Um(){const n=Sa[(Sa.indexOf(wr)+1)%Sa.length];uf(n),Ct.init(),Ct.ui(),li(`GRÁFICOS: ${Fa[n].label}`,"wave")}function y1(){try{D.bestTime=parseFloat(localStorage.getItem(Ei.bestTime)||"0")||0,D.bestWave=parseInt(localStorage.getItem(Ei.bestWave)||"0",10)||0}catch{D.bestTime=0,D.bestWave=0}D.selectedSkin=S1()}function ff(){try{D.time>D.bestTime&&(D.bestTime=D.time,localStorage.setItem(Ei.bestTime,String(D.bestTime))),D.wave>D.bestWave&&(D.bestWave=D.wave,localStorage.setItem(Ei.bestWave,String(D.bestWave)))}catch{}pf(),Om()}function S1(){try{const n=localStorage.getItem(Ei.selectedSkin);if(n&&Wi.some(e=>e.id===n))return n}catch{}return Wi[0].id}function M1(n){try{localStorage.setItem(Ei.selectedSkin,n)}catch{}}function vr(n){return Wi.find(e=>e.id===n)||Wi[0]}function df(n){return n.unlockWave<=1||D.bestWave>=n.unlockWave}function b1(n){Ka(_e.bean,n),_e.trailColor=n.trail,_e.bean.group.rotation.y=Math.PI}function hf(n,{silent:e=!1}={}){const t=vr(n);return df(t)?(D.selectedSkin=t.id,b1(t),M1(t.id),pf(),e||(Ct.init(),Ct.ui()),!0):(e||(li(`BLOQUEADA: ONDA ${t.unlockWave}`,"wave"),Ct.init(),Ct.ui()),!1)}function pf(){const n=document.getElementById("skin-picker");if(n){for(const e of n.querySelectorAll(".skin-dot")){const t=vr(e.dataset.skin),i=df(t);e.classList.toggle("locked",!i),e.classList.toggle("active",i&&D.selectedSkin===t.id),e.title=i?t.name:`${t.name} — desbloqueia na onda ${t.unlockWave}`,e.setAttribute("aria-label",i?t.name:`${t.name} (bloqueada, onda ${t.unlockWave})`);const s=e.querySelector(".skin-lock");s&&s.setAttribute("aria-hidden",i?"true":"false")}jr(vr(D.selectedSkin))}}function jr(n){if(!Y.skinHint)return;const e=df(n);Y.skinHint.textContent=e?n.tier?`${n.name} · ${n.tier}`:n.name:`DESBLOQUEIA NA ONDA ${n.unlockWave}`,Y.skinHint.classList.toggle("locked",!e)}let za={};function T1(){const n=document.getElementById("skin-picker");if(n){n.innerHTML="";for(const e of Wi){const t=document.createElement("button");t.type="button",t.className="skin-dot skin-card",t.dataset.skin=e.id,t.dataset.tier=e.tier||"",t.dataset.unlock=`ONDA ${e.unlockWave}`,t.style.setProperty("--skin-color",`#${e.shirt.toString(16).padStart(6,"0")}`);const i=document.createElement("span");i.className="skin-portrait";const s=za&&za[e.id];if(s){const a=document.createElement("img");a.className="skin-thumb",a.src=s,a.alt="",a.draggable=!1,a.decoding="async",i.appendChild(a)}else{const a=document.createElement("span");a.className="skin-swatch",i.appendChild(a)}t.appendChild(i);const r=document.createElement("span");r.className="skin-card-name",r.textContent=e.name,t.appendChild(r);const o=document.createElement("span");o.className="skin-lock",o.setAttribute("aria-hidden","true"),t.appendChild(o),t.addEventListener("click",()=>hf(e.id)),t.addEventListener("pointerenter",()=>jr(e)),t.addEventListener("pointerleave",()=>jr(vr(D.selectedSkin))),t.addEventListener("focus",()=>jr(e)),t.addEventListener("blur",()=>jr(vr(D.selectedSkin))),n.appendChild(t)}pf()}}function xr(n){return`${Math.max(0,n).toFixed(1)}s`}function Om(){const n=D.bestTime>0,e=n?xr(D.bestTime):"—";Y.menuBest.textContent=e,Y.best.textContent=e,Y.menuWaveBest&&(Y.menuWaveBest.textContent=String(D.bestWave)),Y.menuBest.classList.toggle("is-hot",n),Y.best.classList.toggle("is-hot",n)}function xn(n){for(const[t,i]of Object.entries(Y.screens))i.classList.toggle("hidden",t!==n);const e=n===null||n==="pause";Y.hud.classList.toggle("hidden",!e),Y.touch&&Y.touch.classList.toggle("on",n===null),Ct.setArcadeMusic(n===null)}let Qr=null;function li(n,e=""){Y.toast.textContent=n,Y.toast.className="toast",e&&Y.toast.classList.add(e),Y.toast.offsetWidth,Y.toast.classList.add("show"),Qr&&clearTimeout(Qr),Qr=setTimeout(()=>Y.toast.classList.remove("show"),2200)}function E1(n){const e=Y.killFeed;if(!e)return;const t=document.createElement("div");for(t.className="kill-line",t.textContent=n,e.appendChild(t);e.children.length>3;)e.removeChild(e.firstElementChild);setTimeout(()=>{t.parentNode===e&&e.removeChild(t)},2500)}function Nm(){Y.impact.classList.remove("hit"),Y.impact.offsetWidth,Y.impact.classList.add("hit")}const mh={alive:"",wave:"",time:"",best:"",gen:""};function rs(n,e,t){mh[e]!==t&&(mh[e]=t,n.textContent=t)}function qi(){let n,e=ci.length;if(L.role!=="offline"&&ti){n=0;for(const t of ti)t.alive&&n++;e=ti.size}else n=(_e.alive?1:0)+Et.reduce((t,i)=>t+(i.alive?1:0),0);rs(Y.alive,"alive",String(n)),Y.hudAliveMax&&rs(Y.hudAliveMax,"aliveMax",`/${e}`),rs(Y.wave,"wave",String(D.wave)),rs(Y.time,"time",D.time.toFixed(1)),rs(Y.best,"best",D.bestTime>0?xr(D.bestTime):"—"),Y.botGen&&rs(Y.botGen,"gen",String(An.getBrain().generation))}const gu=new I;function km(n,e){if(!n.alive)return;n.isPlayer||An.penalizeLastDecision(n);const t=e||n.lastCause||"void";if(n.lastCause=t,n.alive=!1,n.deadTimer=0,n.dashTime=0,D.mode==="playing"||D.mode==="dying")if(L.role==="host"){const r=n.isPlayer?0:Et.indexOf(n)+1;(n.isPlayer||r>0)&&ri({type:"elim",slot:r,id:_f(r),cause:t})}else L.role==="client"&&n.isPlayer&&af({type:"elim",slot:L.selfSlot,id:L.selfId,cause:t});const i=t==="fence"?16738858:t==="hazard"?16723263:n.isPlayer?15268863:n.color,s=gu.set(n.pos.x,n.pos.y+.6,n.pos.z);if(Yn.burst(s,i,t==="fence"?34:22,{speed:t==="fence"?9:7,up:t==="fence"?10:8,life:1.1,size:.17,grav:-16}),t==="fence"&&Yn.burst(s,16773572,10,{speed:11,up:11,life:.5,size:.1,grav:-8,glow:!0}),D.mode!=="menu"){if(n.isPlayer)(t==="laser"||t==="fence")&&Ct.laser(),Ct.eliminate(),D.shake=.9,D.fovKick=Math.max(D.fovKick,6),D.mode="dying",D.deadReason=t==="fence"?"você tocou na cerca de laser.":t==="laser"?"o laser te atingiu.":t==="hazard"?"você tocou nos espinhos vermelhos.":"você caiu no vazio.",(t==="fence"||t==="laser")&&Nm(),D.deadTimer=1.15,L.role!=="offline"&&Cs().length>0&&(D.spectatePending=!0),ff(),qi();else{const r=_e.alive?_e.pos.distanceTo(n.pos):30;Ct.eliminate(Math.max(.1,.75-r/70));const o=t==="laser"?"LASER":t==="fence"?"CERCA":t==="hazard"?"ESPINHOS":"VAZIO";E1(`BOT #${n.index} → ${o}`),D.deaths.push({t:+D.time.toFixed(1),bot:n.index,x:+n.pos.x.toFixed(1),y:+n.pos.y.toFixed(1),z:+n.pos.z.toFixed(1),cause:t,laser:t==="laser",hazard:t==="hazard",fence:t==="fence"}),qi(),L.role==="offline"&&!D.endless&&_e.alive&&Et.every(a=>!a.alive)&&(D.winTimer=1.5)}oc()}}function mf(n,e){n.alive||(n.deadTimer+=e,n.vel.y+=tt.gravity*e,n.pos.addScaledVector(n.vel,e),n.bean.group.rotation.z+=e*2.2,n.deadTimer>2.4&&(n.bean.group.visible=!1,n.bean.shadow.visible=!1))}function C1(){Y.flash.style.setProperty("--wave-color",fh[(D.wave-1)%fh.length]),Y.flash.classList.remove("pulse"),Y.flash.offsetWidth,Y.flash.classList.add("pulse"),D.fovKick=Math.max(D.fovKick,3.2)}let _u=null,Ta=null,vu=null,Ga=null,xu=null,Fm=0,Bm=0,w1=0,yu=-1,Qo=0;const Gn={active:!1,target:0,at:0},Va=new Map;let ti=null,Su=!1;const Rn=new Map;let ll="";const gh=1/30;function gf(n){return n===0?_e:Et[n-1]||null}function go(n){return n===L.selfSlot?_e:Va.get(n)||null}function zm(){Va.clear();let n=0;for(let e=0;e<L.maxPlayers;e++)e!==L.selfSlot&&n<Et.length&&Va.set(e,Et[n++])}function _f(n){return n===0?"host":L.peerBySlot.get(n)||`bot:${n}`}function A1(n){if(n===0)return D.selectedSkin;const e=L.peerBySlot.get(n);return e?L.peerSkins.get(e)||"cyan":null}function Gm(n,e){!n||!e||!Number.isFinite(e.x)||!Number.isFinite(e.y)||!Number.isFinite(e.z)||(n.netTarget||(n.netTarget={x:n.pos.x,y:n.pos.y,z:n.pos.z}),n.netTarget.x=e.x,n.netTarget.y=e.y,n.netTarget.z=e.z,n.netVy=e.vy||0,n.netVx=e.vx||0,n.netVz=e.vz||0,n.netAt=performance.now()/1e3,n.netRun=e.run||0,n.netFacing=e.facing||0,n.netDashing=!!e.dashing,e.alive===!1&&n.alive&&(n.alive=!1,n.deadTimer=0,n.dashTime=0))}function _h(n,e){if(!n.netTarget)return;const t=n.netAt?Math.min(.08,Math.max(0,performance.now()/1e3-n.netAt)):0,i=n.netTarget.x+(n.netVx||0)*t,s=n.netTarget.y+(n.netVy||0)*t,r=n.netTarget.z+(n.netVz||0)*t,o=1-Math.exp(-e*12),a=1-Math.exp(-e*20);n.pos.x+=(i-n.pos.x)*o,n.pos.y+=(s-n.pos.y)*o,n.pos.z+=(r-n.pos.z)*a,n.vel.x=0,n.vel.z=0,n.vel.y=n.netVy||0,n.runSpeed=n.netRun||0,n.facing=n.netFacing||0,n.grounded=n.pos.y<=.02,n.dashTime=n.netDashing?Math.max(n.dashTime,.05):0}function vh(n){const e=tt.player.radius,t=tt.bodyH;for(const i of Lt){const s=i.group.position.z;if(!(Math.abs(s-n.pos.z)>9))for(const r of i.boxes){if(r.broken||r.laser||Math.abs(n.pos.x-r.x)>=r.w/2+e)continue;const o=s+r.z;if(Math.abs(n.pos.z-o)>=r.d/2+e)continue;const a=r.y+r.h/2,c=r.y-r.h/2;if(!(n.pos.y>=a||n.pos.y+t<=c)){n.pos.y>a*.7?(n.pos.y=a,n.netTarget&&(n.netTarget.y=a)):(n.pos.z=o+r.d/2+e,n.netTarget&&(n.netTarget.z=n.pos.z));return}}}}function xh(){if(L.role!=="offline")for(let n=0;n<Et.length;n++){const e=Et[n];e.alive&&(L.role==="client"||L.peerBySlot.has(n+1))&&vh(e)}}const $i=new Set;function or(n){if(!n||!n.netTag)return;const e=n.netTag;e.parent?e.parent.remove(e):n.bean&&n.bean.group&&n.bean.group.remove(e);const t=e.material;if(t){const i=t.map;t.map=null,i&&i.dispose(),t.dispose()}n.netTag=null,n.netTagText=null,n.netTagVariant=null}function _o(){for(const n of ci)or(n)}function qr(n,e,t="human"){if(!n||!n.bean)return;if(e==null){or(n);return}if(n.netTag&&n.netTagText===e&&n.netTagVariant===t)return;or(n);const i=EM(e,t);n.bean.group.add(i),n.netTag=i,n.netTagText=e,n.netTagVariant=t}function R1(){if(!(D.mode==="playing"||D.mode==="dying")){_o();return}if(L.role==="offline"){or(_e);for(let e=0;e<Et.length;e++)qr(Et[e],ph[e%ph.length],"bot");return}if(L.role==="host"){qr(_e,"HOST");for(let e=0;e<Et.length;e++){const t=e+1;L.peerBySlot.has(t)?qr(Et[e],`P${t+1}`):or(Et[e])}return}for(let e=0;e<L.maxPlayers;e++){const t=go(e);t&&(e===0?qr(t,"HOST"):e===L.selfSlot||$i.has(e)?qr(t,`P${e+1}`):or(t))}}function vf(n){return L.role==="host"?gf(n):L.role==="client"?go(n):null}function xf(n){return n===0?"HOST":`P${n+1}`}function yf(){if(L.role==="host")return Lm();if(L.role==="client"){const n=new Set([0]);L.selfSlot>=0&&n.add(L.selfSlot);for(const e of $i)n.add(e);return[...n].sort((e,t)=>e-t)}return[]}function Cs(){return yf().filter(n=>{const e=vf(n);return e&&e.alive})}function xs(){if(!Y.spectateBar)return;const n=L.role!=="offline"&&D.spectating&&(D.mode==="playing"||D.mode==="dying");Y.spectateBar.classList.toggle("hidden",!n),n&&(Y.spectateLabel&&(Y.spectateLabel.textContent=`ASSISTINDO: ${xf(D.spectateSlot)}`),Y.btnSpectateSwap&&(Y.btnSpectateSwap.style.display=Cs().length>=2?"inline-flex":"none"))}function Vm(n=1){if(!D.spectating)return;const e=Cs();if(e.length<2)return;const t=Math.max(0,e.indexOf(D.spectateSlot));D.spectateSlot=e[(t+n+e.length)%e.length],xs()}function P1(){const n=Cs();if(D.spectatePending=!1,!n.length){fc();return}D.spectating=!0,D.spectateSlot=n[0],D.mode="playing",xn(null),xs(),li(`ASSISTINDO: ${xf(D.spectateSlot)}`)}function rc(){const n=L.role!=="offline";D.spectating=!1,D.spectateSlot=-1,D.spectatePending=!1,n&&_s(),_o(),D.mode="menu",uc(),xn("menu"),xs(),Hm(),li(n?"SAIU DA SALA":"VOLTOU AO MENU")}function Hm(){if(!Y.btnLeaveMatch)return;const n=!D.spectating&&(D.mode==="playing"||D.mode==="dying");Y.btnLeaveMatch.style.display=n?"inline-flex":"none"}function Wm(){const n=L.role!=="offline";rc(),n&&(Ar(!0),ni())}function I1(){if(!D.spectating)return!1;const n=Cs(),e=L.role==="host"?0:L.selfSlot;return!n.length||n.length===1&&!n.includes(e)?(D.spectating=!1,D.spectateSlot=-1,xs(),fc(),!0):(n.includes(D.spectateSlot)||(D.spectateSlot=n[0],xs()),!1)}function Xm(){const n=new Set;if(L.role==="host"){n.add(_e);for(const e of L.peerBySlot.keys()){const t=Et[e-1];t&&n.add(t)}}else if(L.role==="client"){n.add(_e);const e=new Set([0]);L.selfSlot>=0&&e.add(L.selfSlot);for(const t of $i)e.add(t);for(const t of e){const i=go(t);i&&n.add(i)}}return n}function L1(){if(L.role==="offline"){ti=null;return}const n=Xm();ti=n;for(const e of ci)n.has(e)||(e.alive=!1,e.bean.group.visible=!1,e.bean.shadow.visible=!1)}function yh(){if(L.role==="offline"){ti=null;return}const n=Xm(),e=ti;if(ti=n,!(D.mode!=="playing"&&D.mode!=="dying")){for(const t of ci){const i=n.has(t),s=e?e.has(t):i;i&&!s?(t.alive=!0,t.deadTimer=0,t.bean.group.visible=!0,t.bean.shadow.visible=!0):i||(t.alive=!1,t.bean.group.visible=!1,t.bean.shadow.visible=!1)}qi()}}function yr(){L.scoresSnapshot=Object.fromEntries(Rn)}function Sf(n){if(!(!n||typeof n!="object")){Rn.clear();for(const[e,t]of Object.entries(n))Rn.set(Number(e),Number(t)||0);yr()}}function D1(){const n=Y.roomScoreboard;if(!n)return;const e=L.role!=="offline"&&D.mode!=="menu";if(n.style.display=e?"":"none",!e){ll="";return}const t=yf().map(i=>`${xf(i)} ${Rn.get(i)||0}🏆`).join(" × ");t!==ll&&(ll=t,n.textContent=t)}function oc(){if(L.role==="offline"||D.endless||D.mode!=="playing"&&D.mode!=="dying"||yf().length<2)return;const n=Cs();if(n.length!==1)return;const e=n[0],t=L.role==="host"?e===0:e===L.selfSlot;if(L.role==="host"){if(Su)return;Su=!0,Rn.set(e,(Rn.get(e)||0)+1),yr(),ri({type:"win",slot:e,id:_f(e),scores:Object.fromEntries(Rn)}),t&&(D.winTimer=Math.max(D.winTimer,1.5))}else t&&_e.alive&&(D.winTimer=Math.max(D.winTimer,1.5))}function U1(n){n.scores?Sf(n.scores):(Rn.set(n.slot,(Rn.get(n.slot)||0)+1),yr()),!(D.mode==="win"||D.mode==="dead")&&(D.spectating=!1,D.spectateSlot=-1,D.spectatePending=!1,n.slot===L.selfSlot?Cf():(D.deadReason||(D.deadReason="o último humano da sala venceu."),fc()),xs())}function qm(){const n=L.role;Y.btnAgain&&(n==="host"?(Y.btnAgain.textContent="REVANCHE",Y.btnAgain.disabled=!1):n==="client"?(Y.btnAgain.textContent="AGUARDANDO HOST...",Y.btnAgain.disabled=!0):(Y.btnAgain.textContent="JOGAR DE NOVO",Y.btnAgain.disabled=!1)),Y.btnRetry&&(n==="host"?(Y.btnRetry.textContent="REVANCHE",Y.btnRetry.disabled=!1):n==="client"?(Y.btnRetry.textContent="AGUARDANDO HOST...",Y.btnRetry.disabled=!0):(Y.btnRetry.innerHTML="TENTAR DE NOVO <kbd>R</kbd>",Y.btnRetry.disabled=!1));const e=n!=="offline";Y.btnLeaveWin&&(Y.btnLeaveWin.style.display=e?"inline-flex":"none"),Y.btnLeaveDead&&(Y.btnLeaveDead.style.display=e?"inline-flex":"none")}function $m(){if(L.role==="host"){ac();return}L.role!=="client"&&lc()}function Sh(n,e,t){if(!n.alive){if(ti&&!ti.has(n))return;mf(n,t);return}if(L.role==="client"){_h(n,t);return}if(L.role==="host"&&L.peerBySlot.has(e+1)){_h(n,t);return}kt.simulateCharacter(n,t,An.botIntent(n,t))}function Mh(n,e){const t=Lt.find(s=>s.netSeq===n);if(!t||!Number.isInteger(e)||e<0||e>=t.boxes.length)return!1;const i=t.boxes[e];if(!i||i.broken)return!1;pu.applyingRemoteBreak=!0;try{kt.breakBox(t,i,null)}finally{pu.applyingRemoteBreak=!1}return!0}function bh(n){const e=L.role==="host"?gf(n.slot):go(n.slot);!e||!e.alive||(e.alive=!1,e.deadTimer=0,e.dashTime=0,oc(),qi())}const Mf=["😂","💀","👑","🔥"];function Ym(n,e){n&&Mf.includes(e)&&vp(n.bean,e,dn)}function jm(n){!Mf.includes(n)||D.spectating||(vp(_e.bean,n,dn),L.role==="host"?ri({type:"emote",slot:0,emoji:n}):L.role==="client"&&af({type:"emote",slot:L.selfSlot,emoji:n}))}function O1(n){Ym(go(n.slot),n.emoji)}function N1(n,e){const t=L.slotByPeer.get(e);t!=null&&Ym(gf(t),n.emoji),ri(n,e)}function k1(){Y.emoteBar&&(Y.emoteBar.style.display=D.mode==="playing"?"flex":"none")}function Km(n,e){if(!n||!e||n.netSkinId===e)return;n.netSkinId=e;const t=vr(e);Ka(n.bean,t),n.trailColor=t.trail}function F1(n,e){const t=L.slotByPeer.get(n);if(t==null)return;const i=Et[t-1];i&&(Gm(i,e),Km(i,e.skin),oc())}function B1(n){if(L.role==="client"){if(n.seq!=null){if(n.seq<=yu)return;yu=n.seq}Number.isFinite(n.t)&&(Gn.target=n.t,Gn.at=performance.now(),Gn.active=!0);for(const e of n.p||[]){if(e.id&&e.id!=="host"&&!String(e.id).startsWith("bot:")?$i.add(e.slot):e.id&&String(e.id).startsWith("bot:")&&$i.delete(e.slot),e.slot===L.selfSlot)continue;const t=Va.get(e.slot);Gm(t,e),Km(t,e.skin)}oc()}}function z1(n){if(L.role!=="client"||!Ta)return;Ja(n.wave,Ta,Ga),Ga=n.name;const e=ro(n.name,n.wave,Ta),t=Gn.active?Gn.target+Math.min(.25,Math.max(0,(performance.now()-Gn.at)/1e3)):n.t,i=Math.min(3,Math.max(0,t-n.t)),s=xt.spawnZ+n.speed*i;if(s>xt.despawnZ)return;const r=sc(e,n.speed,s);r.netSeq=n.seq,Lt.push(r),n.wave>D.wave&&(D.wave=n.wave)}function Jm(){Su=!1,Fm=0,Bm=0,yu=-1,Gn.active=!1,Gn.target=0,Gn.at=0,cc(),D.mode="playing",Dn=0,xn(null),vo(),qi(),W1(),li("ONLINE — SOBREVIVA","wave")}function ac(){if(L.role!=="host")return;const n=Math.random()*4294967295>>>0;_u=Ua(n),kt.resetRandom(n),Jm(),ri({type:"start",seed:n,humans:Lm(),scores:Object.fromEntries(Rn)})}function G1(n){if(L.role==="client"){if(Ta=Ua(n.seed>>>0),kt.resetRandom(n.seed>>>0),Ga=null,$i.clear(),Array.isArray(n.humans))for(const e of n.humans)$i.add(e);n.scores&&Sf(n.scores),zm(),Jm()}}function V1(){_s(!0),_o(),D.mode="menu",uc(),xn("menu"),Ar(!1),ni(),li("HOST CAIU — DE VOLTA AO MENU")}function H1(n){if(Hm(),k1(),D1(),R1(),L.role!=="offline"){if(xs(),D.mode!=="playing"&&D.mode!=="dying"){Qo=0;return}if(Qo+=n,!(Qo<gh))if(Qo%=gh,L.role==="host"){const e=ci.map((t,i)=>({slot:i,id:_f(i),x:+t.pos.x.toFixed(3),y:+t.pos.y.toFixed(3),z:+t.pos.z.toFixed(3),vy:+t.vel.y.toFixed(3),vx:+t.vel.x.toFixed(3),vz:+t.vel.z.toFixed(3),dashing:t.dashTime>0,alive:t.alive,run:+t.runSpeed.toFixed(2),grounded:t.grounded,facing:+t.facing.toFixed(2),skin:A1(i)}));n1({type:"snap",seq:++Bm,t:+D.time.toFixed(2),p:e})}else t1({type:"state",seq:++w1,x:+_e.pos.x.toFixed(3),y:+_e.pos.y.toFixed(3),z:+_e.pos.z.toFixed(3),vy:+_e.vel.y.toFixed(3),vx:+_e.vel.x.toFixed(3),vz:+_e.vel.z.toFixed(3),dashing:_e.dashTime>0,alive:_e.alive,run:+_e.runSpeed.toFixed(2),grounded:_e.grounded,facing:+_e.facing.toFixed(2),skin:D.selectedSkin})}}function Ti(n){Y.onlineStatus&&(Y.onlineStatus.textContent=n)}function Ar(n){Y.onlinePanel&&Y.onlinePanel.classList.toggle("hidden",!n)}function W1(){Ar(!1)}function ni(n){let e=1;n&&Number.isFinite(n.count)?e=n.count:L.role==="host"&&(e=1+L.slotByPeer.size),Y.roomCount&&(Y.roomCount.textContent=`JOGADORES NA SALA: ${e}/${L.maxPlayers}`),L.code&&Y.roomCode&&(Y.roomCode.textContent=L.code),Y.btnStartOnline&&(Y.btnStartOnline.disabled=L.role!=="host")}function Zm(){const n=D.wave,e=L.role==="host"&&_u?_u:Math.random,t=Ja(n,e,vu);vu=t;const i=ro(t,n,e),s=Ql(D.wave),r=Math.min(At.maxSpeed,(At.baseSpeed+(D.wave-1)*At.speedPerWave)*s.speedFactor),o=sc(i,r*i.speedMult);L.role==="host"&&(o.netSeq=++Fm,ri({type:"spawn",name:t,wave:n,speed:o.speed,seq:o.netSeq,t:+D.time.toFixed(3)})),Lt.push(o),D.spawnIndex+=1;const a=Math.floor(D.spawnIndex/At.perWave)+1;if(a>D.wave){D.wave=a,Ct.wave(),C1();const u=Wi.find(f=>f.unlockWave===D.wave&&f.unlockWave>D.bestWave);li(u?`NOVA SKIN: ${u.name}`:`ONDA ${D.wave}`,"wave")}const c=Ql(D.wave),l=Math.max(At.minGap,(At.baseGap-(D.wave-1)*At.gapPerWave)*c.gapFactor);D.spawnTimer=l*(.85+Math.random()*.3)}const nn=new Set,Jn={mx:0,mz:0,active:!1};let Qm=()=>{};const X1=window.matchMedia("(pointer: coarse)"),q1=window.matchMedia("(orientation: portrait)"),ms={coarse:()=>window.matchMedia("(pointer: coarse)").matches,portrait:()=>window.matchMedia("(orientation: portrait)").matches};let tr=!1,ul="playing";function e0(){const n=screen.orientation;!n||typeof n.lock!="function"||n.lock("landscape").catch(()=>{})}async function t0(){if(!ms.coarse())return;const n=document.documentElement;try{!document.fullscreenElement&&typeof n.requestFullscreen=="function"&&await n.requestFullscreen({navigationUI:"hide"})}catch{}e0()}function vo(){if(ms.coarse()&&ms.portrait()){if(tr||D.mode!=="playing"&&D.mode!=="dying")return;ul=D.mode,tr=!0,D.mode="paused",xn(null),nn.clear(),Qm();return}tr&&(tr=!1,D.mode==="paused"&&(D.mode=ul,xn(null)),ul="playing")}q1.addEventListener("change",vo);X1.addEventListener("change",vo);document.addEventListener("fullscreenchange",()=>{document.fullscreenElement&&ms.coarse()&&e0()});function n0(n){return!(n instanceof Element)||!n.closest("#music-panel")?!1:n instanceof HTMLTextAreaElement?!0:n instanceof HTMLInputElement?!["range","button","checkbox","radio","submit","reset"].includes(n.type):n.isContentEditable}function bf(){let n=(nn.has("KeyD")||nn.has("ArrowRight")?1:0)-(nn.has("KeyA")||nn.has("ArrowLeft")?1:0),e=(nn.has("KeyS")||nn.has("ArrowDown")?1:0)-(nn.has("KeyW")||nn.has("ArrowUp")?1:0);if(Jn.active){n+=Jn.mx,e+=Jn.mz;const t=Math.hypot(n,e);t>1&&(n/=t,e/=t)}return{mx:n,mz:e}}function $1(){const n=bf();return{mx:n.mx,mz:n.mz,jump:!1,dash:!1,dx:n.mx,dz:n.mz}}function Y1(n){if(n.vel.y>=0||Math.abs(n.pos.x)>xt.halfW||Math.abs(n.pos.z)>xt.halfL)return 1/0;const e=tt.gravity*tt.fallMultiplier,t=n.vel.y*n.vel.y-2*e*n.pos.y;return t<0?1/0:(-n.vel.y-Math.sqrt(t))/e}function Tf(){if(D.mode!=="playing"||!_e.alive)return;if(Ct.init(),_e.jumpBuffer=tt.player.jumpBuffer,_e.grounded||_e.coyote>0){kt.tryJump(_e);return}if(Y1(_e)<=tt.player.jumpBuffer)return;const n=bf();kt.tryDash(_e,n.mx,n.mz)}function i0(){if(D.mode!=="playing"||!_e.alive)return;Ct.init();const n=bf();kt.tryDash(_e,n.mx,n.mz)}function j1(){Ct.init();const n=Ct.toggleMute();Y.mute.textContent=n?"SOM OFF":"SOM ON",Y.mute.classList.toggle("off",n)}function Sr(){tr||(D.mode==="playing"?(D.mode="paused",xn("pause"),Ct.ui()):D.mode==="paused"&&(D.mode="playing",xn(null),Ct.ui()))}window.addEventListener("keydown",n=>{const e=n.code;if(!n0(n.target)&&!(n.target instanceof HTMLInputElement&&n.target.type==="range"&&e.startsWith("Arrow"))&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&n.preventDefault(),!n.repeat)){if(e==="Space"){Tf();return}if(e==="ShiftLeft"||e==="ShiftRight"){i0();return}if(e==="KeyM"){j1();return}if(e==="Escape"||e==="KeyP"){Sr();return}if(e==="KeyR"){(D.mode==="dead"||D.mode==="win")&&(L.role==="host"?ac():L.role==="offline"&&lc());return}if(D.spectating&&(e==="ArrowLeft"||e==="ArrowRight")){Vm(e==="ArrowRight"?1:-1);return}if(e==="Digit1"||e==="Digit2"||e==="Digit3"||e==="Digit4"){jm(Mf[Number(e.slice(-1))-1]);return}["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&nn.add(e)}});window.addEventListener("keyup",n=>{nn.delete(n.code)});document.addEventListener("focusin",n=>{n0(n.target)&&nn.clear()});let Ha=0;function s0(){clearTimeout(Ha),Ha=setTimeout(()=>{D.mode==="playing"&&(!document.hidden&&document.hasFocus()||Sr())},320)}window.addEventListener("blur",()=>{nn.clear(),s0()});window.addEventListener("focus",()=>clearTimeout(Ha));document.addEventListener("visibilitychange",()=>{document.hidden?(nn.clear(),s0()):clearTimeout(Ha)});_r.addEventListener("pointerdown",n=>{n.pointerType==="mouse"&&n.button===0&&i0()});let Ef=!1,Mu=0;_r.addEventListener("pointerdown",n=>{if(D.mode==="menu"&&!(n.pointerType==="mouse"&&n.button!==0)){Ef=!0,Mu=n.clientX;try{_r.setPointerCapture(n.pointerId)}catch{}}});_r.addEventListener("pointermove",n=>{if(!Ef||D.mode!=="menu")return;const e=n.clientX-Mu;Mu=n.clientX,_e.bean.group.rotation.y+=e*.012});for(const n of["pointerup","pointercancel","lostpointercapture"])_r.addEventListener(n,()=>{Ef=!1});function K1(){const n=document.getElementById("touch-zone-left"),e=document.getElementById("touch-stick"),t=document.getElementById("touch-knob"),i=document.getElementById("touch-jump"),s=document.getElementById("btn-pause-mobile");if(!n||!e||!t||!i)return;const r=46;let o=null,a=0,c=0;const l=(m,_)=>{const x=Math.hypot(m,_),g=x>r?r/x:1,p=m*g/r,y=_*g/r;Jn.mx=p,Jn.mz=y,Jn.active=!0,t.style.transform=`translate(calc(-50% + ${p*r}px), calc(-50% + ${y*r}px))`},u=(m,_)=>{e.style.left=`${m}px`,e.style.top=`${_}px`,e.style.opacity="1"},f=()=>{o=null,Jn.mx=0,Jn.mz=0,Jn.active=!1,t.style.transform="translate(-50%, -50%)",e.style.opacity="0"};n.addEventListener("pointerdown",m=>{if(o===null&&!(m.pointerType==="mouse"&&m.button!==0)){m.preventDefault(),o=m.pointerId;try{n.setPointerCapture(o)}catch{}a=m.clientX,c=m.clientY,u(a,c),l(0,0)}}),n.addEventListener("pointermove",m=>{m.pointerId===o&&(m.preventDefault(),l(m.clientX-a,m.clientY-c))});for(const m of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(m,_=>{_.pointerId===o&&f()});const d=(m,_)=>{m.addEventListener("pointerdown",x=>{x.preventDefault(),_()})};if(Qm=f,d(i,Tf),s){let m=0;s.addEventListener("pointerdown",_=>{_.pointerType==="mouse"&&_.button!==0||(_.stopPropagation(),m=Date.now(),nn.clear(),f(),Sr())}),s.addEventListener("click",_=>{_.stopPropagation(),!(Date.now()-m<500)&&(m=Date.now(),nn.clear(),f(),Sr())})}}function cc(){for(const e of Lt)mo(e);Lt.length=0,Yn.clear(),D.time=0,D.wave=1,D.spawnIndex=0,D.spawnTimer=At.firstDelay,D.winTimer=0,D.deadTimer=0,D.deadReason="",D.endless=!1,D.spectating=!1,D.spectateSlot=-1,D.spectatePending=!1,D.shake=0,D.fovKick=0,D.deaths.length=0,D.breakCombo=0,D.comboTimer=0,vu=null,Ga=null,Y.killFeed&&(Y.killFeed.textContent=""),Y.flash.classList.remove("pulse"),vs(_e,0,9),_e.skill=1;const n=[{x:0,z:9}];for(const e of Et){let t=0,i=0;for(let o=0;o<50&&(t=(Math.random()*2-1)*8.8,i=-3+Math.random()*17,!n.every(a=>(a.x-t)**2+(a.z-i)**2>2.4));o++);n.push({x:t,z:i}),vs(e,t,i);const s=Math.random(),r=s<.24?.3+Math.random()*.14:s<.72?.48+Math.random()*.2:.73+Math.random()*.21;e.skill=r,e.dashSkill=Math.max(.15,Math.min(.98,r+(Math.random()*.24-.12))),e.dashRisk=.12+Math.random()*.5,e.jumpLead=2.1+Math.random()*.9,e.jumpError=.18+(1-r)*.8,e.reaction=.055+(1-r)*.11+Math.random()*.035,e.preferredX=(Math.random()*2-1)*6}L1(),qi()}function lc(){L.role!=="offline"&&_s(),_o(),t0(),Ct.init(),Ct.ui(),kt.resetRandom(),cc(),D.mode="playing",Dn=0,xn(null),vo(),qi(),li("SOBREVIVA","wave")}const $n={zHome:-9.5,zFloor:-4.2,despawnZ:-4.4,speedScale:.5,firstDelay:1.2,gapMin:2.4,gapMax:3.6,waveMax:5},En={timer:$n.firstDelay,spawnIndex:0,wave:1,clock:0};function bu(n){return $n.zHome-n.index%4*2.1}function uc(){for(const n of Lt)mo(n);Lt.length=0,Yn.clear(),En.timer=$n.firstDelay,En.spawnIndex=0,En.wave=1,En.clock=0,xu=null,vs(_e,0,0),_e.skill=1,Et.forEach((n,e)=>{vs(n,(e%5-2)*3.2+(Math.random()*2-1)*.8,bu(n)),n.aiTimer=0,n.preferredX=(Math.random()*2-1)*6,n.skill=.55+Math.random()*.35,n.dashSkill=.5+Math.random()*.45,n.dashRisk=.15+Math.random()*.3,n.jumpError=.2,n.reaction=.08})}function J1(){const n=En.wave,e=Ja(n,Math.random,xu);xu=e;const t=ro(e,n,Math.random),i=Math.min(At.maxSpeed,At.baseSpeed+(n-1)*At.speedPerWave)*$n.speedScale,s=sc(t,i*t.speedMult);Lt.push(s),En.spawnIndex+=1,En.wave=1+Math.floor(En.spawnIndex/2)%$n.waveMax,En.timer=$n.gapMin+Math.random()*($n.gapMax-$n.gapMin)}function r0(n){En.timer-=n,En.clock+=n,En.timer<=0&&J1(),Tu(En.clock);for(const e of Et)if(e.alive){const t=An.botIntent(e,n),i=bu(e);e.pos.z>i+1?t.mz=-1:e.pos.z<i-2.6&&(t.mz=.6),kt.simulateCharacter(e,n,t),e.pos.z>$n.zFloor&&(e.pos.z=$n.zFloor,e.vel.z>0&&(e.vel.z=0))}else mf(e,n),e.deadTimer>1.2&&(vs(e,(Math.random()*2-1)*8.2,bu(e)),e.lastDecision=null);kt.resolveCharacterCollisions();for(let e=Lt.length-1;e>=0;e--){const t=Lt[e];t.group.position.z+=t.speed*n,t.group.position.z>xt.halfL&&(t.fallVy-=32*n,t.group.position.y+=t.fallVy*n,t.group.rotation.x+=1.35*n),(t.group.position.y<-10||t.group.position.z>$n.despawnZ)&&(mo(t),Lt.splice(e,1))}}function fc(){D.mode="dead",D.spectating=!1,D.spectateSlot=-1,D.spectatePending=!1,ff(),An.saveBotBrain(),Y.deadReason.textContent=D.deadReason,Y.deadWave.textContent=String(D.wave),Y.deadTime.textContent=xr(D.time),Y.deadBest.textContent=xr(D.bestTime),xn("dead"),qm()}let Ea=0,Qs=0;function Z1(){for(const n of Lt)mo(n);Lt.length=0,Yn.clear(),_o();for(const n of ci)n!==_e&&(n.celebrating=!1,n.alive=!1,n.bean.group.visible=!1,n.bean.shadow.visible=!1,n.bean.dashRing&&(n.bean.dashRing.visible=!1));_e.alive=!0,_e.celebrating=!0,_e.pos.set(0,.44,0),_e.prevY=.44,_e.vel.set(0,0,0),_e.grounded=!0,_e.runSpeed=0,_e.dashTime=0,_e.dashCd=0,_e.stun=0,_e.hazardCd=0,_e.dec.mx=0,_e.dec.mz=0,_e.dec.jump=!1,_e.dec.dash=!1,_e.bean.group.visible=!0,_e.bean.group.position.set(0,.44,0),_e.bean.group.rotation.set(0,Math.PI,0),_e.bean.shadow.visible=!1,_e.bean.dashRing&&(_e.bean.dashRing.visible=!1),Ea=0,Qs=0}function Cf(){D.mode="win",D.spectating=!1,D.spectateSlot=-1,D.spectatePending=!1,Qr&&clearTimeout(Qr),Y.toast.classList.remove("show"),ff(),An.saveBotBrain(),Ct.victory(),Z1(),Y.winWave.textContent=String(D.wave),Y.winTime.textContent=xr(D.time),Y.winBest.textContent=xr(D.bestTime),xn("win"),qm()}function Q1(){Ct.ui(),D.endless=!0,D.mode="playing",D.winTimer=0,D.spawnTimer=Math.min(D.spawnTimer,1.4),Ot.podium&&(Ot.podium.visible=!1),vs(_e,0,0),_e.skill=1,Dn=0,xn(null),li("MODO INFINITO","wave")}jb({onStatus:Ti,onLobby:n=>{if(L.role==="client"&&n&&n.slots){for(const e of Object.values(n.slots))$i.add(e);n.scores&&Sf(n.scores)}ni(n),yh()},onWin:U1,onLeave:()=>{Rn.clear(),yr()},onWelcome:()=>{Rn.clear(),yr(),zm(),ni(),Ti(`NA SALA ${L.code} — AGUARDANDO O HOST INICIAR.`)},onStart:G1,onSpawn:z1,onBreak:n=>Mh(n.wallSeq,n.boxIndex),onElim:n=>bh(n),onEmote:O1,onRemoteEmote:N1,onSnap:B1,onClientState:F1,onRemoteBreak:(n,e)=>{Mh(n.wallSeq,n.boxIndex),ri(n,e)},onRemoteElim:(n,e)=>{bh(n),ri(n,e)},onPeerGone:(n,e)=>{const t=Et[e-1];t&&(t.netTarget=null),yh(),ni()},onDisconnect:V1});Y.btnSkinsDrawer&&Y.btnSkinsDrawer.addEventListener("click",()=>{Y.skinDrawer&&Y.skinDrawer.classList.toggle("hidden")});Y.btnHowto&&Y.btnHowto.addEventListener("click",()=>{Y.howtoModal&&Y.howtoModal.classList.remove("hidden")});Y.btnHowtoClose&&Y.btnHowtoClose.addEventListener("click",()=>{Y.howtoModal&&Y.howtoModal.classList.add("hidden")});Y.btnOnline&&Y.btnOnline.addEventListener("click",()=>{Ar(!0),ni()});Y.btnCreateRoom&&Y.btnCreateRoom.addEventListener("click",async()=>{Y.btnCreateRoom.disabled=!0,Ti("CRIANDO SALA…");try{await Qb(),Rn.clear(),yr()}catch{}Y.btnCreateRoom.disabled=!1,ni()});Y.btnCopyRoom&&Y.btnCopyRoom.addEventListener("click",async()=>{if(!L.code){Ti("CRIE UMA SALA PRIMEIRO.");return}const n=`${window.location.origin}${window.location.pathname}?sala=${L.code}`;try{await navigator.clipboard.writeText(n),Ti(`LINK DA SALA ${L.code} COPIADO.`)}catch{Ti(`LINK: ${n}`)}});Y.btnJoinRoom&&Y.btnJoinRoom.addEventListener("click",()=>{const n=Y.inputRoomCode?Y.inputRoomCode.value:"";Ti("ENTRANDO…"),Pm(n).catch(()=>{}),ni()});Y.inputRoomCode&&Y.inputRoomCode.addEventListener("input",()=>{Y.inputRoomCode.value=of(Y.inputRoomCode.value)});Y.btnStartOnline&&Y.btnStartOnline.addEventListener("click",()=>ac());Y.btnOnlineBack&&Y.btnOnlineBack.addEventListener("click",()=>{_s(),Ar(!1),ni(),Ti("OFFLINE — CRIE UMA SALA OU ENTRE COM UM CÓDIGO.")});Y.btnSpectateSwap&&Y.btnSpectateSwap.addEventListener("click",()=>Vm(1));Y.btnSpectateExit&&Y.btnSpectateExit.addEventListener("click",()=>rc());for(const n of document.querySelectorAll(".emote-btn"))n.addEventListener("click",()=>jm(n.dataset.emoji));Y.btnLeaveWin&&Y.btnLeaveWin.addEventListener("click",()=>rc());Y.btnLeaveDead&&Y.btnLeaveDead.addEventListener("click",()=>rc());Y.btnLeaveMatch&&Y.btnLeaveMatch.addEventListener("click",()=>Wm());Y.btnPauseLeave&&Y.btnPauseLeave.addEventListener("click",()=>Wm());document.getElementById("btn-play").addEventListener("click",lc);document.getElementById("btn-resume").addEventListener("click",Sr);document.getElementById("btn-endless").addEventListener("click",Q1);document.getElementById("btn-again").addEventListener("click",$m);document.getElementById("btn-retry").addEventListener("click",$m);document.getElementById("btn-quality").addEventListener("click",Um);Y.btnBotReset&&Y.btnBotReset.addEventListener("click",()=>An.resetBotBrain());function Tu(n=D.time){for(const e of Lt)for(const t of e.boxes){if(!t.moveX&&!t.moveY)continue;t.baseX===void 0&&(t.baseX=t.x,t.baseY=t.y);const i=Math.sin(n*t.moveSpeed+t.movePhase);t.moveX&&(t.x=t.baseX+i*t.moveX),t.moveY&&(t.y=t.baseY+i*t.moveY)}}function Eu(n){if(D.mode==="playing"||D.mode==="dying"){if(D.mode==="playing"){if(D.time+=n,L.role==="client"&&Gn.active){const t=Math.min(.25,Math.max(0,(performance.now()-Gn.at)/1e3)),i=Gn.target+t,s=i-D.time;Math.abs(s)>1?D.time=i:D.time+=s*.08}D.comboTimer>0&&(D.comboTimer-=n,D.comboTimer<=1e-9&&(D.comboTimer=0,D.breakCombo=0)),D.spawnTimer-=n,D.spawnTimer<=0&&L.role!=="client"&&Zm(),Tu(),kt.simulateCharacter(_e,n,D.autoplay?An.botIntent(_e,n):$1());for(let t=0;t<Et.length;t++)Sh(Et[t],t,n);if(kt.resolveCharacterCollisions(),xh(),I1())return;D.winTimer>0&&(D.winTimer-=n,D.winTimer<=0&&Cf())}else{Tu(),mf(_e,n);for(let t=0;t<Et.length;t++)Sh(Et[t],t,n);kt.resolveCharacterCollisions(),xh(),D.deadTimer-=n,D.deadTimer<=0&&(D.spectatePending?P1():fc())}for(let t=Lt.length-1;t>=0;t--){const i=Lt[t];i.group.position.z+=i.speed*n,i.group.position.z>xt.halfL&&(i.fallVy-=32*n,i.group.position.y+=i.fallVy*n,i.group.rotation.x+=1.35*n),(i.group.position.y<-10||i.group.position.z>xt.despawnZ)&&(mo(i),Lt.splice(t,1))}}}let dn=0;function eT(n){dn+=n,Ot.clouds&&(Ot.clouds.rotation.y+=n*.006),Ot.updateCrowd&&Ot.updateCrowd(dn),Ot.updateSkyLasers&&Ot.updateSkyLasers(dn);for(const r of ci){const o=r.bean;if(o.group.position.set(r.pos.x,r.pos.y,r.pos.z),r.runSpeed>.45&&r.alive&&!r.celebrating){let a=r.facing-o.group.rotation.y;for(;a>Math.PI;)a-=Math.PI*2;for(;a<-Math.PI;)a+=Math.PI*2;o.group.rotation.y+=a*Math.min(1,n*13)}_p(o,n,{speed:r.runSpeed,grounded:r.grounded,vy:r.vel.y,dashing:r.dashTime>0,stunned:r.stun>0,celebrating:r.celebrating===!0,dashReady:!r.celebrating&&r.dashCd<=0&&(r.grounded||!r.dashUsed),alive:r.alive,t:dn}),o.shadow.position.set(r.pos.x,.02,r.pos.z),o.dashRing&&o.dashRing.position.set(r.pos.x,.03,r.pos.z),xp(o,Math.max(0,r.pos.y)),o.shadow.visible=!r.celebrating&&r.alive&&Math.abs(r.pos.x)<xt.halfW+1.2&&Math.abs(r.pos.z)<xt.halfL+1.2}if(D.mode==="win"&&(Ea-=n,Ea<=0)){Ea=.16+Math.random()*.12;const r=[16765286,16769126,16723311,3073791,10354539,12610559,16748382],o=r[Qs%r.length],a=Qs*2.39996,c=1.35+Qs%3*.45;gu.set(Math.cos(a)*c,.15+Qs%2*.35,Math.sin(a)*c),Yn.burst(gu,o,14,{speed:1.7,up:8.4,grav:-11,drag:1.1,life:1.05+Math.random()*.5,size:.1+Math.random()*.09,glow:!0}),Qs+=1}Yn.update(n);for(const r of Lt)for(const o of r.boxes)o.mesh&&(o.moveX||o.moveY)&&o.mesh.position.set(o.x,o.y,o.z);const e=.8+Math.sin(dn*9)*.14;cs.laser.opacity=e,Ot.fenceMat.opacity=.72+Math.sin(dn*9)*.18,Ot.fenceCoreMat.opacity=.82+Math.sin(dn*9+1.2)*.12;const t=.8+Math.sin(dn*6.5)*.22;ba.hazard.color.copy(g1).multiplyScalar(1.7+(t-.8)*1.1),du.emissiveIntensity=1.05+(t-.8)*.9;const i=(D.wave-1)%uh.length,s=1-Math.exp(-2.4*n);vn.background.lerp(D.mode==="menu"||D.mode==="win"?r1:uh[i],s),vn.fog.color.copy(vn.background),Ot.hemi.color.lerp(o1[i],s),Ot.dir.color.lerp(a1[i],s),D.shake=Math.max(0,D.shake-n*1.7),D.fovKick=Math.max(0,D.fovKick-n*9)}const Wa=new I(0,1.6,0),ea=new I,Js=new I;function tT(n){if(D.mode==="menu"){if(_e.pos.set(0,.44,0),_e.vel.set(0,0,0),_e.runSpeed=0,_e.grounded=!0,Js.set(0,1.75,3.2),ea.set(0,.92,0),Ot.podium){Ot.podium.visible=!0;const s=Math.sin(dn*2.2),r=Ot.podiumMats;r&&(r[0].opacity=.5+s*.16,r[1].opacity=.75+Math.sin(dn*2.2+1)*.18,r[2].opacity=.09+s*.035)}}else if(D.mode==="win"){if(Ot.podium){Ot.podium.visible=!0;const o=Math.sin(dn*2.2),a=Ot.podiumMats;a&&(a[0].opacity=.5+o*.16,a[1].opacity=.75+Math.sin(dn*2.2+1)*.18,a[2].opacity=.09+o*.035)}const s=window.innerWidth>760?1.25:0,r=Math.sin(dn*.45)*.35;Js.set(s+.32+r,2,3.8),ea.set(s,1.34,0)}else{Ot.podium&&(Ot.podium.visible=!1);const s=D.spectating?vf(D.spectateSlot):null,r=s&&s.alive?s.pos:_e.pos;Js.set(r.x*.55,6.4+Math.max(-1,r.y)*.28,r.z+9.8),ea.set(r.x*.72,1.2+Math.max(0,r.y)*.4,r.z-5.5)}const e=D.shake*D.shake*lh();e>1e-4&&(Js.x+=(Math.random()*2-1)*e*1.4,Js.y+=(Math.random()*2-1)*e*.9);const t=1-Math.exp(-8*n);On.position.lerp(Js,t),Wa.lerp(ea,1-Math.exp(-10*n)),On.lookAt(Wa);const i=64+D.fovKick*lh();Math.abs(On.fov-i)>.004&&(On.fov+=(i-On.fov)*Math.min(1,n*10),On.updateProjectionMatrix())}let Dn=0,Th=performance.now();function o0(n){requestAnimationFrame(o0);let e=(n-Th)/1e3;if(Th=n,(!Number.isFinite(e)||e<0)&&(e=0),e>.2&&(e=.2),D.mode==="playing"||D.mode==="dying"){Dn+=e;let t=0;for(;Dn>=Kn&&t<12&&(Eu(Kn),Dn-=Kn,t+=1,!(D.mode!=="playing"&&D.mode!=="dying")););t>=12&&(Dn=0)}else if(D.mode==="menu"){Dn+=e;let t=0;for(;Dn>=Kn&&t<4;)r0(Kn),Dn-=Kn,t+=1;t>=4&&(Dn=0)}else Dn=0;H1(e),eT(e),tT(e),qi(),oi.render()}y1();cc();uc();uf(wr,{persist:!1});xn("menu");za=TM(rn,Wi);T1();hf(D.selectedSkin,{silent:!0});ob();K1();Om();L.maxPlayers=ci.length;L.localSkin=()=>D.selectedSkin;ni();const ta=of(new URLSearchParams(window.location.search).get("sala")||"");ta.length===4&&(Ar(!0),Y.inputRoomCode&&(Y.inputRoomCode.value=ta),Ti(`ENTRANDO NA SALA ${ta}…`),Pm(ta).catch(()=>{}));Wa.set(0,.92,0);On.position.set(0,1.75,3.2);On.lookAt(Wa);window.addEventListener("resize",()=>{const n=window.innerWidth,e=window.innerHeight;On.aspect=n/e,On.updateProjectionMatrix(),rn.setPixelRatio(mu()),rn.setSize(n,e),oi.setPixelRatio(mu()),oi.setSize(n,e),uo.setSize(n,e)});requestAnimationFrame(o0);window.BlockDash={state:D,player:_e,bots:Et,walls:Lt,characters:ci,scene:vn,camera:On,renderer:rn,PHYS:tt,ARENA:xt,WAVE:At,wavePace:Ql,audio:Ct,syncShadow:xp,touch:Jn,startGame:lc,resetGame:cc,resetDemo:uc,menuUpdate:r0,applyQuality:uf,cycleQuality:Um,isMobile:cf,get fixed(){return Kn},qualityState(){return{...ic(),ratio:mu(),botCount:Et.length,fixed:Kn}},bloom:uo,arenaRefs:Ot,net:L,startOnlineMatch:ac,spectateChar:vf,aliveHumanSlots:Cs,enterImmersiveMode:t0,togglePause:Sr,getBotBrain(){return JSON.parse(JSON.stringify(An.getBrain()))},resetBotBrain(){An.resetBotBrain()},botAI:An,physics:kt,syncRotationPause:vo,mediaGate:ms,rotationState(){return{coarse:ms.coarse(),portrait:ms.portrait(),rotatePause:tr,mode:D.mode}},spawnPattern:Zm,tryJump:kt.tryJump,tryDash:kt.tryDash,playerSpace:Tf,simulateCharacter:kt.simulateCharacter,resolveCharacterCollisions:kt.resolveCharacterCollisions,breakBox:kt.breakBox,tryHeadBounce:kt.tryHeadBounce,eliminate:km,hitHazard:kt.hitHazard,fx:Yn,pickPattern:Ja,buildPattern:ro,PLAYER_SKINS:Wi,selectSkin:hf,showWin:Cf,skinThumbs(){return Object.keys(za)},fixedUpdate:Eu,debugWall(n,e=D.wave,t=0,i=4){const s=ro(n,e,Math.random),r=sc(s,i);return r.group.position.z=t,Lt.push(r),r},step(n=1){for(let e=0;e<n;e++)Eu(Kn)},setMode(n){D.mode=n,xn(n==="playing"?null:n)}};
