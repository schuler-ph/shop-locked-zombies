const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lobby-_I2kQJY5.js","./ticketProof-DSygjxS9.js","./lobby-CWld3eY6.css","./online-CvUsT_pp.js","./guestSession-Bsf2kxBR.js","./onlineRoom-B0TpZA0J.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ln=1e3,ur=1001,fa=1002,_o=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,ee=33779,te=35840,F=35841,I=35842,ne=35843,L=36196,re=37492,ie=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,Ae=2300,je=2301,Me=2302,Ne=2303,R=2400,Pe=2401,Fe=2402,Ie=3200,Le=`srgb`,z=`srgb-linear`,Re=`linear`,ze=`srgb`,et=7680,tt=35044,nt=2e3;function rt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var it={};function at(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ot(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function st(...e){e=ot(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ct(...e){e=ot(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function lt(...e){let t=e.join(` `);t in it||(it[t]=!0,st(...e))}var ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=1234567,mt=Math.PI/180,ht=180/Math.PI;function gt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function _t(e,t,n){return Math.max(t,Math.min(n,e))}function vt(e,t){return(e%t+t)%t}function yt(e,t,n){return(1-n)*e+n*t}function bt(e){return 2**Math.floor(Math.log2(e))}function xt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function St(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ct(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var wt={DEG2RAD:mt,RAD2DEG:ht,generateUUID:gt,clamp:_t,euclideanModulo:vt,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:yt,damp:function(e,t,n,r){return yt(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(vt(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pt=e);let t=pt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*mt},radToDeg:function(e){return e*ht},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:bt,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:st(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Ct,denormalize:St},Tt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:st(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ot.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ot.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dt.copy(this).projectOnVector(e),this.sub(Dt)}reflect(e){return this.sub(Dt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dt=new B,Ot=new Et,kt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return lt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(At.makeScale(e,t)),this}rotate(e){return lt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(At.makeRotation(-e)),this}translate(e,t){return lt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(At.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},At=new kt,jt=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mt=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Nt=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Pt(e.r),e.g=Pt(e.g),e.b=Pt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Re:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}();function Pt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ft(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var It,Lt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{It===void 0&&(It=rt(`canvas`)),It.width=e.width,It.height=e.height;let t=It.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=It}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Pt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Pt(t[e]/255)*255):t[e]=Pt(t[e]);return{data:t,width:e.width,height:e.height}}return st(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Rt=0,zt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rt++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(en(r[t].image)):e.push(en(r[t]))}else e=en(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function en(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Lt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(st(`Texture: Unable to serialize Texture.`),{})}var tn=0,nn=new B,rn=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ur,i=ur,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=gt(),this.name=``,this.source=new zt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nn).x}get height(){return this.source.getSize(nn).y}get depth(){return this.source.getSize(nn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?st(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x-=Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y-=Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=300,rn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},on=class extends dt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new zt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sn=class extends on{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cn=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_o,this.minFilter=_o,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_o,this.minFilter=_o,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},un=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dn.setFromMatrixColumn(e,0).length(),i=1/dn.setFromMatrixColumn(e,1).length(),a=1/dn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pn,e,mn)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),hn.crossVectors(n,_n),hn.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),hn.crossVectors(n,_n)),hn.normalize(),gn.crossVectors(_n,hn),r[0]=hn.x,r[4]=gn.x,r[8]=_n.x,r[1]=hn.y,r[5]=gn.y,r[9]=_n.y,r[2]=hn.z,r[6]=gn.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dn.set(r[0],r[1],r[2]).length(),o=dn.set(r[4],r[5],r[6]).length(),s=dn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fn.copy(this);let c=1/a,l=1/o,u=1/s;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=l,fn.elements[5]*=l,fn.elements[6]*=l,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=nt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=nt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dn=new B,fn=new un,pn=new B(0,0,0),mn=new B(1,1,1),hn=new B,gn=new B,_n=new B,vn=new un,yn=new Et,bn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_t(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:st(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yn.setFromEuler(this),this.setFromQuaternion(yn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER=`XYZ`;var xn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sn=0,Cn=new B,wn=new Et,Tn=new un,En=new B,Dn=new B,On=new B,kn=new Et,An=new B(1,0,0),jn=new B(0,1,0),Mn=new B(0,0,1),Nn={type:`added`},Pn={type:`removed`},Fn={type:`childadded`,child:null},In={type:`childremoved`,child:null},Ln=!0,Rn=!0,zn=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=gt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new bn,r=new Et,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new un},normalMatrix:{value:new kt}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=Ln,this.matrixWorldAutoUpdate=Rn,this.matrixWorldNeedsUpdate=!1,this.layers=new xn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.multiply(wn),this}rotateOnWorldAxis(e,t){return wn.setFromAxisAngle(e,t),this.quaternion.premultiply(wn),this}rotateX(e){return this.rotateOnAxis(An,e)}rotateY(e){return this.rotateOnAxis(jn,e)}rotateZ(e){return this.rotateOnAxis(Mn,e)}translateOnAxis(e,t){return Cn.copy(e).applyQuaternion(this.quaternion),this.position.add(Cn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(An,e)}translateY(e){return this.translateOnAxis(jn,e)}translateZ(e){return this.translateOnAxis(Mn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?En.copy(e):En.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Dn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Dn,En,this.up):Tn.lookAt(En,Dn,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),wn.setFromRotationMatrix(Tn),this.quaternion.premultiply(wn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?ct(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null):ct(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pn),In.child=e,this.dispatchEvent(In),In.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,e,On),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dn,kn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return lt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ln}static set DEFAULT_MATRIX_AUTO_UPDATE(e){lt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ln=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return lt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Rn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){lt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Rn=e}};zn.DEFAULT_UP=new B(0,1,0);var er=class extends zn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tr={type:`move`},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new er;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ir={h:0,s:0,l:0},ar={h:0,s:0,l:0};function or(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var sr=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Nt.workingColorSpace){if(e=vt(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=or(i,r,e+1/3),this.g=or(i,r,e),this.b=or(i,r,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&st(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:st(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);st(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=rr[e.toLowerCase()];return n===void 0?st(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pt(e.r),this.g=Pt(e.g),this.b=Pt(e.b),this}copyLinearToSRGB(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return Nt.workingToColorSpace(cr.copy(this),e),Math.round(_t(cr.r*255,0,255))*65536+Math.round(_t(cr.g*255,0,255))*256+Math.round(_t(cr.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(cr.copy(this),t);let n=cr.r,r=cr.g,i=cr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(cr.copy(this),t),e.r=cr.r,e.g=cr.g,e.b=cr.b,e}getStyle(e=Le){Nt.workingToColorSpace(cr.copy(this),e);let t=cr.r,n=cr.g,r=cr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(ar),ir.s===0&&(ir.h=ar.h),ar.s===0&&(ar.h=ir.h);let n=yt(ir.h,ar.h,t),r=yt(ir.s,ar.s,t),i=yt(ir.l,ar.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cr=new sr;sr.NAMES=rr;var lr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new sr(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},t=class extends zn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=new B,fr=new B,pr=new B,mr=new B,hr=new B,gr=new B,_r=new B,vr=new B,yr=new B,br=new B,xr=new an,Sr=new an,Cr=new an,wr=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dr.subVectors(e,t),r.cross(dr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dr.subVectors(r,t),fr.subVectors(n,t),pr.subVectors(e,t);let a=dr.dot(dr),o=dr.dot(fr),s=dr.dot(pr),c=fr.dot(fr),l=fr.dot(pr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mr)!==null&&mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mr.x),s.addScaledVector(a,mr.y),s.addScaledVector(o,mr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xr.setScalar(0),Sr.setScalar(0),Cr.setScalar(0),xr.fromBufferAttribute(e,t),Sr.fromBufferAttribute(e,n),Cr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xr,i.x),a.addScaledVector(Sr,i.y),a.addScaledVector(Cr,i.z),a}static isFrontFacing(e,t,n,r){return dr.subVectors(n,t),fr.subVectors(e,t),dr.cross(fr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dr.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),dr.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hr.subVectors(r,n),gr.subVectors(i,n),vr.subVectors(e,n);let s=hr.dot(vr),c=gr.dot(vr);if(s<=0&&c<=0)return t.copy(n);yr.subVectors(e,r);let l=hr.dot(yr),u=gr.dot(yr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hr,a);br.subVectors(e,i);let f=hr.dot(br),p=gr.dot(br);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _r.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_r,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hr,a).addScaledVector(gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tr=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Dr):Dr.fromBufferAttribute(r,t),Dr.applyMatrix4(e.matrixWorld),this.expandByPoint(Dr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Dr),Dr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fr),Ir.subVectors(this.max,Fr),kr.subVectors(e.a,Fr),Ar.subVectors(e.b,Fr),jr.subVectors(e.c,Fr),!ei(zr,kr,Ar,jr,Ir)))return!1;Mr.subVectors(Ar,kr),Nr.subVectors(jr,Ar),Pr.subVectors(kr,jr);let t=[0,-Mr.z,Mr.y,0,-Nr.z,Nr.y,0,-Pr.z,Pr.y,Mr.z,0,-Mr.x,Nr.z,0,-Nr.x,Pr.z,0,-Pr.x,-Mr.y,Mr.x,0,-Nr.y,Nr.x,0,-Pr.y,Pr.x,0];return ei(t,kr,Ar,jr,Ir)?(Lr.crossVectors(Mr,Nr),t=[Lr.x,Lr.y,Lr.z],ei(t,kr,Ar,jr,Ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Er=[new B,new B,new B,new B,new B,new B,new B,new B],Dr=new B,Or=new Tr,kr=new B,Ar=new B,jr=new B,Mr=new B,Nr=new B,Pr=new B,Fr=new B,Ir=new B,Lr=new B,Rr=new B,zr=[1,0,0,0,1,0,0,0,1];function ei(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Rr.fromArray(e,a);let o=i.x*Math.abs(Rr.x)+i.y*Math.abs(Rr.y)+i.z*Math.abs(Rr.z),s=t.dot(Rr),c=n.dot(Rr),l=r.dot(Rr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ti=new B,ni=new Tt,ri=0,ii=class extends dt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ri++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:xt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix3(e),this.setXY(t,ni.x,ni.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix3(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.array):Math.round(e*t)}},ai=class extends ii{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oi=class extends ii{constructor(e,t,n){super(new Uint32Array(e),t,n)}},si=class extends ii{constructor(e,t,n){super(new Float32Array(e),t,n)}},ci=new Tr,li=new B,ui=new B,di=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ci.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;li.subVectors(e,this.center);let t=li.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(li,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ui.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(li.copy(e.center).add(ui)),this.expandByPoint(li.copy(e.center).sub(ui)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fi=0,pi=new un,mi=new zn,hi=new B,gi=new Tr,_i=new Tr,vi=new B,yi=new B,bi=new B,xi=class e extends dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fi++}),this.uuid=gt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?oi:ai)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new kt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return mi.lookAt(e),mi.updateMatrix(),this.applyMatrix4(mi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new si(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&st(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ct(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gi.setFromBufferAttribute(n),this.morphTargetsRelative?(yi.addVectors(this.boundingBox.min,gi.min),bi.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(yi),this.boundingBox.expandByPoint(bi)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ct(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_i.setFromBufferAttribute(n),this.morphTargetsRelative?(yi.addVectors(gi.min,_i.min),bi.addVectors(gi.max,_i.max),gi.expandByPoint(yi),gi.expandByPoint(bi)):(gi.expandByPoint(_i.min),gi.expandByPoint(_i.max))}gi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vi.fromBufferAttribute(a,t),o&&(hi.fromBufferAttribute(e,t),vi.add(hi)),r=Math.max(r,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ii(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new Tt,p=new Tt,m=new Tt,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ii(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ii(a,r,i)}if(this.index===null)return st(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Si=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tt,this.updateRanges=[],this.version=0,this.uuid=gt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ci(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ci(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ci(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var wi=new B,Ti=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:xt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix4(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyNormalMatrix(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.transformDirection(e),this.setXYZ(t,wi.x,wi.y,wi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){at(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ii(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){at(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.data.array):Math.round(e*t)}},Ei=new B,Di=new B,Oi=new kt,ki=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ei.subVectors(n,t).cross(Di.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ei),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Oi.getNormalMatrix(e),r=this.coplanarPoint(Ei).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ai=0,ji=class extends dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ai++}),this.uuid=gt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new sr(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=et,this.stencilZFail=et,this.stencilZPass=et,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?st(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new sr().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ki().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Tt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Mi=class extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new sr(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ni,Pi=new B,Fi=new B,Ii=new B,Li=new Tt,Ri=new Tt,zi=new un,ea=new B,ta=new B,na=new B,ra=new Tt,ia=new Tt,aa=new Tt,oa=class extends zn{constructor(e=new Mi){if(super(),this.isSprite=!0,this.type=`Sprite`,Ni===void 0){Ni=new xi;let e=new Si(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute(`position`,new Ti(e,3,0,!1)),Ni.setAttribute(`uv`,new Ti(e,2,3,!1))}this.geometry=Ni,this.material=e,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Fi.setFromMatrixScale(this.matrixWorld),zi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fi.multiplyScalar(-Ii.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;sa(ea.set(-.5,-.5,0),Ii,a,Fi,r,i),sa(ta.set(.5,-.5,0),Ii,a,Fi,r,i),sa(na.set(.5,.5,0),Ii,a,Fi,r,i),ra.set(0,0),ia.set(1,0),aa.set(1,1);let o=e.ray.intersectTriangle(ea,ta,na,!1,Pi);if(o===null&&(sa(ta.set(-.5,.5,0),Ii,a,Fi,r,i),ia.set(0,1),(o=e.ray.intersectTriangle(ea,na,ta,!1,Pi))===null))return;let s=e.ray.origin.distanceTo(Pi);s<e.near||s>e.far||t.push({distance:s,point:Pi.clone(),uv:wr.getInterpolation(Pi,ea,ta,na,ra,ia,aa,new Tt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function sa(e,t,n,r,i,a){Li.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ri.copy(Li):(Ri.x=a*Li.x-i*Li.y,Ri.y=i*Li.x+a*Li.y),e.copy(t),e.x+=Ri.x,e.y+=Ri.y,e.applyMatrix4(zi)}var ca=new B,la=new B,ua=new B,da=new B,n=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ca)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ca.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ca.copy(this.origin).addScaledVector(this.direction,t),ca.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){la.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),da.copy(this.origin).sub(la);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),s=-da.dot(ua),c=da.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(la).addScaledVector(ua,d),f}intersectSphere(e,t){if(e.radius<0)return null;ca.subVectors(e.center,this.origin);let n=ca.dot(this.direction),r=ca.dot(ca)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ca)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,L=k-ee*A,re=j-P*N,ie=M-ee*N,ae=re*L-ie*ne,oe=F*ie-I*re,se=ne*I-L*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=te*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pa=class extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new sr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ma=new un,ha=new n,ga=new di,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new Tt,Ta=new Tt,Ea=new Tt,Da=new an,Oa=new an,ka=new B,Aa=new B,ja=class extends zn{constructor(e=new xi,t=new pa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Oa.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Da.fromBufferAttribute(a[e],t),o?Oa.addScaledVector(Da,r):Oa.addScaledVector(Da.sub(n),r))}n.add(Oa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ha.copy(e.ray).recast(e.near),ga.containsPoint(ha.origin)===!1&&(ha.intersectSphere(ga,_a)===null||ha.origin.distanceToSquared(_a)>(e.far-e.near)**2)||(ma.copy(i).invert(),ha.copy(e.ray).applyMatrix4(ma),(n.boundingBox===null||ha.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ha)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Ma(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Ma(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Ma(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Ma(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ma(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,va),e.getVertexAttribute(`position`,c,ya),e.getVertexAttribute(`position`,l,ba);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Aa.copy(s),Aa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Aa);return c<n.near||c>n.far?null:{distance:c,point:Aa.clone(),object:e}}(e,t,n,r,va,ya,ba,ka);if(u){let t=new B;wr.getBarycoord(ka,va,ya,ba,t),i&&(e.getVertexAttribute(`uv`,s,wa),e.getVertexAttribute(`uv`,c,Ta),e.getVertexAttribute(`uv`,l,Ea),u.uv=new Tt().addScaledVector(wa,t.x).addScaledVector(Ta,t.y).addScaledVector(Ea,t.z)),a&&(e.getVertexAttribute(`uv1`,s,wa),e.getVertexAttribute(`uv1`,c,Ta),e.getVertexAttribute(`uv1`,l,Ea),u.uv1=new Tt().addScaledVector(wa,t.x).addScaledVector(Ta,t.y).addScaledVector(Ea,t.z)),o&&(e.getVertexAttribute(`normal`,s,xa),e.getVertexAttribute(`normal`,c,Sa),e.getVertexAttribute(`normal`,l,Ca),u.normal=new B().addScaledVector(xa,t.x).addScaledVector(Sa,t.y).addScaledVector(Ca,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};wr.getNormal(va,ya,ba,n.normal),u.face=n,u.barycoord=t}return u}var Na=class extends rn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_o,l=_o,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pa=class extends ii{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fa=new un,Ia=new un,La=[],Ra=new Tr,za=new un,eo=new ja,to=new di,no=class extends ja{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,za)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fa),Ra.copy(e.boundingBox).applyMatrix4(Fa),this.boundingBox.union(Ra)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fa),to.copy(e.boundingSphere).applyMatrix4(Fa),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Fa),Ia.multiplyMatrices(n,Fa),eo.matrixWorld=Ia,eo.raycast(e,La);for(let e=0,n=La.length;e<n;e++){let n=La[e];n.instanceId=i,n.object=this,t.push(n)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ro=new di,io=new Tt(.5,.5),ao=new B,oo=class{constructor(e=new ki,t=new ki,n=new ki,r=new ki,i=new ki,a=new ki){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ro.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ro.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ro)}intersectsSprite(e){return ro.center.set(0,0,0),ro.radius=.7071067811865476+io.distanceTo(e.center),ro.applyMatrix4(e.matrixWorld),this.intersectsSphere(ro)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ao.x=r.normal.x>0?e.max.x:e.min.x,ao.y=r.normal.y>0?e.max.y:e.min.y,ao.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},so=new un,co=class e{constructor(){this.coordinateSystem=nt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];so.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new oo),n[e].setFromProjectionMatrix(so,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new oo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},lo=class extends rn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uo=class extends rn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fo=class extends rn{constructor(e,t,n=m,r,i,a,o=_o,s=_o,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends fo{constructor(e,t=m,n=301,r,i,a=_o,o=_o,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ho=class e extends xi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new si(c,3)),this.setAttribute(`normal`,new si(l,3)),this.setAttribute(`uv`,new si(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},go=class e extends xi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new si(u,3)),this.setAttribute(`normal`,new si(d,3)),this.setAttribute(`uv`,new si(f,2));function _(n){let i=p,a=new Tt,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},r=class e extends go{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class e extends xi{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new Tt,s=new Tt,c=new Tt;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new si(i,3)),this.setAttribute(`normal`,new si(i.slice(),3)),this.setAttribute(`uv`,new si(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},yo=class e extends vo{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bo=class e extends xi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new si(p,3)),this.setAttribute(`normal`,new si(m,3)),this.setAttribute(`uv`,new si(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xo=class e extends xi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new Tt;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new si(s,3)),this.setAttribute(`normal`,new si(c,3)),this.setAttribute(`uv`,new si(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},So=class e extends xi{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new si(p,3)),this.setAttribute(`normal`,new si(m,3)),this.setAttribute(`uv`,new si(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Co=class e extends xi{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new si(c,3)),this.setAttribute(`normal`,new si(l,3)),this.setAttribute(`uv`,new si(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function wo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Eo(i))i.isRenderTargetTexture?(st(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Eo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function To(e){let t={};for(let n=0;n<e.length;n++){let r=wo(e[n]);for(let e in r)t[e]=r[e]}return t}function Eo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Do(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Nt.workingColorSpace}var Oo={clone:wo,merge:To},ko=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ao=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jo=class extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ko,this.fragmentShader=Ao,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new sr().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Tt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new an().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new kt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new un().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends jo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},No=class extends ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new sr(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new sr(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Po=class extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ro=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},zo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pe:i=e,o=2*t-n;break;case Fe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Pe:a=e,s=2*n-t;break;case Fe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},es=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ts=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ns=class extends Ro{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=as(n,t,g,y,r);i[p]=rs(x,o,_,b,m)}return i}};function rs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function is(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function as(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=is(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var os=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Lo(e.settings)&&(n.settings={inTangents:Io(e.settings.inTangents,Array),outTangents:Io(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ns(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ae:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case Me:t=this.InterpolantFactoryMethodSmooth;break;case Ne:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return st(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ae;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return Me;case this.InterpolantFactoryMethodBezier:return Ne}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Lo(this.settings)&&(ss(this.settings.inTangents,e),ss(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Lo(this.settings)&&(cs(this.settings.inTangents,e),cs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ct(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ct(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ct(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ct(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Me,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ss(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}os.prototype.ValueTypeName=``,os.prototype.TimeBufferType=Float32Array,os.prototype.ValueBufferType=Float32Array,os.prototype.DefaultInterpolation=je;var ls=class extends os{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName=`bool`,ls.prototype.ValueBufferType=Array,ls.prototype.DefaultInterpolation=Ae,ls.prototype.InterpolantFactoryMethodLinear=void 0,ls.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends os{constructor(e,t,n,r){super(e,t,n,r)}};us.prototype.ValueTypeName=`color`;var ds=class extends os{constructor(e,t,n,r){super(e,t,n,r)}};ds.prototype.ValueTypeName=`number`;var fs=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Et.slerpFlat(i,0,a,c-o,a,c,s);return i}},ps=class extends os{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fs(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName=`quaternion`,ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends os{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName=`string`,ms.prototype.ValueBufferType=Array,ms.prototype.DefaultInterpolation=Ae,ms.prototype.InterpolantFactoryMethodLinear=void 0,ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends os{constructor(e,t,n,r){super(e,t,n,r)}};hs.prototype.ValueTypeName=`vector`;var gs=class extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new sr(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_s=class extends gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new sr(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vs=new un,ys=new B,bs=new B,xs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oo,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ys.setFromMatrixPosition(e.matrixWorld),t.position.copy(ys),bs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ss=new B,Cs=new Et,ws=new B,Ts=class extends zn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=nt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ss,Cs,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ss,Cs,ws.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ss,Cs,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ss,Cs,ws.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Es=new B,Ds=new Tt,Os=new Tt,ks=class extends Ts{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ht*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ht*2*Math.atan(Math.tan(mt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Ds,Os),t.subVectors(Os,Ds)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=class extends xs{constructor(){super(new ks(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends gs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new As}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends Ts{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ns=class extends xs{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Ns}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Fs=-90,Is=1,Ls=class extends zn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ks(Fs,Is,e,t);r.layers=this.layers,this.add(r);let i=new ks(Fs,Is,e,t);i.layers=this.layers,this.add(i);let a=new ks(Fs,Is,e,t);a.layers=this.layers,this.add(a);let o=new ks(Fs,Is,e,t);o.layers=this.layers,this.add(o);let s=new ks(Fs,Is,e,t);s.layers=this.layers,this.add(s);let c=new ks(Fs,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rs=class extends ks{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zs=RegExp(`[\\[\\]\\.:\\/]`,`g`),ec=`[^\\[\\]\\.:\\/]`,tc=`((?:WC+[\\/:])*)`.replace(`WC`,ec),nc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ec),rc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ec),ic=RegExp(`^`+tc+`([^\\[\\]:\\/]+)?`+nc+rc+`$`),ac=[`material`,`materials`,`bones`,`map`],oc=[`__proto__`,`constructor`,`prototype`],sc=class{constructor(e,t,n){let r=n||cc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(zs,``)}static parseTrackName(e){let t=ic.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ac.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){st(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(oc.includes(r)||oc.includes(n.objectIndex)||oc.includes(i)||oc.includes(a)){ct(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ct(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ct(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ct(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ct(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ct(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ct(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ct(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ct(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ct(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ct(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){ct(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function lc(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case te:case I:return Math.max(e,8)*Math.max(t,8)/2;case L:case re:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}cc.Composite=sc,cc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cc.prototype.GetterByBindingType=[cc.prototype._getValue_direct,cc.prototype._getValue_array,cc.prototype._getValue_arrayElement,cc.prototype._getValue_toArray],cc.prototype.SetterByBindingTypeAndVersioning=[[cc.prototype._setValue_direct,cc.prototype._setValue_direct_setNeedsUpdate,cc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cc.prototype._setValue_array,cc.prototype._setValue_array_setNeedsUpdate,cc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cc.prototype._setValue_arrayElement,cc.prototype._setValue_arrayElement_setNeedsUpdate,cc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cc.prototype._setValue_fromArray,cc.prototype._setValue_fromArray_setNeedsUpdate,cc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?st(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function uc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dc(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var fc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},pc=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ho(5,5,5),i=new jo({name:`CubemapFromEquirect`,uniforms:wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ja(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ls(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},mc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new ja(new ho(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_c(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(e,t,n){return new pc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function gc(e,t,n){return new jo({name:e,uniforms:t,vertexShader:fc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _c(e){return gc(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vc(e){return gc(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yc=256,bc=256,xc=512,Sc=class{constructor(e){this._cubeMapGenerator=new mc(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(bt(6/i),16),yc),s=Math.min(2*a,bc),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gc(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bt(n),bc),xc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},V={common:{diffuse:{value:new sr(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new sr(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new sr(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new sr(0xffffff)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Cc={basic:{uniforms:To([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:fc.meshbasic_vert,fragmentShader:fc.meshbasic_frag},lambert:{uniforms:To([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new sr(0)},envMapIntensity:{value:1}}]),vertexShader:fc.meshlambert_vert,fragmentShader:fc.meshlambert_frag},phong:{uniforms:To([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new sr(0)},specular:{value:new sr(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fc.meshphong_vert,fragmentShader:fc.meshphong_frag},standard:{uniforms:To([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new sr(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fc.meshphysical_vert,fragmentShader:fc.meshphysical_frag},toon:{uniforms:To([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new sr(0)}}]),vertexShader:fc.meshtoon_vert,fragmentShader:fc.meshtoon_frag},matcap:{uniforms:To([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:fc.meshmatcap_vert,fragmentShader:fc.meshmatcap_frag},points:{uniforms:To([V.points,V.fog]),vertexShader:fc.points_vert,fragmentShader:fc.points_frag},dashed:{uniforms:To([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fc.linedashed_vert,fragmentShader:fc.linedashed_frag},depth:{uniforms:To([V.common,V.displacementmap]),vertexShader:fc.depth_vert,fragmentShader:fc.depth_frag},normal:{uniforms:To([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:fc.meshnormal_vert,fragmentShader:fc.meshnormal_frag},sprite:{uniforms:To([V.sprite,V.fog]),vertexShader:fc.sprite_vert,fragmentShader:fc.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fc.background_vert,fragmentShader:fc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:fc.backgroundCube_vert,fragmentShader:fc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fc.cube_vert,fragmentShader:fc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fc.equirect_vert,fragmentShader:fc.equirect_frag},distance:{uniforms:To([V.common,V.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fc.distance_vert,fragmentShader:fc.distance_frag},shadow:{uniforms:To([V.lights,V.fog,{color:{value:new sr(0)},opacity:{value:1}}]),vertexShader:fc.shadow_vert,fragmentShader:fc.shadow_frag}};Cc.physical={uniforms:To([Cc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new sr(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new sr(0)},specularColor:{value:new sr(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:fc.meshphysical_vert,fragmentShader:fc.meshphysical_frag};var wc={r:0,b:0,g:0},Tc=new un,Ec=new kt;Ec.set(-1,0,0,0,1,0,0,0,1);function Dc(e,t,n,r,i,a){let o=new sr(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Sc(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(wc,Do(e)),n.buffers.color.setClear(wc.r,wc.g,wc.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ja(new ho(1,1,1),new jo({name:`BackgroundCubeMaterial`,uniforms:wo(Cc.backgroundCube.uniforms),vertexShader:Cc.backgroundCube.vertexShader,fragmentShader:Cc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ec),l.material.toneMapped=Nt.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ja(new bo(2,2),new jo({name:`BackgroundMaterial`,uniforms:wo(Cc.background.uniforms),vertexShader:Cc.background.vertexShader,fragmentShader:Cc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Nt.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Oc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function kc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ac(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(st(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&st(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&st(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function jc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ki,s=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Mc=256,Nc=3,Pc=20,Fc=256,Ic=16,Lc=3,Rc=new B,zc=new sr,el=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mc(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Rc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(zc));let h=new Ls(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mc,bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Mc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hc(e,!1,!1),n=Math.log2(e)-Nc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=gc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ic}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ic);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Lc)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Fc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function tl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new el(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new el(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new pc(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&lt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oi:ai)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function il(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function al(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ct(`WebGLInfo: Unknown draw mode:`,r)}}}}function ol(e,t,n){let r=new WeakMap,i=new an;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new cn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new Tt(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sl(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ll(e,t,n,r,i,a){let o=new sn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xi;u.setAttribute(`position`,new si([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new si([0,2,0,0,2,0],2));let d=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ja(u,d),p=new Ms(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new sn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new sn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fo(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Nt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ul=new rn,dl=new fo(1,1),fl=new po(1),pl=new cn,ml=new e,hl=new lo,gl=[],_l=[],vl=new Float32Array(16),yl=new Float32Array(9),bl=new Float32Array(4);function xl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gl[i];if(a===void 0&&(a=new Float32Array(i),gl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Sl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Cl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function wl(e,t){let n=_l[t];n===void 0&&(n=new Int32Array(t),_l[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Tl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sl(n,t))return;e.uniform2fv(this.addr,t),Cl(n,t)}}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Sl(n,t))return;e.uniform3fv(this.addr,t),Cl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sl(n,t))return;e.uniform4fv(this.addr,t),Cl(n,t)}}function kl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Cl(n,t)}else{if(Sl(n,r))return;bl.set(r),e.uniformMatrix2fv(this.addr,!1,bl),Cl(n,r)}}function Al(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Cl(n,t)}else{if(Sl(n,r))return;yl.set(r),e.uniformMatrix3fv(this.addr,!1,yl),Cl(n,r)}}function jl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Sl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Cl(n,t)}else{if(Sl(n,r))return;vl.set(r),e.uniformMatrix4fv(this.addr,!1,vl),Cl(n,r)}}function Ml(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sl(n,t))return;e.uniform2iv(this.addr,t),Cl(n,t)}}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sl(n,t))return;e.uniform3iv(this.addr,t),Cl(n,t)}}function Fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sl(n,t))return;e.uniform4iv(this.addr,t),Cl(n,t)}}function Il(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Sl(n,t))return;e.uniform2uiv(this.addr,t),Cl(n,t)}}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Sl(n,t))return;e.uniform3uiv(this.addr,t),Cl(n,t)}}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Sl(n,t))return;e.uniform4uiv(this.addr,t),Cl(n,t)}}function eu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tu(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?eu(dl):ul,n.setTexture2D(t||a,i)}function nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ml,i)}function ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?eu(fl):hl,n.setTextureCube(t||a,i)}function iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pl,i)}function au(e,t){e.uniform1fv(this.addr,t)}function ou(e,t){let n=xl(t,this.size,2);e.uniform2fv(this.addr,n)}function su(e,t){let n=xl(t,this.size,3);e.uniform3fv(this.addr,n)}function cu(e,t){let n=xl(t,this.size,4);e.uniform4fv(this.addr,n)}function lu(e,t){let n=xl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uu(e,t){let n=xl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function du(e,t){let n=xl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fu(e,t){e.uniform1iv(this.addr,t)}function pu(e,t){e.uniform2iv(this.addr,t)}function mu(e,t){e.uniform3iv(this.addr,t)}function hu(e,t){e.uniform4iv(this.addr,t)}function gu(e,t){e.uniform1uiv(this.addr,t)}function _u(e,t){e.uniform2uiv(this.addr,t)}function vu(e,t){e.uniform3uiv(this.addr,t)}function yu(e,t){e.uniform4uiv(this.addr,t)}function bu(e,t,n){let r=this.cache,i=t.length,a=wl(n,i),o;Sl(r,a)||(e.uniform1iv(this.addr,a),Cl(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?eu(dl):ul;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xu(e,t,n){let r=this.cache,i=t.length,a=wl(n,i);Sl(r,a)||(e.uniform1iv(this.addr,a),Cl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ml,a[e])}function Su(e,t,n){let r=this.cache,i=t.length,a=wl(n,i),o;Sl(r,a)||(e.uniform1iv(this.addr,a),Cl(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?eu(fl):hl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cu(e,t,n){let r=this.cache,i=t.length,a=wl(n,i);Sl(r,a)||(e.uniform1iv(this.addr,a),Cl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pl,a[e])}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return Tl;case 35664:return El;case 35665:return Dl;case 35666:return Ol;case 35674:return kl;case 35675:return Al;case 35676:return jl;case 5124:case 35670:return Ml;case 35667:case 35671:return Nl;case 35668:case 35672:return Pl;case 35669:case 35673:return Fl;case 5125:return Il;case 36294:return Ll;case 36295:return Rl;case 36296:return zl;case 35678:case 36198:case 36298:case 36306:case 35682:return tu;case 35679:case 36299:case 36307:return nu;case 35680:case 36300:case 36308:case 36293:return ru;case 36289:case 36303:case 36311:case 36292:return iu}}(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return au;case 35664:return ou;case 35665:return su;case 35666:return cu;case 35674:return lu;case 35675:return uu;case 35676:return du;case 5124:case 35670:return fu;case 35667:case 35671:return pu;case 35668:case 35672:return mu;case 35669:case 35673:return hu;case 5125:return gu;case 36294:return _u;case 36295:return vu;case 36296:return yu;case 35678:case 36198:case 36298:case 36306:case 35682:return bu;case 35679:case 36299:case 36307:return xu;case 35680:case 36300:case 36308:case 36293:return Su;case 36289:case 36303:case 36311:case 36292:return Cu}}(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Ou(e,t){e.seq.push(t),e.map[t.id]=t}function ku(e,t,n){let r=e.name,i=r.length;for(Du.lastIndex=0;;){let a=Du.exec(r),o=Du.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ou(n,l===void 0?new wu(s,e,t):new Tu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Eu(s),Ou(n,e)),n=e}}}var Au=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ku(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ju(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Mu=37297,Nu=0,Pu=new kt;function Fu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Iu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Lu=new B;function Ru(e){return e!==``}function zu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ed(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var td=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(e){return e.replace(td,rd)}function rd(e,t){let n=fc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return nd(n)}var id=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(e){return e.replace(id,od)}function od(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function sd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var cd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ld={302:`ENVMAP_MODE_REFRACTION`},ud={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function dd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return cd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ld[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:ud[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ru).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ru).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ru).join(`
`)).length>0&&(g+=`
`)):(h=[sd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ru).join(`
`),g=[sd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fc.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Iu[t];return n===void 0?(st(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fc.colorspace_pars_fragment,function(e,t){let n=function(e){Nt._getMatrix(Pu,Nt.workingColorSpace,e);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(Nt.getTransfer(e)){case Re:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return st(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Nt.getLuminanceCoefficients(Lu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Lu.x.toFixed(4)}, ${Lu.y.toFixed(4)}, ${Lu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ru).join(`
`)),o=nd(o),o=zu(o,n),o=ed(o,n),s=nd(s),s=zu(s,n),s=ed(s,n),o=ad(o),s=ad(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ju(i,i.VERTEX_SHADER,v),x=ju(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Fu(i,b,`vertex`),n=Fu(i,x,`fragment`);ct(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):st(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Au(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Mu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var fd=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new md(e),t.set(e,n)),n}},md=class{constructor(e){this.id=fd++,this.code=e,this.usedTimes=0}};function hd(e,t,n,r,i,a){let o=new xn,s=new pd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&st(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cc[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,R=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Le={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?Ie.length-1:null,envMapSize:I?Ie[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:R,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||Me),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Nt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cc[t];n=Oo.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new dd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function gd(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _d(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yd(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_d),r.length>1&&r.sort(t||vd),i.length>1&&i.sort(t||vd)}}}function bd(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new yd,e.set(t,[i])):n>=r.length?(i=new yd,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function xd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new sr};break;case`SpotLight`:n={position:new B,direction:new B,color:new sr,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new sr,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new sr,groundColor:new sr};break;case`RectAreaLight`:n={color:new sr,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var Sd=0;function Cd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wd(e){let t=new xd,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new un,o=new un;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Cd);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Sd++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Td(e){let t=new wd(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function Ed(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Td(e),t.set(n,[a])):r>=i.length?(a=new Td(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Dd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Od=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kd=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ad=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],jd=new un,Md=new B,Nd=new B;function Pd(e,t,n){let r=new oo,i=new Tt,a=new Tt,s=new an,c=new Po,l=new Fo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new jo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Dd,fragmentShader:Od}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new xi;v.setAttribute(`position`,new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ja(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(st(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){st(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){st(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new sn(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new fo(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=_o,f.map.depthTexture.magFilter=_o}else u.isPointLight?(f.map=new pc(i.x),f.map.depthTexture=new po(i.x,m)):(f.map=new sn(i.x,i.y),f.map.depthTexture=new fo(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=_o,f.map.depthTexture.magFilter=_o);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Md.setFromMatrixPosition(u.matrixWorld),e.position.copy(Md),Nd.copy(e.position),Nd.add(kd[t]),e.up.copy(Ad[t]),e.lookAt(Nd),e.updateMatrixWorld(),n.makeTranslation(-Md.x,-Md.y,-Md.z),jd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(jd,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new sn(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fd(e,t){let n=new function(){let t=!1,n=new an,r=null,i=new an(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new sr(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new an().fromArray(ee),I=new an().fromArray(te);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ct(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ct(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ct(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ct(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ct(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ct(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ct(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ct(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ct(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ct(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ct(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ct(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ct(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ct(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new sr(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Id(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Tt,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):rt(`canvas`)}function C(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),st(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&st(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];st(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||st(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Re:Nt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,st(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function N(e){ee(e.target)}function P(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&F(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function te(t){t.removeEventListener(`dispose`,P),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function F(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let I=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)st(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)st(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=Nt.getPrimaries(Nt.workingColorSpace),r=i.colorSpace===``?null:Nt.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?st(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=ve(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[ln]:e.REPEAT,[ur]:e.CLAMP_TO_EDGE,[fa]:e.MIRRORED_REPEAT},ie={[_o]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&lt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_o,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:_o),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=Nt.getPrimaries(Nt.workingColorSpace),r=i.colorSpace===``?null:Nt.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=_e(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=lc(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else st(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?st(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=lc(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=ve(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ve(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):ne(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(l.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Nt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&st(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ct(`WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=I;return e>=l.maxTextures&&st(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),I+=1,e},this.resetTextureUnits=function(){I=0},this.getTextureUnits=function(){return I},this.setTextureUnits=function(e){I=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,P),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}y.clear(),g.clear()}}function Ld(e,t){return{convert:function(n,r=``){let i,a=Nt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zd=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jo({vertexShader:Rd,fragmentShader:zd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ja(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends dt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ef,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new Tt,k=null,A=null,j=new ks;j.viewport=new an;let M=new ks;M.viewport=new an;let N=[j,M],P=new Rs,ee=null,te=null;function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ee=null,te=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new nr,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new nr,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new nr,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&st(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&st(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new sn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fo(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new sn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;L(P,i);for(let e=0;e<a.length;e++)L(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null,ie=new uc;ie.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new ks,o.layers.enable(n),o.viewport=new an,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mo,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},nf=new un,rf=new kt;rf.set(-1,0,0,0,1,0,0,0,1);function af(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Do(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function of(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?st(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):st(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cf=null,lf=class{constructor(e={}){let{canvas:t=function(){let e=rt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,ee=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,ie=null,ae=null;this._outputColorSpace=Le;let oe=0,se=0,ce=null,le=-1,ue=null,de=new an,fe=new an,pe=null,me=new sr(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new an(0,0,ge,_e),Se=new an(0,0,ge,_e),Ce=!1,we=new oo,Te=new co,Ee=!1,De=!1,Oe=new un,ke=new B,Ae=new an,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return ce===null?ve:1}let R=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,z,Re,ze,et,tt,it,ot,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Tt,!1),t.addEventListener(`webglcontextrestored`,Et,!1),t.addEventListener(`webglcontextcreationerror`,Dt,!1),R===null){let t=`webgl2`;if((R=Pe(t,e))===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,Dt,!1),ct(`WebGLRenderer: `+e.message),e}function Ct(){Fe=new nl(R),Fe.init(),bt=new Ld(R,Fe),Ie=new Ac(R,Fe,e,bt),z=new Fd(R,Fe),Ie.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),Re=new al(R),ze=new gd,et=new Id(R,Fe,z,ze,Ie,bt,Re),tt=new tl(I),it=new dc(R),xt=new Oc(R,it),ot=new rl(R,it,Re,xt),lt=new sl(R,ot,it,xt,Re),_t=new ol(R,Ie,et),mt=new jc(ze),ut=new hd(I,tt,Fe,Ie,xt,mt),dt=new af(I,ze),ft=new bd,pt=new Ed(Fe),gt=new Dc(I,tt,z,lt,S,u),ht=new Pd(I,lt,Ie),St=new of(R,Re,Ie,z),vt=new kc(R,Fe,Re),yt=new il(R,Fe,Re),Re.programs=ut.programs,I.capabilities=Ie,I.extensions=Fe,I.properties=ze,I.renderLists=ft,I.shadowMap=ht,I.state=z,I.info=Re}C!==1009&&(F=new ll(C,t.width,t.height,s,r,i));let wt=new tf(I,R);function Tt(e){e.preventDefault(),at(`WebGLRenderer: Context Lost.`),ne=!0}function Et(){at(`WebGLRenderer: Context Restored.`),ne=!1;let e=Re.autoReset,t=ht.enabled,n=ht.autoUpdate,r=ht.needsUpdate,i=ht.type;Ct(),Re.autoReset=e,ht.enabled=t,ht.autoUpdate=n,ht.needsUpdate=r,ht.type=i}function Dt(e){ct(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ot(e){let t=e.target;t.removeEventListener(`dispose`,Ot),function(e){(function(e){let t=ze.get(e).programs;t!==void 0&&(t.forEach(function(e){ut.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ut.releaseShaderCache(e)})(e),ze.remove(e)}(t)}function kt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ee===!0&&mt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tn(e,t,r),e.side=0,e.needsUpdate=!0,tn(e,t,r),e.side=2):tn(e,t,r)}this.xr=wt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){wt.isPresenting?st(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)ct(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){st(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=gt.getClearColor(),r=gt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Tt,!1),t.removeEventListener(`webglcontextrestored`,Et,!1),t.removeEventListener(`webglcontextcreationerror`,Dt,!1),F!==null&&F.dispose(),gt.dispose(),ft.dispose(),pt.dispose(),et.dispose(),ze.dispose(),tt.dispose(),lt.dispose(),ot.dispose(),xt.dispose(),St.dispose(),ut.dispose(),wt.dispose(),wt.removeEventListener(`sessionstart`,jt),wt.removeEventListener(`sessionend`,Mt),Pt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=je),et.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Nt.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=tt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=ze.get(r),x=P.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;mt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==mt.numPlanes||b.numIntersection!==mt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===en(P.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=ze.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):tn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,et),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,et),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,et),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,et)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,et))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,et),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,et),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,et));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&_t.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(cf===null&&(cf=new Na(sf,16,16,k,g),cf.name=`DFG_LUT`,cf.minFilter=o,cf.magFilter=o,cf.wrapS=ur,cf.wrapT=ur,cf.generateMipmaps=!1,cf.needsUpdate=!0),cf)),E){if(O.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&dt.refreshFogUniforms(A,a),dt.refreshMaterialUniforms(A,r,ve,_e,P.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=M,t=0;for(let n of P.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}Au.upload(R,nn(b),A,et)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Au.upload(R,nn(b),A,et),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];St.update(n,w),St.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=ot.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;xt.setup(i,r,c,n,l);let _,v=vt;if(l!==null&&(_=it.get(l),(v=yt).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Ne()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Ne()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?it.get(l).bytesPerElement:1,o=ze.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),P=pt.get(n),P.init(t),te.push(P),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(P.pushLight(e),e.castShadow&&P.pushShadow(e))}),P.setupLights(),L!==null&&L.updateLights(P.state.lightsArray),De=this.localClippingEnabled,(Ee=mt.init(this.clippingPlanes,De))===!0&&mt.setGlobalState(this.clippingPlanes,t),L!==null&&ht.render(P.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];kt(o,n,t,e),r.add(o)}else kt(i,n,t,e),r.add(i)}}),P=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ze.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let At=null;function jt(){Pt.stop()}function Mt(){Pt.start()}let Pt=new uc;function Ft(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)P.pushLight(e),e.castShadow&&P.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=lt.update(e),a=e.material;a.visible&&N.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=lt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&N.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&N.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ft(i[e],t,n,r)}function It(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;P.setupLightsView(n),Ee===!0&&mt.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&Rt(i,t,n),a.length>0&&Rt(a,t,n),o.length>0&&Rt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Lt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);P.state.transmissionRenderTarget[r.id]=new sn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let a=P.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),Me&&gt.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),P.setupLightsView(r),Ee===!0&&mt.setGlobalState(I.clippingPlanes,r),Rt(e,n,r),et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,zt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(et.updateMultisampleRenderTarget(a),et.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function Rt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&zt(o,t,n,s,l,c)}}function zt(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function en(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tn(e,t,n){t.isScene!==!0&&(t=je);let r=ze.get(e),i=P.state.lights,a=P.state.shadowsArray,o=i.state.version,s=ut.getParameters(e,i.state,a,t,n,P.state.lightProbeGridArray),c=ut.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rn(e,s),d}else s.uniforms=ut.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=ut.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=mt.uniform),rn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=en(P.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Au.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rn(e,t){let n=ze.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function on(e){let t=ze.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}Pt.setAnimationLoop(function(e){At&&At(e)}),typeof self<`u`&&Pt.setContext(self),this.setAnimationLoop=function(e){At=e,wt.setAnimationLoop(e),e===null?Pt.stop():Pt.start()},wt.addEventListener(`sessionstart`,jt),wt.addEventListener(`sessionend`,Mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ct(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=wt.enabled===!0&&wt.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(t),t=wt.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),P=pt.get(e,te.length),P.init(t),P.state.textureUnits=et.getTextureUnits(),te.push(P),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,nt,t.reversedDepth),De=this.localClippingEnabled,Ee=mt.init(this.clippingPlanes,De),N=ft.get(e,ee.length),N.init(),ee.push(N),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&Ft(e,t,-1/0,I.sortObjects)}Ft(e,t,0,I.sortObjects),N.finish(),L!==null&&L.updateLights(P.state.lightsArray),I.sortObjects===!0&&N.sort(ye,be),(Me=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1)&&gt.addToRenderList(N,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&mt.beginShadows();let i=P.state.shadowsArray;if(ht.render(i,e,t),Ee===!0&&mt.endShadows(),(r&&F.hasRenderPass())===!1){let n=N.opaque,r=N.transmissive;if(P.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Lt(n,r,e,i[t]);Me&&gt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];It(N,e,n,n.viewport)}}else r.length>0&&Lt(n,r,e,t),Me&&gt.render(e),It(N,e,t)}ce!==null&&se===0&&(et.updateMultisampleRenderTarget(ce),et.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),xt.resetDefaultState(),le=-1,ue=null,te.pop(),te.length>0?(P=te[te.length-1],et.setTextureUnits(P.state.textureUnits),Ee===!0&&mt.setGlobalState(I.clippingPlanes,P.state.camera)):P=null,ee.pop(),N=ee.length>0?ee[ee.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=ze.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ze.get(e.texture).__webglTexture=t,ze.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ze.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=ze.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)et.setupRenderTarget(e);else if(o.__hasExternalTextures)et.rebindTextures(e,ze.get(e.texture).__webglTexture,ze.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ze.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);et.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ze.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&et.useMultisampledRTT(e)===!1?ze.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=ze.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ze.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ze.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=on(o);if(u.__formatReadable===!1){ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ct(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,bt.convert(c),bt.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=on(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,bt.convert(u),bt.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;et.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=bt.convert(t.format),_=bt.convert(t.type),v;t.isData3DTexture?(et.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(et.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(et.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ze.get(e),r=ze.get(t),h=ze.get(n.__renderTarget),g=ze.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ze.has(e)){let n=ze.get(e),r=ze.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){ze.get(e).__webglFramebuffer===void 0&&et.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?et.setTextureCube(e,0):e.isData3DTexture?et.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?et.setTexture2DArray(e,0):et.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return nt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}},uf=.35,df=1.6,ff=.4,pf=.05,mf=[0,1,2,3],hf=`slz-mitspieler`,gf=`Mitspieler`;function _f(e){if(e==null||e.trim()===``)return 0;let t=Number(e);return Number.isInteger(t)?Math.min(3,Math.max(0,t)):0}function vf(e,t){return!Number.isFinite(e)||!Number.isFinite(t)?0:Math.max(0,Math.min(3,Math.floor(e),Math.floor(t)))}function yf(){try{return typeof sessionStorage>`u`?null:sessionStorage}catch{return null}}function bf(e=yf()){try{return _f(e?.getItem(hf))}catch{return 0}}function xf(e,t=yf()){try{t?.setItem(hf,String(_f(String(e))))}catch{}}var Sf=[`Mutiger`,`Flinker`,`Schlauer`,`Lustiger`,`Starker`,`Wilder`,`Tapferer`,`Kluger`],Cf=[`Fuchs`,`Bär`,`Wolf`,`Tiger`,`Löwe`,`Hase`,`Igel`,`Dachs`,`Adler`,`Otter`],wf=Sf.length*Cf.length;function Tf(e){let t=function(e,t){return(Math.floor(e)%t+t)%t}(e,wf);return`${Sf[Math.floor(t/Cf.length)]??``} ${Cf[t%Cf.length]??``}`}function Ef(e,t,n){let r=Math.min(e-1,Math.floor(n()*e));for(let n=0;n<e;n+=1){let i=(r+n)%e;if(!t.includes(i))return i}return r}function Df(e,t){let n=[],r=[],i=[];for(let a=0;a<e;a+=1){let e=Ef(Sf.length,n,t),a=Ef(Cf.length,r,t);n.push(e),r.push(a),i.push(e*Cf.length+a)}return i}var Of={searchesWeapon:`sucht Waffe`,fetchesFood:`holt Essen`,fetchesShield:`holt einen Schild`,fetchesPlanks:`holt Bretter`,smashesCrate:`haut eine Kiste kaputt`,collectsCoins:`sammelt Münzen`,builds:`baut`,repairs:`repariert`,buildsBase:`baut an der Basis`,bringsGift:`bringt ein Geschenk`,fetchesStone:`holt einen Stromstein`,deliversStone:`bringt einen Stromstein`,fetchesCable:`holt ein Kabel`,deliversCable:`bringt ein Kabel`,fights:`kämpft`,helpsUp:`hilft auf`,eats:`isst etwas`,comesBack:`kommt zurück`,staysClose:`passt auf dich auf`},kf=[`searchesWeapon`,`fetchesFood`,`fetchesShield`,`fetchesPlanks`,`smashesCrate`,`collectsCoins`,`builds`,`repairs`,`buildsBase`,`bringsGift`,`fetchesStone`,`deliversStone`,`fetchesCable`,`deliversCable`,`fights`,`helpsUp`,`eats`,`comesBack`,`staysClose`],Af={burger:`einen Burger`,cola:`eine Cola`,sword:`ein Schwert`,laserSword:`ein Laserschwert`,morgenstern:`einen Morgenstern`,pistol:`eine Pistole`,rifle:`ein Gewehr`,minigun:`eine Minigun`};function jf(e,t){return`${Tf(e)} hat dir ${Af[t]??`etwas`} gebracht!`}function Mf(e,t,n,r){return{minX:e,maxX:t,minZ:n,maxZ:r}}function Nf(e,t){return{...e,height:t}}function Pf(e,t,n){return Mf(e-n,e+n,t-n,t+n)}var H=Mf(-24,24,-32,32),Ff=.4,If=1.5,Lf=2.6,Rf=H.maxZ-.05,zf=H.maxZ-1.5,ep=H.maxZ-.1,tp=Mf(-1.5,If,ep,ep),np=Nf(Mf(-1.5,If,ep,H.maxZ+Ff),6),rp=3.7;function ip(e){return e*rp}var ap=-26.3,op=2.4,sp=[-5,-2,2,5].map(ip),cp=Mf(H.minX,H.maxX,H.minZ,-26);function lp(e,t){return kh(e,t,cp)}var up=1.9,dp=.9,fp=[.4,.9,1.4,up],pp={minZ:-21.5,maxZ:-3},mp={minZ:2,maxZ:17};pp.minZ;var hp={minZ:pp.maxZ,maxZ:mp.minZ},gp={minZ:mp.maxZ,maxZ:22},_p=Array.from({length:12},(e,t)=>(t-5.5)*rp),vp=4,yp=[{block:mp,labels:[{name:`Lebensmittel`,color:3066993},{name:`Getränke`,color:3447003},{name:`Spielzeug`,color:0xe84393}]},{block:pp,labels:[{name:`Werkzeug`,color:0xe67e22},{name:`Garten`,color:1482885},{name:`Elektronik`,color:9323693}]}];function bp(e){let t=e*vp;return _p.slice(t,t+vp)}var xp=yp.flatMap(({block:e,labels:t})=>t.map((t,n)=>{var r;return{...t,centreX:(r=bp(n)).reduce((e,t)=>e+t,0)/Math.max(1,r.length),minZ:e.minZ,maxZ:e.maxZ}})),Sp=yp.flatMap(({block:e,labels:t})=>t.flatMap((t,n)=>bp(n).map(n=>({bounds:Mf(n-dp/2,n+dp/2,e.minZ,e.maxZ),centreX:n,accentColor:t.color})))),Cp=Sp.flatMap(function(e,t){let n=e.bounds.minZ+1.5,r=(e.bounds.maxZ-1.5-n)/3;return[-1,1].flatMap((i,a)=>Array.from({length:4},(o,s)=>({x:e.centreX+i*.27,y:(s+a+t)%2==0?.9:1.4,z:n+s*r})))});function wp(e){return{minX:(_p[e]??0)+dp/2,maxX:(_p[e+1]??0)-dp/2}}var Tp={minX:H.minX,maxX:(_p[0]??0)-dp/2},Ep={minX:-Tp.maxX,maxX:H.maxX},Dp=wp(5),Op=wp(3),kp=wp(7);function Ap(e,t){return[{bounds:Mf(e.minX,e.maxX,t.minZ,t.minZ+.3),spansX:!0},{bounds:Mf(e.minX,e.maxX,t.maxZ-.3,t.maxZ),spansX:!0}]}var jp=sp.map(e=>({bounds:Mf(e-1,e+1,ap,-26),spansX:!0})),Mp=[...Ap(Tp,mp),...Ap(Dp,mp),...Ap(Ep,mp),...Ap(Op,pp),...Ap(Dp,pp),...Ap(kp,pp)],Np=[...jp,...Mp],Pp=.5,Fp=[-10.5,-7,-3.5,3.5,7,10.5].map(e=>Mf(e-Pp,e+Pp,22,25)),Ip=.9,Lp=(gp.minZ+gp.maxZ)/2,Rp=(hp.minZ+hp.maxZ)/2;function zp(e,t,n,r){return{bounds:function(e,t,n,r){return Mf(e-n,e+n,t-r,t+r)}(_p[e]??0,t,1,.7),kind:n,color:r}}var em=[zp(0,Lp,`bargainBin`,0xf1c40f),zp(2,Lp,`palletStack`,3066993),zp(4,Lp,`bargainBin`,3447003),zp(7,Lp,`palletStack`,0xe84393),zp(9,Lp,`bargainBin`,0xe74c3c),zp(11,Lp,`palletStack`,0xf39c12),zp(1,Rp,`palletStack`,0xe67e22),zp(3,Rp,`bargainBin`,1482885),zp(8,Rp,`bargainBin`,9323693),zp(10,Rp,`palletStack`,3447003)],tm=Mf(6.5,7.5,27,29),nm=.95,rm=Mf(6.6,7.45,tm.maxZ+.3,tm.maxZ+1.3),im=.7,am=Mf(7.5,7.8,tm.minZ-.3,rm.maxZ+.3),om=3.2,sm=Mf(-7.5,-6.5,tm.minZ,tm.maxZ),cm=2.65,lm=Mf(H.minX,-10,25,H.maxZ),um=.95,dm=Mf(lm.minX,lm.maxX-1.4,lm.minZ+1.4,lm.maxZ),fm=Mf(dm.minX,dm.maxX-.8,dm.minZ+.8,dm.maxZ),pm=[`sofaWall`,`armchairWall`,`sofaWall`,`armchairWall`,`entranceCurtain`,`sofaWall`],mm=[`armchairWall`,`sofaWall`];function hm(e,t,n){let r=(t-e)/n;return Array.from({length:n},(i,a)=>({min:e+a*r,max:a===n-1?t:e+(a+1)*r}))}function gm(e){return e===`sofaWall`||e===`armchairWall`||e===`entranceCurtain`}var _m={x:1,z:0},vm={x:-1,z:0},ym={x:0,z:-1},bm={x:0,z:1},xm=0;function Sm(e,t,n,r){return{kind:e,bounds:t,front:n,colliderHeight:r}}function Cm(e,t,n){return Sm(e,t,n,e===`entranceCurtain`?xm:um)}var wm=[...hm(dm.minX,fm.maxX,pm.length).map((e,t)=>Cm(pm[t]??`sofaWall`,Mf(e.min,e.max,dm.minZ,fm.minZ),bm)),...hm(dm.minZ,dm.maxZ,mm.length).map((e,t)=>Cm(mm[t]??`sofaWall`,Mf(fm.maxX,dm.maxX,e.min,e.max),vm))];function Tm(e,t,n,r,i){return Sm(e,Mf(t,t+n,lm.maxZ-r,lm.maxZ),ym,i)}var Em=1.12,Dm=-19.9,Om=dm.minZ-.1,km=dm.maxX+.1,Am=[...wm,Sm(`tvTable`,Mf(-24,-23.4,27.3,28.9),_m,.5),Sm(`tv`,Mf(-23.9,-23.4,27.5,28.7),_m,1.4),Sm(`carpet`,Mf(-23.3,-20.5,27.4,29.2),vm,xm),Sm(`sofa`,Mf(-20.4,-19.5,27.3,29.3),vm,.95),Sm(`lamp`,Pf(-19.95,29.55,.15),bm,2.8),Sm(`workbench`,Mf(-19.5,-18.7,28.35,29.85),_m,.95),Sm(`bookshelf`,Mf(-24,-23.6,29.05,29.9),_m,1.9),Sm(`picture`,Mf(-24,-23.92,30,30.9),_m,xm),Sm(`diningTable`,Mf(-17.5,-15.9,28.4,29.7),bm,.9),Tm(`kiosk`,-21.9,2,1,cm),...Array.from({length:3},(e,t)=>Tm(`chest`,Dm+t*Em,Em,.8,.8)),Tm(`weaponRack`,-16.54,1.45,.5,1.9),Tm(`fridge`,-15.09,.66,.8,1.8),Sm(`plant`,Mf(-20.55,-20.17,29.4,29.8),bm,1.2),Tm(`bed`,-14.4,1,2,.55),Tm(`aquarium`,-13.2,.8,.5,1.2),Sm(`flag`,Pf(-15.72,29.5,.12),bm,3.2),Sm(`spikeTrap`,Mf(dm.minX+2.5,dm.maxX-2.1,Om-1.2,Om),bm,xm),Sm(`spikeTrap`,Mf(km,km+1.2,fm.minZ+.2,lm.maxZ-.3),bm,xm)],jm=H.minX+1,Mm=H.maxX-1,Nm=H.maxZ-1,Pm=[{x:-3.5,y:Ip,z:24},{x:jm,y:0,z:Nm},{x:jm,y:0,z:-25},{x:Mm,y:0,z:-25},{x:ip(-3),y:0,z:Rp},{x:ip(1),y:0,z:-12},{x:ip(4),y:0,z:10},{x:ip(-5),y:0,z:Lp},{x:Mm,y:0,z:Rp+1}],Fm=[{x:3.5,y:Ip,z:24},{x:jm,y:0,z:Rp},{x:0,y:0,z:-24.5},{x:ip(-4),y:0,z:-12},{x:ip(-3),y:0,z:10},{x:Mm,y:0,z:Nm},{x:ip(5),y:0,z:Lp},{x:ip(3),y:0,z:-8}],Im=sp.map(e=>({x:e,y:0,z:-24.8})),Lm=1.5;function Rm(e){return e>H.maxZ+Lm}var zm=H.minZ+.1+.6,eh=-26.900000000000002,th=[Pf(H.minX+.1+.6,zm,.6),Pf(ip(-3.5),eh,.6),Pf(-12,zm,.6),Pf(0,eh,.6),Pf(0,zm,.6),Pf(ip(3.5),eh,.6),Pf(12,zm,.6),Pf(-18,zm,.6),Pf(H.maxX-.1-.6,zm,.6),Pf(18,zm,.6)],nh=1.1,rh=1.9;function ih(e){return e%2==0}var ah=[-21,-15,-9,-3,3,9,15,21].map(e=>({x:e,y:0,z:-29.2})),oh=Mf(-32,32,H.maxZ+Ff,H.maxZ+30),sh=1.2,ch=H.maxZ-.6,lh=[Mf(oh.minX-1,oh.minX,ch,oh.maxZ+1),Mf(oh.maxX,oh.maxX+1,ch,oh.maxZ+1),Mf(oh.minX-1,oh.maxX+1,oh.maxZ,oh.maxZ+1),Mf(oh.minX-1,H.minX-Ff,ch,ch+1),Mf(H.maxX+Ff,oh.maxX+1,ch,ch+1)],uh={x:0,y:0,z:H.maxZ+8},dh=uh.z-1,fh=uh.z+11,ph=[{x:-12,z:dh},{x:12,z:dh},{x:-12,z:fh},{x:12,z:fh},{x:-26,z:(dh+fh)/2},{x:26,z:(dh+fh)/2}],mh=.15,hh=Mf(18,21.5,H.maxZ+4,H.maxZ+8),gh=1.5,_h=oh.maxZ-5.8,vh=oh.maxZ-1.2,yh=2.8,bh=-11*yh;function xh(e,t){let n=bh+(e+.5)*yh;return{bounds:Mf(n-.9,n+.9,_h+.2,vh-.2),color:t}}var Sh=[xh(2,0xe74c3c),xh(8,3447003),xh(13,0x9b59b6),xh(19,0xf1c40f)],Ch=function(){let e=[],t=H.minX;for(let n of sp)e.push(Mf(t,n-1,ap,-26)),t=n+1;return e.push(Mf(t,H.maxX,ap,-26)),e}(),wh=H.minX-Ff,Th=H.maxX+Ff,Eh=H.minZ-Ff,Dh=H.maxZ+Ff,Oh=[...[Mf(wh,H.minX,Eh,Dh),Mf(H.maxX,Th,Eh,Dh),Mf(wh,Th,Eh,H.minZ),Mf(wh,-1.5,H.maxZ,Dh),Mf(If,Th,H.maxZ,Dh)].map(e=>Nf(e,6)),...Ch.map(e=>Nf(e,6)),...Sp.map(e=>Nf(e.bounds,up)),...Fp.map(e=>Nf(e,Ip)),...em.map(e=>Nf(e.bounds,1)),Nf(tm,nm),Nf(rm,im),Nf(am,om),Nf(sm,cm),...th.map((e,t)=>Nf(e,ih(t)?rh:nh)),...lh.map(e=>Nf(e,sh)),...ph.map(e=>Nf(Pf(e.x,e.z,mh),5)),Nf(hh,1.27),...Sh.map(e=>Nf(e.bounds,gh))];function kh(e,t,n){return e>n.minX&&e<n.maxX&&t>n.minZ&&t<n.maxZ}var Ah=1e-4,jh=.12,Mh=4;function Nh(e,t,n){return e<t?t-e:e>n?e-n:0}function Ph(e,t,n,r){let i=Nh(e,r.minX,r.maxX),a=Nh(t,r.minZ,r.maxZ);return i*i+a*a<n*n}function Fh(e,t,n){let r=Math.min(Math.max(e.x,n.minX),n.maxX),i=Math.min(Math.max(e.z,n.minZ),n.maxZ),a=e.x-r,o=e.z-i,s=Math.hypot(a,o);if(s>1e-9){let n=(t+Ah)/s;e.x=r+a*n,e.z=i+o*n;return}let c=e.x-n.minX,l=n.maxX-e.x,u=e.z-n.minZ,d=n.maxZ-e.z,f=Math.min(c,l,u,d);f===c?e.x=n.minX-t-Ah:f===l?e.x=n.maxX+t+Ah:e.z=f===u?n.minZ-t-Ah:n.maxZ+t+Ah}var Ih=[];function Lh(e,t,n){let r=!1;for(let i of n)Ph(e.x,e.z,t,i)&&(Fh(e,t,i),r=!0);return r}function Rh(e,t,n,r=Ih){for(let i=0;i<Mh;i++){let i=Lh(e,t,n),a=Lh(e,t,r);if(!i&&!a)return}}function zh(e,t,n,r,i,a=Ih){Rh(e,r,i,a);let o=Math.max(1,Math.ceil(Math.max(Math.abs(t),Math.abs(n))/jh)),s=t/o,c=n/o;for(let t=0;t<o;t++)e.x+=s,e.z+=c,Rh(e,r,i,a)}function eg(e,t,n,r,i){if(Math.abs(t)<1e-9)return e>=n&&e<=r;let a=(n-e)/t,o=(r-e)/t;return i.near=Math.max(i.near,Math.min(a,o)),i.far=Math.min(i.far,Math.max(a,o)),i.near<=i.far}var tg={near:0,far:0},ng=.9,rg=.9,ig=`Hau die Kiste kaputt – da sind Bretter drin!`,ag=`Neue Holzkisten sind da!`,og=ng/2;function sg(e,t){return Mf(e-og,e+og,t-og,t+og)}function cg(e){return _p[e]??0}var lg=mp.maxZ+.5,ug=mp.minZ-.5,dg=pp.maxZ+.5,fg=pp.minZ-.5,pg=H.minX+.5,mg=H.maxX-.5,hg=[sg(cg(1),lg),sg(cg(8),lg),sg(cg(10),lg),sg(cg(2),dg),sg(cg(9),ug),sg(cg(2),fg),sg(cg(9),fg),sg(pg,9),sg(mg,9),sg(pg,-12),sg(mg,-12),sg(-13,23.5),sg(13,23.5),sg(mg-1,26.5)];function gg(e){return Math.max(17,e)}function _g(e,t,n){return e<t?t:e>n?n:e}function vg(e,t,n,r,i,a,o){if(function(e,t,n,r,i){let a=Math.hypot(n,r);if(a<1e-6)return 1/0;let o=n/a,s=r/a,c=0,l=1/0;if(Math.abs(o)<1e-9){if(e<i.minX||e>i.maxX)return 1/0}else{let t=(i.minX-e)/o,n=(i.maxX-e)/o;c=Math.max(c,Math.min(t,n)),l=Math.min(l,Math.max(t,n))}if(Math.abs(s)<1e-9){if(t<i.minZ||t>i.maxZ)return 1/0}else{let e=(i.minZ-t)/s,n=(i.maxZ-t)/s;c=Math.max(c,Math.min(e,n)),l=Math.min(l,Math.max(e,n))}return c<=l?c:1/0}(e,t,n,r,o)<=i)return!0;let s=_g(e,o.minX,o.maxX)-e,c=_g(t,o.minZ,o.maxZ)-t,l=Math.hypot(s,c);if(l>i)return!1;let u=Math.hypot(n,r);return l<1e-6||u<1e-6||(s*n+c*r)/(l*u)>=Math.cos(a)}function yg(e,t,n,r,i){if(Math.abs(t)<1e-9)return e>=n&&e<=r;let a=(n-e)/t,o=(r-e)/t;return i.near=Math.max(i.near,Math.min(a,o)),i.far=Math.min(i.far,Math.max(a,o)),i.near<=i.far}var bg={near:0,far:0};function xg(e,t,n,r,i,a,o,s=rg){let c=Math.hypot(r,i,a);return c<1e-9?1/0:(bg.near=0,bg.far=1/0,yg(e,r/c,o.minX,o.maxX,bg)&&yg(n,a/c,o.minZ,o.maxZ,bg)&&yg(t,i/c,0,s,bg)?bg.near:1/0)}function Sg(e,t,n){return Math.hypot(e-_g(e,n.minX,n.maxX),t-_g(t,n.minZ,n.maxZ))}function Cg(e,t,n){return!e&&!t&&!n}var wg=.9,Tg=3.4,Eg=3.2,Dg=.25,Og=H.maxZ+Ff/2,kg=[-1,1],Ag=[2,4,5];function jg(e,t){let n=If+e*Eg+Dg,r=If+(e+1)*Eg;return t===1?{minX:n,maxX:r}:{minX:-r,maxX:-n}}var Mg=[...[0,2].map(e=>jg(e,-1)),...Ag.map(e=>jg(e,1))];function Ng(e,t){let n=[],r=e.minX,i=t.filter(t=>t.maxX>e.minX&&t.minX<e.maxX).sort((e,t)=>e.minX-t.minX);for(let e of i)e.minX>r&&n.push({minX:r,maxX:e.minX}),r=Math.max(r,e.maxX);return r<e.maxX&&n.push({minX:r,maxX:e.maxX}),n}var Pg=[...Ng({minX:H.minX,maxX:-If},Mg),...Ng({minX:If,maxX:H.maxX},Mg)],Fg=.9,Ig=2.2;function Lg(e){return(e.minZ+e.maxZ)/2}var Rg=[Lg(hp),Lg(gp)],zg=kg.flatMap(e=>Rg.map(t=>({wallX:e===1?H.maxX:H.minX,inwardX:e===1?-1:1,centreZ:t}))),e_=Mg.map(function(e){let t=(e.minX+e.maxX)/2,n={bounds:Mf(e.minX,e.maxX,H.maxZ-.3,H.maxZ),spansX:!0,baseHeight:wg};return{kind:`windowPane`,outside:{x:t,z:H.maxZ+.15},inside:{x:t,z:H.maxZ-1},buildSpot:n}}),t_=zg.map(function(e){let t=e.wallX+e.inwardX*.3,n={bounds:Mf(Math.min(e.wallX,t),Math.max(e.wallX,t),e.centreZ-Fg,e.centreZ+Fg),spansX:!1};return{kind:`emergencyExit`,outside:{x:e.wallX-e.inwardX*.15,z:e.centreZ},inside:{x:e.wallX+e.inwardX*1,z:e.centreZ},buildSpot:n}}),n_=[...e_,...t_],r_=n_.map(e=>e.buildSpot);function i_(e){return e.map(e=>e.outside)}var a_=2.4,o_=.5,s_=1.8,c_=.45,l_=.3,u_=`E – Stacheldraht aufheben`,d_=`E – abgenutzten Stacheldraht wegräumen`,f_=`Mehr Stacheldraht geht nicht – heb einen alten auf`,p_=`Ratsch! Ein Stacheldraht ist gerissen.`,m_=`Deine Taschen sind voll – die Rolle liegt hinter dir auf dem Boden!`,h_=`Stacheldraht! Leg ihn dort auf den Boden, wo die Zombies langlaufen.`;function g_(e,t,n,r={x:0,z:0,alongX:1,alongZ:0}){let i=-Math.sin(n),a=-Math.cos(n);return r.x=e+i*s_,r.z=t+a*s_,r.alongX=-a,r.alongZ=i,r}function __(e){return Math.atan2(-e.alongZ,e.alongX)}function v_(e,t,n,r=l_){let i=e-n.x,a=t-n.z,o=i*n.alongX+a*n.alongZ,s=-i*n.alongZ+a*n.alongX;return Math.abs(o)<=1.2+r&&Math.abs(s)<=.25+r}function y_(e,t,n,r,i,a,o,s,c,l,u,d){let f=o-e,p=s-t,m=Math.abs(n*c+r*l),h=Math.abs(n*l-r*c);return Math.abs(f*n+p*r)>=i+u*m+d*h||Math.abs(-f*r+p*n)>=a+u*h+d*m||Math.abs(f*c+p*l)>=u+i*m+a*h?!1:Math.abs(-f*l+p*c)<d+i*h+a*m}function b_(e,t,n=0){return y_(e.x,e.z,e.alongX,e.alongZ,a_/2,o_/2,(t.minX+t.maxX)/2,(t.minZ+t.maxZ)/2,1,0,(t.maxX-t.minX)/2+n,(t.maxZ-t.minZ)/2+n)}function x_(e,t){return y_(e.x,e.z,e.alongX,e.alongZ,a_/2,o_/2,t.x,t.z,t.alongX,t.alongZ,a_/2,o_/2)}function S_(e,t){return Mf(e.minX-t,e.maxX+t,e.minZ-t,e.maxZ+t)}var C_=.1,w_=Mf(-If-.5,If+.5,H.maxZ-3,H.maxZ),T_=[...[...Np,...r_].map(e=>S_(e.bounds,C_)),w_,S_(sm,1.1),S_(tm,1.1),S_(rm,1.1),...Am.map(function(e){let t=gm(e.kind),n=e.colliderHeight<=0;return S_(e.bounds,n||t?C_:1.1)}),...hg];function E_(e,t,n,r=T_,i=H){if(t.length>=12)return`tooMany`;if(!function(e,t){let n=a_/2*Math.abs(e.alongX)+o_/2*Math.abs(e.alongZ),r=a_/2*Math.abs(e.alongZ)+o_/2*Math.abs(e.alongX);return e.x-n>=t.minX&&e.x+n<=t.maxX&&e.z-r>=t.minZ&&e.z+r<=t.maxZ}(e,i))return`blocked`;for(let t of n)if(b_(e,t))return`blocked`;for(let t of r)if(b_(e,t))return`blocked`;for(let n of t)if(x_(e,n))return`blocked`;return`free`}function D_(e,t){return Math.max(0,Math.min(e,30*t))}function O_(e){let t=1-Math.max(0,Math.min(1,e/400));return Math.min(2,Math.floor(t*3))}function k_(e){return e>=400}var A_=1.8,j_=.4,M_=.2,N_=.15;function P_(e,t,n,r,i,a){let o=Math.hypot(n,r);if(o<1e-6)return v_(e,t,a,N_)?0:1/0;for(let s=0;s<=i+1e-9;s+=M_)if(v_(e+n/o*s,t+r/o*s,a,N_))return s;return 1/0}var F_=1.2,I_=.9,L_=`Du bist unsichtbar! Die Zombies sehen dich nicht.`,R_=`Noch länger unsichtbar!`,z_=`Die Zombies sehen dich wieder!`,e1=`Länger kannst du nicht unsichtbar sein!`;function t1(e){return e>0&&e<=3}var n1={sword:{name:`Schwert`,icon:`🗡️`},laserSword:{name:`Laserschwert`,icon:`⚡`},minigun:{name:`Minigun`,icon:`🔫`},shield:{name:`Schild`,icon:`🛡️`},burger:{name:`Burger`,icon:`🍔`},cola:{name:`Cola`,icon:`🥤`},plank:{name:`Brett`,icon:`🪵`},coin:{name:`Münze`,icon:`🪙`},morgenstern:{name:`Morgenstern`,icon:`🔨`},dynamite:{name:`Dynamit`,icon:`🧨`},pistol:{name:`Pistole`,icon:`🔫`},rifle:{name:`Gewehr`,icon:`🎯`},invisibilityButton:{name:`Unsichtbarkeits-Knopf`,icon:`👻`},barbedWire:{name:`Stacheldraht-Rolle`,icon:`🧵`}},r1={minigun:300,pistol:12,rifle:6};function i1(e){return e===`plank`?30:e===`barbedWire`?5:e===`invisibilityButton`?3:9}var a1=.7,o1=.35,s1=.1;function c1(e){return Math.max(3,Math.round(e/24))}function l1(e){return Math.max(12,Math.round(e/6))}var u1={burger:30,cola:30,plank:60,sword:20,shield:12,laserSword:4,minigun:4,coin:0,morgenstern:3,dynamite:5,pistol:1,rifle:.5,invisibilityButton:.4,barbedWire:30},d1=[`burger`,`cola`,`plank`,`sword`,`pistol`,`rifle`,`invisibilityButton`,`barbedWire`,`shield`,`morgenstern`,`dynamite`,`laserSword`,`minigun`],f1=[`sword`,`laserSword`,`minigun`,`morgenstern`,`pistol`,`rifle`],p1=[`minigun`,`pistol`,`rifle`],m1=[`laserSword`,`minigun`,`morgenstern`,`dynamite`],h1=()=>!1;function g1(e,t){return function(e){return m1.includes(e)}(e)&&!t(e)?0:u1[e]}function _1(e){return f1.includes(e)}function v1(e){return p1.includes(e)}function y1(e){return e.count>1||v1(e.id)}function b1(e,t=h1){let n=d1.reduce((e,n)=>e+g1(n,t),0),r=e()*n;for(let e of d1)if((r-=g1(e,t))<0)return e;return`burger`}function x1(e,t){let n=Array.from({length:e},(e,t)=>t);for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e],a=n[r];i!==void 0&&a!==void 0&&(n[e]=a,n[r]=i)}return n}function S1(e,t){return e[Math.floor(t()*e.length)]}function C1(e,t){let n=[];return e.forEach((e,r)=>{t(e)&&n.push(r)}),n}function w1(e,t,n=h1){let r=e.length,i=e.map(()=>null),a=Math.round(e.length*a1);for(let r of x1(e.length,t).slice(0,a))i[r]=b1(t,n);let o=function(e){let t=e.length,n=Math.min(t,Math.max(1,Math.min(12,Math.ceil(t*s1))));return e.map((e,t)=>({closeness:e,index:t})).sort((e,t)=>t.closeness-e.closeness).slice(0,n).map(e=>e.index)}(e),s=function(e){return Math.max(1,Math.round(e/96))}(r);for(;o.filter(e=>i[e]===`sword`).length<s;){let e=S1(o.filter(e=>i[e]!==`sword`),t);if(e===void 0)break;i[e]=`sword`}let c=e=>e===`burger`||e===`cola`;for(;C1(i,e=>e===`sword`).length<c1(r);){let e=C1(i,c),n=C1(i,e=>e===null),r=C1(i,e=>e!==`sword`),a=S1(e.length>0?e:n.length>0?n:r,t);if(a===void 0)break;i[a]=`sword`}for(;C1(i,e=>e===`plank`).length<l1(r);){let e=C1(i,c),n=C1(i,e=>e===null),r=C1(i,e=>e!==`sword`&&e!==`plank`),a=S1(e.length>0?e:n.length>0?n:r,t);if(a===void 0)break;i[a]=`plank`}return i}function T1(e,t,n=h1){var r;let i=Math.ceil(e.length*o1),a=x1(e.length,t).slice(0,i).flatMap(r=>{let i=e[r];return i===void 0?[]:[{slotIndex:i,id:b1(t,n)}]}),o=(r=a.length)<=0?0:Math.max(1,Math.round(r/4));for(;a.filter(e=>e.id===`plank`).length<o;){let e=a.filter(e=>e.id===`burger`||e.id===`cola`),n=a.filter(e=>e.id!==`plank`),r=e.length>0?e:n,i=r[Math.floor(t()*r.length)];if(!i)break;i.id=`plank`}return a}function E1(e,t){let n=0;for(let r of e)r!==null&&r.id===t&&(n+=1);return n}function D1(e,t){return _1(t)&&!v1(t)&&E1(e,t)>=2}function O1(e,t){let n=-1,r=1/0;return e.forEach((e,i)=>{e===null||e.id!==t||e.count>=r||(r=e.count,n=i)}),n}function k1(e,t){if(t===`coin`)return-1;if(v1(t)){let n=E1(e,t)<2&&e.includes(null)?-1:O1(e,t),r=e[n];if(r)return r.count+=r1[t],n}if(t===`plank`){let t=e.find(e=>e!==null&&e.id===`plank`);if(t)return t.count>=30?-1:(t.count+=1,e.indexOf(t))}else if(!_1(t)){let n=e.findIndex(e=>e!==null&&e.id===t&&e.count<i1(t)),r=e[n];if(r)return r.count+=1,n}let n=e.findIndex(e=>e===null);return n===-1?-1:(e[n]={id:t,count:v1(t)?r1[t]:1},n)}function A1(e,t){let n=!1;for(let r of e)r===null||r.id!==t||r.count>=r1[t]||(r.count=r1[t],n=!0);return n}function j1(e,t,n=1){let r=e[t];return r?(r.count-=n,r.count<=0&&(e[t]=null),!0):!1}function M1(e,t){let n=0;for(let r of e)r!==null&&r.id===t&&(n+=r.count);return n}function N1(e,t){return(e%t+t)%t}var P1={workbench:{name:`Werkbank`,icon:`🔨`,plankCost:1,finishedMessage:`Werkbank fertig! Jetzt reparierst du Barrikaden mit 1 Brett ganz.`},chest:{name:`Lagerkiste`,icon:`📦`,plankCost:1,finishedMessage:`Lagerkiste fertig! Mit E legst du Sachen hinein.`},weaponRack:{name:`Waffenständer`,icon:`⚔️`,plankCost:1,finishedMessage:`Waffenständer fertig! Mit E hängst du Waffen auf.`},bed:{name:`Bett`,icon:`🛏️`,plankCost:1,finishedMessage:`Bett fertig! Am Tag kannst du dich mit E ausruhen.`},spikeTrap:{name:`Stachelfalle`,icon:`📌`,plankCost:1,finishedMessage:`Stachelfalle fertig! Zombies werden darauf langsam und bekommen Schaden.`},lamp:{name:`Lampe`,icon:`💡`,plankCost:1,finishedMessage:`Lampe fertig! Jetzt ist deine Basis auch nachts hell.`},flag:{name:`Fahne`,icon:`🚩`,plankCost:1,finishedMessage:`Fahne fertig! Alle sehen, dass das hier deine Basis ist.`},sofaWall:{name:`Sofa-Wand`,icon:`🛋️`,plankCost:1,finishedMessage:`Die Sofa-Wand steht!`},armchairWall:{name:`Sessel-Wand`,icon:`💺`,plankCost:1,finishedMessage:`Die Sessel-Wand steht!`},entranceCurtain:{name:`Perlenvorhang`,icon:`🚪`,plankCost:1,finishedMessage:`Dein Eingang ist fertig! Du kannst durch, Zombies nicht.`},sofa:{name:`Sofa`,icon:`🛋️`,plankCost:1,finishedMessage:`Sofa fertig! Stell dich daran, dann wirst du langsam gesund.`},tvTable:{name:`Fernsehtisch`,icon:`🪵`,plankCost:1,finishedMessage:`Fernsehtisch fertig! Jetzt passt ein Fernseher darauf.`},tv:{name:`Fernseher`,icon:`📺`,plankCost:1,finishedMessage:`Fernseher fertig! Mit E schaltest du ihn an.`},carpet:{name:`Teppich`,icon:`🟪`,plankCost:1,finishedMessage:`Teppich fertig! Schön weich.`},plant:{name:`Pflanze`,icon:`🪴`,plankCost:1,finishedMessage:`Pflanze fertig! Jetzt ist es grün hier.`},picture:{name:`Bild`,icon:`🖼️`,plankCost:1,finishedMessage:`Das Bild hängt! Schön sieht das aus.`},bookshelf:{name:`Bücherregal`,icon:`📚`,plankCost:1,finishedMessage:`Bücherregal fertig! So viele Bücher.`},diningTable:{name:`Esstisch`,icon:`🍽️`,plankCost:1,finishedMessage:`Esstisch und Stühle fertig! Platz für alle.`},fridge:{name:`Kühlschrank`,icon:`🧊`,plankCost:1,finishedMessage:`Kühlschrank fertig! Jeden Tag gibt es darin etwas für dich.`},kiosk:{name:`Upgrade-Automat`,icon:`⬆️`,plankCost:1,finishedMessage:`Dein eigener Automat ist fertig! Mit E kaufst du hier ein.`},aquarium:{name:`Aquarium`,icon:`🐠`,plankCost:1,finishedMessage:`Aquarium fertig! Blubb, blubb.`}},F1=.4,I1=.6,L1=1.1,R1=`Zombies in der Nähe! Jetzt nicht.`,z1=`❤️ Am Sofa wirst du langsam gesund`,e0=`E – Snack nehmen (einmal am Tag)`,t0=`Der Kühlschrank ist leer. Morgen gibt es wieder etwas!`,n0=`E – Fernseher anschalten`,r0=`E – Fernseher ausschalten`,i0=`Alles fertig gebaut! In deiner Basis schlägst du jetzt stärker zu.`,a0=`Ein Zombie steht im Weg!`,o0=`Eine Stachelfalle ist abgenutzt! Du kannst sie neu bauen.`;function s0(e){return P1[e].plankCost}function c0(e,t){return t>=s0(e)}function l0(e,t,n){return e[n]!==`tv`||c0(`tvTable`,t[e.indexOf(`tvTable`)]??0)}function u0(e,t){let{name:n}=P1[e];return t<1?`${n}: dir fehlt ein Brett. Hau eine Holzkiste kaputt!`:`E – ${n} bauen (1 Brett, du hast ${t})`}function d0(e,t){let{minX:n,maxX:r,minZ:i,maxZ:a}=e.bounds;return{x:(n+r)/2+e.front.x*((r-n)/2+t),z:(i+a)/2+e.front.z*((a-i)/2+t)}}var f0={rest:{action:`rest`,hint:`E – Ausruhen (macht dich ganz gesund)`},night:{action:`night`,hint:`Nachts kannst du nicht schlafen!`},alreadyRested:{action:`alreadyRested`,hint:`Du hast dich heute schon ausgeruht. Morgen wieder!`},healthy:{action:`healthy`,hint:`Bett: du bist schon ganz gesund`}};function p0(e,t,n,r,i){return e?f0.night:n===t?f0.alreadyRested:r>=i?f0.healthy:f0.rest}var m0={weaponsOnly:!1,isPockets:!0},h0={weaponsOnly:!1,isPockets:!1},g0={weaponsOnly:!0,isPockets:!1};function _0(e,t,n){let r=n.indexOf(null);return r===-1?`full`:(n[r]=e[t]??null,e[t]=null,`moved`)}function v0(e,t,n,r){let i=e[t];if(!i)return`empty`;let{id:a}=i;if(r.weaponsOnly&&!_1(a))return`weaponsOnly`;if(v1(a)){let o=n.includes(null)&&!(r.isPockets&&E1(n,a)>=2),s=n[O1(n,a)];return o||!s?_0(e,t,n):(s.count+=i.count,e[t]=null,`moved`)}if(_1(a))return r.isPockets&&E1(n,a)>=2?`spareWeapon`:_0(e,t,n);let o=i1(a),s=r.isPockets&&a===`plank`,c=function(e,t){return e.some(e=>e!==null&&e.id===t)}(n,a),l=i.count;for(let e of n){if(i.count===0)break;if(!e||e.id!==a||e.count>=o)continue;let t=Math.min(o-e.count,i.count);e.count+=t,i.count-=t}for(;i.count>0&&!(s&&c);){let e=n.indexOf(null);if(e===-1)break;let t=Math.min(o,i.count);if(n[e]={id:a,count:t},i.count-=t,s)break}return i.count===0?(e[t]=null,`moved`):i.count<l?`movedPartly`:s&&c?`plankLimit`:`full`}function y0(e,t,n){return e===`moved`||e===`empty`?null:e===`weaponsOnly`?`In den ${n} passen nur Waffen!`:e===`spareWeapon`?`Davon hast du schon zwei dabei!`:e===`plankLimit`?`Mehr Bretter kannst du nicht tragen!`:e===`movedPartly`?`Nicht alles hat gepasst – der Rest bleibt liegen.`:t?`Deine Taschen sind voll!`:`${n}: kein Platz mehr!`}var b0=1.2,x0=2.5,S0=1.2,C0=Math.cos(55*Math.PI/180),w0=.2,T0={build:{action:`build`,hint:`E – Barrikade bauen (2 Bretter)`},missingBuildPlanks:{action:`missingBuildPlanks`,hint:`Barrikade: du brauchst 2 Bretter`},repair:{action:`repair`,hint:`E – Barrikade reparieren (1 Brett)`},missingRepairPlank:{action:`missingRepairPlank`,hint:`Reparieren: du brauchst 1 Brett`},intact:{action:`intact`,hint:null}};function E0(e,t,n=120){return e<=0?t>=2?T0.build:T0.missingBuildPlanks:k0(e,n)===0?T0.intact:t>=1?T0.repair:T0.missingRepairPlank}function D0(e,t,n){return e<=0?0:Math.min(n,Math.max(1,e+n-t))}function O0(e,t=120){return Math.min(t,e+60)}function k0(e,t=120){let n=e/t;return n>2/3?0:n>1/3?1:2}function A0(e,t=120){return`Barrikade ${Math.max(0,Math.ceil(e))}/${t}`}function j0(e,t,n){return e<t?t:e>n?n:e}function M0(e,t,n){return Math.hypot(e-j0(e,n.minX,n.maxX),t-j0(t,n.minZ,n.maxZ))}function N0(e,t,n,r,i,a){let o=j0(e,a.minX,a.maxX)-e,s=j0(t,a.minZ,a.maxZ)-t,c=Math.hypot(o,s);if(c>n+.08)return!1;let l=Math.hypot(r,i);return l<1e-6?!1:c<1e-6||(o*r+s*i)/(c*l)>w0}function P0(e,t,n,r){return t<n*.3?e+r:0}function F0(e,t,n,r,i,a){let o=Math.hypot(n,r),s=o>1e-6?n/o:0,c=o>1e-6?r/o:0,l=e+s*S0,u=t+c*S0,d=-1,f=1/0;for(let n=0;n<i.length;n++){let r=i[n];if(!r)continue;let p=M0(e,t,r);if(p>2.5)continue;let m=j0(l,r.minX,r.maxX),h=j0(u,r.minZ,r.maxZ),g=m-e,_=h-t,v=Math.hypot(g,_),y=p<1e-6;if(!y&&o>1e-6&&(v<1e-6||(g*s+_*c)/v<C0))continue;let b=Math.hypot(m-l,h-u);b>=f||(y||!a||a(m,h))&&(f=b,d=n)}return d}var I0=.4,L0=.5,R0=`E – Mitspieler aufhelfen (gedrückt halten)`,z0=`Du bist am Boden! Ein Mitspieler kann dir aufhelfen.`,ev=`Ein Mitspieler ist am Boden! Halte E bei ihm, um ihm aufzuhelfen.`,tv=`Dein Mitspieler steht wieder!`,nv=`Ein Mitspieler hat dir aufgeholfen! Weiter geht’s!`,rv=`Du bist umgefallen!`,iv=`Ein Mitspieler hilft dir auf …`,av=`Der Morgen macht alle wieder fit!`;function ov(e){return e!==`bot`}function sv(e){let t=0;for(let n of e)ov(n.kind)&&n.state===`up`&&(t+=1);return t}function cv(e){let t=0;for(let n of e)!ov(n.kind)&&n.state===`up`&&(t+=1);return t}function lv(e,t,n){return e===`up`&&t===`downed`&&n<=2}function uv(e){return Math.min(1,Math.max(0,e)/3)}function dv(e,t){return Math.max(1,Math.round(e*Math.min(1,Math.max(0,t))))}function fv(e,t,n){return e>0?!1:t<=0||n>=20}var pv=[`workbench`,`chest`,`weaponRack`,`bed`,`spikeTrap`,`lamp`,`sofa`,`fridge`,`kiosk`];function mv(e){return gm(e)||pv.includes(e)}function hv(e){let{bounds:t,colliderHeight:n}=e;return n>0?d0(e,uf):{x:(t.minX+t.maxX)/2,z:(t.minZ+t.maxZ)/2}}var gv=`Geschafft! Alle Gegner besiegt – es wird Tag.`,_v=`Besiege alle Gegner, dann wird es Tag.`,vv=35*Math.PI/180;function yv(e){return e>0&&e<=3}function bv(){return{anchorX:0,anchorZ:0,anchorDistanceToPlayer:0,secondsWithoutProgress:0}}function xv(e,t,n,r){e.anchorX=t,e.anchorZ=n,e.anchorDistanceToPlayer=r,e.secondsWithoutProgress=0}function Sv(e,t,n,r,i){let a=r<=e.anchorDistanceToPlayer-1,o=Math.hypot(t-e.anchorX,n-e.anchorZ)>=4;a||o?xv(e,t,n,r):e.secondsWithoutProgress+=Math.max(0,i)}function Cv(e,t){return Math.hypot(e,t)<=6}function wv(e){return e.secondsWithoutProgress>=25}function Tv(e,t,n,r,i,a,o){let s=-1,c=1/0,l=-1,u=1/0,d=-1,f=-1;for(let p=0;p<e.length;p+=1){let m=e[p];if(!m)continue;let h=Math.hypot(m.x-r,m.z-i);if(h>f&&(f=h,d=p),h<a)continue;let g=Math.hypot(m.x-t,m.z-n);g<u&&(u=g,l=p),g<c&&o(m)&&(c=g,s=p)}return s>=0?s:l>=0?l:d}function Ev(e,t,n,r,i){let a=r-e,o=i-t,s=Math.sin(n),c=Math.cos(n),l=-a*s-o*c,u=a*c-o*s;return Math.atan2(u,l)}var Dv=.16;function Ov(e,t,n){return Math.abs(Ev(e.position.x,e.position.z,e.yaw,t,n))<=Dv}function kv(e,t,n){for(let r of e){if(!ov(r.kind))continue;let e=Math.hypot(r.position.x-t,r.position.z-n);if(e<=3||e<=10&&Ov(r,t,n))return!0}return!1}function Av(e,t,n){for(let r of e)if(ov(r.kind)&&Math.hypot(r.position.x-t,r.position.z-n)<=3&&Ov(r,t,n))return!0;return!1}function jv(e){return!e.lyingOnShelf&&!e.despawns&&e.id!==`plank`}var Mv={sword:1,laserSword:2,morgenstern:3,pistol:1,rifle:2,minigun:3},Nv={burger:35,cola:15};function Pv(){return{melee:null,gun:null,rounds:0,spareWeapon:null,burgers:0,colas:0,planks:0}}function Fv(e){return Nv[e]??0}function Iv(e){return _1(e)&&!v1(e)}function Lv(e){return e.burgers+e.colas}function Rv(e){return e.melee===null&&e.gun===null}function zv(e,t){return v1(t)?e.gun===null||t===e.gun||Mv[t]>Mv[e.gun]:Iv(t)?e.melee===null||Mv[t]>Mv[e.melee]:!1}function ey(e,t){return e.spareWeapon?t:(e.spareWeapon=t,null)}function ty(e){if(!e.gun||e.rounds<=0)return!1;if(--e.rounds,e.rounds>0)return!0;let{spareWeapon:t}=e;return e.gun=null,t&&v1(t.id)&&(e.gun=t.id,e.rounds=t.count,e.spareWeapon=null),!0}function ny(e){return e.burgers>0?(--e.burgers,`burger`):e.colas<=0?null:(--e.colas,`cola`)}var ry=.7,iy=-1,ay=1.6,oy=.2,sy=1.1,cy=1.3,ly=1.6,uy=1.5,dy={none:`none`,weapon:`floorItem`,food:`floorItem`,shield:`floorItem`,plank:`floorItem`,coin:`floorItem`,crate:`crate`,build:`barricade`,repair:`barricade`,furnish:`furniture`,giftFood:`human`,giftWeapon:`human`},fy={none:`staysClose`,weapon:`searchesWeapon`,food:`fetchesFood`,shield:`fetchesShield`,plank:`fetchesPlanks`,coin:`collectsCoins`,crate:`smashesCrate`,build:`builds`,repair:`repairs`,furnish:`buildsBase`,giftFood:`bringsGift`,giftWeapon:`bringsGift`};function py(e){e.kind=`none`,e.targetId=iy,e.box=null}function my(e){return dy[e]}function hy(e){return fy[e]}function gy(e,t,n){return e.kind!==`none`&&e.targetId===n&&dy[e.kind]===t}function _y(e,t,n){return e.box?M0(t,n,e.box):Math.hypot(e.x-t,e.z-n)}function vy(e,t,n,r){return _y(e,t,n)<=e.reachMetres?my(e.kind)!==`human`||r(t,n,e.x,e.z):!1}function yy(e,t){return t.id!==`sword`||!t.lyingOnShelf?!1:Math.hypot(t.restX-e.entrance.x,t.restZ-e.entrance.z)<=e.entranceRadius}function by(e,{position:t},n){for(let r of e.floorItems)if(jv(r)&&n(r.id)&&Math.hypot(r.restX-t.x,r.restZ-t.z)<=4)return!0;return!1}function xy(e,t){return ov(t.kind)&&e.humanIsUnarmed(t.seat)&&!by(e,t,_1)}function Sy(e){if(!e.aHumanIsUnarmed||e.pockets.spareWeapon)return!1;for(let t of e.teammates)if(xy(e,t))return!0;return!1}function Cy(e){return Fv(e)>0}function wy(e,t){let n=function(e,t){let{pockets:n}=e;return t.id===`coin`?`coin`:jv(t)?`none`:t.id===`plank`?n.planks<6?`plank`:`none`:t.id===`shield`?e.armor<25?`shield`:`none`:Cy(t.id)?Lv(n)<3?`food`:`none`:_1(t.id)&&function(e,t,n){return t===e.gun?e.rounds<r1[e.gun]:zv(e,t)||n&&_1(t)&&e.spareWeapon===null}(n,t.id,Sy(e))?`weapon`:`none`}(e,t);return n===`none`||kv(e.teammates,t.restX,t.restZ)||function(e,t){if(!e.aHumanIsUnarmed||!yy(e,t))return!1;let n=0;for(let t of e.floorItems)yy(e,t)&&(n+=1);return n<=1}(e,t)?`none`:n}function Ty(e,t,n,r){let{leader:i}=e;return!i||!e.mayGoTo(t,n)||e.staysInShelter&&!e.isSheltered(t,n)?!1:Math.hypot(t-i.x,n-i.z)<=e.radiusMetres+r}function Ey(e,t){var n;if(!ov(t.kind)||t.state!==`up`||!e.giftIsDue(t.seat))return`none`;if(((n=e.pockets).spareWeapon!==null||n.melee!==null&&n.gun!==null)&&xy(e,t))return`giftWeapon`;let r=t.health<t.maxHealth*ry,i=Lv(e.pockets)>0&&e.healthShare>=.4;return r&&i&&!by(e,t,Cy)?`giftFood`:`none`}function Dy(e,t,n,r,i,a,o){e.kind=t,e.targetId=n,e.x=r,e.z=i,e.reachMetres=a,e.box=o}function Oy(e,t){for(let n of e.floorItems)if(n.floorItemId===t.targetId)return wy(e,n)===t.kind;return!1}function ky(e,t){for(let n of e.teammates)if(n.seat===t.targetId)return t.x=n.position.x,t.z=n.position.z,Ey(e,n)===t.kind;return!1}function Ay(e,t){if(t.kind===`none`||!Ty(e,t.x,t.z,4))return!1;switch(dy[t.kind]){case`floorItem`:return Oy(e,t);case`human`:return ky(e,t);case`crate`:return e.crateIsIntact(t.targetId)&&!kv(e.teammates,t.x,t.z);case`barricade`:return e.barricadeWork(t.targetId,e.pockets.planks)===t.kind;case`furniture`:return e.mayFurnish&&e.pockets.planks>0&&e.plotIsOpen(t.targetId);case`none`:return!1}}function jy(e){return Math.PI/180*e}var My=jy(50),Ny={damage:34,range:2.4,cooldown:.45,sound:`swordSwing`},Py={damage:80,range:2.8,cooldown:.3,sound:`laserSwing`},Fy={damage:10,range:1.6,cooldown:.5,sound:`punch`},Iy={sword:Ny,laserSword:Py,morgenstern:{damage:120,range:2.9,cooldown:.9,halfAngle:jy(70),knockbackMetres:2.5,overhead:!0,sound:`morgensternSwing`}},Ly={damage:12,range:40,spread:.025,cooldown:0,recoilSeconds:0,maxZombiesPerShot:1,sound:`minigunShot`,emptyMessage:`Die Minigun ist leer!`},Ry={damage:45,range:40,spread:.006,cooldown:1/3,recoilSeconds:.18,maxZombiesPerShot:1,sound:`pistolShot`,emptyMessage:`Die Pistole ist leer!`},zy={damage:160,range:60,spread:0,cooldown:1.1,recoilSeconds:.45,maxZombiesPerShot:3,sound:`rifleShot`,emptyMessage:`Das Gewehr ist leer!`},e2={minigun:Ly,pistol:Ry,rifle:zy},t2=.5,n2=.1,r2={pistol:1.2,rifle:2.4,minigun:.2},i2=.12,a2=1.4,o2=2.5,s2=35,c2=.7,l2=.6,u2=.45,d2=.6,f2=.2,p2=.25,m2=.85,h2=1.2,g2=[0,.3,-.3,.6,-.6,.9,-.9],_2=.05,v2=[0,.9,-.9],y2={x:0,z:0},b2=[{x:-1.4,z:-.8},{x:1.4,z:-.8},{x:2.2,z:-2}];function x2(e){return e&&Iy[e]||Fy}function S2(e){return x2(e).damage*t2}function C2(e){return x2(e).cooldown*2}function w2(e){return e2[e].damage*t2}function T2(e){return(e*2-1)*i2}function E2(e,t){return Math.atan2(-e,-t)}function D2(e,t,n,r,i,a=3){return n<.6||!t?`none`:e<=2?r<=0?`melee`:`none`:e>=a&&e<=9&&i<=0?`gun`:`none`}function O2(e,t,n,r,i){let a=v2.length,o=n+(v2[(Math.floor(r)%a+a)%a]??0);i.x=e+Math.sin(o)*2,i.z=t+Math.cos(o)*2}function k2(e,t,n,r){let i=Math.hypot(e,t);if(r.x=0,r.z=0,i>=.85)return;if(i<1e-4){r.x=Math.cos(n*2.1)*m2,r.z=Math.sin(n*2.1)*m2;return}let a=(m2-i)/i;r.x=e*a,r.z=t*a}function A2(e,t,n,r,i){e.goal=t,e.targetX=n,e.targetZ=r,e.arriveWithinMetres=i}function j2(e,t,n){return Math.hypot(t-e.x,n-e.z)}function M2(e,t,n){let r=null,i=1/0,a=!1;for(let o of e){if(!ov(o.kind))continue;let e=o.state===`up`;if(a&&!e)continue;let s=Math.hypot(o.position.x-t,o.position.z-n);e===a&&s>=i||(r=o,i=s,a=e)}return r}function N2(e,t,n,r){return!t&&e.isInStorageRoom(n,r)}function P2(e,t){return e.isSheltered(t.x,t.z)}function F2(e,t){return t?2:+!ov(e)}function I2(e,t,n,r,i){return N2(e,t,r,i)||P2(e,n.position)&&!e.isSheltered(r,i)?!1:e.hasLineOfSight(n.position.x,n.position.z,r,i)}function L2(e,t,n,r,i){if(!r)return!1;let{self:a}=e,o=j2(a,r.position.x,r.position.z);i.teleportToLeader=o>s2;let s=P2(e,r.position)&&!e.isSheltered(a.x,a.z);return t.followsLeader=s||o>3.2||t.followsLeader&&o>2.5,t.followsLeader?(function(e,t,n,r){let{x:i,z:a}=n.position;for(let o=0;o<v2.length;o+=1)if(O2(i,a,n.yaw,e.self.seat+o,r),I2(e,t,n,r.x,r.z))return;r.x=i,r.z=a}(e,n,r,y2),i.targetX=y2.x,i.targetZ=y2.z,i.arriveWithinMetres=c2,i.leaderX=r.position.x,i.leaderZ=r.position.z,i.stopNearLeaderMetres=s?0:o2,i.sprint=s&&(e.isNight||e.mustStayClose)||o>8,!0):!1}function R2(e){return Math.min(fm.maxX-uf,Math.max(fm.minX+uf,e))}function z2(e){return Math.min(fm.maxZ-uf,Math.max(fm.minZ+uf,e))}function e4({self:e,teammates:t},n,r){let i=j2(e,n,r);for(let{seat:a,kind:o,state:s,position:c}of t){if(a===e.seat||s!==`up`)continue;let t=Math.hypot(c.x-n,c.z-r);if(t<.7999999999999999&&(ov(o)||t<i))return!0}return!1}function t4(e,t,n,r){return!t||Math.hypot(n-t.position.x,r-t.position.z)<=e.errandRadiusMetres}function n4(e,t,n,r){let i=null,a=1/0;for(let o of e.pickups){if(o.kind!==r||o.secondsLying<12)continue;let{x:s,z:c}=o.position;if(!e.isInsideShop(s,c)||N2(e,t,s,c))continue;let l=j2(e.self,s,c);l>=a||!t4(e,n,s,c)||kv(e.teammates,s,c)||e.isPickupChasedByAnother(s,c)||(i=o,a=l)}return i}function r4(e,t){let{errand:n,self:r}=e;if(n.kind===`none`)return!1;let i=vy(n,r.x,r.z,e.hasLineOfSight)?1/0:.1;return A2(t,`errand`,n.x,n.z,i),t.sprint=_y(n,r.x,r.z)>5,!0}function i4(e,t,n,r,i){if(L2(e,t,n,r,i)){i.goal=`follow`;return}if(!r||r.state!==`up`)return;let{self:a}=e;(function(e,t,n,r,i){return Math.hypot(r-e,i-t)>5?!1:Math.abs(Ev(e,t,n,r,i))<u2})(r.position.x,r.position.z,r.yaw,a.x,a.z)&&(function(e,t,n,r,i,a,o){let s=Math.cos(n),c=-Math.sin(n),l=(r-e)*s+(i-t)*c,u=Math.floor(a)%2==0?-1:1,d=Math.abs(l)<.15?u:Math.sign(l);o.x=e+s*d*2+Math.sin(n)*l2,o.z=t+c*d*2+Math.cos(n)*l2}(r.position.x,r.position.z,r.yaw,a.x,a.z,a.seat,y2),I2(e,n,r,y2.x,y2.z)&&A2(i,`stepAside`,y2.x,y2.z,c2))}var a4=.3,o4=.55;function s4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new xi;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=c4(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=c4(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function c4(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ii(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var l4=new sr;function u4(e,t,n,r=1){return new un().makeScale(r,r,r).setPosition(e,t,n)}function U(e,t,n){let r=e.clone();n&&r.applyMatrix4(n),l4.set(t);let i=r.getAttribute(`position`).count,a=new Float32Array(i*3);for(let e=0;e<i;e+=1)a[e*3]=l4.r,a[e*3+1]=l4.g,a[e*3+2]=l4.b;return r.setAttribute(`color`,new ii(a,3)),r}function d4(e){let t=s4(e);if(!t)throw Error(`Die Teile passen nicht zu einer gemeinsamen Geometrie zusammen.`);return t}var f4=.8,p4=`X – in die linke Hand`;function m4(e){return e!==null&&_1(e)}function h4(e,t){return m4(e[t]?.id??null)}function g4(e,t,n){for(let r=1;r<e.length;r++){let i=N1(t+r,e.length);if(n(e[i]??null))return i}return null}function _4(e,t,n){return n===t.leftIndex?{activeIndex:n,leftIndex:h4(e,t.activeIndex)?t.activeIndex:null}:n===t.activeIndex?t:{activeIndex:n,leftIndex:t.leftIndex}}function v4(e,t){return e!==null&&_1(e)&&m4(t)}function y4(e,t,n){return e===n?`L`:e===t?`R`:``}var b4=new ho(1,1,1),x4=new go(.5,.5,1,10),S4=new r(.5,1,8),C4=new So(.5,8,6),w4=new go(.07,.13,.09,10),T4=new xo(.3,.8,14,1,Math.PI*.15,Math.PI*.7),E4=[],D4=[];function O4(e){let t=new No({color:e,emissive:e,emissiveIntensity:.3});return E4.push(e),D4.push(t),t}function k4(e,t=1){return new pa({color:e,transparent:t<1,opacity:t,depthWrite:t>=1,side:2})}var W={steel:O4(0xcfd8dc),darkSteel:O4(4545124),gold:O4(0xffc107),wood:O4(9263659),plankWood:O4(0xd9a066),bun:O4(0xe6a04c),patty:O4(7158559),lettuce:O4(6279485),cheese:O4(0xffd93b),colaRed:O4(0xe5252a),white:O4(0xffffff),shieldBlue:O4(3111935),ammoYellow:O4(0xf2c300),skin:O4(0xf2b98a),ghostPurple:O4(0xa64dff),ghostPurpleDark:O4(5974686),laserCore:k4(0xb6ffd0),laserGlow:k4(2752362,.35),muzzleFlash:k4(0xffe066,.9),tracer:k4(0xfff3a0,.85),halo:k4(0xfff176,.45)};function G(e,t,n,r,i={}){let a=new ja(t,n);return a.scale.set(r[0],r[1],r[2]),a.position.set(i.x??0,i.y??0,i.z??0),a.rotation.set(i.rotationX??0,i.rotationY??0,i.rotationZ??0),e.add(a),a}var A4=`barrels`,j4=`muzzle`,M4=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[.7,.7,0],[-.7,.7,0],[0,.7,.7],[0,.7,-.7]],N4=new B(0,1,0),P4=new B;function F4(e,t,n){let r=new zn;r.name=j4,r.position.set(0,t,n),e.add(r)}var I4={sword:function(){let e=new er;return G(e,b4,W.steel,[.07,.38,.018],{y:.1}),G(e,S4,W.steel,[.07,.09,.018],{y:.335}),G(e,b4,W.gold,[.2,.035,.045],{y:-.1}),G(e,x4,W.wood,[.035,.13,.035],{y:-.18}),G(e,x4,W.gold,[.05,.03,.05],{y:-.255}),e},laserSword:function(){let e=new er;return G(e,x4,W.darkSteel,[.05,.17,.05],{y:-.2}),G(e,x4,W.gold,[.065,.025,.065],{y:-.11}),G(e,x4,W.gold,[.06,.02,.06],{y:-.29}),G(e,x4,W.laserCore,[.03,.42,.03],{y:.11}),G(e,x4,W.laserGlow,[.08,.45,.08],{y:.115}),e},minigun:function(){let e=new er;G(e,b4,W.darkSteel,[.15,.15,.24],{z:.12}),G(e,b4,W.ammoYellow,[.09,.11,.13],{x:-.11,y:-.03,z:.12}),G(e,b4,W.wood,[.04,.12,.05],{y:-.13,z:.17}),G(e,b4,W.steel,[.03,.04,.16],{y:.095,z:.1});let t=new er;t.name=A4,t.position.z=-.16;for(let e=0;e<6;e++){let n=e/6*Math.PI*2;G(t,x4,W.steel,[.026,.32,.026],{x:Math.cos(n)*.04,y:Math.sin(n)*.04,rotationX:Math.PI/2})}G(t,x4,W.darkSteel,[.13,.03,.13],{z:-.12,rotationX:Math.PI/2}),G(t,x4,W.darkSteel,[.13,.03,.13],{z:.08,rotationX:Math.PI/2}),e.add(t);let n=new zn;return n.name=j4,n.position.z=-.34,e.add(n),e},shield:function(){let e=new er;return G(e,x4,W.steel,[.44,.03,.44],{rotationX:Math.PI/2}),G(e,x4,W.shieldBlue,[.37,.045,.37],{rotationX:Math.PI/2}),G(e,x4,W.gold,[.12,.07,.12],{rotationX:Math.PI/2}),G(e,b4,W.white,[.3,.035,.05]),G(e,b4,W.white,[.035,.3,.05]),e},burger:function(){let e=new er;G(e,x4,W.bun,[.3,.06,.3],{y:-.09}),G(e,x4,W.patty,[.32,.05,.32],{y:-.035}),G(e,b4,W.cheese,[.27,.015,.27],{y:-.002,rotationY:Math.PI/4}),G(e,x4,W.lettuce,[.34,.02,.34],{y:.016});let t=new ja(w4,W.bun);return t.scale.setScalar(1.15),t.position.y=.078,e.add(t),e},cola:function(){let e=new er;return G(e,x4,W.colaRed,[.14,.26,.14]),G(e,x4,W.white,[.146,.07,.146],{y:.01}),G(e,x4,W.steel,[.125,.012,.125],{y:.134}),G(e,x4,W.white,[.018,.16,.018],{x:.03,y:.19,rotationZ:-.25}),e},plank:function(){let e=new er;G(e,b4,W.plankWood,[.52,.04,.13],{y:-.03}),G(e,b4,W.wood,[.5,.04,.12],{y:.012,rotationY:.28});for(let t of[-1,1])G(e,x4,W.darkSteel,[.025,.012,.025],{x:t*.2,y:.036,z:t*-.058});return e},coin:function(){let e=new er;return G(e,x4,W.gold,[.24,.03,.24],{rotationX:Math.PI/2}),G(e,x4,W.cheese,[.16,.04,.16],{rotationX:Math.PI/2}),e},morgenstern:function(){let e=new er;G(e,x4,W.wood,[.04,.3,.04],{y:-.15}),G(e,x4,W.gold,[.055,.03,.055],{y:-.3}),G(e,x4,W.darkSteel,[.055,.035,.055],{y:.01});for(let t=0;t<4;t+=1)G(e,b4,W.steel,[.028,.045,.014],{y:.05+t*.045,rotationY:t%2==0?0:Math.PI/2});G(e,C4,W.darkSteel,[.17,.17,.17],{y:.3});for(let[t,n,r]of M4){P4.set(t,n,r).normalize();let i=G(e,S4,W.steel,[.035,.07,.035]);i.position.set(0,.3,0).addScaledVector(P4,.11000000000000001),i.quaternion.setFromUnitVectors(N4,P4)}return e},dynamite:function(){let e=new er;return G(e,x4,W.colaRed,[.075,.3,.075]),G(e,x4,W.white,[.08,.035,.08],{y:.07}),G(e,x4,W.white,[.08,.035,.08],{y:-.07}),G(e,x4,W.darkSteel,[.014,.08,.014],{x:.012,y:.185,rotationZ:-.35}),G(e,S4,W.ammoYellow,[.04,.05,.04],{x:.03,y:.24}),e},pistol:function(){let e=new er;return G(e,b4,W.darkSteel,[.045,.06,.2],{y:.03,z:-.02}),G(e,x4,W.steel,[.028,.05,.028],{y:.035,z:-.135,rotationX:Math.PI/2}),G(e,b4,W.wood,[.042,.13,.058],{y:-.05,z:.055,rotationX:.25}),G(e,b4,W.steel,[.014,.035,.055],{y:-.015,z:-.005}),G(e,b4,W.gold,[.014,.016,.022],{y:.068,z:-.1}),G(e,b4,W.gold,[.014,.016,.022],{y:.068,z:.06}),F4(e,.035,-.16),e},rifle:function(){let e=new er;return G(e,b4,W.wood,[.05,.1,.2],{y:-.03,z:.25,rotationX:-.12}),G(e,b4,W.wood,[.05,.07,.3],{z:.02}),G(e,b4,W.darkSteel,[.056,.05,.18],{y:.045,z:.06}),G(e,x4,W.darkSteel,[.03,.42,.03],{y:.02,z:-.3,rotationX:Math.PI/2}),G(e,x4,W.steel,[.042,.03,.042],{y:.02,z:-.5,rotationX:Math.PI/2}),G(e,x4,W.steel,[.042,.17,.042],{y:.105,z:.04,rotationX:Math.PI/2}),G(e,x4,W.gold,[.05,.02,.05],{y:.105,z:-.04,rotationX:Math.PI/2}),G(e,b4,W.wood,[.04,.09,.045],{y:-.075,z:.13,rotationX:.3}),F4(e,.02,-.52),e},invisibilityButton:function(){let e=new er,t=new er;return t.rotation.x=.45,e.add(t),G(t,x4,W.darkSteel,[.3,.05,.3],{y:-.085}),G(t,x4,W.gold,[.25,.025,.25],{y:-.05}),G(t,x4,W.ghostPurpleDark,[.22,.07,.22],{y:-.005}),G(t,C4,W.ghostPurple,[.22,.13,.22],{y:.03}),G(t,C4,W.white,[.14,.03,.085],{y:.088}),G(t,C4,W.ghostPurpleDark,[.06,.03,.06],{y:.096}),G(t,C4,W.white,[.02,.012,.02],{x:.012,y:.108,z:-.012}),e},barbedWire:function(){let e=new er,t=new er;t.rotation.x=.5,e.add(t),G(t,x4,W.steel,[.26,.09,.26]),G(t,x4,W.darkSteel,[.28,.02,.28],{y:.025}),G(t,x4,W.darkSteel,[.28,.02,.28],{y:-.025}),G(t,x4,W.wood,[.1,.13,.1]);for(let e=0;e<6;e+=1){let n=e/6*Math.PI*2;G(t,S4,W.white,[.035,.07,.035],{x:Math.cos(n)*.155,z:Math.sin(n)*.155,rotationX:Math.PI/2*Math.sin(n),rotationZ:-Math.cos(n)*(Math.PI/2)})}return e}},L4=function(){let e=new Uint8Array(E4.length*4);E4.forEach((t,n)=>{e[n*4]=t>>16&255,e[n*4+1]=t>>8&255,e[n*4+2]=t&255,e[n*4+3]=255});let t=new Na(e,E4.length,1);return t.colorSpace=Le,t.needsUpdate=!0,t}(),R4=new No({map:L4,emissive:0xffffff,emissiveMap:L4,emissiveIntensity:.3}),z4=new Map;function e3(e){let t=z4.get(e);t||(t=function(e){let t=I4[e]();v1(e)&&(t.rotation.y=Math.PI/2),t.updateMatrixWorld(!0);let n=[],r=[];return t.traverse(e=>{if(!(e instanceof ja))return;let t=e.material,i=e.geometry;if(!(t instanceof ji)||!(i instanceof xi))return;let a=i.clone().applyMatrix4(e.matrixWorld),o=D4.indexOf(t);o===-1?r.push({geometry:a,material:t}):(function(e,t){let n=e.getAttribute(`uv`),r=(t+.5)/E4.length;for(let e=0;e<n.count;e+=1)n.setXY(e,r,.5)}(a,o),n.push(a))}),n.length>0&&r.push({geometry:d4(n),material:R4}),r}(e),z4.set(e,t));let n=new er;for(let e of t)n.add(new ja(e.geometry,e.material));return n}var t3=.06,n3=.025;function r3(e){let t=Array.from({length:8},()=>{let t=new ja(b4,W.tracer);return t.visible=!1,e.add(t),{mesh:t,secondsLeft:0}}),n=0;return{show(e,r){let i=t[n];n=(n+1)%t.length,i&&(i.mesh.position.lerpVectors(e,r,.5),i.mesh.lookAt(r),i.mesh.scale.set(n3,n3,e.distanceTo(r)),i.mesh.visible=!0,i.secondsLeft=t3)},update(e){for(let n of t)n.secondsLeft<=0||(n.secondsLeft-=e,n.secondsLeft<=0&&(n.mesh.visible=!1))}}}var i3={fist:{position:[.26,-.24,-.45],rotation:[.1,.15,0],scale:1},sword:{position:[.3,-.2,-.55],rotation:[-.35,0,-.2],scale:1},laserSword:{position:[.3,-.2,-.55],rotation:[-.35,0,-.2],scale:1},minigun:{position:[.22,-.24,-.42],rotation:[.03,.06,0],scale:1.15},shield:{position:[.24,-.22,-.5],rotation:[0,.5,.1],scale:.9},burger:{position:[.26,-.24,-.45],rotation:[.35,0,0],scale:.75},cola:{position:[.26,-.25,-.45],rotation:[.1,0,0],scale:.85},plank:{position:[.27,-.23,-.5],rotation:[.35,1.1,.1],scale:.9},morgenstern:{position:[.3,-.24,-.55],rotation:[-.25,0,-.15],scale:1.15},dynamite:{position:[.26,-.22,-.45],rotation:[.2,0,-.3],scale:.9},pistol:{position:[.24,-.2,-.46],rotation:[.02,.05,0],scale:1.25},rifle:{position:[.22,-.2,-.42],rotation:[.02,.06,0],scale:1.1},invisibilityButton:{position:[.25,-.25,-.45],rotation:[.25,0,0],scale:.9},barbedWire:{position:[.26,-.24,-.46],rotation:[.2,.3,0],scale:.9}},a3=[`fist`,`sword`,`laserSword`,`minigun`,`shield`,`burger`,`cola`,`plank`,`morgenstern`,`dynamite`,`pistol`,`rifle`,`invisibilityButton`,`barbedWire`],o3=.18,s3=.25,c3=.045,l3=30,u3=110,d3=18;function f3(e){return e===`fist`?function(){let e=new er;return G(e,b4,W.skin,[.11,.1,.13]),G(e,b4,W.skin,[.035,.05,.08],{x:-.07,y:.01,z:-.01}),G(e,b4,W.shieldBlue,[.1,.09,.3],{z:.2}),e}():I4[e]()}function p3(e,t){return t===`right`||e!==`fist`&&m4(e)}var m3=.4;function h3(e,t=`right`){let n=t===`left`?-1:1,r=new Map,i=new Map;for(let n of a3){if(!p3(n,t))continue;let a=f3(n);a.scale.setScalar(i3[n].scale),a.visible=!1,e.add(a),r.set(n,a);let o=a.getObjectByName(j4);o&&i.set(n,o)}let a=r.get(`minigun`)?.getObjectByName(A4),o=function(e){let t=new Map,n=new Map;for(let r of e)r.traverse(e=>{if(!(e instanceof ja))return;let r=e.material;if(!(r instanceof ji))return;let i=t.get(r);i||(i=r.clone(),t.set(r,i),n.set(i,i.opacity)),e.material=i});let r=!1;return e=>{if(e!==r){r=e;for(let[t,r]of n)t.transparent=e||r<1,t.opacity=e?r*m3:r,t.needsUpdate=!0}}}(r.values()),s=new ja(S4,W.muzzleFlash);s.scale.set(.16,.22,.16),s.rotation.x=-Math.PI/2,s.position.z=-.1,s.visible=!1,i.get(`minigun`)?.add(s);let c=new ja(T4,W.laserGlow.clone());c.position.set(.05*n,-.22,-.75),c.rotation.set(-1.25,0,.35*n),c.visible=!1,e.add(c);let l=c.material,u=`fist`,d=0,f=0,p=0,m=!1,h=!1,g=!1,_=0,v=0;function y(e){for(let[t,n]of r)n.visible=t===e}return y(u),{setItem(e){let t=e??`fist`;t!==u&&(u=t,y(t),d=o3,m=!1,h=!1,g=!1,c.visible=!1)},setGhostly:o,playAction(e){f=e,p=0,m=!0,h=!1},playOverheadSwing(e){f=e,p=0,m=!0,h=!0},setMinigunSpinning(e){g=e},get minigunReadyToFire(){return _>=d3},flashMuzzle(){v=c3,s.rotation.y=Math.random()*Math.PI;let e=i.get(u);e&&s.parent!==e&&e.add(s)},copyMuzzleWorldPosition(t){let n=i.get(u);n?n.getWorldPosition(t):e.getWorldPosition(t)},update(e){var t;d=Math.max(0,d-e),v=Math.max(0,v-e);let o=0,y=0;m&&((p+=e)>=f?m=!1:h?y=(t=p/f)<=0||t>=1?0:t<a4?-Math.sin(t/a4*(Math.PI/2)):t<o4?-1+2*((t-a4)/.25000000000000006):Math.cos((t-o4)/.44999999999999996*(Math.PI/2)):o=Math.sin(p/f*Math.PI));let b=g?u3:-40;_=wt.clamp(_+b*e,0,l3),a&&(a.rotation.z+=_*e),s.visible=i.has(u)&&v>0,c.visible=u===`laserSword`&&o>.05,l.opacity=.55*o;let x=r.get(u);x&&function(e,t,r,i,a){let o=i3[t],s=o.position[0],c=o.position[1]-i,l=o.position[2],u=o.rotation[0],d=o.rotation[1],f=o.rotation[2];if(t===`sword`||t===`laserSword`)s-=.22*r,c-=.05*r,u-=1.25*r,f+=.9*r;else if(t===`morgenstern`){let e=Math.max(0,-a),t=Math.max(0,a);s-=.14*(e+t),c+=.2*e-.1*t,l-=.12*t,u+=.95*e-1.55*t,f+=.25*t}else t===`dynamite`?(c+=.16*r,l-=.3*r,u-=1.1*r):t===`fist`?(l-=.28*r,s-=.1*r):t===`burger`||t===`cola`?(s-=.24*r,c+=.14*r,l+=.1*r,u+=(t===`cola`?.9:.5)*r):t===`barbedWire`?(c-=.12*r,l-=.2*r,u-=.6*r):t===`invisibilityButton`?(s-=.12*r,c+=.1*r,u+=.5*r):t===`shield`?(s-=.2*r,c+=.12*r,d-=.5*r):t===`pistol`?(c+=.03*r,l+=.05*r,u+=.45*r):t===`rifle`?(c+=.02*r,l+=.11*r,u+=.22*r):v>0&&(l+=.012,c+=.004);e.position.set(s*n,c,l),e.rotation.set(u,d*n,f*n)}(x,u,o,d/o3*s3,y)}}}var g3=.3,_3=.08,v3=.35,y3=.5,b3=.12,x3=.3,S3=.8,C3=3.5,w3=Math.PI/2-.05;function T3(e,t){return e.resting?0:Math.hypot(e.velocityX,e.velocityZ)*t}function E3(){return 0}function D3(e,t,n,r=E3,i=1/0){if(e.resting)return;let a=e.y,o=T3(e,t);if(o>1e-9){let r=Math.max(0,Math.min(o,n-b3)),i=r/o;e.x+=e.velocityX*t*i,e.z+=e.velocityZ*t*i,r<o&&(e.velocityX=0,e.velocityZ=0)}e.velocityY-=20*t,e.y+=e.velocityY*t;let s=i-x3;e.y>s&&(e.y=s,e.velocityY=Math.min(0,e.velocityY));let c=r(e.x,a,e.z)+_3;e.y>c||(e.y=c,e.bouncesLeft<=0?(e.velocityX=0,e.velocityY=0,e.velocityZ=0,e.resting=!0):(--e.bouncesLeft,e.velocityY=-e.velocityY*v3,e.velocityX*=y3,e.velocityZ*=y3))}function O3(e,t,n,r){if(e>t||t<=0)return 0;let i=Math.max(0,e)/t;return n+(r-n)*i}function k3(e,t,n){let r=Math.max(n.minX-e,0,e-n.maxX),i=Math.max(n.minZ-t,0,t-n.maxZ);return Math.hypot(r,i)}var A3=[`maxHealth`,`sharpBlade`,`speedShoes`,`strongBarricades`,`barbedWire`,`laserSword`,`minigun`,`morgenstern`,`dynamite`,`pistol`,`rifle`],j3=[`upgrades`,`weapons`],M3={upgrades:`⬆️ Upgrades`,weapons:`⚔️ Waffen`},N3={upgrades:[`maxHealth`,`sharpBlade`,`speedShoes`,`strongBarricades`,`barbedWire`],weapons:[`laserSword`,`minigun`,`morgenstern`,`dynamite`,`pistol`,`rifle`]};function P3(e){return N3.upgrades.includes(e)?`upgrades`:`weapons`}function F3(e){return N3[P3(e)].indexOf(e)+1}var I3=[`Tab`,`ArrowRight`,`ArrowDown`],L3=[`ArrowLeft`,`ArrowUp`],R3={maxHealth:[1,2,3,5],sharpBlade:[1,3,4],speedShoes:[1,2,3],strongBarricades:[2,3]},z3={pistol:{first:2,refill:1,replacement:2},rifle:{first:5,refill:1,replacement:3}},e6={pistol:{icon:`🔫`,title:`Pistole`,effect:`Ein Schuss pro Klick – mit 12 Schuss`,ammoTitle:`Pistolen-Munition`,onFloor:`Deine Pistole liegt noch auf dem Boden`,replacement:`Du hast keine Pistole dabei – hier ist eine neue`,refill:`Füllt deine Pistole wieder ganz auf`,pickUpFirst:`Heb sie zuerst auf`,inPockets:`Die Pistole steckt jetzt in deiner Tasche!`,behindYou:`Deine Taschen sind voll – die Pistole liegt hinter dir auf dem Boden!`,refilled:`Deine Pistole ist wieder voll!`},rifle:{icon:`🎯`,title:`Gewehr`,effect:`Langsam, aber stark: schießt durch 3 Zombies – 6 Schuss`,ammoTitle:`Gewehr-Munition`,onFloor:`Dein Gewehr liegt noch auf dem Boden`,replacement:`Du hast kein Gewehr dabei – hier ist ein neues`,refill:`Füllt dein Gewehr wieder ganz auf`,pickUpFirst:`Heb es zuerst auf`,inPockets:`Das Gewehr steckt jetzt in deiner Tasche!`,behindYou:`Deine Taschen sind voll – das Gewehr liegt hinter dir auf dem Boden!`,refilled:`Dein Gewehr ist wieder voll!`}},t6=.25,n6=.08,r6=.5,i6={maxHealth:{icon:`❤️`,title:`Mehr Leben`,effect:`+25 Leben und sofort ganz gesund`},sharpBlade:{icon:`🗡️`,title:`Scharfe Klinge`,effect:`Schwerter und Fäuste: +25 % Schaden`},speedShoes:{icon:`👟`,title:`Flitzeschuhe`,effect:`Du läufst und rennst 8 % schneller`},strongBarricades:{icon:`🪵`,title:`Starke Barrikaden`,effect:`Barrikaden halten 50 % mehr aus`}},a6={icon:`🧵`,title:`Stacheldraht`,effect:`3 Rollen zum Auslegen – bremst Zombies und piekst sie`};function o6(){return{levels:{maxHealth:0,sharpBlade:0,speedShoes:0,strongBarricades:0},laserSwordUnlocked:!1,minigunUnlocked:!1,morgensternUnlocked:!1,dynamiteUnlocked:!1,pistolBought:!1,rifleBought:!1}}function s6(e){return e in R3}function c6(e){return e in z3}function l6(e,t){return t===`pistol`?e.pistolBought:e.rifleBought}function u6(e){return R3[e].length}function d6(e){return 1+e.levels.sharpBlade*t6}function f6(e){return{maxHealthBonus:e.levels.maxHealth*25,meleeDamageMultiplier:d6(e),speedMultiplier:function(e){return 1+e.levels.speedShoes*n6}(e),barricadeHealthMultiplier:function(e){return 1+e.levels.strongBarricades*r6}(e)}}function p6(e,t){return t===`laserSword`?e.laserSwordUnlocked:t===`minigun`?e.minigunUnlocked:t===`morgenstern`?e.morgensternUnlocked:t!==`dynamite`||e.dynamiteUnlocked}function m6(e,t,n){if(s6(t)){let n=R3[t][e.levels[t]];return n===void 0?{available:!1,reason:`maxed`}:{available:!0,price:n,effect:{kind:`upgrade`,upgrade:t}}}if(t===`barbedWire`)return{available:!0,price:1,effect:{kind:`buyBarbedWire`}};if(t===`laserSword`)return e.laserSwordUnlocked?{available:!1,reason:`unlocked`}:{available:!0,price:3,effect:{kind:`unlockLaserSword`}};if(t===`morgenstern`)return e.morgensternUnlocked?{available:!1,reason:`unlocked`}:{available:!0,price:4,effect:{kind:`unlockMorgenstern`}};if(t===`dynamite`)return e.dynamiteUnlocked?{available:!0,price:1,effect:{kind:`buyDynamite`}}:{available:!0,price:5,effect:{kind:`unlockDynamite`}};if(c6(t)){let r=z3[t],i=n[t];return l6(e,t)?i.carriedRounds===null?i.waitingOnFloor?{available:!1,reason:`pickUpFirst`}:{available:!0,price:r.replacement,effect:{kind:`newGun`,gun:t}}:i.carriedRounds>=r1[t]?{available:!1,reason:`ammoFull`}:{available:!0,price:r.refill,effect:{kind:`refillGun`,gun:t}}:{available:!0,price:r.first,effect:{kind:`buyGun`,gun:t}}}return e.laserSwordUnlocked?e.minigunUnlocked?n.carriedMinigunRounds===null?n.minigunWaitingOnFloor?{available:!1,reason:`pickUpFirst`}:{available:!0,price:3,effect:{kind:`newMinigun`}}:n.carriedMinigunRounds>=300?{available:!1,reason:`ammoFull`}:{available:!0,price:2,effect:{kind:`refillMinigun`}}:{available:!0,price:6,effect:{kind:`unlockMinigun`}}:{available:!1,reason:`locked`}}function h6(e,t,n,r){let i=m6(e,t,r);return i.available?n<i.price?{ok:!1,reason:`tooExpensive`}:{ok:!0,state:function(e,t){return t.kind===`upgrade`?{...e,levels:{...e.levels,[t.upgrade]:e.levels[t.upgrade]+1}}:t.kind===`unlockLaserSword`?{...e,laserSwordUnlocked:!0}:t.kind===`unlockMinigun`?{...e,minigunUnlocked:!0}:t.kind===`unlockMorgenstern`?{...e,morgensternUnlocked:!0}:t.kind===`unlockDynamite`?{...e,dynamiteUnlocked:!0}:t.kind===`buyGun`?t.gun===`pistol`?{...e,pistolBought:!0}:{...e,rifleBought:!0}:e}(e,i.effect),price:i.price,effect:i.effect}:{ok:!1,reason:i.reason}}var g6=[],_6=0;function v6(e,t,n=g6){return h6(e,t,1/0,function(e){let t=t=>e.includes(t)?_6:null;return{carriedMinigunRounds:t(`minigun`),minigunWaitingOnFloor:!1,pistol:{carriedRounds:t(`pistol`),waitingOnFloor:!1},rifle:{carriedRounds:t(`rifle`),waitingOnFloor:!1}}}(n))}var y6={locked:`Schalte zuerst das Laserschwert frei`,maxed:`Maximum`,unlocked:`Gehört dir ✔`,ammoFull:`Munition ist voll`,pickUpFirst:`Heb sie zuerst auf`},b6={carriedMinigunRounds:300,minigunWaitingOnFloor:!1,pistol:{carriedRounds:12,waitingOnFloor:!1},rifle:{carriedRounds:6,waitingOnFloor:!1}};function x6(){return{stonesLying:0,stonesCarried:0,stonesPlaced:0,cablesFound:0,circuit:`open`,keyHasRisen:!1,hasKey:!1,doorUnlocked:!1}}function S6(e){return e.stonesLying+e.stonesCarried+e.stonesPlaced<6}function C6(e,t){return e<=0?-1:Math.min(e-1,Math.max(0,Math.floor(t*e)))}function w6(e,t,n){let r=Array.from({length:Math.max(0,e)},(e,t)=>t),i=[];for(;i.length<t&&r.length>0;)i.push(...r.splice(C6(r.length,n()),1));return i}function T6(e,t){return t<e.stonesPlaced?`placed`:t<e.stonesPlaced+e.stonesCarried?`carried`:`missing`}function E6(e){return e.cablesFound>=2}function D6(e,t,n){let r=C6(e.length,n()),i=e[r];if(!i)return[];let a=e.map((e,t)=>t).filter(e=>e!==r);if(a.length===0)return[r];let o=t=>{let n=e[t];return n?function(e,t){return Math.hypot(e.x-t.x,e.z-t.z)}(i,n):0},s=a.filter(e=>o(e)>=t),c=a.reduce((e,t)=>o(t)>o(e)?t:e);return[r,s[C6(s.length,n())]??c]}function O6(e){return{action:`none`,hint:e}}var k6=O6(null),A6={action:`placeStone`,hint:`E – Stromstein auflegen`},j6=Array.from({length:6},(e,t)=>O6(`Stromtisch: dir fehlen noch Stromsteine (${t}/6)`)),M6=Array.from({length:2},(e,t)=>O6(`Du brauchst 2 Kabel! (${t}/2)`)),N6={action:`connectCable`,hint:`E – Steine mit den Kabeln verbinden`},P6=O6(`Die Kiste ist zu. Sie braucht Strom vom Stromtisch!`),F6=O6(`Die Kiste geht auf …`),I6={action:`takeKey`,hint:`E – Schlüssel nehmen`},L6=O6(`Die Tür ist abgeschlossen. Du brauchst den Schlüssel.`),R6={action:`unlockDoor`,hint:`E – Tür aufschließen`};function z6(e,t){return e===`table`?t.circuit===`open`?t.stonesPlaced<6?t.stonesCarried>0?A6:j6[t.stonesPlaced]??k6:E6(t)?N6:M6[t.cablesFound]??k6:k6:e===`chest`?t.hasKey||t.circuit===`connecting`?k6:t.circuit===`closed`?t.keyHasRisen?I6:F6:P6:t.doorUnlocked?k6:t.hasKey?R6:L6}function eb(e){return e===1?`1 Stromstein`:`${e} Stromsteine`}function tb(e){let t=2-e;return t<=0?`Du hast beide Kabel! Damit verbindest du die Stromsteine.`:`Kabel gefunden! (${e}/2) Dir fehlt noch ${t} Kabel.`}function nb(e){if(e.doorUnlocked)return`Die Tür ist offen. Lauf raus auf den Parkplatz!`;if(e.hasKey)return`Schließ die Tür auf und lauf raus!`;if(e.circuit===`closed`)return`Hol den Schlüssel aus der Kiste.`;if(e.circuit===`connecting`)return`Der Strom fließt! Gleich geht die Kiste auf.`;if(e.stonesPlaced>=6)return E6(e)?`Verbinde die Steine am Stromtisch mit den Kabeln.`:function(e){let t=2-e;return e<=0?`Finde die 2 Kabel.`:`Finde noch ${t} Kabel.`}(e.cablesFound);let t=6-e.stonesPlaced-e.stonesCarried;if(e.stonesCarried>0){let n=e.stonesCarried===1?`Lege den Stromstein auf den Stromtisch.`:`Lege die Stromsteine auf den Stromtisch.`;return t<=0?n:`${n} Dir ${t===1?`fehlt`:`fehlen`} noch ${eb(t)}.`}return t>=6?`Finde 6 Stromsteine. Zombies lassen manchmal welche fallen.`:`Finde noch ${eb(t)}. Zombies lassen manchmal welche fallen.`}function rb(e){return`Stromstein gefunden! (${e.stonesCarried+e.stonesPlaced}/6) Bring ihn zum Stromtisch.`}function ib(){return{floorItemId:0,id:`plank`,x:0,y:0,z:0,slotIndex:-1,despawns:!1,carriedCount:0,reservedSeat:-1,reservedSecondsLeft:0,ageSeconds:0}}function ab(){return{maxHealth:0,health:[]}}function ob(){return{health:[]}}function sb(){return{snapCount:0,wires:[]}}function cb(e,t){let n=e.wires[t];for(;!n;)e.wires.push({active:!1,x:0,z:0,alongX:1,alongZ:0,durability:0}),n=e.wires[t];return n}function lb(){return{stepsDone:[],trapDurability:[],storages:[],tvIsOn:!1}}function ub(){return{progress:x6(),pickups:[]}}function db(){return fb(o6())}function fb(e){return{strongBarricadesLevel:e.levels.strongBarricades,laserSwordUnlocked:e.laserSwordUnlocked,minigunUnlocked:e.minigunUnlocked,morgensternUnlocked:e.morgensternUnlocked,dynamiteUnlocked:e.dynamiteUnlocked}}function pb(e,t){return{...e,levels:{...e.levels,strongBarricades:t.strongBarricadesLevel},laserSwordUnlocked:t.laserSwordUnlocked,minigunUnlocked:t.minigunUnlocked,morgensternUnlocked:t.morgensternUnlocked,dynamiteUnlocked:t.dynamiteUnlocked}}function mb(e,t){return e.strongBarricadesLevel===t.strongBarricadesLevel&&e.laserSwordUnlocked===t.laserSwordUnlocked&&e.minigunUnlocked===t.minigunUnlocked&&e.morgensternUnlocked===t.morgensternUnlocked&&e.dynamiteUnlocked===t.dynamiteUnlocked}var hb=.2,gb=.3,_b=.25,vb=30,yb=5,bb=1.1,xb=.04,Sb=2.4,Cb=.2,wb=60,Tb=6,Eb=1.2,Db=.35,Ob=7,kb=4,Ab=.9,jb=-1;function Mb(e,t){return e.reservedSecondsLeft>0&&e.reservedSeat!==-1&&e.reservedSeat!==t}function Nb(e,t,n){return e.lyingOnShelf||e.despawns?!1:t===`solo`||e.reservedSeat===n}function Pb(e,t,n){return(e===`solo`?t:n)>=80}var Fb=4.5,Ib=6.5,Lb=wt.degToRad(85),Rb=.25;function zb(e,t){return{position:e,yaw:t,pitch:0,velocityX:0,velocityZ:0,speedMultiplier:1,shoveSecondsLeft:0,shoveSpeedX:0,shoveSpeedZ:0}}function e8(e,t,n){return e<t?Math.min(t,e+n):Math.max(t,e-n)}function t8(e,t,n,r){let i=function(e,t){return t<1e-6||e<=0?0:e/Rb/t}(r,Math.hypot(t,n));i<=0||(e.shoveSpeedX=t*i,e.shoveSpeedZ=n*i,e.shoveSecondsLeft=Rb)}function n8(e,t,n,r){e.yaw=t.yaw,e.pitch=t.pitch;let i=function(e,t,n,r){let i=t.moveForward,a=t.moveRight,o=Math.hypot(i,a),s=function(e,t){return(e?Ib:Fb)*Math.min(1,t)}(t.running,o)*e.speedMultiplier,c=o>0?s/o:0,l=Math.sin(e.yaw),u=Math.cos(e.yaw),d=(-l*i+u*a)*c,f=(-u*i-l*a)*c;e.velocityX=e8(e.velocityX,d,30*n),e.velocityZ=e8(e.velocityZ,f,30*n);let{position:p}=e,m=p.x,h=p.z;return r(p,e.velocityX*n,e.velocityZ*n),Math.hypot(p.x-m,p.z-h)}(e,t,n,r);return function(e,t,n){let r=Math.min(t,e.shoveSecondsLeft);r<=0||(e.shoveSecondsLeft-=r,n(e.position,e.shoveSpeedX*r,e.shoveSpeedZ*r))}(e,n,r),i}var r8=.0022,i8=2.2,a8=1.4,o8=`KeyE`,s8=`KeyQ`,c8=`KeyX`,l8=[`KeyF`,`Space`],u8=Array.from({length:6},(e,t)=>`Digit${t+1}`);function d8(e){return{moveRight:0,moveForward:0,running:!1,yaw:e,pitch:0,attackHeld:!1,attackPressed:!1,interactPressed:!1,interactHeld:!1,slotsPressed:0,scrollDirection:0,otherHandPressed:!1,dropPressed:!1}}function f8(e,t){return!!(e&1<<t)}function p8(e,t){return!!e-+!!t}var m8=new go(.052,.052,.33,8),h8=new yo(.045),g8=new So(1,10,7),_8=new ho(.16,.16,.16),v8=new pa({color:0xffffff,transparent:!0,opacity:.6,depthWrite:!1}),y8=new pa({color:0xfff176}),b8=new pa({color:0xffffff}),x8=.25,S8=[0xff9800,0xffd54f,6111287,0xff5722],C8=4,w8=3,T8=8,E8=.4,D8=.8,O8=14,k8=7,A8=.45,j8=.15,M8=.1,N8=11,P8=.4,F8=.04,I8=14,L8=18,R8=`Vorsicht! Dynamit tut auch dir weh!`;function z8(e,t,n){return e===`playing`&&(t===`none`||n!==`solo`)}function ex(e,t){return e===`playing`&&t!==`none`?t:e}function tx(e,t){return e===`playing`&&t===`none`?`paused`:t}function nx(e){e.phase=`dead`,e.events.emit(`playerDied`,{})}function rx(e,t,n){let r=k1(e,t);if(r===-1||!v1(t)||n<=0)return r;let i=e[r];return i&&(i.count+=n-r1[t]),r}var ix=2.2,ax=wt.degToRad(32),ox=9,sx=.12,cx=.9,lx=.35,ux=.45,dx=-1,fx=.045,px=2.4,mx=8,hx=.5;function gx(e,t,n){let r=n>0&&t/n>hx;e.phase+=t*px,e.strength=e8(e.strength,+!!r,mx*n)}var _x=.4,vx=1.1,yx=-.45,bx=.6;function xx(e,t,n){return e8(e,+!!t,Math.max(0,n)/bx)}var Sx=.4,Cx=.5,wx=5;function Tx(e,t){let n=Math.max(0,t),r=Math.min(e.armor,n);return{armor:e.armor-r,health:Math.max(0,e.health-(n-r))}}function Ex(e,t,n){return wt.clamp(e+Math.max(0,t),0,n)}var Dx=[4033535,0xffc933,0xff5a4d,4054148],Ox=.8,kx=1.4-.06,Ax=.32,jx=1.575,Mx=-.175,Nx=.5,Px=.22,Fx=2.2,Ix=1.1,Lx=.08,Rx=3,zx=1.8,e5=0xf2c9a0,t5=3819366,n5=4862756,r5=1710618,i5=new ho(.2,Ox,.22),a5=new ho(.5,.6,.28),o5=new ho(.35,.35,.35),s5=new ho(.38999999999999996,.1,.38999999999999996),c5=new ho(.06,.06,.02),l5=new ho(.14,.6,.14).translate(0,-.3,0),u5=new Et().setFromAxisAngle(new B(1,0,0),-Math.PI/2),d5=new Et().setFromRotationMatrix(new un().makeBasis(new B(0,1,0),new B(0,0,-1),new B(-1,0,0))),f5=new yo(.16),p5=new No({vertexColors:!0}),m5=new No({color:e5}),h5=new Map,g5=new Map;function _5(e){let t=Dx.length;return Dx[(Math.floor(e)%t+t)%t]??0xffffff}function v5(e){let t=_5(e),n=new er,r=new er,i=new ja(function(e){let t=h5.get(e);if(t)return t;let n=d4([U(i5,t5,u4(-.13,Ox/2,0)),U(i5,t5,u4(.13,Ox/2,0)),U(a5,e,u4(0,1.1,0)),U(o5,e5,u4(0,jx,0)),U(s5,n5,u4(0,1.75,0)),U(c5,r5,u4(-.08,1.605,Mx)),U(c5,r5,u4(.08,1.605,Mx))]);return h5.set(e,n),n}(t),p5),a=new ja(l5,m5),o=new ja(l5,m5);a.position.set(-.32,kx,0),o.position.set(Ax,kx,0);let s=new ja(f5,function(e){let t=g5.get(e);if(t)return t;let n=new pa({color:e});return g5.set(e,n),n}(t));s.position.y=Fx,r.add(i,a,o),n.add(r,s);let c=Fx,l=0,u=null,d=null;return{root:n,marker:s,place(e,t,r,i){n.position.set(e,t,r),n.rotation.y=i},setWalkPose(e){let t=Math.sin(e)*Nx;a.rotation.x=t,o.rotation.x=l>0?l:-t},raiseRightArm(e){l=Math.max(0,e)},holdItem(e){e!==u&&(u=e,d&&o.remove(d),d=e?e3(e):null,e&&d&&(d.position.y=-.6,d.quaternion.copy(v1(e)?d5:u5),o.add(d)))},setLying(e){r.rotation.x=e?Math.PI/2:0,r.position.y=e?Px:0,c=e?Ix:Fx},floatMarker(e){s.position.y=c+Math.sin(e*Rx)*Lx,s.rotation.y=e*zx}}}var y5=4,b5=4;function x5(e,t){let{seat:n,kind:r,extraObstacles:i}=t,a=new B(t.x,0,t.z),o=zb(a,t.yaw),s=d8(t.yaw),c=v5(n),l={origin:new B,direction:new B},u=(t,n,r)=>e.world.moveWithCollision(t,n,r,uf,i?.()),d=100,f=0,p=`up`,m=0,h=0,g=!1,_=null,v=null;return u(a,0,0),c.place(a.x,a.y,a.z,t.yaw),e.scene.add(c.root),{seat:n,kind:r,nameIndex:t.nameIndex,colourIndex:n,position:a,avatar:c,steering:s,get yaw(){return o.yaw},get pitch(){return o.pitch},get health(){return d},maxHealth:100,get armor(){return f},get state(){return p},invisible:!1,invisibleSecondsLeft:0,get heldItemId(){return _},get status(){return v},hold(e){_=e,c.holdItem(e)},showStatus(e){v=e},addArmor(e){f=Ex(f,e,100)},takeDamage(t){p!==`up`||!z8(e.phase,e.overlay,e.role)||m>0||t<=0||({health:d,armor:f}=Tx({health:d,armor:f},t),m=Sx,e.audio.play(`botHurt`,{position:a}),d>0||(p=`downed`,c.setLying(!0),e.hud.showMessage(ev,b5)))},shove(e,t,n){p===`up`&&t8(o,e,t,n)},heal(e){p===`up`&&(d=Ex(d,e,100))},standUp(e){p===`up`||g||(p=`up`,d=dv(100,e),m=Sx,c.setLying(!1))},getAim(){let e=Math.cos(o.pitch);return l.origin.set(a.x,a.y+df,a.z),l.direction.set(-Math.sin(o.yaw)*e,Math.sin(o.pitch),-Math.cos(o.yaw)*e),l},placeAt(e,t){a.x=e,a.z=t,o.velocityX=0,o.velocityZ=0,o.shoveSecondsLeft=0,u(a,0,0)},step(e,t){m=Math.max(0,m-e),p===`up`&&(h+=n8(o,s,e,u)*y5,c.setWalkPose(h)),c.place(a.x,a.y,a.z,o.yaw),c.floatMarker(t)},leave(){g=!0,p=`downed`,e.scene.remove(c.root)}}}var S5=1.6,C5=.15,w5=3.2,T5=1.5,E5=1.4,D5=.5,O5=.1;function k5(e){return Math.max(0,Math.floor(e)-1)}function A5(e){let t=9*E5**k5(e);return Math.min(60,Math.round(t))}function j5(e){let t=k5(e);return{night:t+1,totalZombies:function(e){let t=k5(e),n=t*(t-1)/2;return Math.min(60,6+4*t+n)}(e),maxAlive:Math.min(16,3+2*t),speed:Math.min(w5,S5+C5*t),health:function(e){return Math.round(60*T5**k5(e))}(e),attackDamage:A5(e),firstSpawnSeconds:2,spawnWindowSeconds:33}}function M5(e,t){let n=Math.max(1,e.totalZombies-1),r=(e.spawnWindowSeconds-e.firstSpawnSeconds)/n;return e.firstSpawnSeconds+t*r}function N5(e,t,n,r,i,a){let o=0,s=!1,c=-1,l=-1;for(let a=0;a<e.length;a+=1){let u=e[a];if(!u)continue;let d=Math.hypot(u.x-t,u.z-n);d>l&&(l=d,c=a),d<r||(o+=1,a===i&&(s=!0))}if(o===0)return c;let u=s&&o>1,d=u?o-1:o,f=Math.min(d-1,Math.max(0,Math.floor(a*d)));for(let a=0;a<e.length;a+=1){let o=e[a];if(!(!o||u&&a===i)&&!(Math.hypot(o.x-t,o.z-n)<r)){if(f===0)return a;--f}}return c}function P5(e,t,n=!1){if(e>=4)return e;let r=n?6:18,i=n?9:21,a=(t-r)/(i-r);return e+(4-e)*Math.min(1,Math.max(0,a))}function F5(e,t=1){return 1+Math.min(2,Math.floor(e*3))+function(e){return Math.floor(k5(e)/2)}(t)}function I5(e,t,n,r=1,i=1){let a=[],o=F5(e,i);for(let e=0;e<o;e+=1)a.push(`coin`);return t<.2&&a.push(`burger`),n<.05&&a.push(`cola`),r<.2&&a.push(`plank`),a}function L5(e,t,n,r,i,a,o){let s=Math.hypot(e,t);if(s-o>i)return!1;if(s<=o)return!0;let c=Math.hypot(n,r);if(c<1e-6)return!0;let l=(e*n+t*r)/(s*c);return Math.acos(Math.min(1,Math.max(-1,l)))-Math.asin(o/s)<=a}function R5(e,t,n,r,i,a,o,s,c,l,u){let d=0,f=1/0,p=e-o,m=n-s,h=r*r+a*a,g=p*p+m*m-c*c;if(h<1e-12){if(g>0)return 1/0}else{let e=p*r+m*a,t=e*e-h*g;if(t<0)return 1/0;let n=Math.sqrt(t);d=Math.max(d,(-e-n)/h),f=Math.min(f,(-e+n)/h)}if(Math.abs(i)<1e-12){if(t<l||t>u)return 1/0}else{let e=(l-t)/i,n=(u-t)/i;d=Math.max(d,Math.min(e,n)),f=Math.min(f,Math.max(e,n))}return d<=f?d:1/0}function z5(e,t,n){let r=Math.PI*2,i=((t-e+Math.PI)%r+r)%r-Math.PI;return Math.abs(i)<=n?t:e+Math.sign(i)*n}var e7=12,t7=9,n7=1.25,r7=.45,i7=.05,a7=.02,o7=1.3,s7=8,c7=.5,l7=.32,u7=2.7,d7=.45,f7=1.5,p7=.35,m7=1,h7=.45,g7=.7,_7=-1,v7=1.5,y7=25,b7=.6,x7=2,S7=6,C7=.6,w7=.35,T7=.5,E7=[np],D7={x:tm.minX-.8,z:(tm.minZ+tm.maxZ)/2};function O7(e,t,n){let{world:r}=e,{commands:i}=e.authority,a=r3(e.scene),o=[e.zombies.targets,e.robot.targets],s=new B,c=new B,l=new B,u=new B,d=new B,f=new B,p=new B,m=new B,h={x:0,z:0},g={x:0,z:0},_=hg,v=r.buildSpots.map(e=>e.bounds),y=r.furniturePlots.map(e=>e.bounds),b=r.furniturePlots.map(hv),x=function(e){let t=e.world.furniturePlots.map(e=>e.kind),n=t.map(()=>0);return{count:t.length,refresh(){for(let t=0;t<n.length;t+=1)n[t]=e.base.shared.stepsDoneAt(t)},isOpen(r){let i=e.world.furniturePlots[r];return i!==void 0&&function(e,t,n){let r=e[n];return r===void 0||!mv(r)?!1:!c0(r,t[n]??0)&&l0(e,t,n)}(t,n,r)&&!function(e,t){for(let{kind:n,position:r}of e)if(ov(n)&&M0(r.x,r.z,t)<.35)return!0;return!1}(e.actors,i.bounds)}}}(e),S={x:r.playerStart.x,z:r.playerStart.z},C=function(e,t){let n=e.map(e=>Math.hypot(e.x-t.x,e.z-t.z)).sort((e,t)=>e-t);return n[Math.min(12,n.length)-1]??0}(r.shelfSlots,S),w=new Float32Array(4),T=new Uint8Array(4),E=!1;function D(){return E?void 0:E7}function O(e,t,n,i){s.set(e,n7,t),c.set(n-e,0,i-t);let a=c.length();return a<1e-6||r.distanceToObstacle(s,c,a)>=a-i7}function k(e,t){return l.set(e,0,t),r.moveWithCollision(l,0,0,uf),Math.hypot(l.x-e,l.z-t)<a7}function A(t){return t===e.localActor?!function(e){for(let t of e)if(t&&_1(t.id))return!0;return!1}(e.items.hotbar):T[t.seat]===0}function j(t){for(let n of e.actors)if(n.seat===t)return n;return null}function M(e){let t=j(e);return t!==null&&A(t)}function N(e,t,n){for(let r of F)if(r.actor.seat!==e&&r.actor.state===`up`&&(gy(r.errand,t,n)||t===`floorItem`&&r.plan.goal===`eat`&&r.plan.floorItemId===n))return!0;return!1}function P(t,n){return r.isInsideShop(t,n)?!e.dayNight.isNight||!r.isInStorageRoom(t,n):!1}function ee(n,i,a){let s=e.localActor;{let e=s.position.x,t=s.position.z,n=h,r=b2.length,i=b2[(Math.floor(a)%r+r)%r],o=h2;n.x=Math.min(H.maxX-o,Math.max(H.minX+o,e+(i?.x??0))),n.z=Math.min(H.maxZ-o,Math.max(H.minZ+o,t+(i?.z??0)))}let c=x5(e,{seat:n,kind:`bot`,nameIndex:i,x:h.x,z:h.z,yaw:s.yaw,extraObstacles:D});r.isInsideShop(c.position.x,c.position.z)||c.placeAt(s.position.x,s.position.z);let l=Pv(),u={kind:`none`,targetId:iy,x:0,z:0,box:null,reachMetres:0},d=[];return{actor:c,pockets:l,errand:u,givenUp:d,errandSenses:function(t,n,i){return{x:0,z:0,healthShare:1,armor:0,pockets:n,teammates:e.actors,leader:null,radiusMetres:25,isNight:!1,staysInShelter:!1,mayFurnish:!0,floorItems:e.floorItems.lying,aHumanIsUnarmed:!1,entrance:S,entranceRadius:C,crates:_,barricadeSpots:v,plots:y,plotWorkSpots:b,humanIsUnarmed:M,giftIsDue:e=>(w[e]??0)<=0,mayGoTo:P,isSheltered:(t,n)=>e.base.isSheltered(t,n),isTakenOrGivenUp:(e,n)=>function(e,t,n){for(let r of e)if(r.secondsLeft>0&&r.group===t&&r.targetId===n)return!0;return!1}(i,e,n)||N(t,e,n),crateIsIntact:e.crates.isIntact,barricadeWork(t,n){let i=r.buildSpots[t];return i?function(e,t){return!e||e.health<=0?t>=2?`build`:`none`:k0(e.health,e.maxHealth)>0&&t>=1?`repair`:`none`}(e.building.barricadeAt(i),n):`none`},plotIsOpen:x.isOpen}}(n,l,d),plan:{goal:`idle`,targetX:0,targetZ:0,arriveWithinMetres:1/0,retreatWithinMetres:0,leaderX:0,leaderZ:0,stopNearLeaderMetres:0,sprint:!1,facesTarget:!1,faceX:0,faceZ:0,targetSeat:-1,floorItemId:-1,enemyDistance:1/0,enemyVisible:!1,gunFromMetres:3,teleportToLeader:!1},memory:{followsLeader:!1,catchesUpWithLeader:!1,returnsForTheNight:!1},senses:{self:{seat:n,x:c.position.x,z:c.position.z,health:c.health,maxHealth:c.maxHealth,stonesCarried:0,cablesCarried:0},teammates:e.actors,floorItems:e.floorItems.lying,enemyGroups:o,pickups:e.quest.pickups,powerTable:D7,isNight:!1,mayLeaveShop:!1,ignoredFloorItemId:-1,stonesAreIgnored:!1,cablesAreIgnored:!1,errand:u,errandRadiusMetres:25,mustStayClose:!1,carriesGun:!1,nightIsImminent:!1,isChasedByAnother:e=>N(n,`floorItem`,e),isPickupChasedByAnother:(e,t)=>function(e,t,n){for(let{actor:r,plan:i}of F)if(r.seat!==e&&r.state===`up`&&(i.goal===`fetchStone`||i.goal===`fetchCable`)&&i.targetX===t&&i.targetZ===n)return!0;return!1}(n,e,t),isInsideShop:r.isInsideShop,isInStorageRoom:r.isInStorageRoom,isSheltered:(t,n)=>e.base.isSheltered(t,n),canStandAt:k,isBeingHelpedUpByAnother:e=>function(e,t){for(let n of F)if(n.actor.seat!==e&&n.isHelpingUp&&n.plan.targetSeat===t)return!0;return!1}(n,e),hasLineOfSight:O},stuck:{anchorX:0,anchorZ:0,seconds:0},thinkSeconds:a*f2/Math.max(1,t.length),pathSeconds:0,headingX:0,headingZ:0,facing:s.yaw,meleeCooldownSeconds:0,gunCooldownSeconds:0,busySeconds:0,secondsUntilNextBite:0,secondsUntilLookingForWork:0,giveUpsInARow:0,dayOfLastFurniture:_7,secondsFighting:0,armMove:`rest`,armSeconds:0,isHelpingUp:!1,secondsIgnoringFloorItem:0,secondsIgnoringStones:0,secondsIgnoringCables:0}}let te=Df(t.length,e.random),F=t.map((e,t)=>ee(e,te[t]??e,t));for(let e of F)n(e.actor);function I(e){e.plan.goal=`idle`,e.plan.arriveWithinMetres=1/0,e.plan.retreatWithinMetres=0,e.thinkSeconds=0}function ne(t,n,i,a){let{actor:o}=t;o.placeAt(n+Math.sin(a)*o7,i+Math.cos(a)*o7);let s=o.position;r.isInsideShop(s.x,s.z)===r.isInsideShop(n,i)&&r.isInStorageRoom(s.x,s.z)===r.isInStorageRoom(n,i)&&e.base.isSheltered(s.x,s.z)===e.base.isSheltered(n,i)&&O(n,i,s.x,s.z)||o.placeAt(n,i),t.pathSeconds=0,t.stuck.seconds=0,t.memory.followsLeader=!1}function L(t){let{position:n}=t.actor,r=M2(e.actors,n.x,n.z);r&&ne(t,r.position.x,r.position.z,r.yaw)}function re(e){e.senses.ignoredFloorItemId=e.plan.floorItemId,e.secondsIgnoringFloorItem=30}function ie(e){let{errand:t,givenUp:n}=e;n.length>=S7&&n.shift(),n.push({group:my(t.kind),targetId:t.targetId,secondsLeft:30}),py(t)}function ae({actor:{position:t}}){let n=M2(e.actors,t.x,t.z);return!n||!e.base.isSheltered(n.position.x,n.position.z)?!1:e.base.isSheltered(t.x,t.z)}function oe(e,t,n){let r=Math.hypot(t,n);e.headingX=r>1e-6?t/r:0,e.headingZ=r>1e-6?n/r:0}function se(e){let{steering:t}=e.actor;t.moveForward=0,t.moveRight=0,t.running=!1,e.headingX=0,e.headingZ=0,e.pathSeconds=0}function ce(e,t,n){e.armMove=t,e.armSeconds=n}function le(t){for(let n of e.floorItems.lying)if(n.floorItemId===t)return n;return null}function ue(t,n){let{actor:r}=t;r.heal(Fv(n)),e.audio.play(`eat`,{position:r.position,volume:c7}),t.secondsUntilNextBite=v7,ce(t,`reach`,h7)}function de(e,{id:t,count:n},r,a){if(v1(t))i.dropItem(e,t,r,a,n);else for(let o=0;o<n;o+=1)i.dropItem(e,t,r,a,0)}function fe(e,t){e.busySeconds=t,e.giveUpsInARow=0,ce(e,`reach`,h7)}function pe(t){let{actor:n,errand:r,pockets:a}=t,o=le(r.targetId);if(!o)return;let{id:s,carriedCount:c}=o;if(!i.pickUpFloorItem(n,r.targetId)){ie(t);return}if(fe(t,h7),s===`shield`){n.addArmor(50),e.audio.play(`shieldUp`,{position:n.position,volume:T7});return}e.audio.play(`itemPickup`,{position:n.position,volume:T7});let l=function(e,t,n){if(v1(t))return function(e,t,n){if(e.gun===t)return e.rounds+=n,null;if(!zv(e,t))return ey(e,{id:t,count:n});let r=e.gun&&e.rounds>0?{id:e.gun,count:e.rounds}:null;return e.gun=t,e.rounds=n,r?ey(e,r):null}(e,t,n>0?n:r1[t]);if(Iv(t))return function(e,t){if(!zv(e,t))return ey(e,{id:t,count:1});let n=e.melee;return e.melee=t,n?ey(e,{id:n,count:1}):null}(e,t);if(t===`burger`)e.burgers+=1;else if(t===`cola`)e.colas+=1;else if(t===`plank`)e.planks+=1;else return{id:t,count:n};return null}(a,s,c);l&&e.floorItems.dropAt(l.id,n.position,v1(l.id)?l.count:0)}function me(t){var n;let{actor:r,errand:a,errandSenses:o,pockets:s}=t,c=a.kind===`furnish`?1:(n=o.barricadeWork(a.targetId,s.planks))===`none`?0:n===`build`?2:1;c===0||s.planks<c||((a.kind===`furnish`?i.buildFurniture(r,a.targetId):a.kind===`build`?i.build(r,a.targetId):i.repair(r,a.targetId))?(s.planks-=c,a.kind===`furnish`&&(t.dayOfLastFurniture=e.dayNight.dayNumber,o.mayFurnish=!1),t.busySeconds=g7,t.giveUpsInARow=0,ce(t,`swing`,l7)):ie(t))}function he(t){let{actor:n,errand:r,pockets:a}=t;i.hitCrate(n,r.targetId,gg(S2(a.melee))),e.audio.play(`botSwing`,{position:n.position}),t.busySeconds=C2(a.melee),t.giveUpsInARow=0,ce(t,`swing`,l7)}function ge(t){let{actor:n,errand:i,pockets:a}=t,o=j(i.targetId);if(!o)return;let s=i.kind===`giftFood`?ny(a):null,c=s?{id:s,count:1}:function(e){let{spareWeapon:t}=e;if(e.spareWeapon=null,t)return t;if(!e.melee||!e.gun)return null;let n={id:e.melee,count:1};return e.melee=null,n}(a);if(!c)return;let l=n.position.x-o.position.x,d=n.position.z-o.position.z,f=Math.min(1,C7/Math.max(1e-6,Math.hypot(l,d)));u.set(o.position.x+l*f,0,o.position.z+d*f),r.moveWithCollision(u,0,0,_b),de(n,c,u.x,u.z),w[o.seat]=y7,o===e.localActor&&e.hud.showMessage(jf(n.nameIndex,c.id),4),e.events.emit(`giftBrought`,{giver:n,receiver:o,id:c.id}),fe(t,h7)}function _e(t,n){let{actor:o,plan:s}=t;t.meleeCooldownSeconds=Math.max(0,t.meleeCooldownSeconds-n),t.gunCooldownSeconds=Math.max(0,t.gunCooldownSeconds-n),t.busySeconds=Math.max(0,t.busySeconds-n),t.secondsUntilNextBite=Math.max(0,t.secondsUntilNextBite-n),t.secondsUntilLookingForWork=Math.max(0,t.secondsUntilLookingForWork-n),t.secondsIgnoringCables=Math.max(0,t.secondsIgnoringCables-n);for(let e of t.givenUp)e.secondsLeft-=n;if(t.secondsIgnoringFloorItem=Math.max(0,t.secondsIgnoringFloorItem-n),t.secondsIgnoringStones=Math.max(0,t.secondsIgnoringStones-n),o.state!==`up`){se(t),t.secondsFighting=0,t.isHelpingUp=!1,t.armMove=`rest`,t.armSeconds=0,t.thinkSeconds=0,t.stuck.seconds=0,t.actor.avatar.raiseRightArm(0),t.actor.showStatus(null),py(t.errand);return}!e.dayNight.isNight&&o.health<o.maxHealth&&o.heal(Cx*n),function(e){let{actor:t,pockets:n}=e;if(e.secondsUntilNextBite>0||t.health>=t.maxHealth*.4)return;let r=ny(n);r&&ue(e,r)}(t),t.thinkSeconds-=n,t.thinkSeconds<=0&&(t.thinkSeconds+=f2,function(t){let{actor:n,senses:r}=t,{self:i}=r;i.x=n.position.x,i.z=n.position.z,i.health=n.health,i.maxHealth=n.maxHealth,r.teammates=e.actors,r.floorItems=e.floorItems.lying,r.pickups=e.quest.pickups,r.isNight=e.dayNight.isNight,r.mayLeaveShop=E,r.stonesAreIgnored=t.secondsIgnoringStones>0,r.cablesAreIgnored=t.secondsIgnoringCables>0,r.mustStayClose=e.dayNight.isNight||e.dayNight.secondsLeftInDay<=8,r.nightIsImminent=!e.dayNight.isNight&&e.dayNight.secondsLeftInDay<=3,r.errandRadiusMetres=r.mustStayClose?7:25,r.carriesGun=t.pockets.gun!==null,t.secondsIgnoringFloorItem<=0&&(r.ignoredFloorItemId=-1),function(t){let{actor:n,errand:r,errandSenses:i}=t,{position:a}=n;i.x=a.x,i.z=a.z,i.healthShare=n.health/n.maxHealth,i.armor=n.armor,i.teammates=e.actors,i.floorItems=e.floorItems.lying;let o=M2(e.actors,a.x,a.z)?.position??null;i.leader=o,i.isNight=e.dayNight.isNight,i.staysInShelter=t.senses.mustStayClose&&o!==null&&e.base.isSheltered(o.x,o.z),i.mayFurnish=t.dayOfLastFurniture!==e.dayNight.dayNumber,i.radiusMetres=t.senses.errandRadiusMetres,i.aHumanIsUnarmed=function(){for(let t of e.actors)if(ov(t.kind)&&A(t))return!0;return!1}(),x.refresh(),t.memory.returnsForTheNight?py(r):Ay(i,r)||(py(r),t.secondsUntilLookingForWork>0||(function(e,t,n){if(py(t),!e.leader||function(e,t){for(let n of e.teammates){let r=Ey(e,n),{x:i,z:a}=n.position;if(r!==`none`&&Ty(e,i,a,0)&&!e.isTakenOrGivenUp(`human`,n.seat))return Dy(t,r,n.seat,i,a,uy,null),!0}return!1}(e,t))return;let r=1/0;function i(i,a,o,s,c,l){let u=n(i)?8:0,d=Math.hypot(o-e.x,s-e.z)+function(e,t){switch(e){case`weapon`:return Rv(t.pockets)?-25:Sy(t)?-12:-4;case`food`:return Lv(t.pockets)===0?-2:4;case`shield`:return 0;case`plank`:return t.pockets.planks<2?-3:3;case`coin`:return-2;case`crate`:return t.pockets.planks<2?2:8;case`furnish`:case`repair`:return-10;case`build`:return-6;default:return 0}}(i,e)+u;d>=r||!Ty(e,o,s,0)||e.isTakenOrGivenUp(dy[i],a)||(r=d,Dy(t,i,a,o,s,c,l))}for(let t of e.floorItems){if(!Ty(e,t.restX,t.restZ,0))continue;let n=wy(e,t);n!==`none`&&i(n,t.floorItemId,t.restX,t.restZ,n===`coin`?oy:ay,null)}let{planks:a}=e.pockets;if(e.barricadeSpots.forEach((t,n)=>{let r=e.barricadeWork(n,a),o=(t.minX+t.maxX)/2,s=(t.minZ+t.maxZ)/2;r!==`none`&&!Av(e.teammates,o,s)&&i(r,n,o,s,cy,t)}),!e.isNight){if(a>0&&e.mayFurnish)for(let n=0;n<e.plots.length;n+=1){let r=e.plots[n],a=e.plotWorkSpots[n];if(r&&a&&e.plotIsOpen(n)&&!Av(e.teammates,a.x,a.z)&&(i(`furnish`,n,a.x,a.z,ly,r),gy(t,`furniture`,n)))break}a>=6||e.crates.forEach((t,n)=>{let r=(t.minX+t.maxX)/2,a=(t.minZ+t.maxZ)/2;e.crateIsIntact(n)&&!kv(e.teammates,r,a)&&i(`crate`,n,r,a,sy,t)})}}(i,r,e=>function(e,t){for(let n of F)if(n.actor.seat!==e&&n.actor.state===`up`&&n.errand.kind===t)return!0;return!1}(n.seat,e)),r.kind===`none`&&(t.secondsUntilLookingForWork=b7)))}(t),function(e,t,n){{let t=n,r=e.self;t.goal=`idle`,t.targetX=r.x,t.targetZ=r.z,t.arriveWithinMetres=1/0,t.retreatWithinMetres=0,t.leaderX=r.x,t.leaderZ=r.z,t.stopNearLeaderMetres=0,t.sprint=!1,t.facesTarget=!1,t.faceX=r.x,t.faceZ=r.z,t.targetSeat=-1,t.floorItemId=-1,t.enemyDistance=1/0,t.enemyVisible=!1,t.gunFromMetres=3,t.teleportToLeader=!1}let r=M2(e.teammates,e.self.x,e.self.z),i=!e.isNight||function(e){for(let t of e.teammates)if(ov(t.kind)&&e.isInStorageRoom(t.position.x,t.position.z))return!0;return!1}(e),a=(e.isNight||e.mustStayClose)&&r!==null&&P2(e,r.position);if(t.returnsForTheNight=!r||!e.mustStayClose?!1:j2(e.self,r.position.x,r.position.z)>(t.returnsForTheNight||e.nightIsImminent?4:e.errandRadiusMetres),function(e,t,n,r){let{self:i}=e,a=null,o=1/0,s=1/0;for(let r of e.teammates){if(r.seat===i.seat||r.state!==`downed`)continue;let{x:c,z:l}=r.position;if(N2(e,t,c,l)||!e.mayLeaveShop&&!e.isInsideShop(c,l)||n&&!ov(r.kind)&&!e.isSheltered(c,l))continue;let u=j2(i,c,l);if(u>15)continue;let d=F2(r.kind,e.isBeingHelpedUpByAnother(r.seat));d>o||d===o&&u>=s||(a=r,o=d,s=u)}return a?(A2(r,`revive`,a.position.x,a.position.z,a2),r.targetSeat=a.seat,r.sprint=!0,!0):!1}(e,i,a,n)||function(e,t,n,r,i){let{self:a}=e;if(a.health>=a.maxHealth*.4)return!1;let o=0,s=null,c=1/0;for(let i of e.floorItems){if(Fv(i.id)<=0||(o+=1,i.floorItemId===e.ignoredFloorItemId||e.isChasedByAnother(i.floorItemId))||jv(i)||e.mustStayClose&&!t4(e,r,i.restX,i.restZ)||kv(e.teammates,i.restX,i.restZ)||!e.isInsideShop(i.restX,i.restZ)||N2(e,t,i.restX,i.restZ)||n&&!e.isSheltered(i.restX,i.restZ))continue;let l=j2(a,i.restX,i.restZ);l>=c||(s=i,c=l)}return!s||o<=1&&function(e){for(let t of e.teammates)if(ov(t.kind)&&t.health<t.maxHealth*.4)return!0;return!1}(e)?!1:(A2(i,`eat`,s.restX,s.restZ,1.2000000000000002),i.floorItemId=s.floorItemId,!0)}(e,i,a,r,n)||function(e,t,n,r,i,a){let{self:o}=e,s=function(e,t,n){if(!n)return t.catchesUpWithLeader=!1,!1;let r=j2(e,n.position.x,n.position.z);return t.catchesUpWithLeader=r>8||t.catchesUpWithLeader&&r>5,t.catchesUpWithLeader}(o,t,i),c=null,l=9,u=!1;for(let t of e.enemyGroups)for(let i of t){if(!i.canBeHit())continue;let{x:t,z:a}=i.position,s=j2(o,t,a);if(s>l||!e.isInsideShop(t,a))continue;let d=N2(e,n,t,a);(!d&&!r||e.hasLineOfSight(o.x,o.z,t,a))&&(c=i,l=s,u=d)}if(!c)return!1;let{x:d,z:f}=c.position;a.goal=`fight`,a.facesTarget=!0,a.faceX=d,a.faceZ=f,a.enemyDistance=l,a.enemyVisible=u||r||e.hasLineOfSight(o.x,o.z,d,f);let p=a.enemyVisible&&l<=3;return r?(a.gunFromMetres=2,!e.carriesGun&&P2(e,o)&&function(e,t,n,r){let{self:i}=e,a=R2(n),o=z2(r);if(Math.hypot(n-a,r-o)>2)return!1;if(A2(t,`fight`,i.x,i.z,1/0),t.enemyDistance<=2)return!0;let s=Math.abs(r-o)>=Math.abs(n-a),c=i.seat%2==0?1:-1;for(let i of g2){let l=s?R2(a+i*c):a,u=s?o:z2(o+i*c),d=2-Math.hypot(n-l,r-u);if(!(d<_2)&&e.canStandAt(l,u)&&!e4(e,l,u))return A2(t,`fight`,l,u,Math.min(n2,d)),!0}return!0}(e,a,d,f)||L2(e,t,n,i,a)):s?L2(e,t,n,i,a):p?(A2(a,`fight`,d,f,u?1/0:1.85),a.retreatWithinMetres=1.15):!a.enemyVisible&&l>3?A2(a,`fight`,d,f,3):L2(e,t,n,i,a),!0}(e,t,i,a,r,n))return;let o=a&&!P2(e,e.self);if(function(e){for(let t of e.teammates)if(ov(t.kind)&&t.state===`downed`)return!0;return!1}(e)||t.returnsForTheNight||o){i4(e,t,i,r,n);return}let s=!a||P2(e,e.errand);(e.errand.kind===`giftFood`||e.errand.kind===`giftWeapon`)&&s&&r4(e,n)||!a&&function(e,t,n,r){let{self:i,powerTable:a}=e;if(i.stonesCarried>0||i.cablesCarried>0)return e.mustStayClose&&!t4(e,n,a.x,a.z)?!1:(A2(r,i.stonesCarried>0?`deliverStone`:`deliverCable`,a.x,a.z,1.2),r.sprint=j2(i,a.x,a.z)>5,!0);let o=e.stonesAreIgnored?null:n4(e,t,n,`stone`),s=o||e.cablesAreIgnored?null:n4(e,t,n,`cable`),c=o??s;if(!c)return!1;let{x:l,z:u}=c.position;return A2(r,o?`fetchStone`:`fetchCable`,l,u,1),r.sprint=j2(i,l,u)>5,!0}(e,i,r,n)||s&&r4(e,n)||i4(e,t,i,r,n)}(r,t.memory,t.plan),n.showStatus(function(e,t){switch(e.goal){case`revive`:return`helpsUp`;case`eat`:return`eats`;case`fight`:return`fights`;case`fetchStone`:return`fetchesStone`;case`deliverStone`:return`deliversStone`;case`fetchCable`:return`fetchesCable`;case`deliverCable`:return`deliversCable`;case`errand`:return hy(t.errand.kind);case`follow`:return e.sprint?`comesBack`:`staysClose`;default:return`staysClose`}}(t.plan,r)),n.hold(function(e){let{errand:t,plan:n,pockets:r}=e;if(n.goal===`errand`){if(t.kind===`build`||t.kind===`repair`||t.kind===`furnish`)return`plank`;if(t.kind===`giftFood`)return r.burgers>0?`burger`:`cola`;if(t.kind===`giftWeapon`)return r.spareWeapon?.id??r.melee;if(t.kind===`crate`)return r.melee}return n.goal===`fight`&&n.enemyDistance<=2?r.melee:r.gun??r.melee}(t))}(t)),s.teleportToLeader&&(s.teleportToLeader=!1,L(t),I(t));let c=function(e,t,n){let r=Math.hypot(e.targetX-t,e.targetZ-n);return e.retreatWithinMetres>0&&r<e.retreatWithinMetres?`retreat`:r<=e.arriveWithinMetres||e.stopNearLeaderMetres>0&&Math.hypot(e.leaderX-t,e.leaderZ-n)<=e.stopNearLeaderMetres?`stand`:`approach`}(s,o.position.x,o.position.z),l=t.busySeconds>0&&s.goal!==`fight`&&s.goal!==`revive`,u=c===`approach`&&s.goal!==`stepAside`&&!l;(function(e,t,n,r,i){let a=Math.hypot(t-e.anchorX,n-e.anchorZ)>=d2;return!r||a?(e.anchorX=t,e.anchorZ=n,e.seconds=0,!1):(e.seconds+=Math.max(0,i),e.seconds<4?!1:(e.seconds=0,!0))})(t.stuck,o.position.x,o.position.z,u,n)?(function(e){let{plan:t,senses:n}=e;if(t.goal===`eat`?re(e):t.goal===`fetchStone`?e.secondsIgnoringStones=30:t.goal===`fetchCable`?e.secondsIgnoringCables=30:t.goal===`deliverStone`||t.goal===`deliverCable`?(n.self.stonesCarried=0,n.self.cablesCarried=0):t.goal===`errand`&&ie(e),t.goal===`fight`&&ae(e)){I(e);return}e.giveUpsInARow+=1;let r=t.goal===`errand`&&e.giveUpsInARow<x7;t.goal===`revive`?ne(e,t.targetX,t.targetZ,e.facing):r||(L(e),e.giveUpsInARow=0),I(e)}(t),se(t)):(function(e,t,n){let{actor:i,plan:a}=e,{position:o,steering:s}=i;if(t===`approach`){if(e.pathSeconds-=n,e.pathSeconds<=0){e.pathSeconds=p2;let t=r.directionToward(o.x,o.z,a.targetX,a.targetZ);oe(e,t.x,t.z)}}else e.pathSeconds=0,t===`retreat`?oe(e,o.x-a.targetX,o.z-a.targetZ):oe(e,0,0);let c=e.headingX!==0||e.headingZ!==0,l=e.facing;a.facesTarget?l=E2(a.faceX-o.x,a.faceZ-o.z):c&&(l=E2(e.headingX,e.headingZ)),e.facing=z5(e.facing,l,t7*n),s.yaw=e.facing,s.pitch=0,s.moveForward=function(e,t,n){return-Math.sin(e)*t-Math.cos(e)*n}(e.facing,e.headingX,e.headingZ),s.moveRight=function(e,t,n){return Math.cos(e)*t-Math.sin(e)*n}(e.facing,e.headingX,e.headingZ),s.running=a.sprint&&t===`approach`}(t,l?`stand`:c,n),function(t,n){var o,s;let{plan:c}=t,{position:l}=t.actor,u=Math.hypot(c.targetX-l.x,c.targetZ-l.z);if(t.isHelpingUp=!1,c.goal===`fight`)(function(t,n){let{plan:i}=t,{position:o}=t.actor;t.secondsFighting+=n;let s=i.faceX-o.x,c=i.faceZ-o.z,l=Math.hypot(s,c);if(l<1e-6)return;let u=D2(l,i.enemyVisible,t.secondsFighting,t.meleeCooldownSeconds,t.pockets.gun?t.gunCooldownSeconds:1/0,i.gunFromMetres);u===`melee`?function(t,n,r){let{position:i}=t.actor,{melee:a}=t.pockets,o=x2(a);d.set(i.x,n7,i.z),f.set(n,0,r).normalize(),e.enemies.damageInArc(d,f,Math.min(2,o.range),o.halfAngle??My,S2(a),o.knockbackMetres),e.audio.play(`botSwing`,{position:i}),t.meleeCooldownSeconds=C2(a),ce(t,`swing`,l7)}(t,s,c):u===`gun`&&function(t,n,i,o){let{position:s}=t.actor,{gun:c}=t.pockets;if(!c||!ty(t.pockets))return;let l=Math.atan2(n,i)+T2(e.random());d.set(s.x,n7,s.z),f.set(Math.sin(l),0,Math.cos(l));let u=Math.min(e7,r.distanceToObstacle(d,f,e7)),{maxZombiesPerShot:h}=e2[c],g=h>1,_=g?e.enemies.damagePiercingRay(d,f,u,w2(c),h)>0:e.enemies.damageAlongRay(d,f,u,w2(c));p.copy(d).addScaledVector(f,r7),m.copy(d).addScaledVector(f,_&&!g?Math.min(u,o):u),a.show(p,m),e.audio.play(`botShot`,{position:s}),t.gunCooldownSeconds=r2[c],ce(t,`aim`,d7)}(t,s,c,l)})(t,n);else if(t.secondsFighting=0,c.goal===`revive`&&u<=2)t.isHelpingUp=i.reviveHold(t.actor,t.plan.targetSeat,n);else if(c.goal===`eat`&&u<=1.6){let{actor:e,plan:n}=t,r=le(n.floorItemId)?.id;r&&i.pickUpFloorItem(e,n.floorItemId)?ue(t,r):re(t),I(t)}else t.busySeconds>0||(((o=c).goal===`fetchStone`||o.goal===`fetchCable`)&&u<=1.5?function(t){let{self:n}=t.senses;t.plan.goal===`fetchCable`?e.quest.takeLyingCable(t.actor,1.5)&&(n.cablesCarried+=1):e.quest.takeLyingStone(t.actor,1.5)&&(n.stonesCarried+=1),fe(t,h7),I(t)}(t):((s=c).goal===`deliverStone`||s.goal===`deliverCable`)&&u<=1.7?function(e){let{self:t}=e.senses;e.plan.goal===`deliverCable`?t.cablesCarried=0:t.stonesCarried=i.questInteract(e.actor,0)?Math.max(0,t.stonesCarried-1):0,fe(e,h7),I(e)}(t):c.goal===`errand`&&vy(t.errand,l.x,l.z,O)&&function(e){let{errand:t}=e;if(!Ay(e.errandSenses,t))I(e);else{switch(my(t.kind)){case`floorItem`:t.kind!==`coin`&&pe(e);break;case`crate`:he(e);break;case`barricade`:case`furniture`:me(e);break;case`human`:ge(e)}I(e)}}(t))}(t,n)),function(t,n){let{actor:i}=t,{position:a}=i,o=0,s=0;for(let t of e.actors)t!==i&&t.state===`up`&&(k2(a.x-t.position.x,a.z-t.position.z,i.seat,g),o+=g.x,s+=g.z);if(o===0&&s===0)return;let c=Math.min(1,s7*n),{x:l,z:u}=a;r.moveWithCollision(a,o*c,s*c,uf,D()),e.base.isSheltered(l,u)&&!e.base.isSheltered(a.x,a.z)&&(a.x=l,a.z=u)}(t,n),function(e,t){let{avatar:n}=e.actor;if(e.armSeconds=Math.max(0,e.armSeconds-t),e.armSeconds<=0&&(e.armMove=`rest`),e.armMove===`swing`){let t=1-e.armSeconds/l7;n.raiseRightArm(u7+-2.3000000000000003*t)}else e.armMove===`aim`?n.raiseRightArm(f7+p7*(e.armSeconds/d7)):e.armMove===`reach`?n.raiseRightArm(f7):n.raiseRightArm(e.isHelpingUp?m7:0)}(t,n)}return{get count(){return F.length},joinInSeat(t){let r=ee(t,function(){let t=Df(1,e.random)[0]??0;for(;e.actors.some(e=>e.nameIndex===t);)t=(t+1)%wf;return t}(),F.length);F.push(r),n(r.actor)},newestSeatNotIn(e){for(let t=F.length-1;t>=0;--t){let n=F[t]?.actor.seat??-1;if(n!==-1&&!e.includes(n))return n}return-1},retireInSeat(e){let t=F.findIndex(t=>t.actor.seat===e),n=F.splice(t>=0?t:F.length,1)[0];return n?(function(e){var t,n;let{position:r}=e.actor,i=(t=e.pockets,n=[],t.melee&&n.push({id:t.melee,count:1}),t.gun&&t.rounds>0&&n.push({id:t.gun,count:t.rounds}),t.spareWeapon&&n.push(t.spareWeapon),t.burgers>0&&n.push({id:`burger`,count:t.burgers}),t.colas>0&&n.push({id:`cola`,count:t.colas}),t.planks>0&&n.push({id:`plank`,count:t.planks}),Object.assign(t,Pv()),n);i.forEach((t,n)=>{let a=n/i.length*Math.PI*2;de(e.actor,t,r.x+Math.cos(a)*w7,r.z+Math.sin(a)*w7)})}(n),n.actor):null},update(t){E=function(e,t){for(let n of e)if(ov(n.kind)&&!t(n.position.x,n.position.z))return!0;return!1}(e.actors,r.isInsideShop),function(e){for(let t=0;t<4;t+=1){w[t]=Math.max(0,(w[t]??0)-e);let n=j(t);n?.kind===`remote`?n.heldItemId&&_1(n.heldItemId)&&(T[t]=1):T[t]=0}}(t);for(let e of F)_e(e,t);a.update(t)}}}var k7=2.5,A7=4,j7=1,M7=1.9,N7=.8,P7=1.5;function F7(e){return e!==`running`&&e!==`closed`}var I7=1e-4,L7=1,R7=.03,z7=1.5;function e9(e,t,n,r){let i=e.createGain(),a=n+Math.min(t.attackSeconds,t.seconds/2);return i.gain.setValueAtTime(I7,n),i.gain.linearRampToValueAtTime(t.gain,a),i.gain.exponentialRampToValueAtTime(I7,n+t.seconds),i.connect(r),i}function t9(e,t,n,r,i){e.setValueAtTime(t,r),n!==t&&e.exponentialRampToValueAtTime(n,r+i)}function n9(e,t,n,r,i){let a=e.createOscillator();return a.type=t.wave,t9(a.frequency,t.startHz*r,t.endHz*r,n,t.seconds),a.connect(e9(e,t,n,i)),a.start(n),a.stop(n+t.seconds+R7),a}function r9(e,t,n,r,i,a){let o=e.createBufferSource();o.buffer=i,o.loop=!0;let s=e.createBiquadFilter();return s.type=t.filter,s.Q.value=t.q,t9(s.frequency,t.startHz*r,t.endHz*r,n,t.seconds),o.connect(s),s.connect(e9(e,t,n,a)),o.start(n,Math.random()*.9),o.stop(n+t.seconds+R7),o}var i9=.005,a9={day:{lowHz:100,highHz:150.4,cutoffHz:420,gain:.03},night:{lowHz:87.3,highHz:104.2,cutoffHz:300,gain:.04}};function K(e,t,n,r,i,a=0,o=i9){return{kind:`tone`,wave:e,startHz:t,endHz:n,startSeconds:a,seconds:r,attackSeconds:o,gain:i}}function o9(e,t,n,r,i=0){return K(e,t,t,n,r,i)}function q(e,t,n,r,i,a=0,o=i9,s=1){return{kind:`noise`,filter:e,startHz:t,endHz:n,q:s,startSeconds:a,seconds:r,attackSeconds:o,gain:i}}function J(e,t,n={}){return{category:e,layers:t,minIntervalSeconds:n.minIntervalSeconds??.04,pitchSpread:n.pitchSpread??0,hearingDistance:n.hearingDistance??30}}function s9(e,t){return e.flatMap(e=>[K(`square`,180,120,.04,t*.6,e),q(`bandpass`,1800,900,.045,t,e)])}var c9=523.25,l9=659.25,u9=783.99,d9=987.77,f9=1046.5,p9=1318.51,m9=1567.98,h9=1760,g9=2093,_9={footstep:J(`world`,[q(`lowpass`,520,200,.07,.11)],{minIntervalSeconds:.12,pitchSpread:.15}),swordSwing:J(`world`,[q(`bandpass`,900,2600,.16,.3,0,.03,1.5)],{pitchSpread:.08}),laserSwing:J(`world`,[K(`sawtooth`,180,520,.22,.1,0,.03),K(`sine`,900,300,.22,.1),q(`bandpass`,2e3,4e3,.18,.07,0,.03,2)],{pitchSpread:.06}),morgensternSwing:J(`world`,[q(`bandpass`,300,900,.35,.35,0,.1)]),morgensternThud:J(`world`,[K(`sine`,110,45,.25,.5,.3),q(`lowpass`,400,120,.18,.3,.3)]),punch:J(`world`,[q(`bandpass`,500,1200,.1,.2,0,.02)],{pitchSpread:.1}),weaponHit:J(`world`,[K(`triangle`,320,140,.09,.3),q(`lowpass`,1200,500,.06,.2)],{minIntervalSeconds:.07,pitchSpread:.12}),minigunShot:J(`world`,[q(`bandpass`,1400,700,.05,.2),K(`square`,190,90,.05,.08)],{minIntervalSeconds:.09,pitchSpread:.08}),pistolShot:J(`world`,[q(`bandpass`,2200,900,.09,.35),K(`square`,320,110,.08,.12),q(`lowpass`,700,250,.12,.15,.02)],{minIntervalSeconds:.05,pitchSpread:.06}),botSwing:J(`world`,[q(`bandpass`,800,2200,.14,.12,0,.03,1.5)],{minIntervalSeconds:.3,pitchSpread:.1,hearingDistance:22}),botShot:J(`world`,[q(`bandpass`,2e3,800,.08,.14),K(`square`,280,100,.07,.05)],{minIntervalSeconds:.35,pitchSpread:.08,hearingDistance:22}),botHurt:J(`world`,[K(`triangle`,300,160,.2,.14),q(`lowpass`,900,300,.1,.08)],{minIntervalSeconds:.4,pitchSpread:.1,hearingDistance:22}),rifleShot:J(`world`,[q(`bandpass`,1500,400,.22,.5),K(`sine`,150,45,.3,.45),q(`lowpass`,500,120,.45,.25,.05,.03),q(`highpass`,3e3,5e3,.05,.12,.5)],{minIntervalSeconds:.05,pitchSpread:.04,hearingDistance:50}),handSwitch:J(`world`,[q(`bandpass`,700,1600,.09,.16,0,.03),K(`triangle`,420,640,.08,.14,.05)]),dynamiteThrow:J(`world`,[q(`bandpass`,600,1500,.2,.2,0,.05)]),fuseHiss:J(`world`,[q(`highpass`,4500,6e3,2,.06,0,.05)],{minIntervalSeconds:.3}),explosion:J(`world`,[K(`sine`,120,32,.7,.7),q(`lowpass`,1800,150,.6,.6),q(`lowpass`,200,60,1.2,.35,.05,.1)],{minIntervalSeconds:.15,hearingDistance:50}),zombieGroan:J(`world`,[K(`sawtooth`,130,95,.5,.12,0,.08),K(`triangle`,196,140,.5,.1,0,.08)],{minIntervalSeconds:1.6,pitchSpread:.25}),runnerSqueal:J(`world`,[K(`square`,520,880,.12,.07),K(`square`,880,620,.16,.07,.12)],{minIntervalSeconds:1.2,pitchSpread:.15}),zombieAttack:J(`world`,[q(`bandpass`,700,300,.14,.25,0,.02)],{minIntervalSeconds:.1}),zombieDeath:J(`world`,[K(`sine`,500,1200,.07,.3),K(`sine`,240,90,.18,.2,.05)],{minIntervalSeconds:.06,pitchSpread:.15}),playerHurt:J(`world`,[K(`triangle`,300,160,.2,.35),q(`lowpass`,900,300,.1,.2)],{minIntervalSeconds:.2}),eat:J(`world`,[q(`bandpass`,900,500,.07,.25),q(`bandpass`,900,500,.07,.25,.13),q(`bandpass`,900,500,.07,.25,.26),K(`sine`,c9,u9,.15,.15,.36)]),drink:J(`world`,[K(`sine`,300,520,.09,.22),K(`sine`,300,520,.09,.22,.14),K(`sine`,320,560,.09,.22,.28)]),heal:J(`world`,[o9(`sine`,c9,.12,.18),o9(`sine`,l9,.12,.18,.1),o9(`sine`,u9,.3,.18,.2)]),shieldUp:J(`world`,[o9(`triangle`,392,.1,.2),o9(`triangle`,587.33,.25,.2,.09),q(`highpass`,3e3,6e3,.2,.05,.09)]),itemPickup:J(`world`,[K(`sine`,660,990,.09,.2)],{minIntervalSeconds:.05}),itemDrop:J(`world`,[K(`sine`,420,210,.12,.2),q(`lowpass`,500,200,.06,.15,.1)]),coinPickup:J(`world`,[o9(`square`,d9,.05,.07),o9(`square`,p9,.12,.07,.05)],{minIntervalSeconds:.05}),hammer:J(`world`,s9([0,.16,.32],.25),{minIntervalSeconds:.2}),barricadeHit:J(`world`,[q(`lowpass`,700,250,.12,.35),K(`triangle`,140,90,.12,.25)],{minIntervalSeconds:.12,pitchSpread:.1}),barricadeBreak:J(`world`,[q(`bandpass`,1200,300,.4,.4),K(`sawtooth`,200,60,.35,.12),...s9([.2,.33],.2)]),crateHit:J(`world`,[q(`bandpass`,900,500,.08,.35),K(`triangle`,220,150,.09,.25)],{minIntervalSeconds:.08,pitchSpread:.12}),crateBreak:J(`world`,[q(`bandpass`,1600,400,.3,.45),q(`highpass`,3e3,2e3,.06,.3),K(`sawtooth`,260,70,.25,.14),...s9([.12,.22],.18)]),wirePlaced:J(`world`,[K(`square`,1400,900,.05,.1),q(`highpass`,5e3,3e3,.09,.2),K(`triangle`,520,780,.16,.12,.05,.02)]),wireSnap:J(`world`,[K(`sawtooth`,1800,300,.12,.16),q(`highpass`,4e3,6e3,.05,.3),K(`triangle`,300,180,.2,.1,.08)]),furnitureFinished:J(`world`,[o9(`triangle`,c9,.1,.2),o9(`triangle`,l9,.1,.2,.1),o9(`triangle`,u9,.1,.2,.2),o9(`triangle`,f9,.35,.2,.3)]),storageOpen:J(`interface`,[K(`triangle`,200,320,.14,.15,0,.03),q(`lowpass`,800,400,.05,.15)]),storageClose:J(`interface`,[K(`triangle`,320,180,.1,.15),q(`lowpass`,500,200,.06,.2,.1)]),menuClick:J(`interface`,[K(`sine`,700,600,.04,.15)]),shopOpen:J(`interface`,[o9(`sine`,l9,.08,.15),o9(`sine`,h9/2,.14,.15,.08)]),shopClose:J(`interface`,[o9(`sine`,h9/2,.08,.15),o9(`sine`,l9,.14,.15,.08)]),purchase:J(`interface`,[q(`highpass`,5e3,7e3,.05,.1),o9(`square`,p9,.07,.08,.05),o9(`square`,h9,.25,.08,.12)]),cannotAfford:J(`interface`,[K(`sawtooth`,150,140,.12,.1),K(`sawtooth`,150,140,.12,.1,.16)],{minIntervalSeconds:.2}),windowSmash:J(`world`,[q(`highpass`,2500,6e3,.35,.4),o9(`sine`,2100,.08,.08,.05),o9(`sine`,2900,.08,.08,.12),o9(`sine`,3700,.1,.08,.2)],{minIntervalSeconds:.3,hearingDistance:50}),emergencyDoorBang:J(`world`,[K(`sine`,90,50,.25,.6),q(`lowpass`,600,200,.15,.4)],{minIntervalSeconds:.3,hearingDistance:50}),doorsClosing:J(`world`,[q(`bandpass`,400,250,.55,.12,0,.1),K(`sine`,100,60,.2,.5,.6),q(`lowpass`,500,250,.08,.3,.6)]),doorUnlock:J(`world`,[q(`highpass`,3e3,4e3,.03,.25),q(`highpass`,3e3,4e3,.03,.25,.12),o9(`triangle`,l9,.1,.2,.2),o9(`triangle`,d9,.3,.2,.3)]),stonePickup:J(`world`,[K(`sine`,f9,m9,.3,.15),K(`sine`,p9,g9,.35,.12,.08),K(`sine`,g9,2637,.4,.08,.16)]),stonePlaced:J(`world`,[K(`sine`,180,120,.1,.3),o9(`sine`,u9,.3,.15,.05),o9(`sine`,1174.66,.4,.1,.1)]),cableCrackle:J(`world`,[q(`highpass`,3500,7e3,.03,.2),q(`highpass`,3500,7e3,.03,.2,.07),q(`highpass`,3500,7e3,.03,.2,.11),q(`highpass`,3500,7e3,.03,.2,.2),K(`sawtooth`,100,110,.3,.05)],{minIntervalSeconds:.15,pitchSpread:.1}),invisibilityStart:J(`world`,[K(`sine`,f9,g9,.5,.12,0,.08),K(`triangle`,p9,2637,.5,.08,.1,.08),K(`sine`,m9,3136,.45,.08,.2,.08),q(`highpass`,5e3,9e3,.6,.05,0,.15)]),invisibilityEnd:J(`world`,[K(`sine`,380,1100,.07,.3),q(`bandpass`,1500,600,.05,.2,.05,.004)]),chestOpen:J(`world`,[K(`triangle`,180,420,.35,.12,0,.05),o9(`sine`,m9,.2,.12,.3),o9(`sine`,g9,.35,.12,.4)]),keyPickup:J(`world`,[o9(`sine`,p9,.08,.15),o9(`sine`,h9,.08,.15,.08),o9(`sine`,2637,.35,.15,.16)]),tvSwitch:J(`world`,[K(`sine`,300,900,.09,.08),q(`highpass`,4e3,6e3,.05,.03,.05)]),tvTune:J(`world`,[o9(`triangle`,c9,.18,.04),o9(`triangle`,l9,.18,.04,.25),o9(`triangle`,u9,.18,.04,.5),o9(`triangle`,l9,.18,.04,.75),o9(`triangle`,f9,.35,.04,1)],{hearingDistance:9}),nightStart:J(`world`,[K(`triangle`,220,196,.5,.2,0,.03),K(`triangle`,261.6,233.1,.6,.2,.25,.03),o9(`sine`,110,.9,.2)]),dayStart:J(`world`,[o9(`sine`,u9,.25,.15),o9(`sine`,d9,.25,.15,.15),o9(`sine`,1174.66,.25,.15,.3),o9(`sine`,m9,.6,.15,.45)]),duskTick:J(`world`,[K(`triangle`,1200,900,.04,.15)],{minIntervalSeconds:.5}),nestAlarm:J(`world`,[K(`sine`,440,415,.35,.09,0,.1),K(`sine`,330,311,.35,.09,0,.1)],{minIntervalSeconds:1.2}),robotAlarm:J(`world`,[o9(`square`,880,.14,.09),o9(`square`,660,.14,.09,.16),o9(`square`,880,.14,.09,.32),o9(`square`,660,.14,.09,.48),o9(`square`,880,.14,.09,.64),K(`sawtooth`,120,90,.8,.08,0,.05)],{minIntervalSeconds:2}),robotStep:J(`world`,[K(`sine`,95,55,.09,.14),q(`bandpass`,1900,900,.04,.05)],{minIntervalSeconds:.3,pitchSpread:.08}),robotCharge:J(`world`,[K(`sawtooth`,110,700,.9,.09,0,.2),K(`sine`,220,1400,.9,.12,0,.3),q(`highpass`,4e3,8e3,.25,.05,.65,.1)],{minIntervalSeconds:.5,hearingDistance:50}),robotShot:J(`world`,[K(`sawtooth`,1500,180,.2,.22),K(`square`,900,120,.14,.08),q(`highpass`,3500,7e3,.04,.2),q(`highpass`,3500,7e3,.04,.18,.09),q(`highpass`,3500,7e3,.04,.14,.17)],{minIntervalSeconds:.3,pitchSpread:.05,hearingDistance:50}),robotBoltHit:J(`world`,[q(`highpass`,3e3,6500,.05,.25),q(`highpass`,3e3,6500,.04,.2,.07),K(`square`,320,110,.12,.1)],{minIntervalSeconds:.1,pitchSpread:.1}),robotPunch:J(`world`,[q(`lowpass`,600,200,.08,.3),K(`sine`,170,520,.12,.3),K(`sine`,520,240,.14,.26,.12,.01),K(`sine`,240,420,.12,.2,.26,.01),K(`sine`,420,300,.16,.14,.38,.01)],{minIntervalSeconds:.3}),robotHurt:J(`world`,[K(`square`,1250,900,.05,.08),K(`triangle`,2500,1900,.09,.1),q(`bandpass`,3200,1500,.04,.12,0,i9,3)],{minIntervalSeconds:.14,pitchSpread:.12}),robotDefeated:J(`world`,[q(`bandpass`,1600,300,.5,.4),K(`square`,620,70,.6,.12),...s9([.15,.3,.5],.22),K(`sine`,900,1500,.1,.12,.7)],{hearingDistance:50}),win:J(`interface`,[o9(`triangle`,c9,.12,.2),o9(`triangle`,l9,.12,.2,.12),o9(`triangle`,u9,.12,.2,.24),o9(`triangle`,f9,.2,.2,.36),o9(`triangle`,u9,.12,.2,.58),o9(`triangle`,f9,.7,.22,.7),o9(`sine`,p9,.7,.12,.7)]),lose:J(`interface`,[K(`triangle`,392,370,.25,.2),K(`triangle`,370,349,.25,.2,.3),K(`triangle`,349,330,.25,.2,.6),K(`triangle`,330,262,.7,.2,.9,.03)])},v9=`zombie-supermarkt.ton-aus`,y9=.7,b9=.02,x9=.05,S9=.01,C9=.06,w9=.004,T9=-1/0,E9=[`pointerdown`,`click`,`keydown`,`touchend`];function D9(e){if(typeof AudioContext>`u`)return null;let t=new AudioContext,n=t.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=8,n.ratio.value=12,n.attack.value=.003,n.release.value=.2,n.connect(t.destination);let r=t.createGain();r.gain.value=e?0:y9,r.connect(n);let i=t.createGain();i.gain.value=0,i.connect(r);let a=t.createGain();return a.connect(r),{context:t,master:r,worldBus:i,interfaceBus:a,noiseBuffer:function(e){let t=e.createBuffer(1,Math.floor(e.sampleRate*L7),e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e+=1)n[e]=Math.random()*2-1;return t}(t),ambience:function(e,t){let n=e.createOscillator(),r=e.createOscillator(),i=e.createBiquadFilter(),a=e.createGain();return n.type=`sawtooth`,r.type=`sawtooth`,i.type=`lowpass`,a.gain.value=0,n.connect(i),r.connect(i),i.connect(a),a.connect(t),n.start(),r.start(),{tuneTo(t){let o=e.currentTime;n.frequency.setTargetAtTime(t.lowHz,o,z7),r.frequency.setTargetAtTime(t.highHz,o,z7),i.frequency.setTargetAtTime(t.cutoffHz,o,z7),a.gain.setTargetAtTime(t.gain,o,z7)}}}(t,i)}}function O9(){return!1}function k9(){}function A9(){return!1}function j9(e){return e.kind!==`bot`}var M9=9,N9=o_/2-.06,P9=.02,F9=N9+P9,I9=.38,L9=3,R9=.04,z9=.06,eS=.42,tS=.018,nS=.55,rS={wire:0x9aa3ad,barb:0xe3e9ee,stake:9263659,ghostFree:5361510,ghostBlocked:0xff6b6b},iS=[0xffffff,0xd9b38c,0xb5713c],aS=new ho(1,1,1).toNonIndexed(),oS=new Co(N9,P9,4,10).toNonIndexed(),sS=new yo(R9);function cS(e){let t=N9*Math.sin(I9)+P9+R9,n=a_-2*z9-2*t,r=-n/2+n*e/8,i=e%2==0?I9:-.38;return new un().makeRotationY(Math.PI/2+i).setPosition(r,F9,0)}var lS=null;function uS(){return lS??=function(){let e=[],t=new B;for(let n=0;n<M9;n+=1){let r=cS(n);e.push(U(oS,rS.wire,r));for(let i=0;i<L9;i+=1){let a=(i+.5+n%2*.5)/L9*Math.PI;t.set(Math.cos(a)*N9,Math.sin(a)*N9,0).applyMatrix4(r),e.push(U(sS,rS.barb,new un().makeTranslation(t.x,t.y,t.z)))}}for(let t of[-1,1])e.push(U(aS,rS.stake,new un().makeScale(z9,eS,z9).setPosition(t*(a_-z9)/2,eS/2,0)));for(let t of[F9*.45,F9*1.7])e.push(U(aS,rS.wire,new un().makeScale(a_-z9,tS,tS).setPosition(0,t,0)));return d4(e)}()}var dS=.3,fS=.05,pS=`Hier passt kein Stacheldraht hin.`,mS=2.5,hS=5,gS=4,_S=4,vS=[{frame:0xd9480f,cushion:0xff922b},{frame:1598635,cushion:5090295},{frame:8793756,cushion:0xda77f2},{frame:2853438,cushion:6937468},{frame:0xa61e4d,cushion:0xf783ac},{frame:0xe67700,cushion:0xffd43b}],yS={frame:0xc92a2a,cushion:0xff6b6b},bS=[0xff6b6b,0xffd43b,6937468,5090295,0xda77f2],xS=[0xfa5252,2264038,0xfab005,4243543,0xbe4bdb,0xfd7e14],SS=0xb87c45,CS=9263659,wS=0xd9a066,TS=0xf8f9fa,ES=2172201,DS=2.2,OS=1.08,kS=.62,AS=.98;function Y(e,t,n,r,i,a,o){return{color:e,size:[t,n,r],centre:[i,a,o]}}function jS(e,t,n,r,i,a){let o=(t-.36)/a,s=n-.22;return[Y(e.frame,t,.3,n,i,.2,0),Y(e.frame,t,r-.05,.22,i,(r+.05)/2,-n/2+.11),Y(e.frame,.18,.6,n,i-t/2+.09,.35,0),Y(e.frame,.18,.6,n,i+t/2-.09,.35,0),...Array.from({length:a},(r,a)=>{let c=i-t/2+.18+(a+.5)*o;return[Y(e.cushion,o-.04,.16,s-.04,c,.42,.11),Y(e.cushion,o-.04,.36,.12,c,.7,-n/2+.22+.05)]}).flat()]}function MS(e,t){return vS[(Math.abs(Math.round(e.bounds.minX+e.bounds.minZ))+t)%vS.length]??yS}function NS(e,t,n,r){let i=t/2-.06,a=n/2-.06;return[...[-1,1].flatMap(e=>[-1,1].map(t=>Y(CS,.08,r-.06,.08,e*i,(r-.06)/2,t*a))),Y(e,t,.07,n,0,r-.035,0)]}function PS(e,t,n){return[Y(5090295,.36,.06,.32,e,.42,t),Y(1867478,.36,.48,.05,e,.66,t+n*.14),Y(CS,.3,.4,.05,e,.2,t-.11),Y(CS,.3,.4,.05,e,.2,t+.11)]}var FS=new ho(1,1,1),IS=new r(.5,1,4),LS=new bo(1,1).rotateX(-Math.PI/2),X={lightWood:0xd9a066,wood:0xb87c45,darkWood:9263659,metal:9479342,darkMetal:4545124,gold:0xffc107,mattress:0xf8f9fa,blanket:5090295,pillow:0xffe3e3,spike:0xced4da,lampShade:3120708,flagCloth:0xfa5252,flagEmblem:0xfff3bf,floorLight:0xc99a5b,floorDark:0xb5854a,kerb:3120708,signBoard:2853438};function Z(e,t,n,r,i,a,o){return{geometry:U(FS,e,new un().makeScale(t,n,r).setPosition(i,a,o))}}function RS(e,t,n){return{geometry:U(IS,X.spike,new un().makeScale(.16,.3,.16).setPosition(e,n+.15,t))}}function zS(e,t,n,r,i){let a=t/2-i/2,o=n/2-i/2;return[-1,1].flatMap(t=>[-1,1].map(n=>Z(e,i,r,i,t*a,r/2,n*o)))}function eC(e,t){let n=t/3;return[...zS(X.darkWood,e,t,.86,.1),Z(X.darkWood,e-.2,.08,.06,0,.3,t/2-.05),Z(X.darkWood,e-.2,.08,.06,0,.3,-t/2+.05),Z(X.wood,e-.14,.05,t-.14,0,.36,0),Z(X.lightWood,e,.09,n-.01,0,.905,-n),Z(X.wood,e,.09,n-.01,0,.905,0),Z(X.lightWood,e,.09,n-.01,0,.905,n),Z(X.wood,e,.5,.05,0,1.2,-t/2+.025),Z(X.darkMetal,.22,.16,.2,-e/2+.25,1.03,t/2-.14),Z(X.darkWood,.05,.05,.34,e/4,.975,.05),Z(X.metal,.18,.09,.09,e/4,.995,-.14)]}function tC(e,t){let n=.6900000000000002;return[...zS(X.darkWood,e,t,.62,.09),Z(X.wood,e-.06,.06,t-.06,0,.03,0),Z(X.lightWood,e-.1,.56,.05,0,.34,-t/2+.045),Z(X.lightWood,.05,.56,t-.1,-e/2+.045,.34,0),Z(X.lightWood,.05,.56,t-.1,e/2-.045,.34,0),Z(X.lightWood,e-.1,.56,.05,0,.34,t/2-.045),Z(X.wood,e+.04,.14,t+.04,0,n,0),Z(X.darkMetal,.08,.16,t+.06,-e/4,n,0),Z(X.darkMetal,.08,.16,t+.06,e/4,n,0),Z(X.gold,.16,.2,.06,0,.5700000000000002,t/2+.02)]}var nC=1.25,rC=.16;function iC(e,t){let n=e-.5;return Array.from({length:t},(e,r)=>t===1?0:-n/2+r*n/(t-1))}function aC(e,t,n,r){let i=-t/2+.06,a=e/2-.06;return[Z(X.darkWood,.14,.08,t,-a,.04,0),Z(X.darkWood,.14,.08,t,a,.04,0),Z(X.darkWood,.1,n,.1,-a,n/2,i),Z(X.darkWood,.1,n,.1,a,n/2,i),Z(X.wood,e,.12,.06,0,n-.1,i),Z(X.wood,e,.12,.06,0,.3,i),Z(X.lightWood,e-.2,.55,.04,0,.75,i),Z(X.lightWood,e-.2,.55,.04,0,1.35,i),...iC(e,r).map(e=>Z(X.darkMetal,.2,.05,rC,e,.95,i+.02+rC/2))]}function oC(e,t){let n=-t/2+.04,r=t/2-.04;return[...zS(X.darkWood,e,t,.26,.1),Z(X.darkWood,.07,.12,t-.1,-e/2+.035,.26,0),Z(X.darkWood,.07,.12,t-.1,e/2-.035,.26,0),Z(X.wood,e,.9,.08,0,.45,n),Z(X.wood,e,.5,.08,0,.25,r),Z(X.lightWood,e-.14,.04,.3,0,.3,-t/4),Z(X.lightWood,e-.14,.04,.3,0,.3,0),Z(X.lightWood,e-.14,.04,.3,0,.3,t/4),Z(X.mattress,e-.1,.16,t-.2,0,.4,0),Z(X.blanket,e-.06,.07,t*.55,0,.51,t*.17),Z(X.pillow,e*.6,.1,.34,0,.53,-t/2+.34)]}function sC(e,t){let n=Math.max(1,Math.round(Math.max(e,t)/1.2)),r=e>=t,i=(r?e:t)/n,a=Array.from({length:n},(n,a)=>{let o=-(r?e:t)/2+(a+.5)*i,s=a%2==0?X.wood:X.lightWood;return r?Z(s,i-.03,.05,t-.12,o,.035,0):Z(s,e-.12,.05,i-.03,0,.035,o)}),o=[];for(let n=-e/2+.25;n<=e/2-.2;n+=.4)for(let e=-t/2+.25;e<=t/2-.2;e+=.4)o.push(RS(n,e,.05500000000000001));return[Z(X.darkWood,e,.08,.07,0,.04,-t/2+.035),Z(X.darkWood,e,.08,.07,0,.04,t/2-.035),Z(X.darkWood,.07,.08,t,-e/2+.035,.04,0),Z(X.darkWood,.07,.08,t,e/2-.035,.04,0),...a,...o]}var cC=2.45;function lC(e){let t=e-.5;return[Z(X.darkWood,.36,.1,.36,0,.05,0),Z(X.wood,.1,t/2,.1,0,.1+t/4,0),Z(X.wood,.1,t/2,.1,0,.1+t*3/4,0),Z(X.darkMetal,.2,.08,.2,0,2.29,0),Z(X.lampShade,.6,.14,.6,0,2.64,0)]}function uC(e){let t=(e-.2)/3,n=e-.5;return[Z(X.darkWood,.3,.1,.3,0,.05,0),Z(X.wood,.08,t,.08,0,.1+t/2,0),Z(X.wood,.08,t,.08,0,.1+t*1.5,0),Z(X.wood,.08,t,.08,0,.1+t*2.5,0),Z(X.gold,.16,.16,.16,0,e-.03,0),Z(X.flagCloth,1,.6,.03,.54,n,0),Z(X.flagEmblem,.3,.3,.05,.54,n,0)]}function dC(e){return e.getIndex()?.count??e.getAttribute(`position`).count}function fC(e,t,n=0){let r=function(e,t){let{width:n,depth:r}=function(e){let t=e.bounds.maxX-e.bounds.minX,n=e.bounds.maxZ-e.bounds.minZ;return e.front.x===0?{width:t,depth:n}:{width:n,depth:t}}(e),i=function(e,t,n){let r=e.kind,i=e.colliderHeight;return r===`sofaWall`?jS(MS(e,0),t-.02,n,i,0,2):r===`armchairWall`?function(e,t,n){let r=t/2;return[...jS(MS(e,1),r-.02,n,e.colliderHeight,-r/2,1),...jS(MS(e,3),r-.02,n,e.colliderHeight,r/2,1)]}(e,t,n):r===`entranceCurtain`?function(e){let t=(e-.4)/10,n=[Y(CS,.14,DS,.2,-e/2+.07,DS/2,0),Y(CS,.14,DS,.2,e/2-.07,DS/2,0),Y(4243543,e,.2,.24,0,DS,0),Y(0xffd43b,.34,.34,.28,0,2.3000000000000003,0),Y(4243543,e-.3,.03,.7,0,.05,0)];for(let r=0;r<11;r+=1)for(let i=0;i<5;i+=1){let a=bS[(r+i)%bS.length]??TS;n.push(Y(a,.07,.27999999999999997,.07,-e/2+.2+r*t,1.9200000000000002-i*.36,0))}return n}(t):r===`sofa`?jS(yS,t,n,i,0,3):r===`tvTable`?[...NS(wS,t,n,i),Y(SS,t-.12,.05,n-.1,0,.18,0),Y(4804695,.4,.1,.26,-.3,.26,0)]:r===`tv`?function(e){return[Y(ES,.5,.05,.28,0,.53,0),Y(ES,.1,.16,.08,0,.6,-.05),Y(ES,e,.74,.08,0,AS,0),Y(3422784,OS,kS,.02,0,AS,.045)]}(t):r===`carpet`?[Y(0x9c36b5,t,.02,n,0,.045,0),Y(0xffd43b,t-.3,.02,n-.3,0,.055,0),Y(0xe64980,t-.6,.02,n-.6,0,.065,0),Y(0xffffff,.5,.02,.5,0,.075,0)]:r===`plant`?[Y(0xe8590c,.34,.32,.34,0,.16,0),Y(6044190,.28,.04,.28,0,.33,0),Y(CS,.05,.5,.05,0,.55,0),Y(3120708,.4,.26,.4,0,.8,0),Y(5361510,.28,.24,.28,.02,1.02,.02)]:r===`picture`?[Y(0xf59f00,t,.7,.05,0,1.6,0),Y(7651580,t-.12,.58,.06,0,1.6,0),Y(4243543,t-.12,.2,.07,0,1.41,0),Y(0xffd43b,.14,.14,.08,t/4,1.76,0),Y(0xfa5252,.24,.18,.08,-t/6,1.56,0)]:r===`bookshelf`?function(e,t,n){let r=(n-.1)/4,i=[Y(CS,.05,n,t,-e/2+.025,n/2,0),Y(CS,.05,n,t,e/2-.025,n/2,0),Y(SS,e,n,.04,0,n/2,-t/2+.02),Y(CS,e,.05,t,0,n-.025,0)];for(let n=0;n<4;n+=1){let a=.05+n*r;i.push(Y(CS,e-.08,.05,t,0,a,0));for(let o=0;o<5;o+=1){let s=xS[(n*2+o)%xS.length]??TS,c=r*(o%2==0?.72:.6),l=(e-.2)/5;i.push(Y(s,l-.02,c,t*.6,-e/2+.1+(o+.5)*l,a+.025+c/2,0))}}return i}(t,n,i):r===`diningTable`?function(e,t){let n=t/2-.17;return[...NS(wS,e,t-.6,.72),...[-1,1].flatMap(t=>[...PS(-e/4,t*n,t),...PS(e/4,t*n,t)]),Y(0xfa5252,.16,.12,.16,0,.78,0),Y(TS,.3,.02,.3,-e/4,.73,0),Y(TS,.3,.02,.3,e/4,.73,0)]}(t,n):r===`fridge`?function(e,t,n){let r=t/2;return[Y(0xdee2e6,e,n,t-.06,0,n/2,-.03),Y(6740456,e-.04,n*.6,.06,0,n*.33,r-.03),Y(6740456,e-.04,n*.32,.06,0,n*.81,r-.03),Y(8818326,.05,.4,.05,e/2-.1,n*.46,r+.01),Y(8818326,.05,.24,.05,e/2-.1,n*.78,r+.01),Y(0xfa5252,.1,.1,.03,-.1,n*.82,r+.01),Y(0xffd43b,.1,.1,.03,.06,n*.88,r+.01)]}(t,n,i):r===`kiosk`?[Y(0xffd43b,t+.06,.08,n+.06,0,.04,0)]:r===`aquarium`?[...NS(CS,t,n,.6),Y(3382e3,t-.06,.44,n-.06,0,.84,0),Y(0xffe8a3,t-.04,.06,n-.04,0,.64,0),Y(ES,t,.06,n,0,1.09,0),Y(0xff922b,.16,.1,.03,-.15,.92,n/2-.02),Y(0xffd43b,.12,.08,.03,.18,.8,n/2-.02),Y(4243543,.05,.24,.03,.28,.78,n/2-.02)]:null}(e,n,r);if(i)return i.map(({color:e,size:t,centre:n})=>Z(e,...t,...n));switch(e.kind){case`workbench`:return eC(n,r);case`chest`:return tC(n,r);case`weaponRack`:return aC(n,r,e.colliderHeight,t);case`bed`:return oC(n,r);case`spikeTrap`:return sC(n,r);case`lamp`:return lC(e.colliderHeight);case`flag`:return uC(e.colliderHeight);default:return[]}}(e,n),i=[0];for(let e of r)i.push((i[i.length-1]??0)+dC(e.geometry));let a=d4(r.map(e=>e.geometry)),o=new ja(a,t);o.receiveShadow=!0;let s=new er;return s.position.set((e.bounds.minX+e.bounds.maxX)/2,0,(e.bounds.minZ+e.bounds.maxZ)/2),s.rotation.y=Math.atan2(e.front.x,e.front.z),s.visible=!1,s.add(o),{root:s,partCount:r.length,setProgress(e,t){let n=function(e,t,n){return t<=0||e<=0?0:t>=n?e:Math.min(e-1,Math.max(1,Math.round(e*t/n)))}(r.length,e,t);a.setDrawRange(0,i[n]??0),s.visible=n>0},setBounce(e){o.scale.set(1+e*.04,1+e*.07,1+e*.04)},setWear(e){o.scale.y=.45+.55*Math.min(1,Math.max(0,e))},setSway(e){o.rotation.y=e}}}var pC=.07,mC=.3,hC=.2,gC=.05,_C=.06,vC=1.4,yC=.7,bC=.3;function xC(e){let t=Math.max(1,Math.floor((e+hC)/.5)),n=t*mC+(t-1)*hC;return Array.from({length:t},(e,t)=>-n/2+mC/2+t*.5)}function SC(e){return e.kind===`entranceCurtain`?DS:e.kind===`picture`?vC:e.colliderHeight>0?Math.min(e.colliderHeight,vC):bC}var CC=128,wC=1,TC=.03,EC=.08,DC=.16,OC=6,kC=5.1,AC=.05,jC=.3;function MC(e){return{x:(e.minX+e.maxX)/2,z:e.minZ+jC}}function NC(e,t,n,r,i){let a=0,o=1/0;if(Math.abs(r)<1e-9){if(t<e.minX||t>e.maxX)return 1/0}else{let n=(e.minX-t)/r,i=(e.maxX-t)/r;a=Math.max(a,Math.min(n,i)),o=Math.min(o,Math.max(n,i))}if(Math.abs(i)<1e-9){if(n<e.minZ||n>e.maxZ)return 1/0}else{let t=(e.minZ-n)/i,r=(e.maxZ-n)/i;a=Math.max(a,Math.min(t,r)),o=Math.min(o,Math.max(t,r))}return a<=o?a:1/0}function PC(e,t,n){return e.findIndex(e=>kh(t,n,e))}var FC=.9,IC=.45;function LC(e,t,n){return Math.max(t,Math.min(n,e))}function RC(e){let t=Math.ceil(e/2);return e%2==1?t:-t}function zC(e,t,n,r,i){let a=n-e.minZ<=e.maxX-t,o=IC,s=a?e.minX+o:e.minZ,c=a?e.maxX:e.maxZ-o,l=LC(a?t:n,s,c),u=2*Math.ceil((c-s)/FC)+1,d=r,f=l,p=0;for(let e=0;;e+=1)if(e>=u&&(e=0,p+=1),!((f=l+RC(e)*FC)<s||f>c)){if(d===0)break;--d}let m=o+p*FC;i.x=a?f:e.maxX+m,i.z=a?e.minZ-m:f}function ew(e,t,n){let r=t-LC(t,e.minX,e.maxX),i=n-LC(n,e.minZ,e.maxZ);return Math.hypot(r,i)<=4}function tw(e){return e===1?`Noch 1 Sofa, dann bist du sicher!`:`Noch ${e} Sofas, dann bist du sicher!`}var nw=`Deine Basis ist sicher! Hier kommt kein Zombie rein.`,rw=`🛋️ Deine Basis ist sicher`,iw=new ho(1,1,1),aw=1,ow=2,sw=.55,cw=cm-sw,lw=aw/2,uw=1.6,dw=1.1,fw=1.4,pw=1.9,mw=.58,hw=.08,gw=.35,_w=cm+mw/2,vw=512,yw=.3,bw=[`❤️`,`🗡️`,`👟`,`🪵`,`⚡`,`🔫`],xw=3,Sw={cabinet:8077298,plinth:2962486,header:0xffd43b,trim:2148759,screenFrame:1780298,coinSlot:0xffe066,tray:2962486,blade:0xff922b};function Cw(e,t,n,r,i,a,o){return U(iw,e,new un().makeScale(t,n,r).setPosition(i,a,o))}function ww(e,t,n,r,i,a,o,s){let c=new bo(e,t),l=c.getAttribute(`uv`);for(let e=0;e<l.count;e+=1)l.setY(e,n+l.getY(e)*(r-n));return c.applyMatrix4(new un().makeRotationY(i).setPosition(a,o,s)),c}function Tw(){let e=document.createElement(`canvas`);e.width=vw,e.height=vw;let t=e.getContext(`2d`);if(t){let e=vw*yw;t.fillStyle=`#12b886`,t.fillRect(0,0,vw,e),t.textAlign=`center`,t.textBaseline=`middle`,t.font=`900 ${Math.round(e*.52)}px "Arial Black", Arial, sans-serif`,t.fillStyle=`#ffffff`,t.fillText(`UPGRADES`,vw*.42,e*.54,vw*.76),t.font=`${Math.round(e*.56)}px sans-serif`,t.fillText(`🪙`,vw*.9,e*.54),t.fillStyle=`#16213e`,t.fillRect(0,e,vw,358.4);let n=Math.ceil(bw.length/xw),r=vw/xw,i=358.4/n;t.font=`${Math.round(i*.5)}px sans-serif`,bw.forEach((n,a)=>{let o=a%xw*r,s=e+Math.floor(a/xw)*i;t.fillStyle=a%2==0?`#3b5bdb`:`#7048e8`,t.fillRect(o+10,s+10,150.66666666666666,i-20),t.fillStyle=`#ffffff`,t.fillText(n,o+r/2,s+i*.54)})}let n=new uo(e);return n.colorSpace=Le,n.anisotropy=4,n}function Ew(e){let t=new er,n=new ja(function(){let e=cw+sw/2;return d4([Cw(Sw.plinth,1.04,.16,2.04,0,.08,0),Cw(Sw.cabinet,aw,cw-.16,ow,0,.16+(cw-.16)/2,0),Cw(Sw.header,1.06,sw,2.06,0,e,0),Cw(Sw.trim,.1,cw-.16,.1,lw,.16+(cw-.16)/2,ow/2-.03),Cw(Sw.trim,.1,cw-.16,.1,lw,.16+(cw-.16)/2,-.97),Cw(Sw.screenFrame,.04,1.2400000000000002,1.7400000000000002,lw,fw,0),Cw(Sw.coinSlot,.06,.26,.1,.51,.62,.6),Cw(Sw.tray,.16,.07,.7,.55,.4,-.2),Cw(Sw.trim,.06,.06,.9,.51,.62,-.2),Cw(Sw.blade,2,.6799999999999999,hw,gw,_w,0)])}(),new No({vertexColors:!0}));n.castShadow=!0,n.receiveShadow=!0;let r=new pa({map:e});return t.add(n,new ja(function(){let e=cw+sw/2;return d4([ww(1.9,.47000000000000003,.7,1,Math.PI/2,.542,e,0),ww(uw,dw,0,.7,Math.PI/2,.532,fw,0),ww(pw,mw,.7,1,0,gw,_w,.052000000000000005),ww(pw,mw,.7,1,Math.PI,gw,_w,-.052000000000000005)])}(),r)),{root:t,setGlow(e){r.color.setScalar(e)}}}var Dw=[`fish`,`ball`,`rocket`,`tip`],Ow=[`Hau Holzkisten kaputt – darin sind Bretter!`,`Zombies fallen auf Stachelfallen herein.`,`Vom Sofa aus triffst du Zombies über die Lehne.`,`Im Kühlschrank wartet jeden Morgen ein Snack.`,`Am Sofa wirst du langsam wieder gesund.`,`Der Roboter kommt in Nacht 3. Bau vorher Sofas!`,`In Lagerkisten sind deine Sachen gut aufgehoben.`];function kw(e){return Ow[Math.max(0,Math.floor(e)-1)%Ow.length]??``}var Aw=192,jw=108,Mw=21,Nw=17;function Pw(e,t){e.fillStyle=t,e.fillRect(0,0,Aw,jw)}function Fw(e,t,n,r,i){e.fillStyle=t,e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill()}var Iw=[`KeyE`,`Escape`],Lw=.05,Rw=.6,zw=.25,eT=.55,tT=.15,nT=3.5,rT=6937468,iT=.5,aT=.06,oT=2.2,sT=.15,cT=0xffc078,lT=15,uT=10,dT=4,fT=8,pT=.22,mT=1.7,hT=1.5,gT=5,_T=-1,vT=.06,yT=6,bT=14,xT=1.2,ST={minX:1/0,maxX:1/0,minZ:1/0,maxZ:1/0},CT=[`spikeTrap`,`carpet`],wT=[`chest`,`weaponRack`,`bed`,`spikeTrap`,`tv`,`fridge`,`kiosk`],TT=uf+.05,ET=new ho(1,1,1);function DT(e){return new No({color:e,emissive:e,emissiveIntensity:.18})}var OT={lightPlank:DT(0xd9a066),darkPlank:DT(0xb87c45),post:DT(9263659),nail:new No({color:4545124})},kT=3,AT=.12,jT=.17,MT=.045,NT=1.8,PT=[.28,.62,.98];function FT(e){let{minX:t,maxX:n,minZ:r,maxZ:i}=e.bounds;return e.spansX?n-t:i-r}var IT=.2,LT=.07,RT=.3,zT=.2,eE=.07,tE=.35,nE=.45,rE=.25,iE=.09,aE=9,oE=.22,sE=.55,cE=.15,lE=3.5,uE=3,dE=.05,fE=.1,pE=.02,mE=.03,hE=.1,gE=[0xd9a066,0xb87c45,9263659,0xe6b980],_E={panel:0xd9a066,beam:0x9c6b3c,slat:0xb87c45},vE=new ho(1,1,1),yE=new ho(.34,.04,.09);function bE(e,t,n,r,i,a,o){return U(vE,e,new un().makeScale(t,n,r).setPosition(i,a,o))}function xE(e,t){let n=ng/2-pE+mE/2,r=(ng-fE)*Math.SQRT2-fE,i=e!==0,a=i?new B(mE,hE,r):new B(r,hE,mE),o=i?new un().makeRotationX(Math.PI/4):new un().makeRotationZ(Math.PI/4),s=new un().makeTranslation(e*n,rg/2,t*n).multiply(o).multiply(new un().makeScale(a.x,a.y,a.z));return U(vE,_E.slat,s)}var SE=.35,CE=.25,wE=.12,TE=9,EE=.35,DE=8,OE=3,kE=.9,AE=12,jE=3.2,ME=.04,NE=.08,PE=.05,FE=5,IE=6.5,LE=3.5,RE=3;function zE(e){let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)}function eD(){return{phase:`day`,dayNumber:1,secondsIntoPhase:0,daylightWhenPhaseStarted:1}}function tD(e){return e.phase===`day`?Math.max(0,30-e.secondsIntoPhase):0}function nD(e){if(e.phase===`night`){let t=1-zE((RE+e.secondsIntoPhase)/6);return Math.min(e.daylightWhenPhaseStarted,t)}let t=zE(e.secondsIntoPhase/4),n=e.daylightWhenPhaseStarted+(1-e.daylightWhenPhaseStarted)*t,r=1-zE((RE-tD(e))/6);return Math.min(n,r)}function rD(e,t,n){e.daylightWhenPhaseStarted=nD(e),e.phase=t,e.dayNumber=n,e.secondsIntoPhase=0}var iD=1.2,aD=.35,oD=2,sD=.5,cD=.25,lD=.15,uD=1.2,dD=.3,fD=Math.max(aD,sD,lD,dD),pD=`landscape`;function mD(){}function hD(){let e=screen.orientation;if(typeof e!=`object`||!e||!(`lock`in e))return null;let{lock:t}=e;return typeof t==`function`?n=>Promise.resolve(t.call(e,n)).then(mD):null}async function gD(){await hD()?.(pD)}async function _D(){let e=document.documentElement;!document.fullscreenElement&&typeof e.requestFullscreen==`function`&&await e.requestFullscreen({navigationUI:`hide`}),await gD()}function vD(){try{_D().catch(mD)}catch{}}function yD(e){e.phase=`playing`,e.overlay=`none`,e.input.touchMode&&vD(),e.input.requestPointerLock()}function Q(e,t,n,r=``){let i=document.createElement(t);return i.className=n,r&&(i.textContent=r),e.appendChild(i),i}function bD(e){let t=!1,n;return r=>{t&&Object.is(n,r)||(t=!0,n=r,e(r))}}function xD(e){return bD(t=>{e.textContent=String(t)})}function SD(e){return bD(t=>{e.classList.toggle(`zs-hidden`,!t)})}function CD(e,t){return bD(n=>{e.classList.toggle(t,n)})}var wD=2.15,TD=`🆘 `,ED=` – Verbindung weg …`;function DD(e,t,n=!1){let r=t?`${TD}${e}`:e;return n?`${r}${ED}`:r}function OD(e,t,n){let r=n?(1-e)/2:(e+1)/2;return Math.round(r*t)}function kD(e){return`#${(e&0xffffff).toString(16).padStart(6,`0`)}`}var AD=.18,jD=.85,MD=.3,ND=2.5,PD=1.6,FD=1.5,ID=`E – `,LD=[[`drück E`,`tipp auf „Bauen“`],[`Halte E bei ihm`,`Halte „Aufhelfen“ bei ihm`],[`pro Klick`,`pro Tipp`],[`Mit E `,`Mit dem Knopf `],[`mit E `,`mit dem Knopf `]];function RD(e,t,n,r={right:0,forward:0,running:!1}){let i=Math.hypot(e,t),a=n>0?Math.min(1,i/n):0;if(a<.18||i===0)return r.right=0,r.forward=0,r.running=!1,r;let o=MD+.7*Math.min(1,(a-AD)/.6699999999999999);return r.right=e/i*o,r.forward=-t/i*o,r.running=a>=jD,r}function zD(e,t,n){return t>n?e/t*n:e}function eO(e){let t=e.startsWith(ID)?e.slice(4):e;for(let[e,n]of LD)t=t.replace(e,n);return t}var tO=`KeyE`,nO=`KeyQ`,rO=`KeyX`,iO=null;function aO(e,t){e.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),t()},{passive:!1})}function oO(e,t){let n=iO,r=0,i=0;e.addEventListener(`click`,t),e.addEventListener(`touchstart`,e=>{let t=e.changedTouches[0];t&&(n=t.identifier,r=t.clientX,i=t.clientY)},{passive:!0}),e.addEventListener(`touchend`,a=>{let o=sO(a.changedTouches,n);o&&(n=iO,a.cancelable&&!e.matches(`:disabled`)&&function(e,t){return Math.hypot(e,t)<=12}(o.clientX-r,o.clientY-i)&&(a.preventDefault(),t()))},{passive:!1}),e.addEventListener(`touchcancel`,()=>{n=iO})}function sO(e,t){for(let n=0;n<e.length;n++){let r=e[n];if(r&&r.identifier===t)return r}return null}var cO=`🤖`,lO=`🤝`,uO=16384,dO=new WeakMap;function fO(e){let t=dO.get(e);if(t)return t;let n=function(e){let t=[];function n(n){e.botCount=n,xf(n),e.audio.play(`menuClick`);for(let e of t)e.show(n)}return{add(r){let i=function(e,t){let n=Q(e,`div`,`zs-bot-picker`);Q(n,`span`,`zs-bot-picker-label`,gf);let r=Q(n,`div`,`zs-bot-choices`),i=mf.map(e=>{let n=Q(r,`button`,`zs-bot-choice`,e===0?`0`:`${e} ${cO}`);return n.type=`button`,oO(n,()=>{n.blur(),t(e)}),CD(n,`zs-bot-choice-chosen`)});return{show(e){mf.forEach((t,n)=>i[n]?.(t===e))}}}(r,n);i.show(e.botCount),t.push(i)}}}(e);return dO.set(e,n),n}function pO(e){let t=Q(e,`div`,`zs-name-tag zs-hidden`),n=Q(t,`div`,`zs-name-tag-name`),r=Q(t,`div`,`zs-name-tag-status zs-hidden`),i=SD(r),a=Q(Q(t,`div`,`zs-name-tag-track`),`div`,`zs-name-tag-fill`),o=xD(n),s=CD(t,`zs-name-tag-downed`),c=null,l=!1,u=!1;return{setVisible:SD(t),describe(e,n){let r=e.connectionLost===!0;(e!==c||n!==l||r!==u)&&(c=e,l=n,u=r,o(DD(Tf(e.nameIndex),n,r)),s(n),t.style.setProperty(`--zs-name-tag-colour`,kD(_5(e.colourIndex))))},showStatus:bD(e=>{r.textContent=e,i(e!==``)}),setHealthPercent:bD(e=>{a.style.transform=`scaleX(${e/100})`}),placeAt:bD(e=>{let n=Math.floor(e/uO),r=e%uO;t.style.transform=`translate(calc(${n}px - 50%), calc(${r}px - 100%))`})}}var mO=2.9,hO=1.5,gO=2.3,_O=.6,vO=.7,yO=.5,bO=.9,xO=.2,SO=1.8,CO=.5,wO=1.2,TO=.9,EO=1.3,DO=`Roboter`,OO=`Achtung! Ein Roboter kommt!`,kO=`Roboter besiegt!`,AO=`Roboter besiegt! Er hat einen Stromstein verloren!`,jO=[{health:900,boltDamage:14,punchDamage:20},{health:1300,boltDamage:18,punchDamage:26},{health:1800,boltDamage:22,punchDamage:32}];function MO(e){let t=Math.floor(e);return t>=3&&t<=5}function NO(e,t,n){return t?!0:e!==null&&MO(e)&&!n}function PO(e){return Math.min(5,Math.max(3,Math.floor(e)))}function FO(e){let t=PO(e);return{...jO[t-3]??{health:900,boltDamage:14,punchDamage:20},barricadeDamage:A5(t)*2}}var IO=sp.map(e=>({x:e,z:ap-mO})),LO=-1,RO=1.7000000000000002,zO=1.1;function ek(e,t){return Math.max(0,e-Math.max(0,t))}function tk(e,t,n,r,i,a){let o=i;for(let i of a){let a=0,s=o;if(Math.abs(n)<1e-9){if(e<i.minX||e>i.maxX)continue}else{let t=(i.minX-e)/n,r=(i.maxX-e)/n;a=Math.max(a,Math.min(t,r)),s=Math.min(s,Math.max(t,r))}if(Math.abs(r)<1e-9){if(t<i.minZ||t>i.maxZ)continue}else{let e=(i.minZ-t)/r,n=(i.maxZ-t)/r;a=Math.max(a,Math.min(e,n)),s=Math.min(s,Math.max(e,n))}a<=s&&(o=a)}return o}function nk(e){return 14*Math.max(0,e)}function rk(e,t){e.x+=e.directionX*t,e.y+=e.directionY*t,e.z+=e.directionZ*t,e.travelled+=t}var ik=`Kaufen`,ak=`Klick auf eine Karte oder drück die Zahl darauf.`,ok=`Tipp auf eine Karte, um sie zu kaufen.`,sk=`Tab oder ← → wechselt die Seite`,ck=450,lk=.5,uk=20,dk=`Tipp auf einen Gegenstand – er wandert auf die andere Seite.`,fk=`Klick auf einen Gegenstand – er wandert auf die andere Seite. Die Tasten 1–6 gehen auch.`;function pk(e,t,n){let r=Q(e,`button`,`zs-storage-slot`);r.type=`button`,t&&Q(r,`span`,`zs-storage-key zs-keyboard-only`,t);let i=xD(Q(r,`span`,`zs-storage-icon`)),a=xD(Q(r,`span`,`zs-storage-name`)),o=xD(Q(r,`span`,`zs-storage-count`)),s=CD(r,`zs-storage-slot-filled`),c=bD(e=>{r.disabled=e});return oO(r,()=>{r.blur(),n()}),{render(e){s(e!==null),c(e===null),i(e?n1[e.id].icon:``),a(e?n1[e.id].name:``),o(e&&y1(e)?`×${e.count}`:``)},setVisible:SD(r)}}var mk=[];function hk(){location.reload()}function gk(e,t){setTimeout(e,t)}function _k(e){mk.push(e)}function vk(e=hk,t=gk){let n=`atOnce`;for(let e of mk)try{e()===`afterLastWords`&&(n=`afterLastWords`)}catch{}n===`atOnce`?e():t(e,150)}var yk=2.5,bk=`Zombie-Nest!`,xk=`Hier bekommst du doppelten Schaden!`,Sk=`Raus hier! Das ist das Zombie-Nest!`;function Ck(e){return e?2:1}var wk=4.3,Tk=.55,Ek=.75,Dk=.5,Ok=.35;function kk(e){return e===`runner`?Ok:Dk}var Ak=`modulepreload`,jk={},Mk={},Nk=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Pk=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return Nk(jk,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Mk[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:Ak,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Mk[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Mk[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Fk=3,Ik=`Die Türen sind zu! Such dir schnell ein Schwert!`,Lk=6,Rk=`🌐\xA0Online spielen`,zk=`Online geht gerade nicht. Du kannst mit Bots spielen!`,eA=1.6,tA=`KeyM`,nA=1.5,rA=450,iA=320,aA=`🤖`,oA=4,sA=`▲`,cA=2,lA=`✊`,uA=`×2`,dA=[[`W A S D`,`laufen`],[`Maus`,`umsehen (oder Pfeiltasten)`],[`Linksklick`,`schlagen / werfen / benutzen (auch F)`],[`E`,`nehmen / benutzen / bauen`],[`1–6 / Mausrad`,`Gegenstand wechseln`],[`Q`,`Gegenstand ablegen`],[`X`,`Waffe in die linke Hand`],[`Shift`,`rennen`],[`M`,`Ton an/aus`]],fA=[[`👈 Linker Daumen`,`laufen – weit schieben heißt rennen`],[`👉 Rechter Daumen`,`wischen zum Umsehen`],[`Großer Knopf`,`schlagen / werfen / benutzen`],[`Kleine Knöpfe`,`nehmen, bauen, ablegen, linke Hand`],[`Taschen unten`,`antippen zum Wechseln`]],pA=`(orientation: portrait)`,mA=`Dreh dein Handy quer 📱↻`,hA=`Dreh dein Tablet quer 📱↻`,gA=`oder tipp hier`;function _A(e,t){return t<=0?0:Math.round(Math.min(Math.max(e/t,0),1)*100)}function vA(e){return bD(t=>{e.style.transform=`scaleX(${t/100})`})}function yA(e,t,n){let r=Q(e,`div`,`zs-bar ${t}`);Q(r,`span`,`zs-bar-icon`,n);let i=Q(r,`div`,`zs-bar-track`),a=Q(i,`div`,`zs-bar-fill`),o=Q(i,`span`,`zs-bar-number`);return{setVisible:SD(r),setPercent:vA(a),setNumber:xD(o)}}function bA(e,t,n){let r=Q(e,`div`,`zs-slot`);aO(r,n),Q(r,`span`,`zs-slot-number`,String(t));let i=Q(r,`span`,`zs-slot-icon`),a=Q(r,`span`,`zs-slot-count`),o=Q(r,`span`,`zs-slot-hand`);return{setLeftHand:CD(r,`zs-slot-left`),setHandBadge:xD(o),setIcon:xD(i),setCount:xD(a),setActive:CD(r,`zs-slot-active`),setFilled:CD(r,`zs-slot-filled`)}}function xA(e,t,n){let r=Q(e,`div`,`zs-hand ${t}`);return Q(r,`span`,`zs-hand-badge`,n),{setIcon:xD(Q(r,`span`,`zs-hand-icon`)),setHolding:CD(r,`zs-hand-holding`)}}function SA(e){let t=0,n=CD(e,`zs-visible`);return{get secondsLeft(){return Math.max(0,t)},show(r,i){e.textContent=r,t=i,n(!0)},hide(){t=0,n(!1)},update(e){t<=0||(t-=e)<=0&&n(!1)}}}function CA(e){return{setNights:xD(Q(e,`p`,`zs-stat`)),setCoins:xD(Q(e,`p`,`zs-stat`))}}function wA(e,t){t?.add(e);let n=Q(e,`button`,`zs-button`,`Nochmal spielen`);n.type=`button`,oO(n,()=>vk())}function TA(e){return typeof window.matchMedia==`function`&&window.matchMedia(e).matches}var EA=`BCDFGHJKLMNPQRSTVWXZ`;function DA(e){let t=``;for(let n=0;n<5;n+=1){let n=Math.min(19,Math.max(0,Math.floor(e()*20)));t+=EA.charAt(n)}return t}function OA(e){let t=``;for(let n of e.toUpperCase()){if(t.length>=5)break;`BCDFGHJKLMNPQRSTVWXZ`.includes(n)&&(t+=n)}return t}function kA(e){return typeof e==`string`&&e.length===5&&OA(e)===e}var AA=/[^\p{L}]+/u;function jA(e){let t=e.toUpperCase().split(AA);for(let e=t.length-1;e>=0;--e){let n=t[e];if(kA(n))return n}for(let e of t)for(let t of e)if(!`BCDFGHJKLMNPQRSTVWXZ`.includes(t))return``;return OA(t.join(``))}function MA(e,t){return`slz-v${e}-code-${t}`}var NA=`slz-online-raum`,PA=`slz-online-hinweis`,FA=`gelesen`,IA=`wieder`,LA=`:`;function RA(e){let[t,n,r,...i]=(e??``).split(LA);return i.length>0||t!==`host`&&t!==`guest`||!kA(n)||r!==void 0&&r!==IA?null:{role:t,code:n,hasBeenInRoom:r===IA}}function zA(e){return(e.hasBeenInRoom?[e.role,e.code,IA]:[e.role,e.code]).join(LA)}function ej(){try{return typeof sessionStorage>`u`?null:sessionStorage}catch{return null}}function tj(e,t,n){return n?{role:e.role,code:t,hasBeenInRoom:!0}:e}function nj(e,t=ej()){try{return!t||!kA(e.code)?!1:(t.setItem(NA,zA(e)),!0)}catch{return!1}}function rj(e=ej()){try{e?.removeItem(NA)}catch{}}function ij(e=ej()){try{return e?.getItem(PA)===FA}catch{return!1}}function aj(e=ej()){try{e?.setItem(PA,FA)}catch{}}var oj={menuNotice:`Online geht gerade nicht. Tippe auf „Spielen“, um es noch einmal zu versuchen.`,mayStartPlaying:!1,mustReloadToPlay:!0,pauseNotice:``};function sj(e,t){let n=Number(e??``);return Number.isFinite(n)?Math.min(t,Math.max(0,Math.round(n))):0}var cj=new ho(1,1,1),lj=new go(.5,.5,1,12),uj=new So(.5,12,8),dj=new yo(.5),fj=new Co(.5,.11,6,16),pj=new Co(.5,.17,6,16),mj=new Co(.5,.07,6,16),hj=new go(.5,.5,1,8,1,!0),gj=3533055,_j=0xff7a1a,vj=0xffc928;function yj(e,t=.3){return new No({color:e,emissive:e,emissiveIntensity:t})}function bj(){return new No({color:0xc8fbff,emissive:gj,emissiveIntensity:.8})}function xj(e,t){return new pa({color:e,transparent:!0,opacity:t,depthWrite:!1,blending:2,side:2})}var Sj={lyingStone:bj(),placedStone:bj(),stoneBand:new pa({color:0xffe14a}),stoneHalo:xj(gj,.22),stoneBeam:xj(gj,.14),cable:yj(_j,.45),cableHalo:xj(_j,.2),cableBeam:xj(_j,.13),plug:yj(3622735),steel:yj(0xcfd8dc),key:yj(vj,.6),keyHalo:xj(vj,.28),tableTop:yj(4545124,.15),tableLeg:yj(9479342,.15),warningStripe:yj(0xffd43b,.35),socket:yj(1844779,.1),socketRim:new pa({color:gj}),chestWood:yj(0x9c5a2a,.2),chestBand:yj(vj,.35),chestInside:new pa({color:0xfff3a0}),keyhole:yj(1844779,.1),spark:new pa({color:0xfff7b0})},Cj=.75,wj=.45,Tj=.6;function Ej(e){Sj.placedStone.emissiveIntensity=Tj+e}function Dj(e,t,n,r,i={}){let a=new ja(t,n);return a.scale.set(r[0],r[1],r[2]),a.position.set(i.x??0,i.y??0,i.z??0),a.rotation.set(i.rotationX??0,i.rotationY??0,i.rotationZ??0),e.add(a),a}function Oj(e){for(let t of e)t.castShadow=!0,t.receiveShadow=!0}function kj(e,t,n){Dj(e,uj,t,[.7,.7,.7]),Dj(e,hj,n,[.16,1.5,.16],{y:.75})}function Aj(e){let t=new er;return Dj(t,dj,e,[.26,.42,.26]),Dj(t,dj,Sj.stoneBand,[.32,.1,.32],{rotationY:Math.PI/4}),t}function jj(e,t,n,r,i,a){e.beginPath(),[[.12,-.5],[-.3,.06],[-.04,.06],[-.16,.5],[.3,-.1],[.03,-.1],[.22,-.5]].forEach(([i,a],o)=>{let s=t+i*r,c=n+a*r;o===0?e.moveTo(s,c):e.lineTo(s,c)}),e.closePath(),e.fillStyle=i,e.fill(),e.lineWidth=r*.05,e.lineJoin=`round`,e.strokeStyle=a,e.stroke()}function Mj(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);i&&n(i);let a=new uo(r);return a.colorSpace=Le,a.anisotropy=4,a}var Nj=3,Pj=.5,Fj=.23;function Ij(){let e=Array.from({length:Nj},(e,t)=>(t-1)*Pj),t=[...e].reverse().map(e=>({x:Fj,z:e})),n=e.map(e=>({x:-.23,z:e}));return[...t,...n]}var Lj=.07,Rj=.2,zj=2.3,eM=.26,tM=.07,nM=.2,rM=.07,iM=new B(0,1,0),aM=.45,oM=2.2,sM=5,cM=.07,lM=.4,uM=.06,dM=2.2,fM=1.6,pM=1.5,mM=.5,hM=7,gM=.9,_M=.3,vM=3.2,yM=.05,bM=8,xM=24,SM=2.5,CM=1.9,wM=.07,TM=.9,EM=1.6,DM=.3,OM=5,kM=1.8,AM=.7,jM=.35,MM=1,NM=1,PM=.06,FM=2.2,IM=1.05,LM=10.5,RM=3.5,zM=255,eN=`Ein Zombie hat einen Stromstein fallen lassen!`,tN=`Die Zombies haben einen Stromstein verloren! Schau bei den Lagertüren nach.`,nN=[`table`,`chest`,`door`];function rN(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}var iN=4294967296,aN=0x6d2b79f5;function oN(e,t,n){return function(e,t){return Math.min(e,t)}(e.base.zombieSpeedMultiplierAt(t,n),e.wire.speedMultiplierAt(t,n))}function sN(e,t,n,r){return e.base.trapDamageAt(t,n,r)+e.wire.damageAt(t,n,r)}var cN=.5,lN=.25,uN=.6,dN=.75,fN=1.55,pN=.57,mN=1.975,hN=.24,gN=pN,_N=fN,vN=1.33,yN=8229805,bN=5004144,xN=0xb7c7d9,SN=0xe53935,CN=new sr(2068387),wN=new sr(0xd9ffff),TN=3794687,EN=[yN,bN,xN,SN],DN=.45,ON=.07,kN=.06,AN=-.45,jN=-.6,MN=-Math.PI/2,NN=.35,PN=.1,FN=(e,t,n)=>new ho(e,t,n),IN=(e,t)=>new go(e,e,t,8),LN=new So(1,10,7),RN=d4([U(FN(.26,.6,.28),bN,u4(0,-.3,0)),U(FN(.34,.15,.46),yN,u4(0,-.675,.06))]),zN=d4([U(FN(.9,.95,.55),yN,u4(0,1.225,0)),U(FN(.5,.3,.04),bN,u4(0,1.35,.285)),U(FN(.1,.1,.05),0xffe14a,u4(-.14,1.35,.3)),U(FN(.1,.1,.05),0xff5252,u4(.14,1.35,.3)),U(FN(.72,.12,.5),bN,u4(0,.78,0)),U(FN(.26,.26,.26),bN,u4(-.51,fN,0)),U(FN(.26,.26,.26),bN,u4(.51,fN,0)),U(IN(.12,.1),bN,u4(0,1.7+.025,0))]),eP=d4([U(FN(.56,.45,.5),xN),U(FN(.5,.18,.03),bN,u4(0,.04,.25)),U(FN(.08,.14,.14),bN,u4(-.3,0,0)),U(FN(.08,.14,.14),bN,u4(.3,0,0)),U(FN(.04,.1,.04),bN,u4(.14,.275,0))]),tP=d4([U(FN(.44,.11,.03),0xffe14a,u4(0,.04,.27)),U(LN,0xff5252,u4(.14,.345,0,.05))]),nP=d4([U(FN(.18,.4,.18),bN,u4(0,-.2,0)),U(FN(.3,.5,.3),yN,u4(0,-.62,0)),U(FN(.1,.3,.12),xN,u4(0,-.62,-.2)),U(IN(.07,.42),bN,u4(0,-1.06,0)),U(IN(.1,.06),xN,u4(0,-1.3,0))]),rP=new Co(.12,.035,6,10),iP=d4([-.94,-1.06,-1.18].map(e=>rP.clone().applyMatrix4(function(e){return new un().makeRotationX(Math.PI/2).setPosition(0,e,0)}(e)))),aP=d4([U(FN(.18,.55,.18),bN,u4(0,-.275,0)),U(IN(.16,.1),0xf5f5f5,u4(0,-.6,0)),U(LN,SN,new un().makeScale(.26,.3,.26).setPosition(0,-.87,0)),U(LN,SN,u4(.2,-.78,.04,.11))]),oP=d4([U(LN,0xf2ffff,u4(0,0,0,.16)),U(new go(0,.11,.9,6),TN,new un().makeRotationX(-Math.PI/2).setPosition(0,0,-.45)),U(FN(.5,.03,.03),TN,new un().makeRotationZ(.6)),U(FN(.5,.03,.03),TN,new un().makeRotationZ(-.9))]),sP=new ho(.28,.28,.28),cP=new No({vertexColors:!0,emissive:1054239}),lP=new pa({color:0xe6f6ff}),uP=new pa({vertexColors:!0}),dP=new No({color:0xffffff,emissive:1054239});function fP(e){return Math.min(1,Math.max(0,e))}function pP(){let e=new pa({vertexColors:!0}),t=new pa({color:CN}),n=[],r=(e,t,r,i,a)=>{let o=new ja(t,r);return o.position.set(i,a,0),e.add(o),n.push({mesh:o,baseMaterial:r}),o},i=new er,a=new er,o=new er,s=new er;i.add(a),a.add(o),o.add(s),s.position.y=mN;let c=r(a,RN,cP,-.24,dN),l=r(a,RN,cP,hN,dN);r(o,zN,cP,0,0),r(s,eP,cP,0,0),r(s,tP,e,0,0);let u=r(o,nP,cP,pN,fN),d=r(u,iP,t,0,0),f=r(o,aP,cP,-.57,fN),p=`none`;return{root:i,setPose(e,t,n){let r=Math.sin(e);c.rotation.x=r*DN,l.rotation.x=-r*DN,a.position.y=Math.abs(r)*ON,o.rotation.z=r*kN;let i=fP(t);u.rotation.x=AN+(MN-AN)*i;let s=fP(-n),d=fP(n);f.rotation.x=jN+1.5*s+(MN-jN)*d,f.position.z=NN*d-PN*s},setHeadTurn(e){s.rotation.y=e},setCharge(e){let n=fP(e);t.color.lerpColors(CN,wN,n);let r=1+.3500000000000001*n;d.scale.set(r,1,r)},setTint(e){if(e!==p){p=e;for(let t of n)t.mesh.material=e===`none`?t.baseMaterial:lP}}}}var mP=4,hP=1.1,gP=.5,_P=.12,vP=1.6,yP=.25,bP=.6,xP={dealsDamage:!0};function SP(e,t=xP){let n=Array.from({length:mP},()=>{let t=function(){let e=new ja(oP,uP);return e.visible=!1,e}();return e.scene.add(t),{flight:{x:0,y:0,z:0,directionX:0,directionY:0,directionZ:1,travelled:0},mesh:t,flying:!1,fizzleSecondsLeft:0,damage:0,target:e.localActor}}),r=new B,i=new B,a=new B;function o(e,t){let{flight:n,mesh:r}=e;r.position.set(n.x,n.y,n.z),a.set(n.x+n.directionX,n.y+n.directionY,n.z+n.directionZ),r.lookAt(a),r.rotateZ(Math.random()*Math.PI*2),r.scale.setScalar(t)}function s(e){e.flying=!1,e.fizzleSecondsLeft=_P}function c(n,a){let{flight:c}=n,l=n.target,u=function(e,t,n,r,i,a){let o=nk(t),s=Math.min(o,Math.max(0,n)),c=R5(e.x,e.y,e.z,e.directionX,e.directionY,e.directionZ,r,a,uf+xO,i,i+SO);return c<=s?(rk(e,c),`hitPlayer`):(rk(e,s),s<o?`hitObstacle`:e.travelled>=40?`spent`:`flying`)}(c,a,function(t,n){return r.set(t.x,t.y,t.z),i.set(t.directionX,t.directionY,t.directionZ),Math.min(e.world.distanceToObstacle(r,i,n),tk(t.x,t.z,t.directionX,t.directionZ,n,e.building.zombieObstacles))}(c,nk(a)+gP),l.position.x,l.position.y,l.position.z);if(o(n,1+(Math.random()-.5)*yP),u!==`flying`){if(s(n),u===`hitPlayer`&&l.state===`up`){l===e.localActor?e.audio.play(`robotBoltHit`):e.audio.play(`robotBoltHit`,{position:n.mesh.position});let r=e.world.isInStorageRoom(l.position.x,l.position.z);t.dealsDamage&&l.takeDamage(n.damage*Ck(r),`shock`)}else u===`hitObstacle`&&e.audio.play(`robotBoltHit`,{position:n.mesh.position,volume:bP})}}function l(e,t){e.fizzleSecondsLeft-=t,e.fizzleSecondsLeft<=0?e.mesh.visible=!1:o(e,1+vP*(1-e.fizzleSecondsLeft/_P))}return{fire(e,t,r,i,a){let s=n.find(e=>!e.mesh.visible)??n[0];if(!s)return;let{position:c}=e;(function(e,t,n,r,i,a,o){let s=i-t,c=a-n,l=o-r,u=Math.hypot(s,c,l);return u<1e-6?!1:(e.x=t,e.y=n,e.z=r,e.directionX=s/u,e.directionY=c/u,e.directionZ=l/u,e.travelled=0,!0)})(s.flight,t,r,i,c.x,c.y+hP,c.z)&&(s.target=e,s.flying=!0,s.fizzleSecondsLeft=0,s.damage=a,o(s,1),s.mesh.visible=!0)},update(e){for(let t of n)t.flying?c(t,e):t.mesh.visible&&l(t,e)},clear(){for(let e of n)e.flying&&s(e)}}}function CP(e){return e.state===`up`&&!e.invisible}function wP(){return!1}function TP(e,t,n){return Math.hypot(e.position.x-t,e.position.z-n)}function EP(e,t,n,r,i=wP){let a=null,o=1/0,s=!0;for(let r of e){if(!CP(r))continue;let e=TP(r,t,n),c=i(r.position.x,r.position.z);c&&!s||c===s&&e>=o||(a=r,o=e,s=c)}return!r||r===a||!CP(r)||!s&&i(r.position.x,r.position.z)||o<=TP(r,t,n)*.7?a:r}var DP=.2,OP=5,kP=3.2,AP=.15,jP=.12,MP=.35,NP=5,PP=4,FP=1,IP=1.1,LP=.5,RP=.001,zP=4,eF=.9,tF=.3,nF=8,rF=1.2,iF=16,aF=3.5,oF=.14,sF=.5,cF=.6,lF=`E – Upgrade-Automat öffnen`,uF=`Zombies in der Nähe! Jetzt nicht.`,dF=3,fF=[`KeyE`,`Escape`],pF=.05,mF=.86,hF=.14,gF=3,_F=6,vF=new ho(1,1,1),yF=.06,bF=Tg-wg,xF=(wg+Tg)/2,SF=9,CF=7,wF=.16,TF=16,EF=1.6,DF=9,OF=.03,kF=1.6,AF=2.2,jF=.06,MF=9,NF={opening:856348,frame:1549909,leaf:0xe6ebee,pushBar:0xd8343a},PF=.1,FF=.06,IF=.02,LF=.05,RF=.07,zF=1.2,eI=.45,tI=1.6,nI=.42,rI=.2;function iI(e,t,n,r,i,a,o){return U(vF,o,new un().makeScale(t-e,r-n,a-i).setPosition((e+t)/2,(n+r)/2,(i+a)/2))}function aI(e){let{wallX:t,inwardX:n,centreZ:r}=e,i=r-Fg,a=r+Fg,o=t+n*IF,s=t+n*FF,c=Math.min(t,s),l=Math.max(t,s),u=Ig+PF;return[iI(Math.min(t,o),Math.max(t,o),0,Ig,i,a,NF.opening),iI(c,l,0,u,i-PF,i,NF.frame),iI(c,l,0,u,a,a+PF,NF.frame),iI(c,l,Ig,u,i,a,NF.frame)]}function oI(e){let t=new un().makeRotationY(e.inwardX*Math.PI/2).setPosition(e.wallX+e.inwardX*.06999999999999999,Ig+PF+rI+nI/2,e.centreZ);return new bo(tI,nI).applyMatrix4(t)}function sI(e){let t=1-Math.min(1,Math.max(0,e));return 1-t*t*t}var cI=-1,lI=Math.SQRT2,uI=8,dI=4,fI=2,pI=1e-9,mI=[{dx:1,dz:0,cost:1},{dx:-1,dz:0,cost:1},{dx:0,dz:1,cost:1},{dx:0,dz:-1,cost:1},{dx:1,dz:1,cost:lI},{dx:1,dz:-1,cost:lI},{dx:-1,dz:1,cost:lI},{dx:-1,dz:-1,cost:lI}];function hI(e,t,n){return e<t?t:e>n?n:e}function gI(e,t,n){return n*e.columns+t}function _I(e,t){return t%e.columns}function vI(e,t){return Math.floor(t/e.columns)}function yI(e,t){return e.minX+(_I(e,t)+.5)*e.cellSize}function bI(e,t){return e.minZ+(vI(e,t)+.5)*e.cellSize}function xI(e,t,n){return t<0||n<0||t>=e.columns||n>=e.rows?!1:e.blocked[gI(e,t,n)]===0}function SI(e,t,n){return!xI(e,Math.floor((t-e.minX)/e.cellSize),Math.floor((n-e.minZ)/e.cellSize))}function CI(e,t,n){return e.nearestFreeCell[gI(e,hI(Math.floor((t-e.minX)/e.cellSize),0,e.columns-1),hI(Math.floor((n-e.minZ)/e.cellSize),0,e.rows-1))]??cI}function wI(e,t,n,r){return e>n.minX-r&&e<n.maxX+r&&t>n.minZ-r&&t<n.maxZ+r}function TI(e,t,n,r){let i=Math.max(1,Math.round((e.maxX-e.minX)/t)),a=Math.max(1,Math.round((e.maxZ-e.minZ)/t)),o=new Uint8Array(i*a);for(let s=0;s<a;s++){let a=e.minZ+(s+.5)*t;for(let c=0;c<i;c++){let l=e.minX+(c+.5)*t;n.some(e=>wI(l,a,e,r))&&(o[s*i+c]=1)}}return{minX:e.minX,minZ:e.minZ,cellSize:t,columns:i,rows:a,blocked:o,nearestFreeCell:function(e,t,n){let r=new Int32Array(e*t).fill(cI),i=new Int32Array(e*t),a=0;for(let e=0;e<n.length;e++)n[e]===0&&(r[e]=e,i[a++]=e);for(let n=0;n<a;n++){let o=i[n]??0,s=o%e,c=Math.floor(o/e);for(let n=0;n<4;n++){let l=mI[n];if(!l)continue;let u=s+l.dx,d=c+l.dz;if(u<0||d<0||u>=e||d>=t)continue;let f=d*e+u;r[f]===cI&&(r[f]=r[o]??cI,i[a++]=f)}}return r}(i,a,o)}}function EI(e){let t=e.columns*e.rows;return{targetCell:cI,distance:new Float32Array(t),next:new Int32Array(t)}}function DI(e,t,n){let r=e.cells.length;for(e.cells.push(t),e.costs.push(n);r>0;){let t=r-1>>1,i=e.costs[t]??0;if(i<=n)break;e.cells[r]=e.cells[t]??0,e.costs[r]=i,r=t}e.cells[r]=t,e.costs[r]=n}function OI(e){let t=e.cells.pop()??0,n=e.costs.pop()??0,r=e.cells.length;if(r===0)return;let i=0;for(;;){let t=i*2+1;if(t>=r)break;let a=e.costs[t+1];a!==void 0&&a<(e.costs[t]??0)&&t++;let o=e.costs[t]??0;if(o>=n)break;e.cells[i]=e.cells[t]??0,e.costs[i]=o,i=t}e.cells[i]=t,e.costs[i]=n}var kI={cells:[],costs:[]};function AI(e,t,n=EI(e)){let{distance:r,next:i}=n;if(r.fill(1/0),i.fill(cI),n.targetCell=t,t<0||e.blocked[t]!==0)return n;let a=kI;for(a.cells.length=0,a.costs.length=0,r[t]=0,DI(a,t,0);a.cells.length>0;){let t=a.cells[0]??0,n=a.costs[0]??0;if(OI(a),n>(r[t]??0))continue;let o=_I(e,t),s=vI(e,t);for(let c of mI){let l=o+c.dx,u=s+c.dz;if(!xI(e,l,u)||c.dx!==0&&c.dz!==0&&(!xI(e,l,s)||!xI(e,o,u)))continue;let d=gI(e,l,u),f=Math.fround(n+c.cost);f>=(r[d]??0)||(r[d]=f,i[d]=t,DI(a,d,f))}}return n}function jI(e,t,n,r){return t>0?(n+r-e)/t:t<0?(n-e)/t:1/0}function MI(e,t,n,r,i){let{minX:a,minZ:o,cellSize:s}=e,c=Math.floor((t-a)/s),l=Math.floor((n-o)/s),u=Math.floor((r-a)/s),d=Math.floor((i-o)/s);if(!xI(e,c,l)||!xI(e,u,d))return!1;let f=r-t,p=i-n,m=Math.sign(f),h=Math.sign(p),g=f===0?1/0:s/Math.abs(f),_=p===0?1/0:s/Math.abs(p),v=jI(t,f,a+c*s,s),y=jI(n,p,o+l*s,s),b=Math.abs(u-c)+Math.abs(d-l)+2;for(let t=0;t<b;t++){if(c===u&&l===d||Math.min(v,y)>1)return!0;if(Math.abs(v-y)<pI){if(!xI(e,c+m,l)||!xI(e,c,l+h))return!1;c+=m,l+=h,v+=g,y+=_}else v<y?(c+=m,v+=g):(l+=h,y+=_);if(!xI(e,c,l))return!1}return!0}function NI(e,t){let n=Math.hypot(e,t);return n<1e-6?{x:0,z:0}:{x:e/n,z:t/n}}function PI(){return dI}function FI(e,t=PI){let n=[],r=0;return{directionToward:function(i,a,o,s){let c=NI(o-i,s-a),l=CI(e,i,a),u=CI(e,o,s);if(l===cI||u===cI||function(e,t,n){return Math.abs(_I(e,t)-_I(e,n))<=1&&Math.abs(vI(e,t)-vI(e,n))<=1}(e,l,u))return c;let d=!SI(e,i,a),f=!SI(e,o,s),p=f?o:yI(e,u),m=f?s:bI(e,u);if(d&&MI(e,i,a,p,m))return c;let h=function(i){let a=n.find(e=>e.targetCell===i);if(a)return a;if(n.length<t()){let t=AI(e,i);return n.push(t),t}let o=n[r]??EI(e);return r=(r+1)%n.length,AI(e,i,o)}(u),g=h.next[l]??cI;if(g===cI)return c;if(d){let t=g;for(let n=1;n<uI&&(t=h.next[t]??cI)!==cI;n++)MI(e,i,a,yI(e,t),bI(e,t))&&(g=t)}let _=NI(yI(e,g)-i,bI(e,g)-a);return _.x===0&&_.z===0?c:_}}}function II(e=1){let t=!1,n=0;return{obstacleAdded(){t=!0,n=0},obstacleRemoved(){!t&&n<=0&&(n=e)},advance(e){n<=0||(n-=e)<=0&&(t=!0)},takeDue(){let e=t;return t=!1,e}}}var LI=.5,RI=.8,zI=If,eL=If*1.5,tL=If*.5,nL=150,rL=.3,iL=20,aL=3.75,oL=new sr(9425919),sL=new sr(922936),cL=new sr(0xffffff),lL=new sr(9412863),uL=new sr(0xb8ae96),dL=new sr(4146544),fL=new sr(0xfff4d6),pL=new sr(9347839),mL=1.8,hL=1.15,gL=2.6,_L=.3,vL=11,yL=9,bL=45,xL=150,SL=5.6,CL=0xfff1d0,wL=0xa6ff8f,TL=(H.minZ+ap)/2,EL=[...[21,0,-18].flatMap(e=>[-12,12].map(t=>({x:t,z:e,color:CL,brightness:1}))),{x:0,z:TL,color:wL,brightness:.7}],DL=[-18.5,-11.1,-3.7,3.7,11.1,18.5],OL=-23,kL=6.5,AL=9,jL=.3,ML=1.5,NL=[-16,0,16],PL=[{minY:3.5,maxY:4.1,color:2060246},{minY:4.1,maxY:4.3,color:0xffc220}],FL=.03,IL=7,LL=3.9,RL=5.1,zL=.05,eR=.4,tR=1024,nR=176,rR=6,iR=.8,aR=[fp[0]??.4,up],oR=[0xffffff,0xffd93b,0xff7675,7649791,5631940,0xfab1a0],$={asphalt:5922923,parkingLine:0xf4f4f4,grass:6273114,hedge:4168518,treeTrunk:9067059,treeCrown:5025616,wall:0xf3e9d2,wallTrim:0xd9534f,roof:0xfafafa,shopFloor:0xe9e4d6,storageFloor:3882313,storageWall:4869468,doorwayFrame:2237227,shelfBoard:0xf2f2f2,shelfBase:9279910,checkoutBody:4886745,checkoutBelt:2829878,checkoutRegister:0xf5c542,crate:0xb07a45,metal:0x9aa3ad,cartHandle:0xe74c3c,corral:3108816,carCabin:0xcfe8ff,wheel:2237482,signBacking:0xc0392b,doorFrame:4937059,lampGlow:0xfff6d8,pallet:0xc79a5b,priceSign:0xffe14d,powerCornerWall:2060246,powerCornerBand:0xffc220,checkoutLight:8257418},sR=new ho(1,1,1);function cR(){let e=[];function t(t,n,r,i,a,o,s){e.push({minX:t,maxX:n,minY:r,maxY:i,minZ:a,maxZ:o,color:s})}return{box:t,column(e,n,r,i){t(e.minX,e.maxX,n,r,e.minZ,e.maxZ,i)},build(t,n){let r=new no(sR,t,e.length),i=new un,a=new B,o=new B,s=new Et,c=new sr;return e.forEach((e,t)=>{a.set((e.minX+e.maxX)/2,(e.minY+e.maxY)/2,(e.minZ+e.maxZ)/2),o.set(e.maxX-e.minX,e.maxY-e.minY,e.maxZ-e.minZ),i.compose(a,s,o),r.setMatrixAt(t,i),r.setColorAt(t,c.setHex(e.color))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.frustumCulled=!1,r.castShadow=n,r.receiveShadow=n,r}}}function lR(e,t,n){return e+(t-e)*n}function uR(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=t,a.height=n;let o=a.getContext(`2d`);o&&(o.fillStyle=r,o.fillRect(0,0,t,n),o.fillStyle=i,o.font=`900 ${Math.round(n*.62)}px "Arial Black", Arial, sans-serif`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e,t/2,n*.54,t*.92));let s=new uo(a);return s.colorSpace=Le,s.anisotropy=4,s}function dR(e){return[e.maxZ-eR,e.minZ+eR]}function fR(e,t){let n=new er,r=new ja(sR,e);return r.scale.set(zI,Lf,.04),r.position.y=Lf/2,n.add(r),[{x:-zI/2+.04,y:Lf/2,width:.08,height:Lf},{x:zI/2-.04,y:Lf/2,width:.08,height:Lf},{x:0,y:.04,width:zI,height:.08},{x:0,y:Lf-.04,width:zI,height:.08},{x:0,y:1.1,width:zI,height:.08}].forEach(e=>{let r=new ja(sR,t);r.scale.set(e.width,e.height,.07),r.position.set(e.x,e.y,0),n.add(r)}),n.position.z=Rf,n}function pR(e){return new B(e.x,e.y,e.z)}var mR=[`back`,`front`,`sides`],hR={back:.7,front:0,sides:.3},gR={back:.4,front:.3,sides:.3},_R=.7,vR=1.2,yR=.9,bR={windowPane:`Klirr! Zombies klettern durch die Fenster!`,emergencyExit:`Rumms! Zombies kommen durch den Notausgang!`};function xR(e,t){let n=0;for(let r of mR)(!t||t[r])&&(n+=e[r]);return n}function SR(e,t,n,r){for(let i of e)if(Math.hypot(i.x-t,i.z-n)>=r)return!0;return!1}var CR=.75,wR=1.28,TR=1.55,ER=.15,DR=1.75,OR=-Math.PI/2,kR=1.1,AR=.12,jR=.08,MR=.15,NR=.7,PR=new ho(.2,.75,.22).translate(0,-.375,0),FR=new ho(.14,.6,.14).translate(0,-.3,0),IR=new ho(.19,.22,.19).translate(0,-.11,0),LR=new ho(.5,.6,ER*2),RR=new ho(.16,.13,.02),zR=new ho(.42,.4,.4),ez=new So(.09,8,6),tz=new So(.04,6,4),nz=new ho(.22,.06,.02),rz=new ho(.05,.05,.02),iz=new ho(.2,.055,.03),az=new pa({color:0xffb3b3}),oz=0xffffff,sz=[0xe2574c,5017570,0xf0c33c,0xb05ad6,0xf08a3c,3983040],cz=[1,-1],lz=e=>new No({color:e}),uz=sz.map(lz),dz=[4872842,8018490,5592405,3500879].map(lz),fz=new pa({vertexColors:!0});function pz(e,t,n,r,i,a,o){return{skinMaterial:new No({color:e,emissive:t}),paintedSkinMaterial:new No({vertexColors:!0,emissive:t}),headGeometry:d4([U(zR,e),U(nz,3099170,u4(0,-.11,.2))]),faceGeometries:cz.map(e=>d4([U(ez,oz,u4(-.1,.05,.2,1.3)),U(ez,oz,u4(.11,.06,.2)),U(tz,1710618,u4(-.08,.04,.30000000000000004)),U(tz,1710618,u4(.09,.08,.275)),U(rz,oz,u4(.05*e,-.095,.21000000000000002)),...n?[-1,1].map(e=>U(iz,3805704,new un().makeRotationZ(e*.5).setPosition(e*.105,.17,.30000000000000004))):[]])),armGeometries:sz.map(t=>d4([U(FR,e),U(IR,t,u4(0,.01,0))])),upperBodyWidthScale:r,legOffsetX:i,forwardLeanRadians:a,legSwingAngle:o}}var mz={walker:pz(7327563,1920274,!1,1,.13,0,.6),runner:pz(0xff6a3d,6036490,!0,.74,.1,.42,.95)},hz=cz.map(e=>d4([RR.clone().translate(.1*e,.95,ER),RR.clone().translate(-.12*e,1.17,ER)])),gz={hit:az};function _z(e,t,n){return e[t%e.length]??n}function vz(e,t=`walker`){let n=mz[t],{skinMaterial:r,paintedSkinMaterial:i}=n,a=_z(uz,e,r),o=_z(dz,e,r),s=[],c=(e,t,n,r,i,a)=>{let o=new ja(t,n);return o.position.set(r,i,a),e.add(o),s.push({mesh:o,baseMaterial:n}),o},l=new er,u=new er,d=new er,f=new er,p=new er;l.add(u),u.add(d),d.position.y=CR,d.rotation.x=n.forwardLeanRadians,d.add(f),f.position.y=-.75,f.scale.x=n.upperBodyWidthScale,f.add(p),p.position.y=TR;let m=c(u,PR,o,-n.legOffsetX,CR,0),h=c(u,PR,o,n.legOffsetX,CR,0);c(f,LR,a,0,1.05,0),c(f,_z(hz,e,RR),r,0,0,0);let g=_z(n.armGeometries,e,FR),_=c(f,g,i,-.33,wR,0),v=c(f,g,i,.33,wR,0);c(p,n.headGeometry,i,0,0,0),c(p,_z(n.faceGeometries,e,ez),fz,0,0,0);let y=`none`;return{root:l,setWalkPose(e,t){let r=Math.sin(e);m.rotation.x=r*n.legSwingAngle,h.rotation.x=-r*n.legSwingAngle,f.rotation.z=r*jR,p.rotation.z=Math.sin(e*.5)*MR;let i=OR-t*kR;_.rotation.x=i+r*AR,v.rotation.x=i-r*AR},setTint(e){if(e!==y){y=e;for(let t of s)t.mesh.material=e===`none`?t.baseMaterial:gz[e]}},setCollapse(e){let t=Math.min(1,Math.max(0,e)),n=Math.min(1,t*2);u.rotation.x=-Math.PI/2*n*n,u.position.y=-.25*t,u.scale.setScalar(1-NR*t*t)},setGrowth(e){u.rotation.x=0,u.position.y=0,u.scale.setScalar(Math.min(1,Math.max(.001,e)))}}}var yz=1.3,bz=1.6,xz=.5,Sz=1,Cz=.2,wz=8,Tz=4.5,Ez=3,Dz=ff*2,Oz=6,kz=.5,Az=1.8,jz=.15,Mz=.12,Nz=.6,Pz=.5,Fz=8,Iz=9,Lz=.4,Rz=.015,zz={walker:`zombieGroan`,runner:`runnerSqueal`},eB={windowPane:`windowSmash`,emergencyExit:`emergencyDoorBang`},tB=65534;function nB(e){return e.active&&e.state!==`dying`}function rB(e){let t=document.getElementById(e);if(!t)throw Error(`Element #${e} fehlt in index.html`);return t}var iB=rB(`game`),aB=new lf({canvas:iB,antialias:!0});aB.shadowMap.enabled=!0;var oB=new t,sB=new ks(75,1,.05,320);oB.add(sB);var cB=function(e){let t=new Set,n=new Set,r=new Set,i=!1,a=!1,o=0,s=0,c=0,l=0,u=0,d=!1,f=function(e,t){return e&&!t}(TA(`(any-pointer: coarse)`),TA(`(any-pointer: fine)`)),p=function(){let e=0,t=-1/0,n=-1/0;return(r,i)=>{let a=i-t>200;if(a&&(e=0),t=i,(e+=r)===0)return 0;let o=Math.abs(e)>=200&&i-n>=160;if(!a&&!o)return 0;let s=Math.sign(e);return e=0,n=i,s}}(),m=[],h=()=>document.pointerLockElement===e,g;function _(){let e=g;g=void 0,e?.()}function v(){l=0,u=0,d=!1,i=!1,r.clear()}function y(){t.clear(),v()}function b(e){e!==f&&(f=e,v(),f&&h()&&document.exitPointerLock())}function x(e,t){b(function(e,t,n,r){return t===`touch`?n===`down`||e:t===`mouse`?n===`move`&&r<=0&&e:e}(f,e.pointerType,t,Math.abs(e.movementX)+Math.abs(e.movementY)))}window.addEventListener(`touchstart`,()=>b(!0),{capture:!0,passive:!0}),window.addEventListener(`pointerdown`,e=>x(e,`down`),{capture:!0,passive:!0}),window.addEventListener(`pointermove`,e=>x(e,`move`),{capture:!0,passive:!0});let S={moveStick(e,t,n){l=e,u=t,d=n},addLook(e,t){s+=e,c+=t},holdAttack(e){e&&!i&&(a=!0),i=e},pressKey(e){n.add(e)},holdKey(e,t){t?r.add(e):r.delete(e)},releaseAll:v};function C(t){f||h()||(g=t,Promise.resolve(e.requestPointerLock()).catch(_))}return document.addEventListener(`pointerlockerror`,_),document.addEventListener(`pointerlockchange`,()=>{h()&&(g=void 0)}),window.addEventListener(`keydown`,e=>{if(b(!1),(e.code===`Tab`||e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),!e.repeat){let t=!1;for(let n of m)t=n(e.code)||t;t||n.add(e.code)}t.add(e.code)}),window.addEventListener(`keyup`,e=>t.delete(e.code)),window.addEventListener(`blur`,y),window.addEventListener(`pagehide`,y),document.addEventListener(`visibilitychange`,()=>{document.hidden&&y()}),e.addEventListener(`mousedown`,e=>{e.button===0&&(h()?(i=!0,a=!0):C())}),window.addEventListener(`mouseup`,e=>{e.button===0&&(i=!1)}),window.addEventListener(`mousemove`,e=>{h()&&(s+=e.movementX,c+=e.movementY)}),window.addEventListener(`wheel`,e=>{e.ctrlKey||(o+=p(function(e,t){return t===1?e*33:t===2?e*800:e}(e.deltaY,e.deltaMode),e.timeStamp))},{passive:!0}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`contextmenu`,e=>{f&&e.preventDefault()}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),{get pointerLocked(){return h()},get touchMode(){return f},get aiming(){return f||h()},get stickRight(){return l},get stickForward(){return u},get stickRunning(){return d},virtual:S,get mouseDown(){return i},get mousePressedThisFrame(){return a},get wheelStepsThisFrame(){return o},isDown:e=>t.has(e)||r.has(e),pressedThisFrame:e=>n.has(e),consumeMouseDelta(){let e={dx:s,dy:c};return s=0,c=0,e},requestPointerLock:C,releasePointerLock(){h()&&document.exitPointerLock()},onKeyPressed(e){m.push(e)},endFrame(){n.clear(),a=!1,o=0}}}(iB),lB=null;function uB(){cB.touchMode!==lB&&(lB=cB.touchMode,aB.setPixelRatio(function(e,t,n){return t?Math.min(e,n<500?FD:2):Math.min(e,2)}(window.devicePixelRatio,cB.touchMode,Math.min(window.screen.width,window.screen.height))))}function dB(){aB.setSize(window.innerWidth,window.innerHeight,!1),sB.aspect=window.innerWidth/window.innerHeight,sB.updateProjectionMatrix()}uB(),window.addEventListener(`resize`,dB),dB();var fB=`Online geht gerade nicht. Du kannst mit Bots spielen!`,pB=6,mB=typeof BroadcastChannel==`function`?function(e){let t=new URLSearchParams(e);if(t.get(`online`)!==`1`)return null;let n=t.get(`host`)===`1`;return!n&&t.get(`join`)!==`1`?null:{role:n?`host`:`guest`,roomName:function(e){let t=(e??``).toLowerCase().replace(/[^a-z0-9-]/g,``).slice(0,24);return t===``?`spiel`:t}(t.get(`room`)),lagMilliseconds:sj(t.get(`lag`),2e3),lossPercent:sj(t.get(`loss`),90)}}(window.location.search):null,hB=mB?null:function(e=ej()){try{let t=RA(e?.getItem(NA));return e?.removeItem(NA),t}catch{return null}}();function gB(e,t){let n=e&&t&&hB?t.openRoom(hB):null,r=e&&!n?mB:null,i=e&&n?{online:e,role:n.role,roomName:n.roomName,transport:n.transport}:e&&r?{online:e,role:r.role,roomName:r.roomName,transport:e.openTransportBetweenTabs(r)}:null,a=i?.role===`guest`,o=i&&a?i.online.createGuestAuthority():null,s={scene:oB,camera:sB,canvas:iB,hudRoot:rB(`hud`),input:cB,events:function(){let e={};return{on(t,n){(e[t]??=[]).push(n)},emit(t,n){e[t]?.forEach(e=>e(n))}}}(),random:function(e){let t=e>>>0;return()=>{t=t+aN>>>0;let e=Math.imul(t^t>>>15,t|1);return(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/iN}}(function(e){return Math.floor(e*iN)>>>0}(Math.random())),phase:`menu`,overlay:`none`,role:i?.role??`solo`,online:null,botCount:a?0:bf(),authority:o??function(){let e=new Set,t={pickUpFloorItem:O9,dropItem:O9,layGift:O9,build:O9,repair:O9,placeWire:O9,takeWire:O9,hitCrate:O9,buildFurniture:O9,storageMove:O9,questInteract:O9,buyCard:O9,throwDynamite:O9,reviveHold:O9,useFurniture:O9};return{commands:{pickUpFloorItem:(e,n)=>t.pickUpFloorItem(e,n),questInteract:(e,n)=>t.questInteract(e,n),reviveHold:(e,n,r)=>t.reviveHold(e,n,r),dropItem:(e,n,r,i,a)=>t.dropItem(e,n,r,i,a),layGift:(e,n,r,i)=>j9(e)&&t.layGift(e,n,r,i),build:(e,n)=>t.build(e,n),repair:(e,n)=>t.repair(e,n),placeWire:(e,n,r,i,a)=>j9(e)&&t.placeWire(e,n,r,i,a),takeWire:(e,n)=>j9(e)&&t.takeWire(e,n),hitCrate:(e,n,r)=>t.hitCrate(e,n,r),buildFurniture:(e,n)=>t.buildFurniture(e,n),storageMove:(e,n,r)=>j9(e)&&t.storageMove(e,n,r),buyCard:(e,n)=>j9(e)&&t.buyCard(e,n),throwDynamite:(e,n,r)=>j9(e)&&t.throwDynamite(e,n,r),useFurniture:(e,n)=>j9(e)&&t.useFurniture(e,n)},handle(n,r){if(e.has(n))throw Error(`Für den Befehl ${n} gibt es schon einen Ausführer.`);e.add(n),t[n]=r},awaitsAnswer:A9,whenGranted:k9,whenDenied:k9}}()},c=new URLSearchParams(window.location.search).get(`dummy`)===`1`;s.audio=function(e){let t=[],n=new Map,r={gain:1,pan:0},i={metresSinceStep:0},a=null,o=!1,s=function(){try{return localStorage.getItem(v9)===`1`}catch{return!1}}(),c=0,l=null,u=null,d=0,f=0,p=!1,m=1/0;function h(){if(!o)try{if(!(a??=D9(s))){o=!0;return}F7(a.context.state)&&a.context.resume().catch(()=>void 0)}catch{o=!0,a=null}}for(let e of E9)window.addEventListener(e,h,{capture:!0,passive:!0});function g(){return a&&a.context.state===`running`?a:null}function _(e){e.output.disconnect(),e.panner?.disconnect()}function v(i,a,o){let s=_9[i],l=s.category===`world`;if(l&&!z8(e.phase,e.overlay,e.role))return;let{context:u}=o,d=u.currentTime;if(function(e,t,n){return e-t<n}(d,n.get(i)??T9,s.minIntervalSeconds))return;if(r.gain=1,r.pan=0,a?.position){let t=e.player;{let e=r,n=t.position.x,i=t.position.z,o=t.yaw,c=a.position.x,l=a.position.z,u=s.hearingDistance,d=c-n,f=l-i,p=Math.hypot(d,f),m=u>0?Math.max(0,1-p/u):0;e.gain=m*m,e.pan=p<1e-6?0:(d*Math.cos(o)-f*Math.sin(o))/p*N7*Math.min(1,p/P7)}}let f=r.gain*Math.max(0,a?.volume??1);if(f<w9)return;let p=function(e,t,r){return e===`coinPickup`?(c=function(e,t){return t>.7?0:Math.min(7,e+1)}(c,t-(n.get(e)??T9)),function(e){return function(e){return 2**(e/12)}(e*2)}(c)):function(e,t){return 1+(t*2-1)*e}(r,Math.random())}(i,d,s.pitchSpread);n.set(i,d),function(e){let n=0;for(let r=0;r<t.length;r+=1){let i=t[r];i&&(i.endTime<=e?_(i):t[n++]=i)}t.length=n}(d),t.length>=16&&function(e){let n=function(e){let t=-1;for(let n=0;n<e.length;n+=1){let r=e[n],i=e[t];if(!r)continue;let a=!i||r.loudness<i.loudness,o=i&&r.loudness===i.loudness&&r.startedAt<i.startedAt;(a||o)&&(t=n)}return t}(t),r=t[n];if(!r)return;r.output.gain.setTargetAtTime(0,e,S9);for(let t of r.sources)t.stop(e+C9);let{output:i,panner:a}=r;setTimeout(()=>{i.disconnect(),a?.disconnect()},C9*2e3),t.splice(n,1)}(d);let m=u.createGain();m.gain.value=f;let h=l?o.worldBus:o.interfaceBus,g=null;r.pan!==0&&typeof u.createStereoPanner==`function`?(g=u.createStereoPanner(),g.pan.value=r.pan,m.connect(g),g.connect(h)):m.connect(h);let v=[];(function(e,t,n,r,i,a,o){for(let s of t){let t=n+s.startSeconds;o.push(s.kind===`tone`?n9(e,s,t,r,a):r9(e,s,t,r,i,a))}})(u,s.layers,d,p,o.noiseBuffer,m,v),t.push({output:m,panner:g,sources:v,endTime:d+s.layers.reduce((e,t)=>Math.max(e,t.startSeconds+t.seconds),0)+.1,loudness:f,startedAt:d})}function y(e,t){let n=g();if(n)try{v(e,t,n)}catch{}}function b(t){let n=z8(e.phase,e.overlay,e.role)&&!document.hidden;t.worldBus.gain.setTargetAtTime(+!!n,t.context.currentTime,x9)}function x(t){let n=ex(e.phase,e.overlay);if(n===l)return;let r=l;l=n,b(t),n===`shopping`?y(`shopOpen`):n===`storing`?y(`storageOpen`):n===`won`?y(`win`):n===`dead`?y(`lose`):n===`playing`&&r===`shopping`?y(`shopClose`):n===`playing`&&r===`storing`&&y(`storageClose`)}function S(t){let n=e.dayNight.isNight;n!==u&&(u=n,t.ambience.tuneTo(n?a9.night:a9.day))}function C(){let{position:t}=e.player,n=p?Math.hypot(t.x-d,t.z-f):0;d=t.x,f=t.z,p=!0,function(e,t){return t<=0||t>1||(e.metresSinceStep+=t,e.metresSinceStep<1.9)?!1:(e.metresSinceStep-=M7,!0)}(i,n)&&y(`footstep`)}function w(){let{dayNight:t,player:n,world:r}=e,i=t.started&&!t.isNight?t.secondsLeftInDay:1/0;(function(e,t,n){return e>n||e<=0?!1:Math.ceil(e)!==Math.ceil(t)})(i,m,8)&&y(`duskTick`),m=i,r.isInStorageRoom(n.position.x,n.position.z)&&y(`nestAlarm`)}return document.addEventListener(`visibilitychange`,()=>{if(a)try{b(a)}catch{}}),e.events.on(`doorsClosed`,()=>y(`doorsClosing`)),e.events.on(`nightStart`,()=>y(`nightStart`)),e.events.on(`dayStart`,({day:e})=>{e>1&&y(`dayStart`)}),{get muted(){return s},play:y,setMuted:function(e){if(s=e,function(e){try{localStorage.setItem(v9,e?`1`:`0`)}catch{}}(s),a)try{a.master.gain.setTargetAtTime(s?0:y9,a.context.currentTime,b9)}catch{}},update(){let t=g();if(t)try{if(x(t),!z8(e.phase,e.overlay,e.role))return;S(t),C(),w()}catch{}}}}(s),s.world=function(e){let{scene:t}=e,n=oL.clone();t.background=n;let r=new lr(n.getHex(),bL,xL);t.fog=r;let i=cR(),a=cR();(function(e){e.box(-150,nL,-1,-.02,-150,nL,$.grass),e.box(oh.minX-1,oh.maxX+1,-1,0,H.maxZ,oh.maxZ+1,$.asphalt);for(let t=0;t<23;t++){let n=bh+t*yh;e.box(n-.06,n+.06,0,.012,_h,vh,$.parkingLine)}[1.2,2.4,3.6].forEach(t=>{let n=H.maxZ+t;e.box(-1.6,1.6,0,.012,n,n+.3,$.parkingLine)}),lh.forEach(t=>e.column(t,0,sh,$.hedge));let t=oh.maxX+4.5,n=oh.maxZ+5,r=H.maxX+6;[{x:-t,z:oh.minZ+6},{x:-t-1.5,z:oh.minZ+17},{x:-t+.5,z:oh.minZ+27},{x:t,z:oh.minZ+5},{x:t+1.5,z:oh.minZ+15},{x:t-.5,z:oh.minZ+26},{x:-21,z:n},{x:-7,z:n+1},{x:8,z:n+.5},{x:22,z:n},{x:-r,z:20},{x:r+.5,z:14},{x:-r+.5,z:-6},{x:r,z:-12}].forEach((t,n)=>{let r=1.4+n%3*.3;e.box(t.x-.25,t.x+.25,0,2.4,t.z-.25,t.z+.25,$.treeTrunk),e.box(t.x-r,t.x+r,2.2,2.2+r*1.8,t.z-r,t.z+r,$.treeCrown)})})(i),function(e,t){ph.forEach(n=>{e.box(n.x-.09,n.x+.09,0,5,n.z-.09,n.z+.09,$.metal),e.box(n.x-.7,n.x+.7,5,5.12,n.z-.2,n.z+.2,$.metal),t.box(n.x-.6,n.x+.6,4.9,5,n.z-.15,n.z+.15,$.lampGlow)})}(i,a),function(e){let{minX:t,maxX:n,minZ:r,maxZ:i}=hh;[t,n-.12].forEach(t=>{[r,i-.12].forEach(n=>{e.box(t,t+.12,0,1.15,n,n+.12,$.corral)}),e.box(t,t+.12,1.15,1.27,r,i,$.corral)}),e.box(t,n,1.15,1.27,r,r+.12,$.corral);let a=(r+i)/2;[t+.7,t+1.75,t+2.8].forEach(t=>function(e,t,n){e.box(t-.3,t+.3,.45,.5,n-.45,n+.45,$.metal),e.box(t-.3,t-.26,.5,.95,n-.45,n+.45,$.metal),e.box(t+.26,t+.3,.5,.95,n-.45,n+.45,$.metal),e.box(t-.3,t+.3,.5,.95,n-.45,n-.41,$.metal),e.box(t-.3,t+.3,.5,.95,n+.41,n+.45,$.metal),e.box(t-.32,t+.32,1,1.06,n+.5,n+.56,$.cartHandle),e.box(t-.27,t-.19,0,.45,n-.4,n-.3,$.wheel),e.box(t+.19,t+.27,0,.45,n-.4,n-.3,$.wheel),e.box(t-.27,t-.19,0,.45,n+.3,n+.4,$.wheel),e.box(t+.19,t+.27,0,.45,n+.3,n+.4,$.wheel)}(e,t,a))}(i),Sh.forEach(e=>function(e,t){let{minX:n,maxX:r,minZ:i,maxZ:a}=t.bounds;e.box(n,r,.3,.95,i,a,t.color),e.box(n+.12,r-.12,.95,1.5,i+1,a-.9,$.carCabin),[i+.5,a-1.2].forEach(t=>{e.box(n-.04,n+.25,0,.7,t,t+.7,$.wheel),e.box(r-.25,r+.04,0,.7,t,t+.7,$.wheel)})}(i,e)),function(e){let{minX:t,maxX:n,minZ:r,maxZ:i}=H,a=t-Ff,o=n+Ff,s=r-Ff,c=i+Ff;e.box(t,n,-.05,.015,-26,c,$.shopFloor),e.box(t,n,-.05,.015,r,-26,$.storageFloor),e.box(a,t,0,6,s,c,$.wall),e.box(n,o,0,6,s,c,$.wall),e.box(t,n,0,6,s,r,$.wall),e.box(a,o,6,6+rL,s,c,$.roof),e.box(t,-If,0,wg,i,c,$.wall),e.box(If,n,0,wg,i,c,$.wall),e.box(t,n,Tg,6,i,c,$.wallTrim),e.box(-If,If,Lf,Tg,i,c,$.wallTrim);let l=Dg,u=Math.floor((n-l-If)/Eg)+1;[...Array.from({length:u},(e,t)=>If+t*Eg),n-l].forEach(t=>{e.box(t,t+l,wg,Tg,i,c,$.wall),e.box(-t-l,-t,wg,Tg,i,c,$.wall)}),e.box(-10.4,10.4,6+rL,6+rL+aL+.3,i+.05,c+.1,$.signBacking),PL.forEach(r=>{e.box(t,t+FL,r.minY,r.maxY,-26,i,r.color),e.box(n-FL,n,r.minY,r.maxY,-26,i,r.color),e.box(t,n,r.minY,r.maxY,-26,-26+FL,r.color)});let d=om-.3;e.column(am,0,d,$.powerCornerWall),e.column(am,d,om,$.powerCornerBand)}(i),function(e){let{minX:t,maxX:n,minZ:r}=H;Ch.forEach(t=>e.column(t,0,6,$.storageWall)),sp.forEach(t=>{let n=t-1,r=t+1;e.box(n,r,op,6,ap,-26,$.storageWall),e.box(n-.15,n,0,op+.15,ap-.03,-25.97,$.doorwayFrame),e.box(r,r+.15,0,op+.15,ap-.03,-25.97,$.doorwayFrame),e.box(n,r,op,op+.15,ap-.03,-25.97,$.doorwayFrame)}),e.box(t,t+.04,0,6,r,ap,$.storageWall),e.box(n-.04,n,0,6,r,ap,$.storageWall),e.box(t,n,0,6,r,r+.04,$.storageWall),th.forEach((t,n)=>{e.column(t,0,nh,$.crate),ih(n)&&e.box(t.minX+.15,t.maxX-.25,nh,rh,t.minZ+.1,t.maxZ-.3,$.crate)})}(i);let o=cR(),s=function(e){let t=e;return()=>(t=(t*1664525+0x3c6ef35f)%4294967296)/4294967296}(Sp.length);Sp.forEach(e=>{(function(e,t){let{minX:n,maxX:r,minZ:i,maxZ:a}=t.bounds;e.box(n,r,0,.12,i,a,$.shelfBase),e.box(t.centreX-.03,t.centreX+.03,.12,up,i,a,$.shelfBase),fp.forEach(t=>{e.box(n,r,t-.05,t,i+.06,a-.06,$.shelfBoard)}),e.box(n,r,0,up+.08,i,i+.06,t.accentColor),e.box(n,r,0,up+.08,a-.06,a,t.accentColor)})(i,e),function(e,t,n){let{minZ:r,maxZ:i}=t.bounds,a=[t.accentColor,...oR];for(let o of[-1,1])for(let s of aR)for(let c=r+.5;c<i-.5;c+=iR){let r=.16+n()*.14,i=.16+n()*.2,l=.2+n()*.12,u=c+(n()-.5)*.2,d=t.centreX+o*.07,f=d+o*l,p=a[Math.floor(n()*a.length)]??t.accentColor;e.box(Math.min(d,f),Math.max(d,f),s,s+i,u-r,u+r,p)}}(o,e,s)}),Fp.forEach(e=>function(e,t,n){e.column(n,0,Ip,$.checkoutBody),e.box(n.minX+.12,n.maxX-.12,Ip,Ip+.03,n.minZ+.9,n.maxZ-.15,$.checkoutBelt),e.box(n.minX+.2,n.maxX-.2,Ip,Ip+.4,n.minZ+.15,n.minZ+.7,$.checkoutRegister);let r=(n.minX+n.maxX)/2,i=n.minZ+.42;e.box(r-.03,r+.03,Ip+.4,2.3,i-.03,i+.03,$.metal),t.box(r-.18,r+.18,2.3,2.6599999999999997,i-.18,i+.18,$.checkoutLight)}(i,a,e)),em.forEach(e=>function(e,t){let{minX:n,maxX:r,minZ:i,maxZ:a}=t.bounds;if(t.kind===`palletStack`){e.column(t.bounds,0,.14,$.pallet),e.box(n+.06,r-.06,.14,.6,i+.06,a-.06,t.color),e.box(n+.06,r-.7,.6,1,i+.1,a-.1,$.shelfBoard),e.box(r-.62,r-.1,.6,.88,i+.14,a-.3,t.color);return}[n,r-.1].forEach(t=>{[i,a-.1].forEach(n=>{e.box(t,t+.1,0,.28,n,n+.1,$.metal)})}),e.column(t.bounds,.28,.82,t.color),e.box(n+.1,r-.9,.82,.96,i+.1,a-.1,$.shelfBoard),e.box(r-.85,r-.1,.82,1,i+.1,a-.1,$.checkoutRegister);let o=(n+r)/2,s=(i+a)/2;e.box(o-.025,o+.025,.82,1.45,s-.025,s+.025,$.metal),e.box(o-.3,o+.3,1.45,1.83,s-.02,s+.02,$.priceSign)}(i,e)),function(e){let t=IL/2;xp.forEach(n=>{dR(n).forEach(r=>{e.box(n.centreX-t-.1,n.centreX+t+.1,3.8,5.199999999999999,r-zL,r+zL,n.color),[-1,1].forEach(t=>{let i=n.centreX+t*2.9;e.box(i-.03,i+.03,5.199999999999999,6,r-.03,r+.03,$.metal)})})})}(i),function(e){for(let t of DL)for(let n=0;n<AL;n++){let r=OL+n*kL;e.box(t-jL,t+jL,5.92,5.99,r-ML,r+ML,CL)}for(let t of NL)e.box(t-ML,t+ML,5.92,5.99,TL-jL,TL+jL,wL)}(a);let c=new No({color:0xffffff});t.add(i.build(c,!0));let l=o.build(c,!1);l.receiveShadow=!0,t.add(l,function(){let e=[],t=[],n=[],r=nR*xp.length;function i(r,i,a,o,s){let c=e.length/3;e.push(r,LL,a,i,LL,a,i,RL,a,r,RL,a),t.push(0,s,1,s,1,o,0,o),n.push(c,c+1,c+2,c,c+2,c+3)}xp.forEach((e,t)=>{let n=1-(t*nR+rR)/r,a=1-((t+1)*nR-rR)/r,o=e.centreX-IL/2,s=e.centreX+IL/2;dR(e).forEach(e=>{i(o,s,e+.08,n,a),i(s,o,e-.08,n,a)})});let a=new xi;a.setAttribute(`position`,new si(e,3)),a.setAttribute(`uv`,new si(t,2)),a.setIndex(n);let o=new ja(a,new pa({map:function(){let e=document.createElement(`canvas`);e.width=tR,e.height=nR*xp.length;let t=e.getContext(`2d`);t&&(t.textAlign=`center`,t.textBaseline=`middle`,t.font=`900 ${Math.round(nR*.6)}px "Arial Black", Arial, sans-serif`,xp.forEach((e,n)=>{let r=n*nR;t.fillStyle=function(e){return`#${e.toString(16).padStart(6,`0`)}`}(e.color),t.fillRect(0,r,tR,nR),t.strokeStyle=`#ffffff`,t.lineWidth=8,t.strokeRect(14,r+14,996,148),t.fillStyle=`#ffffff`,t.fillText(e.name,tR/2,r+nR*.54,tR*.86)}));let n=new uo(e);return n.colorSpace=Le,n.anisotropy=4,n}()}));return o.frustumCulled=!1,o}()),t.add(a.build(new pa({color:0xffffff}),!1));let u=new No({color:0xbfe6ff,transparent:!0,opacity:.28,depthWrite:!1}),d=new No({color:$.doorFrame});t.add(function(e){let t=cR(),n=H.maxZ+Ff/2;return Pg.forEach(e=>{t.box(e.minX,e.maxX,wg,Tg,n-.03,n+.03,0xffffff)}),t.build(e,!1)}(u));let f=function(e,t){let n=new un,r=new B,i=new B,a=new Et,o=new Et,s=new B(.5,.7,.5).normalize(),c=new un().makeScale(0,0,0),l=(Mg[0]?.maxX??1)-(Mg[0]?.minX??0),u=new no(vF,t,Mg.length),d=new pa({color:0xe4f6ff,transparent:!0,opacity:.5,depthWrite:!1,side:2}),f=new no(function(e,t){let n=function(e){let t=e;return()=>(t=(t*1664525+0x3c6ef35f)%4294967296)/4294967296}(7),r=[],i=e/2,a=t/2;function o(e,t,i,a,o,s,c){for(let l=0;l<c;l++){let u=l/c,d=(l+1)/c,f=(l+.2+.6*n())/c,p=wF+.45999999999999996*n();r.push(e+(i-e)*u,t+(a-t)*u,0,e+(i-e)*d,t+(a-t)*d,0,e+(i-e)*f+o*p,t+(a-t)*f+s*p,0)}}o(-i,-a,i,-a,0,1,SF),o(-i,a,i,a,0,-1,SF),o(-i,-a,-i,a,1,0,CF),o(i,-a,i,a,-1,0,CF);let s=new xi;return s.setAttribute(`position`,new si(r,3)),s.computeVertexNormals(),s}(l,bF),d,Mg.length);Mg.forEach((e,t)=>{r.set((e.minX+e.maxX)/2,xF,Og),i.set(e.maxX-e.minX,bF,yF),u.setMatrixAt(t,n.compose(r,o,i)),f.setMatrixAt(t,c)}),u.frustumCulled=!1,f.frustumCulled=!1;let p=Mg.map(()=>!1),m=new no(vF,new pa({color:0xd6f1ff}),TF);m.frustumCulled=!1,m.visible=!1;let h=new Float32Array(48),g=new Float32Array(48),_=new Float32Array(TF),v=0,y=new No({vertexColors:!0}),b=new ja(d4(zg.flatMap(aI)),y),x=new ja(d4(zg.map(oI)),new pa({map:function(){let e=document.createElement(`canvas`);e.width=512,e.height=134;let t=e.getContext(`2d`);t&&(t.fillStyle=`#12a150`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#ffffff`,t.lineWidth=8,t.strokeRect(8,8,e.width-16,e.height-16),t.fillStyle=`#ffffff`,t.font=`900 64px "Arial Black", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`NOTAUSGANG`,e.width/2,e.height*.54,e.width*.86));let n=new uo(e);return n.colorSpace=Le,n.anisotropy=4,n}()})),S=new Map,C=zg.map(e=>{let t=S.get(e.inwardX)??function(e){let t=Fg*2,n=LF/2,r=e*.065;return d4([iI(-.025,n,.02,Ig,0,t,NF.leaf),iI(Math.min(0,r),Math.max(0,r),1,1.1,t*.12,t*.88,NF.pushBar)])}(e.inwardX);S.set(e.inwardX,t);let n=new ja(t,y);return n.position.set(e.wallX+e.inwardX*RF,0,e.centreZ-Fg),{leaf:n,inwardX:e.inwardX,breached:!1,swingSeconds:0}});e.add(u,f,m,b,x,...C.map(e=>e.leaf));function w(){let e=(EF-v)*MF;for(let t=0;t<TF;t++){let o=t*3,c=h[o+1]??0;r.set(h[o]??0,c,h[o+2]??0),i.setScalar(_[t]??jF),a.setFromAxisAngle(s,c>OF?e+t:t),m.setMatrixAt(t,n.compose(r,a,i))}m.instanceMatrix.needsUpdate=!0}return{breach(e){let t=n_.indexOf(e);if(t<0)return!1;if(t<Mg.length)return function(e){let t=Mg[e];return!t||p[e]?!1:(p[e]=!0,u.setMatrixAt(e,c),u.instanceMatrix.needsUpdate=!0,r.set((t.minX+t.maxX)/2,xF,Og),f.setMatrixAt(e,n.makeTranslation(r.x,r.y,r.z)),f.instanceMatrix.needsUpdate=!0,function(e){let t=Mg[e];if(t){for(let e=0;e<TF;e++){let n=e*3;h[n]=t.minX+(t.maxX-t.minX)*(.15+.7*Math.random()),h[n+1]=wg+bF*(.1+.7*Math.random()),h[n+2]=Og-.2,g[n]=(Math.random()-.5)*2*kF,g[n+1]=Math.random()*AF,g[n+2]=-3.2*(.3+.7*Math.random()),_[e]=jF+.1*Math.random()}v=EF,m.visible=!0,w()}}(e),!0)}(t);let i=C[t-Mg.length];return!i||i.breached?!1:(i.breached=!0,!0)},update(e){(function(e){if(!(v<=0)){if((v-=e)<=0)m.visible=!1;else{for(let t=0;t<TF;t++){let n=t*3,r=h[n+1]??0;if(r<=OF)continue;let i=(g[n+1]??0)-DF*e;g[n+1]=i,h[n]=(h[n]??0)+(g[n]??0)*e,h[n+1]=Math.max(OF,r+i*e),h[n+2]=(h[n+2]??0)+(g[n+2]??0)*e}w()}}})(e),function(e){for(let t of C)!t.breached||t.swingSeconds>=eI||(t.swingSeconds=Math.min(eI,t.swingSeconds+e),t.leaf.rotation.y=t.inwardX*zF*sI(t.swingSeconds/eI))}(e)}}}(t,u),p=fR(u,d),m=fR(u,d);t.add(p,m),function(){let e=new ja(new bo(iL,aL),new pa({map:uR(`SUPERMARKT`,1024,192,`#c0392b`,`#ffffff`)}));e.position.set(0,6+rL+aL/2+.15,H.maxZ+Ff+.12);let t=new pa({map:uR(`LAGER`,256,64,`#f5c542`,`#22232b`)}),n=new bo(2.4,.6);return[e,...sp.map(e=>{let r=new ja(n,t);return r.position.set(e,op+.5,-25.99),r})]}().forEach(e=>t.add(e));let h=new _s(cL,uL,mL);t.add(h);let g=new Ps(fL,gL);g.position.set(24,62,72),g.target.position.set(0,0,15),g.castShadow=!0,g.shadow.mapSize.set(2048,2048),g.shadow.camera.left=-50,g.shadow.camera.right=50,g.shadow.camera.top=62,g.shadow.camera.bottom=-62,g.shadow.camera.near=1,g.shadow.camera.far=220,g.shadow.bias=-4e-4,g.shadow.normalBias=.06,t.add(g,g.target);let _=EL.map(e=>{let n=new js(e.color,vL*e.brightness,0,1);return n.position.set(e.x,SL,e.z),t.add(n),n}),v=[...Oh],y=()=>function(e){return Math.max(dI,Math.floor(e)*fI)}(e.actors.length),b=FI(TI(H,LI,Oh,ff),y),x=[],S=[],C=null,w=II();function T(){return w.takeDue()&&(b=FI(TI(H,LI,[...Oh,...x],ff),y),C=null),b}let E=1,D=vL,O=0,k=!1,A=!1,j=0;function M(){var e;let t=lR(eL,tL,(e=j)*e*(3-2*e));p.position.x=-t,m.position.x=t}function N(){let e=1-E;_.forEach((t,n)=>{let r=EL[n]?.brightness??1;t.intensity=D*r*function(e,t,n){let r=t*2.399;return 1+n*(.04*Math.sin(e*11+r)+.03*Math.sin(e*23.7+r*3)-(Math.sin(e*.9+r*5)>.985?.18:0))}(O,n,e)})}function P(e){E=e<0?0:e>1?1:e,n.lerpColors(sL,oL,E),r.color.copy(n),h.color.lerpColors(lL,cL,E),h.groundColor.lerpColors(dL,uL,E),h.intensity=lR(hL,mL,E),g.color.lerpColors(pL,fL,E),g.intensity=lR(_L,gL,E),D=lR(yL,vL,E),N()}function ee(e,t){return kh(e,t,H)}function te(){k||(k=!0,v.push(np),e.events.emit(`doorsClosed`,{}))}M(),P(1);let F=n_.map(()=>!1);return{playerStart:pR(uh),playerStartYaw:0,shelfSlots:Cp.map(pR),zombieSpawns:ah.map(pR),buildSpots:[...Np,...r_],zombieEntries:n_,breachEntry:function(e){let t=f.breach(e);return t&&(F[n_.indexOf(e)]=!0),t},breachedEntries:F,questSites:{powerTable:tm,keyChest:rm,entranceDoor:tp,stoneSpots:Pm.map(pR),cableSpots:Fm.map(pR),lostStoneSpots:Im.map(pR)},upgradeKiosk:sm,baseCorner:lm,furniturePlots:Am,get doorsClosed(){return k},get doorsUnlocked(){return A},closeDoors:te,unlockDoors:function(){if(!k||A)return;A=!0;let e=v.indexOf(np);e>=0&&v.splice(e,1)},isInsideShop:ee,isInStorageRoom:lp,isOutsidePastDoor:Rm,moveWithCollision(e,t,n,r,i){zh(e,t,n,r,v,i)},distanceToObstacle(e,t,n){return function(e,t,n,r){let i=Math.hypot(t.x,t.y,t.z);if(i<1e-9)return n;let a=t.x/i,o=t.y/i,s=t.z/i,c=n;o<-1e-9&&(c=Math.min(c,Math.max(0,-e.y/o)));for(let t of r)tg.near=0,tg.far=c,eg(e.x,a,t.minX,t.maxX,tg)&&eg(e.z,s,t.minZ,t.maxZ,tg)&&eg(e.y,o,0,t.height,tg)&&(c=tg.near);return c}(e,t,n,v)},supportHeightBelow(e,t,n){return function(e,t,n,r){let i=0;for(let a of r)a.height>i&&a.height<=t&&kh(e,n,a)&&(i=a.height);return i}(e,t,n,v)},directionToward:(e,t,n,r,i=!1)=>(i?function(){let e=T();return S.length===0?e:C??=FI(TI(H,LI,[...Oh,...x,...S],ff),y)}():T()).directionToward(e,t,n,r),setEnemyOnlyObstacles:function(e){S=[...e],C=null},addObstacle:function(e,t){let n={...e,height:t};x.push(n),v.push(n),w.obstacleAdded()},removeObstacle:function(e){let t=x.findIndex(t=>function(e,t){return e.minX===t.minX&&e.maxX===t.maxX&&e.minZ===t.minZ&&e.maxZ===t.maxZ}(t,e)),n=x[t];if(!n)return;x.splice(t,1);let r=v.indexOf(n);r>=0&&v.splice(r,1),w.obstacleRemoved()},obstacles:v,setDaylight:P,update:function(t){if(O+=t,w.advance(t),N(),f.update(t),!k&&e.role!==`guest`){let t=e.player.position;ee(t.x,t.z)&&t.z<zf&&te()}let n=k&&!A?1:0;if(j!==n){let e=t/RI;j+=Math.min(e,Math.max(-e,n-j)),M()}}}}(s),s.player=function(e){let t=e.world.playerStart.clone(),n={origin:new B,direction:new B},r=zb(t,e.world.playerStartYaw),i=d8(r.yaw),a=function(e){let t={phase:0,strength:0},n=0;e.rotation.order=`YXZ`;function r(r,i,a){var o,s;let c=df+(o=t,Math.sin(o.phase)*fx*o.strength);if(n<=0){e.position.set(r.x,r.y+c,r.z),e.rotation.set(a,i,0);return}let l=(s=n)*s*(3-2*s);e.position.set(r.x,r.y+c+(_x-c)*l,r.z),e.rotation.set(a+(yx-a)*l,i,vx*l)}return{eye:e.position,follow(e,i,a,o,s){gx(t,o,s),n=xx(n,!1,s),r(e,i,a)},lieDown(e,i,a,o){gx(t,0,o),n=xx(n,!0,o),r(e,i,a)}}}(e.camera),o=(t,n,r)=>e.world.moveWithCollision(t,n,r,uf),s=100,c=s,l=0,u=0,d=0,f=`up`,p=0,m=0,h=0,g=0;return a.follow(t,r.yaw,r.pitch,0,0),{get seat(){return h},kind:`local`,get nameIndex(){return g},get colourIndex(){return h},position:t,intent:i,get yaw(){return r.yaw},get pitch(){return r.pitch},get health(){return c},get maxHealth(){return s},get armor(){return l},maxArmor:100,get coins(){return u},get coinsCollected(){return d},get alive(){return f===`up`},get state(){return f},get heldItemId(){let{items:t}=e;return t.hotbar[t.activeIndex]?.id??null},get invisible(){return m>0},get invisibleSecondsLeft(){return m},becomeInvisible(){f===`up`&&(m=function(e){return Math.min(20,Math.max(0,e)+10)}(m))},takeDamage(t,n=`hurt`){f!==`up`||!z8(e.phase,e.overlay,e.role)||p>0||t<=0||({health:c,armor:l}=Tx({health:c,armor:l},t),p=Sx,e.hud.flashDamage(n),e.audio.play(`playerHurt`),e.overlay===`shopping`?e.shop.close():e.overlay===`storing`&&e.base.close(),c<=0&&(f=`downed`,e.role!==`guest`&&fv(sv(e.actors),cv(e.actors),0)?nx(e):e.hud.showMessage(z0,wx)))},shove(e,t,n){f===`up`&&t8(r,e,t,n)},heal(e){f===`up`&&(c=Ex(c,e,s))},standUp(e){f!==`up`&&(f=`up`,c=dv(s,e),p=Sx)},increaseMaxHealth(e){s+=Math.max(0,e)},setSpeedMultiplier(e){r.speedMultiplier=Math.max(0,e)},addArmor(e){l=Ex(l,e,100)},addCoins(e){let t=Math.max(0,Math.floor(e));u+=t,d+=t},spendCoins(e){return e<0||e>u?!1:(u-=e,!0)},getAim(){let e=Math.cos(r.pitch);return n.origin.copy(a.eye),n.direction.set(-Math.sin(r.yaw)*e,Math.sin(r.pitch),-Math.cos(r.yaw)*e),n},takeSeat(e,t){h=e,g=t},placeAt(e,n,s){t.x=e,t.z=n,r.yaw=s,r.velocityX=0,r.velocityZ=0,r.shoveSecondsLeft=0,i.yaw=s,o(t,0,0),a.follow(t,r.yaw,r.pitch,0,0)},update(n){if(f!==`up`){e.input.consumeMouseDelta(),a.lieDown(t,r.yaw,r.pitch,n);return}p=Math.max(0,p-n),function(e,t,n){let r=e.consumeMouseDelta();e.aiming&&(n.yaw-=r.dx*r8,n.pitch-=r.dy*r8),n.yaw+=p8(e.isDown(`ArrowLeft`),e.isDown(`ArrowRight`))*i8*t,n.pitch+=p8(e.isDown(`ArrowUp`),e.isDown(`ArrowDown`))*a8*t,n.pitch=function(e){return wt.clamp(e,-Lb,Lb)}(n.pitch),n.moveForward=p8(e.isDown(`KeyW`),e.isDown(`KeyS`))+e.stickForward,n.moveRight=p8(e.isDown(`KeyD`),e.isDown(`KeyA`))+e.stickRight,n.running=e.isDown(`ShiftLeft`)||e.stickRunning}(e.input,n,i),e.overlay!==`none`&&function(e){e.moveRight=0,e.moveForward=0,e.running=!1}(i);let l=n8(r,i,n,o);(function(t){e.dayNight.isNight||(c=Ex(c,Cx*t,s))})(n),function(t){m<=0||(m=function(e,t){return Math.max(0,e-Math.max(0,t))}(m,t))>0||(e.audio.play(`invisibilityEnd`),e.hud.showMessage(z_,2.5))}(n),a.follow(t,r.yaw,r.pitch,l,n)}}}(s),s.localActor=s.player,s.actors=[s.player];let l=i&&o?i.online.openGuestSession(s,i.transport,o,n?.linkIsOpen,n?.guestOptions):null,u=[],d=l?null:function(e,t){let n=[],r=new Float32Array(4),i=new Uint8Array(4),a=0,o=0,s=null,c=-1,l=null;function u(t){n.push(t),e.actors.push(t)}function d(t){for(let n of e.actors)if(n.seat===t)return n;return null}function f(e,t){return Math.hypot(e.position.x-t.position.x,e.position.z-t.position.z)}return t.withDummy&&u(x5(e,{seat:1,kind:`bot`,nameIndex:1,x:k7,z:H.maxZ-5,yaw:Math.PI})),e.events.on(`doorsClosed`,()=>{if(l||vf(e.botCount,4)===0)return;let n=function(){let e=[],n=t.seatsHeldForGuests?.();for(let t=0;t<4;t+=1)!d(t)&&!n?.includes(t)&&e.push(t);return e}(),r=vf(e.botCount,n.length);r>0&&(l=O7(e,n.slice(0,r),u))}),e.authority.handle(`reviveHold`,(t,n,a)=>{let o=d(n);if(!o||o===t||!lv(t.state,o.state,f(t,o))||i[n]!==0)return!1;i[n]=1;let s=function(e,t,n){return Math.min(3,Math.max(0,e)+Math.max(0,n))}(r[n]??0,!0,a);return r[n]=s,s>=3&&(r[n]=0,o.standUp(I0),e.audio.play(`heal`),e.hud.showMessage(o===e.localActor?nv:tv,A7)),!0}),e.events.on(`dayStart`,()=>{let t=!1;for(let n of e.actors)n.state===`downed`&&(n.standUp(L0),t=!0);t&&e.hud.showMessage(av,A7)}),{get hint(){return s},get claimsInteractKey(){return c>=0},get reviveProgress(){return c>=0?uv(r[c]??0):0},get rescueProgress(){return e.localActor.state===`downed`?uv(r[e.localActor.seat]??0):0},get rescueSecondsLeft(){return Math.max(0,20-o)},reviveProgressOfSeat(e){return uv(r[e]??0)},seatABotCanFree(e){return l?.newestSeatNotIn(e)??-1},retireBotInSeat(t){let i=l?.retireInSeat(t);if(!i)return;i.leave();let a=n.indexOf(i);a>=0&&n.splice(a,1);let o=e.actors.indexOf(i);o>=0&&e.actors.splice(o,1),r[i.seat]=0},letBotTakeFreeSeat(t){let n=vf(e.botCount,4);return!e.world.doorsClosed||d(t)||(l?.count??0)>=n?!1:((l??=O7(e,[],u)).joinInSeat(t),!0)},update(t){if(e.actors.length===1)s=null,c=-1;else{a+=t,function(t){let n=e.player,r=function(t){let n=null,r=1/0;for(let i of e.actors){if(i===t)continue;let e=f(t,i);e>=r||!lv(t.state,i.state,e)||(n=i,r=e)}return n}(n);c=r?r.seat:-1,s=r?R0:null,r&&n.intent.interactHeld&&e.authority.commands.reviveHold(n,r.seat,t)}(t),l?.update(t),function(){for(let e=0;e<4;e+=1)i[e]===0&&(r[e]=0),i[e]=0}();for(let e of n)e.step(t,a),e.avatar.marker.scale.setScalar(1+j7*uv(r[e.seat]??0));{let n=sv(e.actors);o=n>0?0:o+t,fv(n,cv(e.actors),o)&&nx(e)}}}}}(s,{withDummy:c,seatsHeldForGuests:()=>u}),f=l?.team??d;f&&(s.team=f),s.floorItems=function(e){let t=[],n=new Map,r=e.world.shelfSlots,i=r.map(()=>!1),a=r.map(e=>Sp.find(t=>kh(e.x,e.z,t.bounds))?.centreX),o=new B,s=0,c=0,l=0,u=0,d=null,f=e.role===`guest`,p=null,m=null,h=null;function g(r,o,l,u,d,f,p,m,h,g,_){var v=n.get(o)?.pop()??e3(o);let y=(v.visible=!0,v.scale.setScalar(1),e.scene.add(v),v);y.position.set(l,u,d),y.rotation.y=Math.random()*Math.PI*2;let b={floorItemId:r,id:o,object:y,restX:l,restY:u,restZ:d,lyingOnShelf:f!==jb,shelfCentreX:a[f],bobPhase:Math.random()*Math.PI*2,slotIndex:f,ageSeconds:_,despawns:p,magnetized:!1,carriedCount:m,reservedSeat:h,reservedSecondsLeft:g};return t.push(b),f===jb?s+=1:i[f]=!0,f===jb&&p&&(c+=1),b}function _(e,t,n,r,i,a=!0,o=0,s=-1){var c;if(f)return;u=(c=u)>=65535?1:c+1;let l=g(u,e,t,n,r,i,a,o,s,s===-1?0:20,0);p?.(l)}function v(r,a=`gone`,o=-1){let l=t[r];if(!l)return;m?.(l,a,o),function(t,r){e.scene.remove(r);let i=n.get(t);i?i.push(r):n.set(t,[r])}(l.id,l.object),l.slotIndex===jb?--s:i[l.slotIndex]=!1,l.slotIndex===jb&&l.despawns&&--c,d===l&&(d=null);let u=t.pop();u&&u!==l&&(t[r]=u)}function y(){let e=-1,n=-1;for(let r=0;r<t.length;r++){let i=t[r];!i||i.slotIndex!==jb||!i.despawns||i.ageSeconds<=n||(n=i.ageSeconds,e=r)}e>=0&&v(e)}function b(e,t){let n=r[e];n&&!i[e]&&_(t,n.x,n.y+hb,n.z,e,!0,t===`pistol`?4:t===`rifle`?2:0)}let x=e.world.playerStart;function S(t,n){let r=null,i=null,a=1/0,o=1/0;for(let s of e.actors){if(s.state!==`up`)continue;let e=Math.hypot(s.position.x-t,s.position.z-n);if(ov(s.kind)){if(e>=a)continue;r=s,a=e}else e<o&&(i=s,o=e)}return a<=3||a<=o?r:i}function C(){e.player.addCoins(1),e.audio.play(`coinPickup`)}function w(t,n,r,i,a=-1,l=0){f||(Pb(e.role,s,c)&&y(),o.set(n+(e.random()-.5)*2*Cb,gb,r+(e.random()-.5)*2*Cb),e.world.moveWithCollision(o,0,0,_b),_(t,o.x,gb,o.z,jb,i,l,a))}return f||w1(r.map(e=>-Math.hypot(e.x-x.x,e.z-x.z)),e.random).forEach((e,t)=>{e&&b(t,e)}),e.events.on(`dayStart`,()=>{if(f)return;let t=[];i.forEach((e,n)=>{e||t.push(n)});for(let n of T1(t,e.random,e.shop.isUnlocked))b(n.slotIndex,n.id)}),e.authority.handle(`pickUpFloorItem`,(n,r)=>{var i;let a=t.findIndex(e=>e.floorItemId===r),o=t[a];if(!o||!ov(n.kind)&&(i=o.id,!(_1(i)||Fv(i)>0||i===`shield`||i===`plank`)||jv(o))||Mb(o,n.seat))return!1;let{id:s,carriedCount:c}=o;return v(a,`taken`,n.seat),n===e.localActor&&h?.(s,c),!0}),e.authority.handle(`layGift`,(t,n,r,i)=>(w(n,r,i,!1,e.role===`solo`?-1:t.seat),!0)),e.authority.handle(`dropItem`,(t,n,r,i,a)=>(Pb(e.role,s,c)&&y(),_(n,r,gb,i,jb,!1,a),!0)),{lying:t,get highlighted(){return d},set highlighted(e){d=e},dropAt(e,t,n){w(e,t.x,t.z,!0,-1,n)},dropToStay(e,t){w(e,t.x,t.z,!1)},anyLyingWithin(e){for(let n of t)if(n.slotIndex===jb&&kh(n.restX,n.restZ,e))return!0;return!1},isWaitingAsGift(n){let{seat:r}=e.localActor;for(let i of t)if(i.id===n&&Nb(i,e.role,r))return!0;return!1},shared:{onSpawned(e){p=e},onRemoved(e){m=e},onTakenByLocalActor(e){h=e},showSpawned(e){if(!f||t.some(t=>t.floorItemId===e.floorItemId))return;let n=e.slotIndex>=0&&e.slotIndex<r.length?e.slotIndex:jb;g(e.floorItemId,e.id,e.x,e.y,e.z,n,e.despawns,e.carriedCount,e.reservedSeat,e.reservedSecondsLeft,e.ageSeconds)},showRemoved(n,r,i){let a=t.findIndex(e=>e.floorItemId===n),o=t[a];if(!f||!o)return;let{id:s,carriedCount:c}=o;v(a),r===`coinCollected`?C():r===`taken`&&i===e.localActor.seat&&h?.(s,c)},forgetAll(){if(f)for(;t.length>0;)v(t.length-1)}},update(n){l+=n,function(n){let r=e.player.position;for(let e=t.length-1;e>=0;e--){let i=t[e];if(!i)continue;let a=i.object,o=1;if(i.reservedSecondsLeft>0&&(i.reservedSecondsLeft-=n),i.slotIndex===jb&&!i.despawns)a.visible=!0;else if(i.slotIndex===jb){if(i.ageSeconds+=n,i.ageSeconds>=wb&&!f){v(e);continue}let t=wb-i.ageSeconds;a.visible=t>Tb||Math.floor(t*6)%2==0}else{let e=vb-Math.hypot(r.x-i.restX,r.z-i.restZ);if(a.visible=e>0,!a.visible)continue;o=Math.min(1,e/yb)}if(i.id===`coin`){let t=S(a.position.x,a.position.z);if(t){let r=t.position.x-a.position.x,o=t.position.z-a.position.z,s=Math.hypot(r,o);if(s<=Eb&&(i.magnetized=!0),i.magnetized){if(s<=Db){if(f)continue;C(),v(e,`coinCollected`,t.seat);continue}let i=Math.min(1,Ob*n/s);a.position.x+=r*i,a.position.z+=o*i,a.position.y+=(t.position.y+Ab-a.position.y)*Math.min(1,n*8),a.rotation.y+=8*n;continue}}else i.magnetized&&(i.magnetized=!1,i.restX=a.position.x,i.restZ=a.position.z);a.rotation.y+=kb*n}else a.rotation.y+=bb*n;a.position.y=i.restY+Math.sin(l*Sb+i.bobPhase)*xb,i!==d&&a.scale.setScalar(o)}}(n)}}}(s),s.items=function(e){let t=Array.from({length:6},()=>null),n={activeIndex:0,leftIndex:null},r=null,i=0,a=null,o=e.floorItems,{commands:s}=e.authority,c=function(){let e=new ja(x4,W.halo);return e.scale.set(.55,.012,.55),e.visible=!1,e}();e.scene.add(c);let l=r3(e.scene),u={view:h3(e.camera),minigunShotDebt:0,emptiedGunId:null,emptiedGunSecondsLeft:0},d={view:h3(e.camera,`left`),minigunShotDebt:0,emptiedGunId:null,emptiedGunSecondsLeft:0},f=t.map(()=>0),p=0,m=function(e){let t=Array.from({length:C8},()=>{let t=function(){let e=new er;e.add(e3(`dynamite`));let t=new ja(m8,v8);t.visible=!1;let n=new ja(h8,y8);return n.position.set(.03,x8,0),e.add(t,n),e.visible=!1,{root:e,setBlink(e){t.visible=e},flickerSpark(e){n.scale.setScalar(.7+.6*Math.abs(Math.sin(e*31))),n.rotation.set(e*17,e*23,0)}}}();return e.scene.add(t.root),{flight:{x:0,y:0,z:0,velocityX:0,velocityY:0,velocityZ:0,bouncesLeft:0,resting:!0},visual:t,thrower:null,active:!1,fuseSecondsLeft:0}}),n=Array.from({length:w8},()=>{let t=function(){let e=new pa({color:0xff8f00,transparent:!0,depthWrite:!1}),t=new pa({color:0xffee58,transparent:!0,depthWrite:!1}),n=new ja(g8,e),r=new ja(g8,t),i=new er;return i.add(n,r),i.visible=!1,{root:i,show(i,a){let o=Math.max(0,1-i),s=1-o*o;n.scale.setScalar(a*(.2+.7*s)),r.scale.setScalar(a*(.15+.4*s)),e.opacity=.8*o,t.opacity=.95*o*o}}}();return e.scene.add(t.root),{visual:t,secondsLeft:0}}),r=function(e){let t=new no(_8,b8,e),n=new sr;for(let r=0;r<e;r+=1)t.setColorAt(r,n.set(S8[r%S8.length]??0xff9800));return t.frustumCulled=!1,t.visible=!1,t}(24);e.scene.add(r);let i=new Float32Array(72),a=new Float32Array(72),o=new Float32Array(24),s=new zn,c=new B,l=new B,u=new B,d=0,f=0,p=0,m=0,h=!1,g=e.role===`guest`;function _(t,r){let{flight:s,visual:_}=t,v=T3(s,r),y=1/0;v>1e-9&&(c.set(s.x,s.y,s.z),l.set(s.velocityX,0,s.velocityZ),y=e.world.distanceToObstacle(c,l,v+1)),D3(s,r,y,e.world.supportHeightBelow,6),t.fuseSecondsLeft-=r,_.root.position.set(s.x,s.y,s.z),s.resting?_.root.rotation.set(0,_.root.rotation.y,Math.PI/2):_.root.rotation.x+=N8*r,_.setBlink(function(e){let t=2-e,n=3+5*Math.max(0,t);return Math.floor(t*n)%2==1}(t.fuseSecondsLeft)),_.flickerSpark(f),t.fuseSecondsLeft>0||(t.active=!1,_.root.visible=!1,function(t,r,s,c){u.set(r,s,c),e.audio.play(`explosion`,{position:u}),g||(e.enemies.damageInRadius(u,5,300,80),e.building.damageInRadius(r,c,5,40),e.crates.smashInRadius(r,c,5));let l=e.player.position,f=Math.hypot(l.x-r,l.z-c);g||function(t,n,r){if(!t)return;let i=function(e){return O3(e,C3,25,10)}(Math.hypot(t.position.x-n,t.position.z-r));i<=0||(t.takeDamage(i),h||t!==e.localActor||(h=!0,e.hud.showMessage(R8,4)))}(t,r,c);let _=d;d=(d+1)%n.length;let v=n[_];v&&(v.secondsLeft=E8,v.visual.root.position.set(r,Math.max(s,.6),c),v.visual.show(0,5),v.visual.root.visible=!0),function(e,t,n,r){for(let s=0;s<T8;s+=1){let c=e*T8+s,l=s/T8*Math.PI*2+Math.random(),u=k8*(.6+.4*Math.random());i[c*3]=t,i[c*3+1]=n+.2,i[c*3+2]=r,a[c*3]=Math.cos(l)*u,a[c*3+1]=3+4*Math.random(),a[c*3+2]=Math.sin(l)*u,o[c]=D8}}(_,r,s,c);let y=Math.max(0,1-f/L8);y>0&&(p=P8,m=Math.max(m,y))}(t.thrower,s.x,s.y,s.z))}return{throwFrom(n,r,i){let a=t.find(e=>!e.active)??t[0];if(!a)return;let o=e.world.distanceToObstacle(r,i,.6),s=Math.max(0,Math.min(A8,o-j8)),{flight:c}=a;c.x=r.x+i.x*s,c.y=Math.max(.2,r.y+i.y*s-M8),c.z=r.z+i.z*s,function(e,t,n,r){let i=Math.hypot(t,r),a=Math.min(w3,Math.atan2(n,i)+g3),o=Math.cos(a)*15;e.velocityX=i>1e-6?t/i*o:0,e.velocityZ=i>1e-6?r/i*o:0,e.velocityY=Math.sin(a)*15,e.bouncesLeft=1,e.resting=!1}(c,i.x,i.y,i.z),a.thrower=n,a.active=!0,a.fuseSecondsLeft=2,a.visual.root.position.set(c.x,c.y,c.z),a.visual.root.rotation.set(0,n.yaw,0),a.visual.setBlink(!1),a.visual.root.visible=!0,e.audio.play(`dynamiteThrow`),e.audio.play(`fuseHiss`,{position:a.visual.root.position})},update(c){f+=c;for(let e of t)e.active&&_(e,c);(function(e){for(let t of n)t.secondsLeft<=0||(t.secondsLeft-=e,t.secondsLeft<=0?t.visual.root.visible=!1:t.visual.show(1-t.secondsLeft/E8,5))})(c),function(e){let t=!1;for(let n=0;n<24;n+=1){let c=(o[n]??0)-e;if(o[n]=Math.max(0,c),c<=0)s.scale.setScalar(0);else{t=!0;let r=n*3,o=(a[r+1]??0)-O8*e;a[r+1]=o;let l=(i[r]??0)+(a[r]??0)*e,u=Math.max(.08,(i[r+1]??0)+o*e),d=(i[r+2]??0)+(a[r+2]??0)*e;i[r]=l,i[r+1]=u,i[r+2]=d,s.position.set(l,u,d),s.rotation.set(c*9,c*7,0),s.scale.setScalar(Math.min(1,c/(D8*.4)))}s.updateMatrix(),r.setMatrixAt(n,s.matrix)}(t||r.visible)&&(r.visible=t,r.instanceMatrix.needsUpdate=!0)}(c),function(t){if(p<=0)return;p=Math.max(0,p-t);let n=p/P8,r=Math.sin(p*I8*Math.PI*2);e.camera.rotation.z=F8*m*n*r,p===0&&(m=0)}(c)}}}(e),h=new B,g=new B,_=new B,v=new B,y=new B,b=new B,x=new B,S=new B,C=new B,w=0,T=!1,E=!1,D=dx,O=dx,k=e.role===`guest`;function A(e){n=e,r=e.leftIndex===null?null:t[e.leftIndex]??null}function j(e){e!==n.leftIndex&&A({activeIndex:e,leftIndex:n.leftIndex})}function M(){n.leftIndex!==null&&A(t[n.leftIndex]===r?function(e,t){let{activeIndex:n,leftIndex:r}=t;return r===null||r!==n&&h4(e,r)?t:{activeIndex:n,leftIndex:null}}(t,n):{activeIndex:n.activeIndex,leftIndex:null})}function N(e,t){let{shelfCentreX:n}=e;return n!==void 0&&(e.restX-n)*(t-n)<=0}function P(t,n,r){let i=e.player.getAim(),a=e.world.distanceToObstacle(i.origin,Math.hypot(i.direction.x,i.direction.z)<.001||!e.base.swingsOverSofas(i.origin.x,i.origin.z)?i.direction:_.set(i.direction.x,0,i.direction.z).normalize(),n.range),o=n.damage*e.shop.multipliers.meleeDamageMultiplier*r;e.audio.play(n.sound),e.enemies.damageInArc(i.origin,i.direction,a,n.halfAngle??My,o,n.knockbackMetres)>0&&e.audio.play(`weaponHit`),n.overhead&&e.audio.play(`morgensternThud`),n.overhead?t.view.playOverheadSwing(n.cooldown*.9):t.view.playAction(n.cooldown*.9),e.crates.hitByMelee(i.origin,i.direction,n.range,n.halfAngle??My,n.damage)}function ee(t,n,r){let i=e.player.getAim();g.set(i.direction.x+(e.random()-.5)*2*n.spread,i.direction.y+(e.random()-.5)*2*n.spread,i.direction.z+(e.random()-.5)*2*n.spread).normalize();let a=Math.min(n.range,e.world.distanceToObstacle(i.origin,g,n.range)),o=n.damage*r;e.audio.play(n.sound);let s=n.maxZombiesPerShot>1?e.enemies.damagePiercingRay(i.origin,g,a,o,n.maxZombiesPerShot)>0:e.enemies.damageAlongRay(i.origin,g,a,o);s&&e.audio.play(`weaponHit`),t.view.flashMuzzle(),t.view.copyMuzzleWorldPosition(v),y.copy(i.origin).addScaledVector(g,a),l.show(v,y),function(e,t){return e>1||!t}(n.maxZombiesPerShot,s)&&e.crates.hitByShot(i.origin,g,a)}function te(n,r){j1(t,n),t[n]===null&&e.hud.showMessage(r.emptyMessage)}function F(e,n,r,i,a){ee(e,i,a),e.view.playAction(i.recoilSeconds),f[n]=i.cooldown,te(n,i),t[n]===null&&(e.emptiedGunId=r,e.emptiedGunSecondsLeft=i.recoilSeconds)}function I(e,n,r,i,a,o){if(r===`minigun`){(function(e,n,r,i,a){if(e.view.setMinigunSpinning(i),!i||!e.view.minigunReadyToFire)e.minigunShotDebt=0;else for(e.minigunShotDebt+=r*12;e.minigunShotDebt>=1;){--e.minigunShotDebt;let r=t[n];if(!r||r.id!==`minigun`)return;ee(e,Ly,a),te(n,Ly)}})(e,n,i,a,o);return}if(e.view.setMinigunSpinning(!1),(f[n]??0)>0||!a)return;let s=Iy[r];s?(P(e,s,o),f[n]=s.cooldown):r===`pistol`?F(e,n,r,Ry,o):r===`rifle`&&F(e,n,r,zy,o)}function ne(r,i,a,o){p=ux,i?e.hud.showMessage(a,1.5):(r(),e.audio.play(o),j1(t,n.activeIndex),u.view.playAction(ux))}function L(){return n.leftIndex===null?null:t[n.leftIndex]?.id??null}function re(){u.view.playAction(lx),p=S3}function ie(n){let r=D1(t,n)?-1:k1(t,n);return r===-1?(function(t){let{position:n,yaw:r}=e.player;x.set(n.x,gb,n.z),S.set(Math.sin(r),0,Math.cos(r));let i=e.world.distanceToObstacle(x,S,cx+_b),a=Math.max(0,i-_b);b.set(n.x+S.x*a,gb,n.z+S.z*a),s.layGift(e.localActor,t,b.x,b.z)}(n),!1):(_1(n)&&j(r),ce(),!0)}function ae(e,n){t[e]===null?(t[e]={id:n,count:1},ce()):ie(n)}function oe(){let e=O;O=dx,e!==dx&&ae(e,`barbedWire`)}o.shared.onTakenByLocalActor((r,i)=>{let a=t[n.activeIndex]===null,o=D1(t,r)?-1:rx(t,r,i);o===-1?function(t,n){let{position:r}=e.player;s.dropItem(e.localActor,t,r.x,r.z,n)}(r,i):(r===`plank`&&!E&&(E=!0,e.hud.showMessage(`Bretter! Jedes wird in deiner Basis ein Möbelstück. Barrikaden kannst du auch damit bauen.`,5)),_1(r)&&a&&j(o),e.audio.play(`itemPickup`))}),e.authority.whenGranted(`throwDynamite`,()=>{D!==dx&&(D=dx,re())}),e.authority.whenDenied(`throwDynamite`,()=>{let e=D;D=dx,e!==dx&&ae(e,`dynamite`)}),e.authority.whenGranted(`placeWire`,()=>{O!==dx&&(O=dx,u.view.playAction(ux))}),e.authority.whenDenied(`placeWire`,oe);function se(e,t){return t===`coin`?null:t??(e.emptiedGunSecondsLeft>0?e.emptiedGunId:null)}function ce(){u.view.setItem(se(u,t[n.activeIndex]?.id??null)),d.view.setItem(se(d,L()))}let le={thrower:e.localActor,origin:new B,direction:new B};return e.authority.handle(`throwDynamite`,(t,n,r)=>(m.throwFrom(t,n,r),le.thrower=t,le.origin.copy(n),le.direction.copy(r),e.events.emit(`dynamiteThrown`,le),!0)),{get hotbar(){return t},get activeIndex(){return n.activeIndex},get leftHandIndex(){return n.leftIndex},get leftHandItemId(){return L()},get dualWielding(){return v4(t[n.activeIndex]?.id??null,L())},get leftHandHint(){return function(e,t,n){return t.leftIndex===null&&n<3&&h4(e,t.activeIndex)}(t,n,i)?p4:null},get pickupHint(){return a},get interactKeyClaimedThisFrame(){return T},countOf(e){return M1(t,e)},spend(e,n){return function(e,t,n){if(n<=0)return!0;if(M1(e,t)<n)return!1;let r=n;for(let n=e.length-1;n>=0&&r>0;n--){let i=e[n];if(!i||i.id!==t)continue;let a=Math.min(i.count,r);r-=a,j1(e,n,a)}return!0}(t,e,n)},dropAt:o.dropAt,dropToStay:o.dropToStay,anyLyingWithin:o.anyLyingWithin,give:ie,isWaitingAsGift:o.isWaitingAsGift,refillMinigun(){A1(t,`minigun`)},refillGuns(e){A1(t,e)},lowestGunRounds(e){return function(e,t){return e[O1(e,t)]?.count??null}(t,e)},rearrangeHotbar(e){e(t),M(),ce()},showThrownDynamite(e,t,n){m.throwFrom(e,t,n)},update(r){var g;if(!z8(e.phase,e.overlay,e.role))return;let{intent:_}=e.player;{let t=e.input,n=_,r=t.aiming;n.attackPressed=r&&t.mousePressedThisFrame||function(e){for(let t of l8)if(e.pressedThisFrame(t))return!0;return!1}(t),n.attackHeld=r&&t.mouseDown||function(e){for(let t of l8)if(e.isDown(t))return!0;return!1}(t),n.interactPressed=t.pressedThisFrame(o8),n.interactHeld=t.isDown(o8),n.dropPressed=t.pressedThisFrame(s8),n.otherHandPressed=t.pressedThisFrame(c8),n.scrollDirection=Math.sign(t.wheelStepsThisFrame);let i=0;for(let e=0;e<u8.length;e++){let n=u8[e];n!==void 0&&t.pressedThisFrame(n)&&(i|=1<<e)}n.slotsPressed=i}let v=!e.player.alive&&_.interactPressed;e.player.alive&&e.overlay===`none`||function(e){e.attackPressed=!1,e.attackHeld=!1,e.interactPressed=!1,e.interactHeld=!1,e.dropPressed=!1,e.otherHandPressed=!1,e.scrollDirection=0,e.slotsPressed=0}(_),w+=r,M(),function(r){for(let e=0;e<6;e++)f8(r.slotsPressed,e)&&A(_4(t,n,e));r.scrollDirection!==0&&A(function(e,t,n){let r=N1(e.activeIndex+t,n);return r===e.leftIndex&&(r=N1(r+t,n)),{activeIndex:r,leftIndex:e.leftIndex}}(n,r.scrollDirection,6)),r.otherHandPressed&&function(){let{hands:r,outcome:a}=function(e,t){let{activeIndex:n,leftIndex:r}=t;return r===n?{hands:{activeIndex:n,leftIndex:null},outcome:`freedLeft`}:h4(e,n)?r===null?{hands:{activeIndex:function(e,t){let n=g4(e,t,e=>m4(e?.id??null)),r=g4(e,t,e=>e===null),i=e.length>1?N1(t+1,e.length):t;return n??r??i}(e,n),leftIndex:n},outcome:`tookLeft`}:{hands:{activeIndex:r,leftIndex:n},outcome:`swapped`}:r===null?{hands:t,outcome:`nothingToHold`}:{hands:{activeIndex:e[n]?n:r,leftIndex:null},outcome:`freedLeft`}}(t,n);a===`nothingToHold`?t[n.activeIndex]&&e.hud.showMessage(`In die linke Hand passen nur Waffen!`,1.5):(A(r),i+=1,e.audio.play(`handSwitch`))}()}(_),function(){let t=function(){let t=e.player.getAim(),n=null,r=ax;for(let i of o.lying){if(i.id===`coin`||N(i,t.origin.x)||Mb(i,e.localActor.seat))continue;h.set(i.restX-t.origin.x,0,i.restZ-t.origin.z);let a=i.restY-t.origin.y;h.y=i.lyingOnShelf?a:wt.clamp(t.direction.y*h.length(),a,0);let o=h.length();if(o>ix||o<1e-4)continue;let s=Math.acos(wt.clamp(h.dot(t.direction)/o,-1,1));s>=r||(r=s,n=i)}return n}();if(o.highlighted=t,!t){c.visible=!1,a=null;return}let n=1+sx*(1+Math.sin(w*ox));t.object.scale.setScalar(n),c.visible=!0,c.position.set(t.restX,t.restY-hb+.02,t.restZ),c.scale.x=.5*n,c.scale.z=.5*n;let r=v1(t.id)&&t.carriedCount>0?` (${t.carriedCount} Schuss)`:``;a=`E – ${n1[t.id].name} nehmen${r}`}(),T=v||_.interactPressed&&(e.team.claimsInteractKey||function(){let n=o.highlighted;if(!n)return!1;if(D1(t,n.id))return e.hud.showMessage(`${n1[n.id].name}: Davon hast du schon zwei dabei!`,1.5),!1;if(!function(e,t,n){return rx(e.map(e=>e?{...e}:null),t,n)!==-1}(t,n.id,n.carriedCount)){let r=n.id===`plank`&&function(e,t){return e.some(e=>e!==null&&e.id===t)}(t,`plank`);return e.hud.showMessage(r?`Mehr Bretter kannst du nicht tragen!`:`Deine Taschen sind voll!`),!1}return s.pickUpFloorItem(e.localActor,n.floorItemId),c.visible=!1,a=null,!0}()),_.dropPressed&&function(){let r=t[n.activeIndex]===null,i=function(e,t){let n=e[t];if(!n||n.id===`coin`)return null;let r=_1(n.id)?n.count:1;return j1(e,t,r),{id:n.id,count:r}}(t,r?n.leftIndex??n.activeIndex:n.activeIndex);if(!i)return;M(),e.audio.play(`itemDrop`);let{position:a,yaw:o}=e.player;x.set(a.x,gb,a.z),C.set(-Math.sin(o),0,-Math.cos(o));let c=function(e,t){return Math.max(0,Math.min(1,e-t))}(e.world.distanceToObstacle(x,C,1+_b),_b);b.set(a.x+C.x*c,gb,a.z+C.z*c),e.world.moveWithCollision(b,0,0,_b),s.dropItem(e.localActor,i.id,b.x,b.z,v1(i.id)?i.count:0)}(),ce(),function(r,i){p=Math.max(0,p-r);for(let e=0;e<f.length;e++)f[e]=Math.max(0,(f[e]??0)-r);u.emptiedGunSecondsLeft=Math.max(0,u.emptiedGunSecondsLeft-r),d.emptiedGunSecondsLeft=Math.max(0,d.emptiedGunSecondsLeft-r);let a=i.attackPressed,o=i.attackHeld||a,c=e.player,l=n.activeIndex,m=n.leftIndex,h=t[l]?.id??null,g=L(),_=v4(h,g)?f4:1;if(m!==null&&g!==null?I(d,m,g,r,o,_):d.view.setMinigunSpinning(!1),h!==null&&_1(h))I(u,l,h,r,o,_);else if(u.view.setMinigunSpinning(!1),!(p>0||(f[l]??0)>0)){if(h===null)o&&g===null&&(P(u,Fy,1),p=Fy.cooldown);else if(a){if(h===`burger`)ne(()=>c.heal(35),c.health>=c.maxHealth,`Du bist schon ganz gesund!`,`eat`);else if(h===`cola`)ne(()=>c.heal(15),c.health>=c.maxHealth,`Du bist schon ganz gesund!`,`drink`);else if(h===`shield`)ne(()=>c.addArmor(50),c.armor>=c.maxArmor,`Deine Rüstung ist schon voll!`,`shieldUp`);else if(h===`invisibilityButton`){let t=c.invisible?R_:L_;ne(()=>{c.becomeInvisible(),e.hud.showMessage(t,2.5)},c.invisibleSecondsLeft>10,e1,`invisibilityStart`)}else if(h===`dynamite`){if(D!==dx)return;let n=c.getAim();if(k&&(j1(t,l),D=l),!s.throwDynamite(e.localActor,n.origin,n.direction))return;j1(t,l),re()}else if(h===`barbedWire`){if(p=ux,O!==dx)return;k&&(j1(t,l),O=l),e.wire.placeInFrontOfPlayer()?(j1(t,l),u.view.playAction(ux)):O!==dx&&!e.authority.awaitsAnswer(`placeWire`)&&oe()}else h===`plank`&&g===null&&(p=ux,e.hud.showMessage(`Bretter sind zum Bauen da – such eine markierte Stelle und drück E.`,2.5))}}}(r,_),M(),ce();let y=(g=e.player.invisibleSecondsLeft)<=0?!1:!t1(g)||Math.floor(g*4*2)%2==1;u.view.setGhostly(y),d.view.setGhostly(y),u.view.update(r),d.view.update(r),l.update(r),m.update(r)}}}(s),s.building=function(e){let t=new pa({color:0xffd54f,transparent:!0,opacity:.3,depthWrite:!1}),n=e.world.buildSpots.map(e=>e.bounds),r=new Set(e.world.zombieEntries.map(e=>e.buildSpot)),i=e.world.buildSpots.map(n=>{let i=function(e){let{minX:t,maxX:n,minZ:r,maxZ:i}=e.bounds,a=FT(e),o=new er;o.position.set((t+n)/2,0,(r+i)/2),o.rotation.y=e.spansX?0:Math.PI/2,o.visible=!1;let s=new er;o.add(s);let c=[],l=0;function u(e,t,n,r,i,a,o,l,u){let d=new ja(ET,e);d.scale.set(t,jT,MT),d.position.set(n,r,i),d.rotation.z=a,s.add(d);let f=c.length%2==0?1:-1;c.push({mesh:d,restRotationZ:a,restY:r,removedFromStage:o,tiltedFromStage:l,damageTilt:u,collapseTilt:f*(.5+c.length%3*.25)})}let d=Math.max(1,Math.ceil(a/NT)),f=(a-AT)/d,p=-a/2+AT/2;for(let e=0;e<=d;e++){let t=new ja(ET,OT.post);t.scale.set(AT,b0,AT),t.position.set(p+e*f,b0/2,0),s.add(t)}PT.forEach((e,t)=>{let n=t===PT.length-1,r=t===1;u(t%2==0?OT.lightPlank:OT.darkPlank,a,0,e,t%2==0?.085:-.085,0,n?1:kT,r?2:1,r?-.07:n?0:.03)});let m=.9400000000000001,h=Math.hypot(f-AT,m),g=Math.atan2(m,f-AT);for(let e=0;e<d;e++){let t=p+(e+.5)*f,n=e%2==0;u(OT.darkPlank,h,t,.63,.13,g,kT,1,n?-.22:.18),u(OT.lightPlank,h,t,.63,-.13,-g,2,1,n?.12:-.2);let r=new ja(ET,OT.nail);r.scale.set(.05,.05,.3),r.position.set(t,.63,0),s.add(r)}function _(e){for(let t of c){t.mesh.visible=l<t.removedFromStage;let n=l>=t.tiltedFromStage?t.damageTilt*l:0;t.mesh.rotation.z=t.restRotationZ+n+t.collapseTilt*e,t.mesh.position.y=t.restY*(1-.8*e)}}return{root:o,setStage(e){l=e,_(0)},setPopUp(e){let t=Math.min(1,Math.max(0,e)),n=Math.max(.02,function(e){let t=e-1;return 1+2.9*t*t*t+1.9*t*t}(t));s.scale.set(1,n,.6+.4*t)},setCollapse(e){let t=Math.min(1,Math.max(0,e));_(t),s.scale.set(1,Math.max(.05,1-.75*t*t),1+.8*t)},setShake(e){s.rotation.x=e}}}(n),a=function(e,t){let{minX:n,maxX:r,minZ:i,maxZ:a}=e.bounds,o=(n+r)/2,s=(i+a)/2,c=function(e,t){let n=[],r=t/2+IT,i=Math.max(1,Math.floor((e+zT)/.5)),a=i*RT+(i-1)*zT;for(let e=0;e<i;e++){let t=-a/2+RT/2+e*.5;for(let e of[-1,1])n.push({along:t,across:e*r,y:.03,lengthAlong:RT,lengthAcross:LT,height:.02})}for(let t of[-1,1])n.push({along:t*(e/2-LT/2),across:0,y:.03,lengthAlong:LT,lengthAcross:r*2,height:.02}),n.push({along:t*(e/2-eE/2),across:0,y:b0/2,lengthAlong:eE,lengthAcross:eE,height:b0});for(let t of[b0-eE/2,b0*.5])n.push({along:0,across:0,y:t,lengthAlong:e-eE*2,lengthAcross:eE,height:eE});return n}(FT(e),function(e){let{minX:t,maxX:n,minZ:r,maxZ:i}=e.bounds;return e.spansX?i-r:n-t}(e)),l=new no(ET,t,c.length),u=new un,d=new B,f=new B,p=new Et;return c.forEach((t,n)=>{e.spansX?(d.set(o+t.along,t.y,s+t.across),f.set(t.lengthAlong,t.height,t.lengthAcross)):(d.set(o+t.across,t.y,s+t.along),f.set(t.lengthAcross,t.height,t.lengthAlong)),u.compose(d,p,f),l.setMatrixAt(n,u)}),l.instanceMatrix.needsUpdate=!0,l.frustumCulled=!1,l.renderOrder=1,l}(n,t);return i.root.position.y=n.baseHeight??0,a.position.y=n.baseHeight??0,e.scene.add(i.root,a),{bounds:n.bounds,boardsUpAnEntry:r.has(n),health:0,maxHealth:120,visual:i,marker:a,popUpSecondsLeft:0,collapseSecondsLeft:0,shakeSecondsLeft:0}}),a=[],o=[],s=new B,c=null,l=null,u=0,d=oE,f=120,p=0,m=!0,h=0,g=e.role===`guest`;function _(){a.length=0;for(let e of i)e.health>0&&a.push(e.bounds);for(let e of o)a.push(e)}function v(t,n){e.audio.play(`hammer`,n?void 0:{position:t.visual.root.position})}function y(e,t){e.health=f,e.popUpSecondsLeft=tE,e.collapseSecondsLeft=0,e.shakeSecondsLeft=0,e.marker.visible=!1,e.visual.setStage(0),e.visual.setShake(0),e.visual.setPopUp(0),e.visual.root.visible=!0,m&&v(e,t),_(),p+=1}function b(e,t,n){e.health=t,e.shakeSecondsLeft=rE,m&&v(e,n),e.visual.setStage(k0(e.health,f)),p+=1}function x(t){e.items.spend(`plank`,t)&&(h=t)}function S(){h=0}function C(){let t=h;h=0;for(let n=0;n<t;n+=1)e.items.give(`plank`)}e.authority.handle(`build`,(t,n)=>{let r=i[n];return!r||r.health>0?!1:(y(r,t===e.localActor),!0)}),e.authority.handle(`repair`,(t,n)=>{let r=i[n];return!r||r.health<=0||k0(r.health,f)===0?!1:(function(t,n){b(t,e.base.workbenchBuilt?f:O0(t.health,f),n)}(r,t===e.localActor),!0)}),e.authority.whenGranted(`build`,S),e.authority.whenGranted(`repair`,S),e.authority.whenDenied(`build`,C),e.authority.whenDenied(`repair`,C);function w(t,n){let r=e.player.getAim().origin;s.set(t-r.x,0,n-r.z);let i=s.length();return e.world.distanceToObstacle(r,s,i)>=i-dE}function T(e,t){if(e.popUpSecondsLeft>0&&(e.popUpSecondsLeft=Math.max(0,e.popUpSecondsLeft-t),e.visual.setPopUp(1-e.popUpSecondsLeft/tE)),e.shakeSecondsLeft>0){e.shakeSecondsLeft=Math.max(0,e.shakeSecondsLeft-t);let n=e.shakeSecondsLeft/rE;e.visual.setShake(iE*n*Math.sin(e.shakeSecondsLeft*aE*Math.PI*2))}e.collapseSecondsLeft>0&&(e.collapseSecondsLeft=Math.max(0,e.collapseSecondsLeft-t),e.visual.setCollapse(1-e.collapseSecondsLeft/nE),e.collapseSecondsLeft===0&&(e.visual.root.visible=!1))}function E(t,n){t.health=n,p+=1,t.health<=0?function(t){t.health=0,t.popUpSecondsLeft=0,t.shakeSecondsLeft=0,t.collapseSecondsLeft=nE,t.marker.visible=!0,t.visual.setShake(0),_(),p+=1,m&&(e.audio.play(`barricadeBreak`,{position:t.visual.root.position}),e.hud.showMessage(`Krach! Eine Barrikade ist kaputt!`,2.5))}(t):(m&&e.audio.play(`barricadeHit`,{position:t.visual.root.position}),t.shakeSecondsLeft=rE,t.visual.setStage(k0(t.health,f)))}function D(e,t){e.health>0&&E(e,function(e,t){return Math.max(0,e-Math.max(0,t))}(e.health,t))}function O(e,t,n){t!==e.health&&(e.health<=0?(y(e,!1),e.health=t,e.visual.setStage(k0(t,f))):t<e.health?E(e,t):n?(e.health=t,e.visual.setStage(k0(t,f))):b(e,t,!1))}return{get hint(){return c},get statusText(){return l},zombieObstacles:a,setEnemyOnlyObstacles(e){o=[...e],_()},barricadeBlocking(e,t,n,r,a){for(let o of i)if(!(o.boardsUpAnEntry||o.health<=0)&&N0(e,t,n,r,a,o.bounds))return o;return null},damage(e,t){for(let n of i)n===e&&D(n,t)},damageInRadius(e,t,n,r){let a=0;for(let o of i)o.health<=0||k3(e,t,o.bounds)>n||(D(o,r),a+=1);return a},barricadeAt(e){for(let t of i)if(t.bounds===e.bounds)return t.health>0?t:null;return null},shared:{get revision(){return p},capture(e){e.maxHealth=f,e.health.length=i.length;for(let t=0;t<i.length;t+=1)e.health[t]=i[t]?.health??0},apply(e,t){m=!t;let n=e.maxHealth!==f;{let t=e.maxHealth;if(t!==f&&t>0){f=t;for(let e of i)e.maxHealth=t}}for(let t=0;t<i.length;t+=1){let r=i[t];r&&O(r,Math.max(0,e.health[t]??0),n)}m=!0}},update(r){if(!z8(e.phase,e.overlay,e.role))return;u+=r,function(){if(g)return;let t=function(e){return Math.round(120*Math.max(1,e))}(e.shop.multipliers.barricadeHealthMultiplier);if(t!==f){for(let e of i)e.health=D0(e.health,f,t),e.maxHealth=t,e.health>0&&e.visual.setStage(k0(e.health,t));f=t,p+=1}}();let a=e.items.countOf(`plank`);(function(t){let r=function(){let t=e.player.getAim(),r=F0(t.origin.x,t.origin.z,t.direction.x,t.direction.z,n,w);return i[r]??null}();if(!r){c=null,l=null;return}let a=E0(r.health,t,f),o=e.input.pressedThisFrame(`KeyE`)&&!e.items.interactKeyClaimedThisFrame&&!e.quest.interactKeyClaimedThisFrame&&!e.shop.interactKeyClaimedThisFrame&&!e.base.interactKeyClaimedThisFrame;o&&a.action===`build`?function(t){h>0||e.items.countOf(`plank`)<2||(g&&x(2),e.authority.commands.build(e.localActor,i.indexOf(t))&&e.items.spend(`plank`,2))}(r):o&&a.action===`repair`&&function(t){h>0||e.items.countOf(`plank`)<1||(g&&x(1),e.authority.commands.repair(e.localActor,i.indexOf(t))&&e.items.spend(`plank`,1))}(r),c=E0(r.health,e.items.countOf(`plank`),f).hint,l=r.health>0?A0(r.health,f):null})(a),function(e,n){let r=n>0?sE+cE*Math.sin(u*lE):oE,i=uE*e;d+=Math.min(i,Math.max(-i,r-d)),t.opacity=d}(r,a);for(let e of i)T(e,r)}}}(s),s.quest=function(e){let t=e.world.questSites,n=[t.powerTable,t.keyChest,t.entranceDoor],r=x6(),i=function(e){let t=new er,n=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,i=e.maxX-e.minX,a=e.maxZ-e.minZ,o=nm-.12;t.position.set(n,0,r);let s=[Dj(t,cj,Sj.tableTop,[i,.12,a],{y:nm-.06}),Dj(t,cj,Sj.tableLeg,[i-.2,.08,a-.2],{y:.25})];for(let e of[-1,1])for(let n of[-1,1])s.push(Dj(t,cj,Sj.tableLeg,[.14,o,.14],{x:e*(i/2-.07),y:o/2,z:n*(a/2-.07)}));Oj(s),Dj(t,cj,Sj.warningStripe,[.03,.072,a],{x:-i/2-.01,y:nm-.06});let c=[],l=nm+tM;for(let{x:e,z:i}of Ij())Dj(t,lj,Sj.socket,[.34,.04,.34],{x:e,y:nm+.02,z:i}),Dj(t,mj,Sj.socketRim,[.36,.36,.2],{x:e,y:nm+.03,z:i,rotationX:Math.PI/2}),c.push(new B(n+e,nm+eM,r+i));let u=function(){let e=Ij();return[...new Set(e.map(e=>e.x))].sort((e,t)=>t-e).map(t=>e.filter(e=>e.x===t).sort((e,t)=>e.z-t.z))}().map(e=>function(e,t){let n=[];e.forEach((t,r)=>{let i=e[r-1];if(i){let e=r%2==0?-1:1;n.push({x:t.x+e*Lj,z:(i.z+t.z)/2})}n.push(t)});let r=e[e.length-1];return r&&n.push({x:Math.sign(r.x)*(Rj/2),z:t}),n}(e,a/2).map(({x:e,z:t})=>new B(n+e,l,r+t))),d=new ja(new bo(2.1,.66),new pa({map:Mj(512,160,e=>{e.fillStyle=`#ffd43b`,e.fillRect(0,0,512,160),e.lineWidth=12,e.strokeStyle=`#22232b`,e.strokeRect(6,6,500,148),jj(e,80,80,120,`#22232b`,`#22232b`),jj(e,432,80,120,`#22232b`,`#22232b`),e.fillStyle=`#22232b`,e.font=`900 104px "Arial Black", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`STROM`,256,86,270)})}));return d.position.set(i/2-.02,zj,0),d.rotation.y=-Math.PI/2,t.add(d),{root:t,stoneRestPositions:c,cableRoutes:u}}(t.powerTable),a=function(e){let t=new er,n=(e.minX+e.maxX)/2,r=(e.minZ+e.maxZ)/2,i=e.maxX-e.minX,a=e.maxZ-e.minZ,o=im-nM;t.position.set(n,0,r);let s=Dj(t,cj,Sj.chestWood,[i,o,a],{y:o/2});for(let e of[-1,1])Dj(t,cj,Sj.chestBand,[i+.03,o+.01,.08],{y:o/2,z:e*(a/2-.14)});let c=Dj(t,cj,Sj.chestInside,[i-.12,.02,a-.12],{y:o-.02});c.visible=!1;let l=new ja(new bo(.34,.34),new pa({map:Mj(128,128,e=>{e.fillStyle=`#22232b`,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),jj(e,64,64,96,`#ffd43b`,`#fff3a0`)}),transparent:!0}));l.position.set(-i/2-.006,o*.5,0),l.rotation.y=-Math.PI/2,t.add(l);let u=new er;u.position.set(i/2,o,0),t.add(u);let d=Dj(u,cj,Sj.chestWood,[i,nM,a],{x:-i/2,y:nM/2});for(let e of[-1,1])Dj(u,cj,Sj.chestBand,[i+.03,.21000000000000002,.08],{x:-i/2,y:nM/2,z:e*(a/2-.14)});return Dj(u,cj,Sj.chestBand,[.04,.16,.18],{x:-i-.01,y:.08}),Dj(u,lj,Sj.keyhole,[.06,.03,.06],{x:-i-.03,y:.1,rotationZ:Math.PI/2}),Dj(u,cj,Sj.keyhole,[.03,.07,.03],{x:-i-.03,y:.06}),Oj([s,d]),{root:t,cablePorts:[Rj/2,-.1].map(t=>new B(n+t,o*.75,e.minZ-.01)),keyRestPosition:new B(n,o*.6,r),setLidOpen(e){u.rotation.z=-1.35*e,c.visible=e>0}}}(t.keyChest),o=i.cableRoutes.map((e,t)=>{let n=a.cablePorts[t];return function(e){let t=new er,n=[];for(let r=0;r+1<e.length;r++){let i=e[r],a=e[r+1];if(!i||!a)continue;let o=a.clone().sub(i),s=o.length();o.normalize();let c=new ja(lj,Sj.cable);c.quaternion.setFromUnitVectors(iM,o),c.visible=!1,t.add(c),n.push({mesh:c,start:i.clone(),direction:o,length:s})}let r=new B;return e[0]&&r.copy(e[0]),{root:t,setGrowth(e){n.forEach((t,i)=>{let a=function(e,t,n){return Math.min(1,Math.max(0,e*n-t))}(e,i,n.length);if(t.mesh.visible=a>0,a<=0)return;let o=t.length*a;t.mesh.scale.set(rM,o,rM),t.mesh.position.copy(t.start).addScaledVector(t.direction,o/2),r.copy(t.start).addScaledVector(t.direction,o)})},copyHeadPosition(e){e.copy(r)}}}(n?[...e,n]:e)}),s=i.stoneRestPositions.map(e=>{let t=Aj(Sj.placedStone);return t.position.copy(e),t.visible=!1,t}),c=function(){let e=new er;return Dj(e,pj,Sj.key,[.22,.22,.22],{y:.2}),Dj(e,cj,Sj.key,[.06,.4,.06],{y:-.09}),Dj(e,cj,Sj.key,[.13,.06,.06],{x:.08,y:-.26}),Dj(e,cj,Sj.key,[.1,.06,.06],{x:.065,y:-.15}),Dj(e,uj,Sj.keyHalo,[.8,.8,.8]),e}();c.visible=!1;let l=new js(8254463,0,7,1);l.position.set((t.powerTable.minX+t.powerTable.maxX)/2-.6,kM,(t.powerTable.minZ+t.powerTable.maxZ)/2),e.scene.add(i.root,a.root,c,l,...s);for(let t of o)e.scene.add(t.root);let u=function(e,t){let n=[];for(let r=0;r<t;r++){let t=new ja(dj,Sj.spark);t.visible=!1,e.add(t),n.push({mesh:t,velocity:new B,secondsLeft:0})}let r=0;return{burst(e,t){for(let i=0;i<t;i++){let t=n[r];if(r=(r+1)%n.length,!t)return;let i=Math.random()*Math.PI*2,a=oM*(.5+Math.random()*.5);t.velocity.set(Math.cos(i)*a,oM*(.4+Math.random()*.6),Math.sin(i)*a),t.mesh.position.copy(e),t.mesh.visible=!0,t.secondsLeft=aM*(.6+Math.random()*.4)}},update(e){for(let t of n)t.secondsLeft<=0||(t.secondsLeft-=e,t.secondsLeft<=0?t.mesh.visible=!1:(t.velocity.y-=sM*e,t.mesh.position.addScaledVector(t.velocity,e),t.mesh.scale.setScalar(cM*Math.min(1,t.secondsLeft/(aM*.5)))))}}}(e.scene,xM),d=[],f=Array.from({length:6},()=>`missing`),p=new B,m=new B,h=new B,g=(t.keyChest.minX+t.keyChest.maxX)/2,_=(t.keyChest.minZ+t.keyChest.maxZ)/2,v=nb(r),y=null,b=!1,x=!1,S=0,C=0,w=0,T=0,E=0,D=!1,O=!1,k=0,A=0,j=0,M=0,N=!0,P=e.role===`guest`;function ee(t,n){N&&e.hud.showMessage(t,n)}function te(t){N&&e.audio.play(t)}function F(){j+=1,v=nb(r);for(let e=0;e<f.length;e++)f[e]=T6(r,e)}function I(t,n,r,i,a,o){let s=n===`stone`?function(){let e=Aj(Sj.lyingStone);return kj(e,Sj.stoneHalo,Sj.stoneBeam),e}():function(){let e=new er;return[-.06,0,.06].forEach((t,n)=>{let r=.36-n*.02;Dj(e,fj,Sj.cable,[r,r,.3],{y:t,rotationX:Math.PI/2})}),Dj(e,cj,Sj.plug,[.09,.09,.14],{x:.2,y:.12}),Dj(e,cj,Sj.steel,[.02,.02,.08],{x:.18,y:.12,z:.1}),Dj(e,cj,Sj.steel,[.02,.02,.08],{x:.22,y:.12,z:.1}),kj(e,Sj.cableHalo,Sj.cableBeam),e}(),c=i+lM;s.position.set(r,c,a),e.scene.add(s),d.push({pickupId:t,kind:n,object:s,position:s.position,restY:c,bobPhase:Math.random()*Math.PI*2,secondsLying:o,magnetized:!1})}function ne(e,t,n,i,a=0){P||(M=M>=zM?1:M+1,I(M,e,t,n,i,a),e===`stone`&&(r.stonesLying+=1),F())}function L(t){let n=d[t];if(!n)return null;e.scene.remove(n.object);let r=d.pop();return r&&r!==n&&(d[t]=r),n}function re(t){m.set(t.x,0,t.z),e.world.moveWithCollision(m,0,0,_M),ne(`stone`,m.x,0,m.z)}function ie(t,n){let i=L(t);i&&(i.kind===`stone`?(--r.stonesLying,r.stonesCarried+=1,ov(n.kind)?(e.audio.play(`stonePickup`),e.hud.showMessage(rb(r),3.5)):(e.audio.play(`stonePickup`,{position:n.position}),e.hud.showMessage(function(e){return`${Tf(e)} hat einen Stromstein gefunden und bringt ihn zum Stromtisch!`}(n.nameIndex),RM))):(r.cablesFound+=1,ov(n.kind)?(e.audio.play(`itemPickup`),e.hud.showMessage(tb(r.cablesFound),3.5)):(e.audio.play(`itemPickup`,{position:n.position}),e.hud.showMessage(function(e){return`${Tf(e)} hat ein Stromkabel gefunden und bringt es zum Stromtisch!`}(n.nameIndex),RM))),F())}function ae(e,t,n){if(t.state!==`up`)return!1;for(let r=0;r<d.length;r+=1){let i=d[r];if(i&&i.kind===e&&!(Math.hypot(i.position.x-t.position.x,i.position.z-t.position.z)>n))return ie(r,t),!0}return!1}function oe(t,n){let r=null,i=1/0;for(let a of e.actors){if(!ov(a.kind)||a.state!==`up`)continue;let e=Math.hypot(a.position.x-t,a.position.z-n);e>=i||(r=a,i=e)}return r}function se(t,n){let r=e.player.getAim().origin;p.set(t-r.x,0,n-r.z);let i=p.length();return e.world.distanceToObstacle(r,p,i)>=i-yM}function ce(t){var n;let r=s[t];r&&(r.visible=!0,N&&(e.audio.play(`stonePlaced`),u.burst(r.position,bM),e.hud.showMessage((n=t+1)>=6?`Alle 6 Stromsteine liegen auf dem Tisch!`:`Stromstein ${n} von 6 liegt auf dem Tisch!`,3)))}function le(){r.circuit=`connecting`,C=0,w=0}function ue(){r.hasKey=!0,c.visible=!1,te(`keyPickup`),ee(`Du hast den Schlüssel! Lauf zur Tür!`,4),F()}function de(){r.keyHasRisen&&!r.hasKey&&ue()}function fe(){r.doorUnlocked=!0,e.world.unlockDoors(),te(`doorUnlock`),ee(`Die Tür ist offen! Lauf raus!`,4)}e.authority.handle(`questInteract`,(e,t)=>{let n=nN[t];if(!n)return!1;let{action:i}=z6(n,r);return i===`none`||!ov(e.kind)&&i!==`placeStone`?!1:(function(e){e===`placeStone`?!s[r.stonesPlaced]||r.stonesCarried<=0||(--r.stonesCarried,r.stonesPlaced+=1,ce(r.stonesPlaced-1)):e===`connectCable`?le():e===`takeKey`?de():e===`unlockDoor`&&fe(),F()}(i),!0)});function pe(){r.circuit=`closed`,E=0;for(let e of o)e.setGrowth(1);if(l.intensity=OM,c.position.copy(a.keyRestPosition),c.visible=!0,te(`chestOpen`),N)for(let e of a.cablePorts)u.burst(e,bM/2);ee(`Die Kiste ist offen! Hol dir den Schlüssel!`,4),F()}let me={get revision(){return j},capture(e){Object.assign(e.progress,r),e.pickups.length=0;for(let t of d)e.pickups.push({pickupId:t.pickupId,kind:t.kind,x:t.position.x,surfaceY:t.restY-lM,z:t.position.z})},apply(e,t){N=!t,function(e){for(let t=d.length-1;t>=0;--t){let n=d[t]?.pickupId;e.some(e=>e.pickupId===n)||L(t)}for(let t of e)d.some(e=>e.pickupId===t.pickupId)||I(t.pickupId,t.kind,t.x,t.surfaceY,t.z,0)}(e.pickups),function(e){e.stonesPlaced===r.stonesPlaced&&e.stonesCarried>r.stonesCarried&&(te(`stonePickup`),ee(rb(e),3.5)),e.cablesFound>r.cablesFound&&(te(`itemPickup`),ee(tb(e.cablesFound),3.5));for(let t=r.stonesPlaced;t<e.stonesPlaced;t+=1)ce(t);let t=r.circuit,n=r.hasKey,i=r.doorUnlocked;r.stonesLying=e.stonesLying,r.stonesCarried=e.stonesCarried,r.stonesPlaced=e.stonesPlaced,r.cablesFound=e.cablesFound,r.keyHasRisen=e.keyHasRisen,e.circuit===`connecting`&&t===`open`&&le(),e.circuit===`closed`&&t!==`closed`&&(pe(),N||(E=1.0499999999999998)),e.hasKey&&!n&&ue(),e.doorUnlocked&&!i&&fe(),F()}(e.progress),N=!0}};e.events.on(`nightStart`,()=>{D=!0,O=!1}),e.events.on(`dayStart`,()=>{let n=D;D=!1,P||n&&function(e,t){return S6(e)&&!t}(r,O)&&(function(t,n,r){let i=n[C6(n.length,e.random())];i&&ne(t,i.x,i.y,i.z,r)}(`stone`,t.lostStoneSpots,-10.5),k=LM)});for(let n of w6(t.stoneSpots.length,0,e.random)){let e=t.stoneSpots[n];e&&ne(`stone`,e.x,e.y,e.z)}for(let n of D6(t.cableSpots,15,e.random)){let e=t.cableSpots[n];e&&ne(`cable`,e.x,e.y,e.z)}return Ej(0),{get hint(){return y},get hintOffersAction(){return b},get interactKeyClaimedThisFrame(){return x},get objective(){return v},stoneSlots:f,get cablesFound(){return r.cablesFound},get hasKey(){return r.hasKey},pickups:d,takeLyingStone:(e,t)=>ae(`stone`,e,t),takeLyingCable:(e,t)=>ae(`cable`,e,t),zombieKilled(t,n){(function(e,t,n,r){return S6(e)?r<.15||n&&!t:!1})(r,O,n,e.random())&&(O=!0,re(t),e.hud.showMessage(eN,3))},robotDefeated(e){return function(e){return S6(e)}(r)?(O=!0,re(e),!0):!1},shared:me,update(t){z8(e.phase,e.overlay,e.role)&&(S+=t,function(e){Sj.lyingStone.emissiveIntensity=Cj+wj*e,Sj.stoneHalo.opacity=.18+.1*e}(.5+.5*Math.sin(S*vM)),function(e){for(let t=d.length-1;t>=0;t--){let n=d[t];if(!n)continue;let r=n.object;n.secondsLying+=e,r.rotation.y+=fM*e;let i=oe(r.position.x,r.position.z),a=i?i.position:r.position,o=a.x-r.position.x,s=a.z-r.position.z,c=i?Math.hypot(o,s):1/0;if(c<=pM&&(n.magnetized=!0),!n.magnetized||!i){r.position.y=n.restY+Math.sin(S*dM+n.bobPhase)*uM;continue}if(c<=mM){P||ie(t,i);continue}let l=Math.min(1,hM*e/c);r.position.x+=o*l,r.position.z+=s*l,r.position.y+=(a.y+gM-r.position.y)*Math.min(1,e*8)}}(t),function(){x=!1,y=null,b=!1;let t=function(){let t=e.player.getAim(),r=nN[F0(t.origin.x,t.origin.z,t.direction.x,t.direction.z,n,se)]??null;return r===`door`&&!function(){let{world:t,player:n}=e;return t.doorsClosed&&!t.doorsUnlocked&&t.isInsideShop(n.position.x,n.position.z)}()?null:r}();if(!t)return;let i=z6(t,r);if(y=i.hint,!(b=i.action!==`none`)||!e.input.pressedThisFrame(`KeyE`)||e.items.interactKeyClaimedThisFrame)return;x=!0,e.authority.commands.questInteract(e.localActor,nN.indexOf(t));let a=z6(t,r);y=a.hint,b=a.action!==`none`}(),function(t){if(r.circuit!==`connecting`)return;C+=t;let n=Math.min(1,C/CM);for(let e of o)e.setGrowth(n);let i=Math.min(1,C/SM),a=Math.random()*TM;Ej(i*EM+a),l.intensity=OM*i*(.5+a),(w-=t)<=0&&(w=wM,T+=1,o[T%o.length]?.copyHeadPosition(h),e.audio.play(`cableCrackle`,{position:h}),u.burst(h,1)),C>=SM&&!P&&pe()}(t),function(e){if(r.circuit!==`closed`||(Ej(EM+DM*Math.sin(S*vM)),E<2.05&&(E+=e,a.setLidOpen(rN(E/AM))),r.hasKey))return;let t=rN((E-jM)/MM);if(c.position.y=a.keyRestPosition.y+t*NM+t*PM*Math.sin(S*dM),c.rotation.y+=FM*e,P)return;!r.keyHasRisen&&t>=1&&(j+=1),r.keyHasRisen=t>=1;let n=oe(g,_);n&&Math.hypot(n.position.x-g,n.position.z-_)<=IM&&de()}(t),u.update(t),function(t){k<=0||(k-=t)>0||e.hud.showMessage(tN,5)}(t),function(t){if(!r.doorUnlocked||P)return;let n=0,i=0;for(let t of e.actors)ov(t.kind)&&t.state===`up`&&(n+=1,e.world.isOutsidePastDoor(t.position.z)&&(i+=1));A=i>0?A+t:0,function(e,t,n){return t<=0?!1:t>=e||n>=20}(n,i,A)&&(e.phase=`won`)}(t))}}}(s),s.shop=function(e){let t=e.world.upgradeKiosk,n=[t],r=Ew(Tw());r.root.position.set((t.minX+t.maxX)/2,0,(t.minZ+t.maxZ)/2),e.scene.add(r.root);let i=new B,a=o6(),o=f6(a),s=[],c=`upgrades`,l=null,u=!1,d=0,f=null,p=null,m=null,h=!1,g=-1,_=0,v=0,y=null,b=Array.from({length:4},()=>null),x=e.role===`guest`;function S(){return e.overlay===`shopping`}function C(t){return{carriedRounds:e.items.lowestGunRounds(t),waitingOnFloor:e.items.isWaitingAsGift(t)}}function w(){return{carriedMinigunRounds:e.items.lowestGunRounds(`minigun`),minigunWaitingOnFloor:e.items.isWaitingAsGift(`minigun`),pistol:C(`pistol`),rifle:C(`rifle`)}}function T(t){S()&&t!==c&&(c=t,e.audio.play(`menuClick`),E())}function E(){s=function(e,t,n){return A3.map(r=>function(e,t,n,r){var i;let a=m6(e,t,r),o=a.available&&n>=a.price,s,c;return a.available?o?(s=`buyable`,c=null):(s=`tooExpensive`,c=(i=a.price-n)===1?`Dir fehlt 1 Münze`:`Dir fehlen ${i} Münzen`):(s=a.reason,c=c6(t)&&a.reason===`pickUpFirst`?e6[t].pickUpFirst:y6[a.reason]),{id:t,page:P3(t),key:F3(t),...function(e,t,n){if(s6(t))return i6[t];if(t===`barbedWire`)return a6;if(t===`laserSword`)return e.laserSwordUnlocked?{icon:`⚡`,title:`Laserschwert – freigeschaltet`,effect:`Liegt ab jetzt manchmal im Regal`}:{icon:`⚡`,title:`Laserschwert`,effect:`Das stärkste Schwert – du bekommst es sofort`};if(t===`morgenstern`)return e.morgensternUnlocked?{icon:`🔨`,title:`Morgenstern – freigeschaltet`,effect:`Liegt ab jetzt manchmal im Regal`}:{icon:`🔨`,title:`Morgenstern`,effect:`Schwere Stachelkugel – haut Zombies weit weg`};if(t===`dynamite`)return e.dynamiteUnlocked?{icon:`🧨`,title:`Dynamit kaufen`,effect:`3 Stangen zum Werfen`}:{icon:`🧨`,title:`Dynamit`,effect:`Wirf es und BUMM! Du bekommst 3 Stangen`};if(c6(t)){let r=e6[t],i=n[t];return l6(e,t)?i.carriedRounds===null?{icon:r.icon,title:r.ammoTitle,effect:i.waitingOnFloor?r.onFloor:r.replacement}:{icon:r.icon,title:r.ammoTitle,effect:r.refill}:{icon:r.icon,title:r.title,effect:r.effect}}return e.laserSwordUnlocked?e.minigunUnlocked?n.carriedMinigunRounds===null&&n.minigunWaitingOnFloor?{icon:`🔫`,title:`Minigun-Munition`,effect:`Deine Minigun liegt noch auf dem Boden`}:n.carriedMinigunRounds===null?{icon:`🔫`,title:`Minigun-Munition`,effect:`Du hast keine Minigun dabei – hier ist eine neue`}:{icon:`🔫`,title:`Minigun-Munition`,effect:`Füllt deine Minigun wieder ganz auf`}:{icon:`🔫`,title:`Minigun`,effect:`Schießt blitzschnell – mit 300 Schuss`}:{icon:`🔒`,title:`Minigun`,effect:`Schießt blitzschnell`}}(e,t,r),...s6(t)?{level:e.levels[t],maxLevel:u6(t)}:t===`barbedWire`?{level:0,maxLevel:0}:{level:(c6(t)?l6(e,t):p6(e,t))?1:0,maxLevel:1},price:a.available?a.price:null,status:s,statusText:c,buyable:o}}(e,r,t,n))}(a,e.player.coins,w())}function D(){let t=e.player.coins;t!==g&&(g=t,h=function(e,t){return A3.some(n=>{let r=m6(e,n,b6),i=r.available&&(r.effect.kind===`buyDynamite`||r.effect.kind===`buyBarbedWire`);return r.available&&!i&&t>=r.price})}(a,t))}function O(){e.overlay=tx(e.phase,e.overlay)}function k(){S()&&!e.input.pointerLocked&&(e.overlay=`none`,e.input.requestPointerLock(O),m&&e.hud.showMessage(m,_F),m=null)}function A(t){return x?function(t){if(!S()||y)return!1;let n=h6(a,t,e.player.coins,w());return n.ok?(y={cardId:t,state:n.state,price:n.price,effect:n.effect},e.authority.commands.buyCard(e.localActor,t)):(e.audio.play(`cannotAfford`),!1)}(t):e.authority.commands.buyCard(e.localActor,t)}function j(e){a=e,o=f6(a),g=-1,D(),S()&&E()}function M(t,n,r){e.audio.play(`purchase`),a=n,o=f6(a),v+=1;let i=function(t){let{player:n,items:r}=e;if(t.kind===`upgrade`)return t.upgrade===`maxHealth`?(n.increaseMaxHealth(25),n.heal(n.maxHealth)):t.upgrade===`speedShoes`&&n.setSpeedMultiplier(o.speedMultiplier),!0;if(t.kind===`refillMinigun`)return r.refillMinigun(),!0;if(t.kind===`refillGun`)return r.refillGuns(t.gun),!0;if(t.kind===`buyGun`||t.kind===`newGun`)return r.give(t.gun);if(t.kind===`unlockMorgenstern`)return r.give(`morgenstern`);if(t.kind===`unlockDynamite`||t.kind===`buyDynamite`){let e=!0;for(let t=0;t<3;t+=1)e=r.give(`dynamite`)&&e;return e}if(t.kind===`buyBarbedWire`){let e=!0;for(let t=0;t<3;t+=1)e=r.give(`barbedWire`)&&e;return e}return r.give(t.kind===`unlockLaserSword`?`laserSword`:`minigun`)}(r);p=function(e,t){if(e.kind===`upgrade`)return`${i6[e.upgrade].title} gekauft!`;if(e.kind===`refillMinigun`)return`Deine Minigun ist wieder voll!`;if(e.kind===`refillGun`)return e6[e.gun].refilled;if(e.kind===`buyGun`||e.kind===`newGun`)return t?e6[e.gun].inPockets:e6[e.gun].behindYou;if(e.kind===`unlockMorgenstern`)return t?`Der Morgenstern steckt jetzt in deiner Tasche!`:`Deine Taschen sind voll – der Morgenstern liegt hinter dir auf dem Boden!`;if(e.kind===`unlockDynamite`||e.kind===`buyDynamite`)return t?`3 Stangen Dynamit stecken jetzt in deiner Tasche!`:`Deine Taschen sind voll – Dynamit liegt hinter dir auf dem Boden!`;if(e.kind===`buyBarbedWire`)return t?`3 Rollen Stacheldraht stecken jetzt in deiner Tasche!`:`Deine Taschen sind voll – Stacheldraht liegt hinter dir auf dem Boden!`;let n=e.kind===`unlockLaserSword`;return t?`${n?`Das Laserschwert`:`Die Minigun`} steckt jetzt in deiner Tasche!`:`Deine Taschen sind voll – ${n?`das Laserschwert`:`die Minigun`} liegt hinter dir auf dem Boden!`}(r,i),i||(m=p),d+=1,f=t,g=-1,D(),E()}return e.authority.handle(`buyCard`,(t,n)=>{if(t!==e.localActor||!S())return!1;let r=h6(a,n,e.player.coins,w());return!r.ok||!e.player.spendCoins(r.price)?(e.audio.play(`cannotAfford`),!1):(M(n,r.state,r.effect),!0)}),e.authority.whenGranted(`buyCard`,t=>{let n=y;if(y=null,!n)return;if(!e.player.spendCoins(function(e,t){return Math.min(e,t)}(n.price,t))){e.audio.play(`cannotAfford`);return}let r=function(e,t){return{strongBarricadesLevel:Math.max(e.strongBarricadesLevel,t.strongBarricadesLevel),laserSwordUnlocked:e.laserSwordUnlocked||t.laserSwordUnlocked,minigunUnlocked:e.minigunUnlocked||t.minigunUnlocked,morgensternUnlocked:e.morgensternUnlocked||t.morgensternUnlocked,dynamiteUnlocked:e.dynamiteUnlocked||t.dynamiteUnlocked}}(fb(n.state),fb(a));M(n.cardId,pb(n.state,r),n.effect)}),e.authority.whenDenied(`buyCard`,()=>{y&&(y=null,e.audio.play(`cannotAfford`),S()&&E())}),e.input.onKeyPressed(e=>{if(!S())return!1;if(fF.includes(e))return k(),!0;let t=function(e,t){let n=I3.includes(e)?1:L3.includes(e)?-1:0;if(n===0)return null;let r=j3.length;return j3[(j3.indexOf(t)+n+r)%r]??null}(e,c);if(t!==null)return T(t),!0;let n=function(e,t){let n=/^Digit([1-9])$/.exec(e);return n?N3[t][Number(n[1])-1]??null:null}(e,c);return n!==null&&(A(n),!0)}),{get hint(){return l},get interactKeyClaimedThisFrame(){return u},get isOpen(){return S()},get cards(){return s},get page(){return c},showPage:T,get purchaseCount(){return d},get lastBoughtCardId(){return f},get purchaseMessage(){return p},get hasAffordableUpgrade(){return h},get multipliers(){return o},buy:A,close:k,isUnlocked:e=>p6(a,e),shared:{get revision(){return v},capture(e){Object.assign(e,fb(a))},apply(e){mb(e,fb(a))||j(pb(a,e))},priceForRemote(e,t,n){let r=b[e];if(r===void 0)return-1;let i=v6(pb(r??o6(),fb(a)),t,n);return i.ok?i.price:-1},grantToRemote(e,t,n){let r=b[e];if(r===void 0)return-1;let i=v6(pb(r??o6(),fb(a)),t,n);if(!i.ok)return-1;b[e]=i.state;let o=fb(i.state);return mb(o,fb(a))||(v+=1,j(pb(a,o))),i.price},meleeDamageMultiplierOfSeat(e){let t=b[e];return t?d6(t):1},forgetSeat(e){e>=0&&e<b.length&&(b[e]=null)}},update(a){z8(e.phase,e.overlay,e.role)&&(_+=a,r.setGlow(mF+hF*Math.sin(_*gF)),D(),function(){if(u=!1,!function(){let r=e.player.getAim();return e.base.kioskIsTargeted||F0(r.origin.x,r.origin.z,r.direction.x,r.direction.z,n)===0&&function(){let n=e.player.getAim().origin;i.set(wt.clamp(n.x,t.minX,t.maxX)-n.x,0,wt.clamp(n.z,t.minZ,t.maxZ)-n.z);let r=i.length();return e.world.distanceToObstacle(n,i,r)>=r-pF}()}()){l=null;return}let{position:r}=e.player,a=!e.base.isSheltered(r.x,r.z)&&e.enemies.anyWithin(r.x,r.z,dF);l=a?uF:lF,!e.input.pressedThisFrame(`KeyE`)||e.items.interactKeyClaimedThisFrame||e.quest.interactKeyClaimedThisFrame||(u=!0,a||(p=null,m=null,E(),e.overlay=`shopping`,e.input.releasePointerLock()))}())}}}(s),s.base=function(e){let{world:t,scene:n}=e,r=t.baseCorner;n.add(function(e){let t=e.maxX-e.minX,n=e.maxZ-e.minZ,r=MC(e),i=6-kC,a=[Z(X.kerb,t,EC,DC,e.minX+t/2,EC/2,e.minZ+DC/2),Z(X.kerb,DC,EC,n,e.maxX-DC/2,EC/2,e.minZ+n/2),Z(X.signBoard,6.2,1.3999999999999997,AC*2,r.x,4.5,r.z),Z(X.metal,.06,i,.06,r.x-OC/2+.6,kC+i/2,r.z),Z(X.metal,.06,i,.06,r.x+OC/2-.6,kC+i/2,r.z)].map(e=>e.geometry),o=new ja(d4([...function(e){let t=[],n=Math.round((e.maxX-e.minX)/wC),r=Math.round((e.maxZ-e.minZ)/wC),i=(e.maxX-e.minX)/n,a=(e.maxZ-e.minZ)/r;for(let o=0;o<n;o+=1)for(let n=0;n<r;n+=1){let r=(o+n)%2==0?X.floorLight:X.floorDark,s=new un().makeScale(i,1,a).setPosition(e.minX+(o+.5)*i,TC,e.minZ+(n+.5)*a);t.push(U(LS,r,s))}return t}(e),...a]),new No({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return o.receiveShadow=!0,o}(r),function(e,t){let n=MC(e),r=1.1999999999999997;return new ja(d4([new bo(OC,r).applyMatrix4(new un().setPosition(n.x,4.5,n.z+.08)),new bo(OC,r).applyMatrix4(new un().makeRotationY(Math.PI).setPosition(n.x,4.5,n.z-.08))]),new pa({map:t}))}(r,function(){let e=document.createElement(`canvas`);e.width=1024,e.height=208;let t=e.getContext(`2d`);t&&(t.fillStyle=`#2b8a3e`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#ffffff`,t.lineWidth=8,t.strokeRect(14,14,e.width-28,e.height-28),t.textBaseline=`middle`,t.textAlign=`center`,t.font=`${Math.round(e.height*.6)}px sans-serif`,t.fillText(`🏠`,e.width*.13,e.height*.54),t.fillStyle=`#ffffff`,t.font=`900 ${Math.round(e.height*.56)}px "Arial Black", Arial, sans-serif`,t.fillText(`DEINE BASIS`,e.width*.58,e.height*.54,e.width*.72));let n=new uo(e);return n.colorSpace=Le,n.anisotropy=4,n}()));let i=new No({vertexColors:!0,emissive:3811866,emissiveIntensity:.45}),a=function(e){return new pa({color:e,transparent:!0,opacity:.4,depthWrite:!1})}(rT),o=new Map,s=new er;n.add(s);let c=0,l=t.furniturePlots.map(e=>{var t=e.kind;let r=t===`chest`?8:t===`weaponRack`?4:0,l=fC(e,i,r),u=function(e,t){let n=Math.max(yC,e.bounds.maxX-e.bounds.minX),r=Math.max(yC,e.bounds.maxZ-e.bounds.minZ),i=SC(e),a=[],o=(e,t,n,r,i,o)=>{a.push(FS.clone().applyMatrix4(new un().makeScale(e,t,n).setPosition(r,i,o)))};for(let e of[-1,1]){for(let t of xC(n))o(mC,.02,pC,t,gC,e*r/2);for(let t of xC(r))o(pC,.02,mC,e*n/2,gC,t);for(let t of[-1,1])o(_C,i,_C,e*n/2,i/2,t*r/2);o(n,_C,_C,0,i,e*r/2),o(_C,_C,r,e*n/2,i,0)}let s=new ja(d4(a),t);return s.position.set((e.bounds.minX+e.bounds.maxX)/2,0,(e.bounds.minZ+e.bounds.maxZ)/2),s.renderOrder=1,s}(e,a),d=function(e){let t=new oa(e);return t.scale.setScalar(.55),t}(function(e){let t=o.get(e);if(t)return t;let n=new Mi({map:function(e){let t=document.createElement(`canvas`);t.width=CC,t.height=CC;let n=t.getContext(`2d`);if(n){let t=CC/2;n.fillStyle=`rgba(255, 255, 255, 0.92)`,n.beginPath(),n.arc(t,t,58,0,Math.PI*2),n.fill(),n.lineWidth=8,n.strokeStyle=`#2f9e44`,n.stroke(),n.textAlign=`center`,n.textBaseline=`middle`,n.font=`${Math.round(CC*.52)}px sans-serif`,n.fillStyle=`#000000`,n.fillText(P1[e].icon,t,t*1.08)}let r=new uo(t);return r.colorSpace=Le,r}(e),transparent:!0,depthWrite:!1});return o.set(e,n),n}(e.kind)),f=SC(e)+iT;d.position.set(u.position.x,f,u.position.z),n.add(l.root),s.add(u,d);let p=null;if(r>0){let t=function(e){return Array.from({length:e},()=>null)}(r),{name:n,icon:i}=P1[e.kind];e.kind===`chest`&&(c+=1);let a=e.kind===`weaponRack`;p={slots:t,name:n,openHint:`E – ${n} öffnen`,rules:a?g0:h0,view:{title:a?n:`${n} ${c}`,icon:i,weaponsOnly:a,slots:t}}}return{spec:e,visual:l,marker:u,icon:d,iconRestY:f,storage:p,stepsDone:0,trapDurability:0}}),u=l.map(e=>e.spec.kind),d=l.map(()=>0),f=[...l.map(()=>ST),...t.buildSpots.map(e=>e.bounds)],p=l.map(()=>ST),m=l.filter(e=>e.spec.kind===`spikeTrap`),h=l.find(e=>e.spec.kind===`lamp`)??null,g=l.filter(e=>gm(e.spec.kind)),_=l.find(e=>e.spec.kind===`entranceCurtain`)??null,v=l.find(e=>e.spec.kind===`sofa`)??null,y=l.find(e=>e.spec.kind===`tv`)??null,b=l.find(e=>e.spec.kind===`flag`)??null,x=l.find(e=>e.spec.kind===`workbench`)??null,S=l.find(e=>e.spec.kind===`weaponRack`)??null,C=function(e){let t=new ja(d4([Z(X.darkWood,.06,.5,.06,0,.25,0).geometry,Z(X.darkMetal,.3,.14,.14,.04,.52,0).geometry]),e),n=new er;return n.visible=!1,n.add(t),{root:n,setSwing(e){let n=Math.min(1,Math.max(0,e));t.rotation.z=-.3-1.2*Math.abs(Math.sin(n*Math.PI*2))}}}(i);n.add(C.root);let w=function(){let e=new ja(FS,new pa({color:0xfff3bf}));return e.scale.set(.34,.22,.34),e.position.y=cC,e.visible=!1,e}(),T=new js(cT,0,lT,1);h&&(h.visual.root.add(w),T.position.set(h.marker.position.x,cC,h.marker.position.z),n.add(T));let E=function(e,t){let n=document.createElement(`canvas`);n.width=Aw,n.height=jw;let r=n.getContext(`2d`),i=new uo(n);i.colorSpace=Le;let a=new ja(new bo(e,t),new pa({map:i}));return a.visible=!1,{mesh:a,showPicture(e,t){if(a.visible=!0,!r)return;let n=function(e){return Dw[Math.floor(Math.max(0,e)/6)%Dw.length]??`fish`}(e);n===`fish`?function(e,t){Pw(e,`#1c7ed6`),e.fillStyle=`#ffe8a3`,e.fillRect(0,94,Aw,14);for(let n=0;n<3;n+=1){let r=(t*(26+n*9)+n*70)%242-25,i=24+n*25+Math.sin(t*2+n)*5;Fw(e,n===0?`#ff922b`:n===1?`#ffd43b`:`#f783ac`,r,i,10),e.fillRect(r-20,i-7,10,14),Fw(e,`#212529`,r+4,i-3,2)}}(r,e):n===`ball`?function(e,t){Pw(e,`#74c0fc`),e.fillStyle=`#40c057`,e.fillRect(0,82,Aw,26);let n=t*.35%2,r=20+(n<1?n:2-n)*152,i=72-Math.abs(Math.sin(t*3))*50;Fw(e,`#fa5252`,r,i,13),Fw(e,`#ffffff`,r-4,i-4,4)}(r,e):n===`rocket`?function(e,t){Pw(e,`#1a1b4b`),e.fillStyle=`#ffffff`;for(let n=0;n<14;n+=1)e.fillRect(n*53%Aw,(n*31+t*30)%jw,2,2);let n=Aw/2+Math.sin(t*1.4)*30;Fw(e,Math.floor(t*6)%2==0?`#ff922b`:`#ffd43b`,n,84,9),e.fillStyle=`#e9ecef`,e.fillRect(n-9,36,18,42),Fw(e,`#fa5252`,n,36,9),Fw(e,`#339af0`,n,52,5)}(r,e):function(e,t){Pw(e,`#fff3bf`),e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#e8590c`,e.font=`900 16px Arial, sans-serif`,e.fillText(`TIPP DES TAGES`,Aw/2,18),e.fillStyle=`#212529`,e.font=`700 14px Arial, sans-serif`,function(e,t){let n=[],r=``;for(let i of e.split(` `)){let e=r?`${r} ${i}`:i;r&&e.length>t?(n.push(r),r=i):r=e}return r&&n.push(r),n}(t,Mw).forEach((t,n)=>{e.fillText(t,Aw/2,42+n*Nw)})}(r,t),i.needsUpdate=!0},switchOff(){a.visible=!1}}}(OS,kS);E.mesh.position.set(0,AS,vT),y?.visual.root.add(E.mesh);let D=new B(y?.marker.position.x,AS,y?.marker.position.z),O=l.find(e=>e.spec.kind===`kiosk`)??null;if(O){let e=Ew(Tw());e.root.rotation.y=-Math.PI/2,O.visual.root.add(e.root)}let k=[],A=[];if(S?.storage){let{minX:e,maxX:t,minZ:n,maxZ:r}=S.spec.bounds,i=S.spec.front.x===0?r-n:t-e,a=S.spec.front.x===0?t-e:r-n;for(let e of iC(a,S.storage.slots.length)){let t=new er;t.position.set(e,nC,-i/2+.1+rC),t.scale.setScalar(hT),S.visual.root.add(t),k.push(t),A.push(null)}}let j=new B,M=null,N=null,P=!1,ee=null,te=0,F=null,I=1,ne=0,L=0,re=null,ie=_T,ae=_T,oe=!1,se=g.length,ce=!1,le=null,ue=0,de=``,fe=_T,pe=``,me=!1,he=0,ge=0,_e=0,ve=0,ye=0,be=!0,xe=null,Se=null,Ce=e.role===`guest`;function we(e){return e!==null&&c0(e.spec.kind,e.stepsDone)}function Te(){return e.overlay===`storing`}function Ee(){e.overlay=tx(e.phase,e.overlay)}function De(){Te()&&!e.input.pointerLocked&&(ee=null,e.overlay=`none`,e.input.requestPointerLock(Ee))}function Oe(){te+=1,ye+=1,function(){let e=S?.storage?.slots;e&&k.forEach((t,n)=>{let r=e[n]?.id??null;r!==A[n]&&(A[n]=r,t.clear(),r&&t.add(e3(r)))})}()}function ke(e){return e.map(e=>e?{...e}:null)}function Ae(t,n){let r=ee;if(!Te()||!r||Se)return;let i=t===`fromStorage`,a=i?r.slots:e.items.hotbar,o=a[n];if(!o)return;let s=ke(a),c=i?v0(s,n,ke(e.items.hotbar),m0):v0(s,n,ke(r.slots),r.rules),u=o.count-(s[n]?.count??0);F=y0(c,i,r.name),te+=1,(c===`moved`||c===`movedPartly`)&&(Se={direction:t,plotIndex:l.findIndex(e=>e.storage===r),slotIndex:n,id:o.id,count:i?u:o.count},e.authority.commands.storageMove(e.localActor,t,n))}function je(t){Ce?Ae(`fromPockets`,t):e.authority.commands.storageMove(e.localActor,`fromPockets`,t)}function Me(e){let t=l[e];return t&&we(t)?t.storage:null}function Ne(t){let n=e.player.getAim().origin;j.set(wt.clamp(n.x,t.minX,t.maxX)-n.x,0,wt.clamp(n.z,t.minZ,t.maxZ)-n.z);let r=j.length();return e.world.distanceToObstacle(n,j,r)>=r-Lw}function R(t){let n=e.player.getAim();return l[F0(n.origin.x,n.origin.z,n.direction.x,n.direction.z,t)]??null}function Pe(e){return l0(u,d,e)}function Fe(){l.forEach((e,t)=>{let{kind:n,bounds:r}=e.spec,i=CT.includes(n)?p:f;i[t]=(we(e)?wT.includes(n):Pe(t))?r:ST})}function Ie(e){let t=we(e);e.visual.setProgress(e.stepsDone,s0(e.spec.kind));let n=!t&&Pe(l.indexOf(e));e.marker.visible=n,e.icon.visible=n}function z(e){return e.spec.colliderHeight>0}function Re(t){return!z(t)||gm(t.spec.kind)?!1:e.enemies.anyTouching(t.spec.bounds)}function ze(){return se===0}function et(e,t){return ze()&&kh(e,t,dm)}function tt(e,t){e.stepsDone=t,d[l.indexOf(e)]=t,ye+=1,l.forEach(Ie),Fe()}function nt(t){if(t===me||(me=t,ye+=1,he=0,ge=0,_e=0,t||E.switchOff(),!be))return;e.audio.play(`tvSwitch`,{position:D});let{position:n}=e.player;t&&kh(n.x,n.z,r)&&e.hud.showMessage(`📺 Tipp des Tages: ${kw(e.dayNight.dayNumber)}`,yT)}e.authority.handle(`storageMove`,(t,n,r)=>{let i=ee;return t!==e.localActor||!Te()||!i?!1:(e.items.rearrangeHotbar(e=>{F=n===`fromPockets`?y0(v0(e,r,i.slots,i.rules),!1,i.name):y0(v0(i.slots,r,e,m0),!0,i.name)}),e.audio.play(`menuClick`),Oe(),!0)}),e.authority.whenGranted(`storageMove`,t=>{let n=Se;if(Se=null,!n)return;let r=0;e.items.rearrangeHotbar(e=>{if(n.direction===`fromStorage`){let i=[{id:n.id,count:t}];v0(i,0,e,m0),r=i[0]?.count??0;return}let i=e[n.slotIndex];i&&i.id===n.id&&(t<=0?e[n.slotIndex]=null:i.count=t)}),r>0&&function(t,n){let{position:r}=e.player,{dropItem:i}=e.authority.commands;if(v1(t))i(e.localActor,t,r.x,r.z,n);else for(let a=0;a<n;a+=1)i(e.localActor,t,r.x,r.z,0)}(n.id,r),te+=1,e.audio.play(`menuClick`)}),e.authority.whenDenied(`storageMove`,()=>{Se=null}),e.input.onKeyPressed(e=>{if(!Te())return!1;if(Iw.includes(e))return De(),!0;let t=function(e,t){let n=/^Digit([1-9])$/.exec(e);if(!n)return null;let r=Number(n[1])-1;return r<t?r:null}(e,6);return t!==null&&(je(t),!0)}),e.authority.whenGranted(`buildFurniture`,()=>{xe=null}),e.authority.whenDenied(`buildFurniture`,()=>{xe&&(xe=null,e.items.give(`plank`))}),e.authority.handle(`buildFurniture`,(t,n)=>{let r=l[n];return!r||we(r)||!Pe(n)||Re(r)||!ov(t.kind)&&!mv(r.spec.kind)?!1:(rt(r,r.stepsDone+1,t.yaw,t===e.localActor),!0)}),e.authority.handle(`useFurniture`,(e,t)=>{let n=l[t];return!n||n!==y||!we(n)?!1:(nt(!me),!0)});function rt(n,r,i,a){tt(n,r),be&&(e.audio.play(`hammer`,a?void 0:{position:n.marker.position}),re?.visual.setBounce(0),L=F1,re=n,C.root.position.set(n.marker.position.x,SC(n.spec)+sT,n.marker.position.z),C.root.rotation.y=i,C.root.visible=!0),we(n)&&function(n){let r=ce;ce=function(e,t){return e.every((e,n)=>e===`spikeTrap`||c0(e,t[n]??0))}(u,d);let{spec:i}=n;z(n)&&(function(t){for(let{position:n}of e.actors){if(!kh(n.x,n.z,t.spec.bounds))continue;let e=d0(t.spec,TT);n.x=e.x,n.z=e.z}}(n),t.addObstacle(i.bounds,i.colliderHeight)),i.kind===`spikeTrap`&&(n.trapDurability=600),n===h&&(w.visible=!0),gm(i.kind)&&function(){se=g.reduce((e,t)=>we(t)?e:e+1,0);let n=[];ze()?n.push(dm):_&&we(_)&&n.push(_.spec.bounds),t.setEnemyOnlyObstacles(n),e.building.setEnemyOnlyObstacles(n)}(),be&&(e.audio.play(`furnitureFinished`),e.hud.showMessage(function(e,t){let{kind:n}=e.spec,r=gm(n)&&ze(),i=ce&&!t;return r&&i?`${nw} ${i0}`:r?nw:i?i0:gm(n)?tw(se):P1[n].finishedMessage}(n,r),gT))}(n)}function it(t){t.trapDurability=0,t.visual.setWear(1),tt(t,0),be&&(e.audio.play(`barricadeBreak`,{position:t.marker.position}),e.hud.showMessage(o0,4))}function at(e,t){let n=!1;for(let r=0;r<e.slots.length;r+=1){let i=e.slots[r]??null,a=t[r]??null;(i?.id!==a?.id||i?.count!==a?.count)&&(e.slots[r]=a?{id:a.id,count:a.count}:null,n=!0)}return n}function ot(){return e.input.pressedThisFrame(`KeyE`)&&!e.items.interactKeyClaimedThisFrame&&!e.quest.interactKeyClaimedThisFrame&&!e.shop.interactKeyClaimedThisFrame}function st(e,t){for(let n of m)if(we(n)&&kh(e,t,n.spec.bounds))return n;return null}return l.forEach(Ie),Fe(),{get hint(){return M},get statusText(){return N},get interactKeyClaimedThisFrame(){return P},get isOpen(){return Te()},get openStorage(){return ee?.view??null},get storageRevision(){return te},get storageMessage(){return F},get workbenchBuilt(){return we(x)},get kioskIsTargeted(){return oe},get isSafe(){return ze()},get missingWallCount(){return se},isSheltered:et,swingsOverSofas:(e,t)=>M0(e,t,dm)<=xT,get playerDamageMultiplier(){return I},moveFromPockets:je,moveFromStorage:function(t){Ce?Ae(`fromStorage`,t):e.authority.commands.storageMove(e.localActor,`fromStorage`,t)},close:De,zombieSpeedMultiplierAt(e,t){return st(e,t)?I1:1},shared:{get revision(){return ye},get requestedMove(){return Se},get everythingStands(){return ce},stepsDoneAt:e=>l[e]?.stepsDone??0,isInBaseCorner:(e,t)=>kh(e,t,r),depositFromRemote:function(e){let t=Me(e.plotIndex);if(!t||e.count<=0&&!v1(e.id))return-1;let n=[{id:e.id,count:e.count}],r=v0(n,0,t.slots,t.rules);return r!==`moved`&&r!==`movedPartly`?-1:(Oe(),n[0]?.count??0)},withdrawForRemote:function(e){let t=Me(e.plotIndex),n=t?.slots[e.slotIndex];if(!t||!n||n.id!==e.id)return-1;let r=v1(n.id)||e.count>=n.count,i=r?n.count:e.count;return r?t.slots[e.slotIndex]=null:n.count-=i,Oe(),i},capture(e){e.stepsDone.length=l.length,e.trapDurability.length=l.length,e.storages.length=l.length,e.tvIsOn=me;for(let t=0;t<l.length;t+=1){let n=l[t];if(!n)continue;e.stepsDone[t]=n.stepsDone,e.trapDurability[t]=n.trapDurability;let r=e.storages[t]??=[],i=n.storage?.slots??[];r.length=i.length;for(let e=0;e<i.length;e+=1){let t=i[e];r[e]=t?{id:t.id,count:t.count}:null}}},apply(t,n){be=!n;let r=!1;for(let n=0;n<l.length;n+=1){let i=l[n];if(!i)continue;let a=Math.min(s0(i.spec.kind),Math.max(0,t.stepsDone[n]??0));a<i.stepsDone&&it(i),a>i.stepsDone&&rt(i,a,e.player.yaw,!1),i.trapDurability=t.trapDurability[n]??0;let o=t.storages[n];i.storage&&o&&(r=at(i.storage,o)||r)}r&&Oe(),nt(t.tvIsOn),be=!0}},trapDamageAt(e,t,n){let r=st(e,t);if(!r)return 0;let i=function(e,t){return Math.max(0,Math.min(e,40*t))}(r.trapDurability,n);return r.trapDurability-=i,ye+=1,r.trapDurability<=0&&it(r),i},update(t){if(!z8(e.phase,e.overlay,e.role))return;ne+=t;let{position:n}=e.player;I=function(e,t){return e&&t?L1:1}(ce,kh(n.x,n.z,r)),function(){P=!1,oe=!1,M=null,N=function(){let{x:t,z:n}=e.player.position;return kh(t,n,dm)?(se!==fe&&(fe=se,pe=ze()?rw:tw(se)),pe):null}();let t=function(){let{origin:t,direction:n}=e.player.getAim(),r=Math.hypot(n.x,n.z),i=r>1e-6?n.x/r:0,a=r>1e-6?n.z/r:0,o=function(e,t,n,r,i,a){let o=-1,s=a;for(let a=0;a<e.length;a+=1){let c=e[a];if(!c||kh(t,n,c))continue;let l=NC(c,t,n,r,i);l>s||l===1/0||(s=l,o=a)}return o}(f,t.x,t.z,i,a,x0),s=f[o],c=function(t){let{origin:n,direction:r}=e.player.getAim();if(r.y>=0)return null;let i=-n.y/r.y;if(i*Math.hypot(r.x,r.z)>Math.min(2.5,t))return null;let a=l[PC(p,n.x+r.x*i,n.z+r.z*i)];return a&&e.world.distanceToObstacle(n,r,i)>=i-Lw?a:null}(s?NC(s,t.x,t.z,i,a):1/0);if(c)return c;if(s&&Ne(s))return l[o]??null;let u=l[PC(p,t.x,t.z)];if(u)return u;let d=R(f);if(d)return Ne(d.spec.bounds)?d:null;let m=R(p);return m&&M0(t.x,t.z,m.spec.bounds)<=Rw?m:null}();t&&(we(t)?t.storage?function(t){let{position:n}=e.player,r=!et(n.x,n.z)&&e.enemies.anyWithin(n.x,n.z,3);M=r?R1:t.openHint,ot()&&(P=!0,r||function(t){ee=t,F=null,te+=1,e.overlay=`storing`,e.input.releasePointerLock()}(t))}(t.storage):t.spec.kind===`bed`?function(){let{dayNight:t,player:n}=e,r=p0(t.isNight,t.dayNumber,ie,n.health,n.maxHealth);M=r.hint,ot()&&(P=!0,r.action===`rest`&&(n.heal(n.maxHealth),e.audio.play(`heal`),ie=t.dayNumber,e.hud.showMessage(`Gut ausgeruht! Du bist wieder ganz gesund.`,3),M=p0(t.isNight,t.dayNumber,ie,n.health,n.maxHealth).hint))}():t.spec.kind===`fridge`?function(){let{dayNumber:t}=e.dayNight,n=ae!==t;if(M=n?e0:t0,!ot()||(P=!0,!n))return;ae=t;let r=t%2==1?`burger`:`cola`,i=e.items.give(r);e.audio.play(`itemPickup`),e.hud.showMessage(function(e,t){let n=e===`burger`;return t?n?`Mmh, ein Burger aus dem Kühlschrank!`:`Mmh, eine kalte Cola aus dem Kühlschrank!`:`Deine Taschen sind voll – ${n?`der Burger`:`die Cola`} liegt hinter dir auf dem Boden!`}(r,i),3),M=t0}():t.spec.kind===`tv`?function(t){M=me?r0:n0,ot()&&(P=!0,e.authority.commands.useFurniture(e.localActor,l.indexOf(t)))}(t):t.spec.kind===`kiosk`?oe=!0:t.spec.kind===`spikeTrap`&&(N=function(e){return`Stachelfalle ${Math.max(0,Math.ceil(e))}/600`}(t.trapDurability)):function(t){var n;M=(n=e.items.countOf(`plank`),(t!==le||n!==ue)&&(le=t,ue=n,de=u0(t.spec.kind,n)),de),ot()&&(P=!0,function(t){xe||e.items.countOf(`plank`)<1||(Re(t)?e.hud.showMessage(a0,2):(Ce&&e.items.spend(`plank`,1)&&(xe=t),e.authority.commands.buildFurniture(e.localActor,l.indexOf(t))&&e.items.spend(`plank`,1)))}(t),we(t)&&(M=null))}(t))}(),function(t){let{player:n,dayNight:r}=e,{x:i,z:a}=n.position;!v||!we(v)||n.health>=n.maxHealth||M0(i,a,v.spec.bounds)>.9||!function(e,t){return!e||t}(r.isNight,et(i,a))||(n.heal(2*t),N=z1)}(t),function(e){if(L<=0)return;L=Math.max(0,L-e);let t=1-L/F1;C.setSwing(t),re?.visual.setBounce(Math.sin(t*Math.PI)),L>0||(C.root.visible=!1,re?.visual.setBounce(0),re=null)}(t),function(){let{position:t}=e.player;if(s.visible=M0(t.x,t.z,r)<=bT,!s.visible)return;let n=e.items.countOf(`plank`)>0;a.opacity=n?eT+tT*Math.sin(ne*nT):zw;let i=Math.sin(ne*oT)*aT;for(let e of l)e.icon.visible&&(e.icon.position.y=e.iconRestY+i)}(),function(t){for(let e of m)we(e)&&e!==re&&e.visual.setWear(e.trapDurability/600);b&&we(b)&&b.visual.setSway(pT*Math.sin(ne*mT));let n=we(h)?e.dayNight.isNight?uT:dT:0,r=fT*t;ve+=Math.min(r,Math.max(-r,n-ve)),T.intensity=ve}(t),function(t){if(!me||(he+=t,(_e-=t)<=0&&(_e=7,e.audio.play(`tvTune`,{position:D})),(ge-=t)>0))return;ge=1/6;let{position:n}=e.player;he>t&&Math.hypot(n.x-D.x,n.z-D.z)>bT||E.showPicture(he,kw(e.dayNight.dayNumber))}(t)}}}(s),s.crates=function(e){let t=function(e){let t=new no(function(){let e=ng-2*pE,t=ng/2-fE/2,n=[bE(_E.panel,e,rg-pE,e,0,(rg-pE)/2,0)];for(let e of[-1,1])for(let r of[-1,1])n.push(bE(_E.beam,fE,rg,fE,e*t,rg/2,r*t));for(let e of[fE/2,rg-fE/2])for(let r of[-1,1])n.push(bE(_E.beam,ng-2*fE,fE,fE,0,e,r*t)),n.push(bE(_E.beam,fE,fE,ng-2*fE,r*t,e,0));return n.push(xE(1,0),xE(-1,0),xE(0,1),xE(0,-1)),d4(n)}(),new No({vertexColors:!0}),e);t.frustumCulled=!1;let n=new zn,r=new sr;function i(e){n.updateMatrix(),t.setMatrixAt(e,n.matrix),t.instanceMatrix.needsUpdate=!0}function a(e,n){let i=1-SE*Math.max(0,Math.min(1,n));t.setColorAt(e,r.setScalar(i)),t.instanceColor&&(t.instanceColor.needsUpdate=!0)}for(let t=0;t<e;t+=1)a(t,0);return{mesh:t,show(e,t,r,a,o){n.position.set(t,0,r),n.rotation.set(0,0,o),n.scale.setScalar(a),i(e)},setDamage:a,hide(e){n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.setScalar(0),i(e)}}}(hg.length),n=function(e){let t=new no(yE,new No({color:0xffffff}),e),n=new sr;for(let r=0;r<e;r+=1)t.setColorAt(r,n.set(gE[r%gE.length]??0xd9a066));return t.frustumCulled=!1,t.visible=!1,t}(24);e.scene.add(t.mesh,n);let r=hg.map(e=>({bounds:e,centre:new B((e.minX+e.maxX)/2,rg/2,(e.minZ+e.maxZ)/2),intact:!0,health:100,shakeSecondsLeft:0,growSecondsLeft:0})),i=n.count,a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i),c=new zn,l=new B,u=new B,d=0,f=!1,p=r.length,m=!1,h=!1,g=0,_=0,v=!0,y=e.role===`guest`;function b(n){n.intact=!1,n.health=0,n.shakeSecondsLeft=0,n.growSecondsLeft=0,--p,_+=1,e.world.removeObstacle(n.bounds),t.hide(r.indexOf(n)),v&&(e.audio.play(`crateBreak`,{position:n.centre}),function(e){let t=d;d=(d+1)%OE;for(let n=0;n<DE;n+=1){let r=t*DE+n,i=n/DE*Math.PI*2+Math.random(),c=jE*(.5+.5*Math.random());a[r*3]=e.centre.x,a[r*3+1]=e.centre.y,a[r*3+2]=e.centre.z,o[r*3]=Math.cos(i)*c,o[r*3+1]=2.5+2.5*Math.random(),o[r*3+2]=Math.sin(i)*c,s[r]=kE}f=!0}(n))}function x(t){b(t);for(let n=0;n<3;n+=1)e.items.dropToStay(`plank`,t.centre)}function S(n,i){n.health=i,_+=1,n.shakeSecondsLeft=CE,t.setDamage(r.indexOf(n),1-n.health/100),v&&e.audio.play(`crateHit`,{position:n.centre})}function C(n){n.intact=!0,n.health=100,n.growSecondsLeft=EE,p+=1,_+=1,e.world.addObstacle(n.bounds,rg);let i=r.indexOf(n);t.setDamage(i,0),t.show(i,n.centre.x,n.centre.z,0,0)}function w(t,n){u.set(wt.clamp(t.x,n.bounds.minX,n.bounds.maxX),n.centre.y,wt.clamp(t.z,n.bounds.minZ,n.bounds.maxZ)),l.subVectors(u,t);let r=l.length();return e.world.distanceToObstacle(t,l,r)>=r-NE}function T(t){for(let n of e.actors)if(Ph(n.position.x,n.position.z,.35,t.bounds))return!0;return!1}return r.forEach(n=>{e.world.addObstacle(n.bounds,rg),function(e){t.show(r.indexOf(e),e.centre.x,e.centre.z,1,0)}(n)}),e.authority.handle(`hitCrate`,(e,t,n)=>{let i=r[t];return!i||!i.intact?!1:(i.health-n<=0?x(i):S(i,i.health-n),!0)}),e.events.on(`dayStart`,()=>{if(y)return;let t=!1;for(let n of r)!n.intact&&Cg(T(n),e.enemies.anyTouching(n.bounds),e.items.anyLyingWithin(n.bounds))&&(C(n),t=!0);t&&!h&&(h=!0,g=IE)}),{get intactCount(){return p},isIntact:e=>r[e]?.intact??!1,hitByMelee(t,n,i,a,o){let s=null,c=1/0;for(let e of r){if(!e.intact||!vg(t.x,t.z,n.x,n.z,i,a,e.bounds))continue;let r=Sg(t.x,t.z,e.bounds);r>=c||!w(t,e)||(s=e,c=r)}return s?e.authority.commands.hitCrate(e.localActor,r.indexOf(s),gg(o)):!1},hitByShot(t,n,i){let a=i+PE;for(let i of r){if(!i.intact)continue;let{x:o,y:s,z:c}=n;if(!(xg(t.x,t.y,t.z,o,s,c,i.bounds)>a))return e.authority.commands.hitCrate(e.localActor,r.indexOf(i),i.health)}return!1},smashInRadius(e,t,n){let i=0;for(let a of r)!a.intact||Sg(e,t,a.bounds)>n||(x(a),i+=1);return i},shared:{get revision(){return _},capture(e){e.health.length=r.length;for(let t=0;t<r.length;t+=1)e.health[t]=r[t]?.health??0},apply(e,t){v=!t;for(let t=0;t<r.length;t+=1){let n=r[t],i=Math.max(0,e.health[t]??0);n&&i!==n.health&&(i<=0?b(n):n.intact?S(n,i):(C(n),n.health=i))}v=!0}},update(l){z8(e.phase,e.overlay,e.role)&&(function(e){for(let n=0;n<r.length;n+=1){let i=r[n];if(i&&i.intact){if(i.growSecondsLeft>0)i.growSecondsLeft=Math.max(0,i.growSecondsLeft-e),t.show(n,i.centre.x,i.centre.z,1-i.growSecondsLeft/EE,0);else if(i.shakeSecondsLeft>0){i.shakeSecondsLeft=Math.max(0,i.shakeSecondsLeft-e);let r=wE*(i.shakeSecondsLeft/CE)*Math.sin(i.shakeSecondsLeft*TE*Math.PI*2);t.show(n,i.centre.x,i.centre.z,1,r)}}}}(l),function(e){if(!f)return;let t=!1;for(let r=0;r<i;r+=1){let i=(s[r]??0)-e;if(s[r]=Math.max(0,i),i<=0)c.scale.setScalar(0);else{t=!0;let n=r*3,s=(o[n+1]??0)-AE*e;o[n+1]=s;let l=(a[n]??0)+(o[n]??0)*e,u=Math.max(ME,(a[n+1]??0)+s*e),d=(a[n+2]??0)+(o[n+2]??0)*e;a[n]=l,a[n+1]=u,a[n+2]=d,c.position.set(l,u,d),c.rotation.set(i*8,r+i*6,0),c.scale.setScalar(Math.min(1,i/(kE*.4)))}c.updateMatrix(),n.setMatrixAt(r,c.matrix)}n.visible=t,f=t,n.instanceMatrix.needsUpdate=!0}(l),function(){if(m)return;let t=e.player.getAim(),n=r[F0(t.origin.x,t.origin.z,t.direction.x,t.direction.z,hg)];n&&n.intact&&w(t.origin,n)&&(m=!0,e.hud.showMessage(ig,FE))}(),function(t){g<=0||(g-=t)<=0&&e.hud.showMessage(ag,LE)}(l))}}}(s),s.wire=function(e){let t=function(e){let t=new no(uS(),new No({vertexColors:!0}),e);t.frustumCulled=!1;let n=new zn,r=new sr;function i(e){n.position.set(0,0,0),n.rotation.set(0,0,0),n.scale.setScalar(0),n.updateMatrix(),t.setMatrixAt(e,n.matrix),t.instanceMatrix.needsUpdate=!0}function a(e,n){let i=Math.max(0,Math.min(2,n));t.setColorAt(e,r.set(iS[i]??0xffffff)),t.instanceColor&&(t.instanceColor.needsUpdate=!0)}for(let t=0;t<e;t+=1)i(t),a(t,0);return{mesh:t,place(e,r,i,a){n.position.set(r,0,i),n.rotation.set(0,a,0),n.scale.setScalar(1),n.updateMatrix(),t.setMatrixAt(e,n.matrix),t.instanceMatrix.needsUpdate=!0},setWearStage:a,hide:i}}(12),n=function(){let e=new pa({color:rS.ghostFree,transparent:!0,opacity:nS,depthWrite:!1}),t=new ja(uS(),e);t.visible=!1;let n=!0;return{mesh:t,show(r,i,a,o){t.position.set(r,.01,i),t.rotation.y=a,t.visible=!0,o!==n&&(n=o,e.color.setHex(o?rS.ghostFree:rS.ghostBlocked))},hide(){t.visible=!1}}}();e.scene.add(t.mesh,n.mesh);let r=Array.from({length:12},()=>({strip:{x:0,z:0,alongX:1,alongZ:0},soundSpot:new B,active:!1,durability:0,wearStage:0})),i=[],a={x:0,z:0,alongX:1,alongZ:0},o={x:0,z:0,alongX:1,alongZ:0},s=new B,c=new B,l=null,u=null,d=!1,f=!1,p=!1,m=0,h=0,g=!0,_=e.role===`guest`;function v(){i.length=0;for(let e of r)e.active&&i.push(e.strip)}function y(e){e.active=!1,t.hide(r.indexOf(e)),v(),m+=1}function b(t){y(t),h+=1,g&&(e.audio.play(`wireSnap`,{position:t.soundSpot}),p||(p=!0,e.hud.showMessage(p_,gS)))}function x(){let{position:t,yaw:n}=e.player;g_(t.x,t.z,n,a);let r=E_(a,i,e.world.obstacles);return r===`free`&&!function(){let{position:t}=e.player;return s.set(t.x,dS,t.z),c.set(a.x-t.x,0,a.z-t.z),e.world.distanceToObstacle(s,c,s_)>=s_-fS}()?`blocked`:r}function S(n,i,a,o,s,c){n.strip.x=i,n.strip.z=a,n.strip.alongX=o,n.strip.alongZ=s,n.soundSpot.set(i,0,a),n.active=!0,n.durability=c,n.wearStage=O_(c);let l=r.indexOf(n);t.place(l,n.strip.x,n.strip.z,__(n.strip)),t.setWearStage(l,n.wearStage),v(),m+=1,g&&e.audio.play(`wirePlaced`,{position:n.soundSpot})}function C(t){if(t<=0)return!0;let n=e.player.getAim(),{position:r}=e.player;return s.set(r.x,dS,r.z),c.set(n.direction.x,0,n.direction.z),e.world.distanceToObstacle(s,c,t)>=t-fS}e.authority.handle(`placeWire`,(t,n,a,s,c)=>{o.x=n,o.z=a,o.alongX=s,o.alongZ=c;let l=r.find(e=>!e.active);return!l||E_(o,i,e.world.obstacles)!==`free`?!1:(S(l,n,a,s,c,400),!0)}),e.authority.handle(`takeWire`,(e,t)=>{let n=r[t];return!n||!n.active?!1:(y(n),!0)}),e.authority.whenGranted(`takeWire`,e=>w(e===1));function w(t){if(t){let t=e.items.give(`barbedWire`);e.audio.play(`itemPickup`),t||e.hud.showMessage(m_,_S)}else e.audio.play(`itemDrop`)}return{get hint(){return l},get statusText(){return u},get interactKeyClaimedThisFrame(){return d},get placedCount(){return i.length},speedMultiplierAt(e,t){for(let n of i)if(v_(e,t,n))return c_;return 1},damageAt(e,n,i){for(let a=0;a<r.length;a+=1){let o=r[a];if(!o||!o.active||!v_(e,n,o.strip))continue;let s=D_(o.durability,i);if(o.durability-=s,m+=1,o.durability<=0)return b(o),s;let c=O_(o.durability);return c===o.wearStage||(o.wearStage=c,t.setWearStage(a,c)),s}return 0},placeInFrontOfPlayer:function(){let t=x(),{x:n,z:r,alongX:i,alongZ:o}=a;return t===`free`&&e.authority.commands.placeWire(e.localActor,n,r,i,o)?!0:(t===`free`&&_||(e.audio.play(`cannotAfford`),e.hud.showMessage(t===`blocked`?pS:f_,mS)),!1)},shared:{get revision(){return m},placedWireIn(e){let t=r[e];return t?.active?t:null},capture(e){e.snapCount=h;for(let t=0;t<r.length;t+=1){let n=r[t],i=cb(e,t);n&&(i.active=n.active,i.x=n.strip.x,i.z=n.strip.z,i.alongX=n.strip.alongX,i.alongZ=n.strip.alongZ,i.durability=n.active?n.durability:0)}},apply(e,n){g=!n;let i=e.snapCount!==h;for(let n=0;n<r.length;n+=1){let a=r[n],o=e.wires[n];if(!a||!o)continue;if(!o.active){if(!a.active)continue;i?b(a):y(a);continue}if(!a.active||a.strip.x!==o.x||a.strip.z!==o.z){S(a,o.x,o.z,o.alongX,o.alongZ,o.durability);continue}a.durability=o.durability;let s=O_(o.durability);s!==a.wearStage&&(a.wearStage=s,t.setWearStage(n,s))}h=e.snapCount,g=!0}},update(){z8(e.phase,e.overlay,e.role)&&function(t){d=!1,l=null,u=null;let n=function(){let t=e.player.getAim(),{position:n}=e.player,i=function(e,t,n,r){if(n>=-.001)return A_;let i=e/-n*Math.hypot(t,r);return Math.max(j_,Math.min(A_,i))}(df,t.direction.x,t.direction.y,t.direction.z);for(let e of r){if(!e.active)continue;let r=P_(n.x,n.z,t.direction.x,t.direction.z,i,e.strip);if(r<1/0&&C(r))return e}return null}();n?(l=k_(n.durability)?u_:d_,u=function(e){return`Stacheldraht ${Math.max(0,Math.ceil(e))}/400`}(n.durability),e.input.pressedThisFrame(`KeyE`)&&!function(){let{items:t,quest:n,shop:r,base:i,building:a}=e;return t.interactKeyClaimedThisFrame||n.interactKeyClaimedThisFrame||r.interactKeyClaimedThisFrame||i.interactKeyClaimedThisFrame||t.pickupHint!==null||n.hintOffersAction&&n.hint!==null||r.hint!==null||i.hint!==null||a.hint!==null}()&&(d=!0,function(t){let n=k_(t.durability);e.authority.commands.takeWire(e.localActor,r.indexOf(t))&&w(n)}(n),l=null,u=null)):t===`tooMany`&&(l=f_)}(function(){let{items:t}=e;if(t.hotbar[t.activeIndex]?.id!==`barbedWire`)return n.hide(),null;f||(f=!0,e.hud.showMessage(h_,hS));let r=x();return n.show(a.x,a.z,__(a),r===`free`),r}())}}}(s);let p=null;l?(s.zombies=l.zombies,s.robot=l.robot):(p={zombies:function(e){let t=[],n=new B,r=new B,i=new B,a=new B,o={x:0,z:0},s=0,c=0,l=null,u=e.world.zombieEntries.filter(e=>e.kind===`windowPane`),d=e.world.zombieEntries.filter(e=>e.kind===`emergencyExit`),f=i_(u),p=i_(d),m={back:!0,front:!1,sides:!1},h={back:-1,front:-1,sides:-1},g={windowPane:!1,emergencyExit:!1},_=0,v=0,y=null,b=null,x=0,S=0,C=0,w=!1,T=yk,E=D5,D=-1,O=tB;function k(t,n){return e.base.isSheltered(t,n)}function A(e){let{target:t}=e;return CP(t)&&k(t.position.x,t.position.z)}function j(e,t){e.state=t,e.stateSeconds=0}function M(t){return e.world.isInStorageRoom(t.position.x,t.position.z)}function N(e,t,n){return Math.hypot(e.target.position.x-t,e.target.position.z-n)}function P(n,r,i,a,o=`walker`,s=null){var c;let l=s?s.outside:function(t,n){let r=e.world.zombieSpawns,i=t.position;return D=N5(r,i.x,i.z,n,D,e.random()),r[D]}(n,i);if(!l)return!1;let u=function(n){for(let e of t)if(!e.active&&e.kind===n)return e;let r=vz(t.length,n);r.root.visible=!1,e.scene.add(r.root);let i={visual:r,position:r.root.position,bodyRadius:ff,rayHitRadius:kz,rayHitHeight:Math.max(Az,DR),canBeHit:()=>nB(i),hurt:(t,n,r,a,o)=>function(t,n,r,i,a,o){if(t.health-=n*e.base.playerDamageMultiplier,t.flashSeconds=Mz,t.health<=0){ee(t);return}L(t);let s=Math.hypot(r,i);if(s>1e-6){let e=a/jz/s;t.knockbackSpeedX=r*e,t.knockbackSpeedZ=i*e,t.knockbackSeconds=jz}t.staggerSeconds=Math.max(t.staggerSeconds,o),t.target.invisible&&(t.startledSeconds=F_),t.state===`windingUp`&&j(t,`walking`)}(i,t,n,r,a,o),kind:n,enemyId:0,maxHealth:0,target:e.localActor,retargetSeconds:0,windUpSeconds:kk(n),entry:null,entrySeconds:0,climbSeconds:0,struckBarricadeThisCycle:!1,active:!1,isNestZombie:!1,state:`walking`,stateSeconds:0,health:0,speed:0,attackDamage:0,barricadeTarget:null,stalledSeconds:0,headingX:0,headingZ:0,facing:0,repathSeconds:0,staggerSeconds:0,flashSeconds:0,knockbackSeconds:0,knockbackSpeedX:0,knockbackSpeedZ:0,walkPhase:0,riseSeconds:0,startledSeconds:0,wanderSeconds:0,progress:bv()};return t.push(i),i}(o);return u.active=!0,u.target=EP(e.actors,l.x,l.z,null,k)??n,u.retargetSeconds=Cz,u.isNestZombie=a,u.entry=s,u.entrySeconds=0,u.climbSeconds=0,u.struckBarricadeThisCycle=!1,u.position.set(l.x,0,l.z),u.health=function(e,t){return e===`runner`?Math.max(1,Math.round(t*Tk)):t}(o,r.health),u.maxHealth=u.health,O=(c=O)>=65534?1:c+1,u.enemyId=O,u.speed=o===`runner`?wk:function(e,t){return e*(.9+2*O5*t)}(r.speed,e.random()),u.attackDamage=function(e,t){return e===`runner`?Math.max(1,Math.round(t*Ek)):t}(o,r.attackDamage),u.barricadeTarget=null,u.stalledSeconds=0,u.headingX=0,u.headingZ=0,u.facing=s?Math.atan2(s.inside.x-s.outside.x,s.inside.z-s.outside.z):Math.atan2(u.target.position.x-l.x,u.target.position.z-l.z),u.repathSeconds=e.random()*Cz,u.staggerSeconds=0,u.flashSeconds=0,u.knockbackSeconds=0,u.walkPhase=Math.random()*Math.PI*2,u.riseSeconds=0,u.startledSeconds=0,u.wanderSeconds=0,xv(u.progress,l.x,l.z,N(u,l.x,l.z)),j(u,`walking`),u.visual.setTint(`none`),u.visual.setGrowth(0),u.visual.setWalkPose(u.walkPhase,0),u.visual.root.rotation.y=u.facing,u.visual.root.visible=!0,_+=1,a&&(v+=1),E=0,!0}function ee(t){--_,t.isNestZombie&&--v,j(t,`dying`),e.audio.play(`zombieDeath`,{position:t.position}),t.visual.setGrowth(1);let n=t.entry?t.entry.inside:t.position;a.set(n.x,0,n.z),!t.isNestZombie&&function(){let t=y?.night??1;for(let n of I5(e.random(),e.random(),e.random(),e.random(),t)){let t=e.random()*Math.PI*2,r=e.random()*Lz;i.set(a.x+Math.cos(t)*r,0,a.z+Math.sin(t)*r),e.items.dropAt(n,i)}}();let r=y!==null&&function(e,t,n){return e>=t&&n===0}(S,y.totalZombies,_);(function(e,t){return!e||t})(t.isNestZombie,r)&&e.quest.zombieKilled(a,r)}function te(t,n,r){e.world.moveWithCollision(t.position,n,r,ff,e.building.zombieObstacles)}function F(e,t,n,r){(t!==0||n!==0)&&(e.facing=z5(e.facing,Math.atan2(t,n),wz*r),e.visual.root.rotation.y=e.facing)}function I(e,t,n,r){e.barricadeTarget?F(e,e.headingX,e.headingZ,r):F(e,t,n,r)}function ne(t,i){let a=t.target.position;if(k(a.x,a.z))return!1;n.set(t.position.x,xz,t.position.z),r.set(a.x-t.position.x,0,a.z-t.position.z);let o=r.length();return o>i?!1:e.world.distanceToObstacle(n,r,o)>=o-.001}function L(e){xv(e.progress,e.position.x,e.position.z,N(e,e.position.x,e.position.z))}function re(e,n){for(let r of t)nB(r)&&!r.entry&&Cv(r.position.x-e,r.position.z-n)&&L(r)}function ie(t){re(t.position.x,t.position.z),e.robot.noteProgressNear(t.position.x,t.position.z)}function ae(t){return!e.enemies.anyWithin(t.x,t.z,Dz)}function oe(i,a,u){(function(e,t){e.flashSeconds=Math.max(0,e.flashSeconds-t),e.visual.setTint(e.flashSeconds>0?`hit`:`none`)})(i,u),i.state===`dying`?(i.stateSeconds+=u,i.visual.setCollapse(i.stateSeconds/Nz),i.stateSeconds>=Nz&&function(e){e.active=!1,e.visual.root.visible=!1}(i)):function(i,a,u){(e.actors.length>1||i.target!==e.localActor)&&function(t,n){t.retargetSeconds-=n,t.retargetSeconds>0||(t.retargetSeconds+=Cz,t.target=EP(e.actors,t.position.x,t.position.z,t.target,k)??t.target)}(i,u);let d=i.target,f=d.state===`up`;if(i.stateSeconds+=u,i.riseSeconds<Pz&&(i.riseSeconds+=u,i.visual.setGrowth(i.riseSeconds/Pz)),i.entry){{let t=i.entry,n=0,r=i.climbSeconds>0?null:e.building.barricadeAt(t.buildSpot);if(i.staggerSeconds>0)i.staggerSeconds-=u,i.walkPhase+=9*u;else if(i.entrySeconds<.7)i.entrySeconds+=u,n=Math.min(1,i.entrySeconds/_R),i.entrySeconds>=.7&&(function(t,n){e.world.breachEntry(t)&&e.audio.play(eB[t.kind],{position:n}),g[t.kind]||x<4||(g[t.kind]=!0,e.hud.showMessage(bR[t.kind],3.5))}(t,i.position),i.stateSeconds=0,i.struckBarricadeThisCycle=!1);else if(r)n=i.struckBarricadeThisCycle?0:Math.min(1,i.stateSeconds/i.windUpSeconds),i.walkPhase+=Ez*u,!i.struckBarricadeThisCycle&&i.stateSeconds>=i.windUpSeconds&&(i.struckBarricadeThisCycle=!0,e.building.damage(r,i.attackDamage)),i.stateSeconds>=i.windUpSeconds+Sz&&(i.stateSeconds=0,i.struckBarricadeThisCycle=!1);else{i.climbSeconds+=u;let e=Math.min(1,i.climbSeconds/vR);i.position.set(t.outside.x+(t.inside.x-t.outside.x)*e,function(e,t){return e===`windowPane`?yR*Math.sin(Math.PI*Math.min(1,Math.max(0,t))):0}(t.kind,e),t.outside.z+(t.inside.z-t.outside.z)*e),i.walkPhase+=Iz*u,e>=1&&function(e){e.entry=null,e.position.y=0,e.knockbackSeconds=0,e.stalledSeconds=0,L(e),j(e,`walking`)}(i)}i.visual.setWalkPose(i.walkPhase,n)}return}if(function(t,n){let r=sN(e,t.position.x,t.position.z,n);return r<=0||(t.health-=r,t.flashSeconds=Mz,t.health>0)?!1:(ee(t),!0)}(i,u)||(k(i.position.x,i.position.z)&&function(e){let{position:t}=e.target,n=k(t.x,t.z)?t:e.position;zC(dm,n.x,n.z,s,o),e.position.set(o.x,0,o.z),e.barricadeTarget=null,e.stalledSeconds=0,e.knockbackSeconds=0,e.repathSeconds=0,e.riseSeconds=0,e.visual.setGrowth(0),j(e,`walking`),L(e)}(i),function(t,n){let{x:r,z:i}=t.position;return A(t)&&ew(dm,r,i)||t.target.invisible||t.target.state!==`up`?(L(t),!1):(Sv(t.progress,r,i,N(t,r,i),n),wv(t.progress)?(function(t){var n;let r=e.world.zombieSpawns,i=(n=t.target,ov(n.kind)?n:e.localActor).position,a=r[Tv(r,t.position.x,t.position.z,i.x,i.z,Fz,ae)];a&&(t.position.set(a.x,0,a.z),t.barricadeTarget=null,t.stalledSeconds=0,t.knockbackSeconds=0,t.repathSeconds=0,t.riseSeconds=0,t.visual.setGrowth(0),j(t,`walking`))}(t),L(t),!0):!1)}(i,u)))return;(function(e,t){let n=Math.max(0,Math.min(t,e.knockbackSeconds));e.knockbackSeconds-=n,te(e,e.knockbackSpeedX*n,e.knockbackSpeedZ*n)})(i,u),function(e,n,r){let i=0,a=0;for(let r=0;r<t.length;r+=1){let o=t[r];if(!o||r===n||!nB(o))continue;let s=e.position.x-o.position.x,c=e.position.z-o.position.z,l=Math.hypot(s,c);if(l>=Dz)continue;if(l<1e-4){i+=n<r?Dz:-Dz;continue}let u=(Dz-l)/l;i+=s*u,a+=c*u}if(i===0&&a===0)return;let o=Math.min(1,Oz*r);te(e,i*o,a*o)}(i,a,u);let p=d.position.x-i.position.x,m=d.position.z-i.position.z,h=0;i.startledSeconds=Math.max(0,i.startledSeconds-u);let _=function(e,t,n){return e?t>0?`startled`:n?`siege`:`wander`:`chase`}(d.invisible||!f,i.startledSeconds,i.barricadeTarget!==null);if(i.staggerSeconds>0)i.staggerSeconds-=u,i.walkPhase+=9*u;else if(i.state===`walking`&&_!==`chase`)(function(t,n,r,i,a){if(n===`startled`){F(t,r,i,a),t.walkPhase+=Ez*a;return}if(t.barricadeTarget=n===`siege`?e.building.barricadeBlocking(t.position.x,t.position.z,ff,t.headingX,t.headingZ):null,t.barricadeTarget){j(t,`windingUp`);return}if(t.wanderSeconds-=a,function(e,t){return e<=0||t>=.35}(t.wanderSeconds,t.stalledSeconds)){let n=function(e){return Math.min(Math.max(e,0),1)*Math.PI*2}(e.random());t.headingX=Math.sin(n),t.headingZ=Math.cos(n),t.wanderSeconds=function(e){return 2+2.5*Math.min(Math.max(e,0),1)}(e.random()),t.stalledSeconds=0}let o=I_*oN(e,t.position.x,t.position.z)*a,s=t.position.x,c=t.position.z;te(t,t.headingX*o,t.headingZ*o);let l=Math.hypot(t.position.x-s,t.position.z-c);t.stalledSeconds=P0(t.stalledSeconds,l,o,a),t.walkPhase+=o*Tz,F(t,t.headingX,t.headingZ,a)})(i,_,p,m,u);else if(i.state===`walking`){if(i.barricadeTarget=null,A(i)&&function(t,i,a,u){let{position:d,target:f}=t;if(!ew(dm,d.x,d.z))return!1;zC(dm,f.position.x,f.position.z,t===l?c:(s+=1)-1,o);let p=o.x-d.x,m=o.z-d.z,h=Math.hypot(p,m);if(h<=.15)return t.stalledSeconds=0,t.walkPhase+=Ez*u,F(t,i,a,u),!0;if(t.stalledSeconds>=.5||(n.set(d.x,xz,d.z),r.set(p,0,m),e.world.distanceToObstacle(n,r,h)<h-.001))return!1;let g=t.speed*oN(e,d.x,d.z),_=Math.min(h,g*u),v=d.x,y=d.z;te(t,p/h*_,m/h*_);let b=Math.hypot(d.x-v,d.z-y);return t.stalledSeconds=P0(t.stalledSeconds,b,_,u),t.walkPhase+=_*Tz,F(t,p,m,u),!0}(i,p,m,u))h=0;else if(f&&ne(i,yz))j(i,`windingUp`);else{if(function(t,n){if(t.repathSeconds-=n,t.repathSeconds>0)return;t.repathSeconds+=Cz,Math.random()<Rz&&e.audio.play(zz[t.kind],{position:t.position});let r=t.target.position,i=e.world.directionToward(t.position.x,t.position.z,r.x,r.z,!0),a=Math.hypot(i.x,i.z);t.headingX=a>1e-6?i.x/a:0,t.headingZ=a>1e-6?i.z/a:0}(i,u),i.barricadeTarget=e.building.barricadeBlocking(i.position.x,i.position.z,ff,i.headingX,i.headingZ),!i.barricadeTarget&&i.stalledSeconds>=.5&&(i.barricadeTarget=e.building.barricadeBlocking(i.position.x,i.position.z,ff,p,m)),i.barricadeTarget)j(i,`windingUp`);else{let t=P5(i.speed,Math.hypot(p,m),w)*oN(e,i.position.x,i.position.z)*u,n=i.position.x,r=i.position.z;te(i,i.headingX*t,i.headingZ*t);let a=Math.hypot(i.position.x-n,i.position.z-r);i.stalledSeconds=P0(i.stalledSeconds,a,t,u),i.walkPhase+=t*Tz}F(i,i.headingX,i.headingZ,u)}}else i.state===`windingUp`?(I(i,p,m,u),h=Math.min(1,i.stateSeconds/i.windUpSeconds),i.stateSeconds>=i.windUpSeconds&&(e.audio.play(`zombieAttack`,{position:i.position}),function(e,t){return e&&!t}(f,d.invisible)&&ne(i,bz)?(d.takeDamage(i.attackDamage*Ck(M(d))),ie(i)):i.barricadeTarget&&(e.building.damage(i.barricadeTarget,i.attackDamage),ie(i)),j(i,`recovering`))):(I(i,p,m,u),h=Math.max(0,1-i.stateSeconds/.2)*-.6,i.walkPhase+=Ez*u,i.stateSeconds>=Sz&&j(i,`walking`));i.visual.setWalkPose(i.walkPhase,h)}(i,a,u)}return e.events.on(`nightStart`,({night:t})=>{y=j5(t),y.totalZombies=function(e,t){return t===1?e:Math.max(1,Math.round(e*t))}(y.totalZombies,function(){let t=0;for(let n of e.actors)ov(n.kind)&&(t+=1);return function(e,t){return 1+cN*Math.max(0,Math.floor(e)-1)+lN*Math.max(0,Math.floor(t))}(t,e.actors.length-t)}()),b=j5(t+1),x=0,S=0,C=0,T=yk,E=D5}),e.events.on(`dayStart`,()=>{y=null,b=null}),{get enemiesLeftTonight(){return y?function(e,t,n){return Math.max(0,e-t)+Math.max(0,n)}(y.totalZombies,S,_):_},get enemiesTonight(){return y?y.totalZombies+C:0},targets:t,replicated:t,noteProgressNear:re,update(n){w=yv(e.dayNight.enemiesLeft),function(n){if(!y||!e.world.doorsClosed)return;x+=n,E+=n;let r=function(){for(let t of e.actors)if(ov(t.kind)&&t.state===`up`&&M(t))return t;return null}();T=function(e,t,n){return n?Math.max(0,e-t):e}(T,n,r!==null);let i=S<function(e,t){let n=0;for(;n<e.totalZombies&&M5(e,n)<=t;)n+=1;return n}(y,x),a=_-v<y.maxAlive;i&&a&&E>=.5&&function(n){let r=function(){let t=e.actors;if(t.length===1)return e.localActor;let n=0;for(let e of t)ov(e.kind)&&(n+=1);let r=n>0?S%n:0;for(let e of t)if(ov(e.kind)){if(r===0)return e;--r}return e.localActor}(),i=r.position;m.front=SR(f,i.x,i.z,Fz),m.sides=SR(p,i.x,i.z,Fz);let a=function(e,t,n){let r=xR(e,t),i=r>0?t:null,a=r>0?r:xR(e,null),o=Math.min(Math.max(n,0),1)*a,s=`back`;for(let t of mR)if(!(i&&!i[t]||e[t]<=0)&&(s=t,(o-=e[t])<0))return t;return s}(n.night<=1?hR:gR,m,e.random()),o=function(e,t){let n=function(e){let t=Math.floor(e);return t<2?0:Math.min(45,20+5*(t-2))}(e),r=Math.floor(t*n/100);return Math.floor((t+1)*n/100)>r?`runner`:`walker`}(n.night,S);if(a===`back`)return P(r,n,Fz,!1,o);let s=function(n,r){let i=r===`front`?u:d,a=n.position,o=N5(r===`front`?f:p,a.x,a.z,Fz,h[r],e.random()),s=i[o];return!s||function(e){for(let n of t)if(n.active&&n.entry===e)return!0;return!1}(s)?null:(h[r]=o,s)}(r,a);return s!==null&&P(r,n,Fz,!1,o,s)}(y)?S+=1:function(e,t){return e<=0&&t<8}(T,v)&&function(e,t,n){return e<t||n>3}(S,y.totalZombies,e.dayNight.enemiesLeft)&&P(r??e.localActor,b??y,4,!0)&&(T=yk,C+=1)}(n),function(){c=+!!e.robot.present,l=null;let n=1/0;if(e.base.isSafe)for(let e of t){let{x:t,z:r}=e.position;if(!nB(e)||e.entry||!A(e)||!ew(dm,t,r))continue;zC(dm,e.target.position.x,e.target.position.z,c,o);let i=Math.hypot(o.x-t,o.z-r);i>=n||(n=i,l=e)}s=l?c+1:c}();for(let e=0;e<t.length;e+=1){let r=t[e];r?.active&&oe(r,e,n)}}}}(s),robot:function(e){let t=pP();t.root.visible=!1,e.scene.add(t.root);let n=t.root.position,r=SP(e),i=function(e){let t=new no(sP,dP,e),n=new sr;for(let r=0;r<e;r+=1)t.setColorAt(r,n.set(EN[r%EN.length]??yN));return t.frustumCulled=!1,t.visible=!1,t}(nF);e.scene.add(i);let a=new Float32Array(24),o=new Float32Array(24),s=new zn,c=0,l=new B,u=new B,d=new B,f=new B,p={x:0,z:0},m=`absent`,h=0,g=FO(0),_=0,v=g.health,y=e.localActor,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=null,O=0,k=0,A=0,j=0,M=0,N=0,P=0,ee=0,te=0,F=bv(),I=null,ne=0,L=!1,re=!1,ie=!1,ae=null;function oe(e){m=e,h=0}function se(){return m!==`absent`}function ce(t,r){e.world.moveWithCollision(n,t,r,ff,e.building.zombieObstacles)}function le(e,n,r){(e!==0||n!==0)&&(x=z5(x,Math.atan2(e,n),OP*r),t.root.rotation.y=x)}function ue(t,n){return e.base.isSheltered(t,n)}function de(){return CP(y)&&ue(y.position.x,y.position.z)}function fe(){return Math.hypot(y.position.x-n.x,y.position.z-n.z)}function pe(){xv(F,n.x,n.z,fe())}function me(){let t=ov(y.kind)?y.position:e.localActor.position;(function(e,t,n,r){let i=IO[N5(IO,t,n,8,LO,e)]??IO[0];r.x=i?.x??0,r.z=i?.z??-29.2})(e.random(),t.x,t.z,p),n.set(p.x,0,p.z),S=0,C=0,w=0,T=0,D=null,P=0,pe()}function he(r){g=FO(r),v=function(e,t){return t===1?e:Math.round(e*t)}(g.health,function(e){return 1+uN*Math.max(0,Math.floor(e)-1)}(e.actors.length)),_=v,y=EP(e.actors,n.x,n.z,null,ue)??e.localActor,b=DP,ie=!0,re=!1,me(),x=0,t.root.rotation.y=x,O=FP,k=hO,A=0,j=0,M=0,N=0,t.setTint(`none`),t.setHeadTurn(0),t.setCharge(0),t.setPose(E,0,0),t.root.visible=!0,oe(`walking`),e.audio.play(`robotAlarm`),e.hud.showMessage(OO,zP)}function ge(){re=!0,e.audio.play(`robotDefeated`,{position:n}),r.clear(),function(){for(let e=0;e<nF;e+=1){let t=e/nF*Math.PI*2+Math.random(),r=aF*(.5+.5*Math.random()),i=e*3;a[i]=n.x,a[i+1]=.6+Math.random()*(gO-.8),a[i+2]=n.z,o[i]=Math.cos(t)*r,o[i+1]=2.5+3*Math.random(),o[i+2]=Math.sin(t)*r}c=rF,i.visible=!0}(),function(){(function(e,t,n){let r=-26+wO;if(t>=r){n.x=e,n.z=t;return}let i=sp[0]??0;for(let t of sp)Math.abs(t-e)<Math.abs(i-e)&&(i=t);n.x=i,n.z=r})(n.x,n.z,p),f.set(p.x,0,p.z);for(let t=0;t<12;t+=1){let t=e.random()*Math.PI*2,n=e.random()*eF;d.set(f.x+Math.cos(t)*n,0,f.z+Math.sin(t)*n),e.world.moveWithCollision(d,0,0,tF),e.items.dropAt(`coin`,d)}let t=e.quest.robotDefeated(f);e.hud.showMessage(t?AO:kO,zP)}(),oe(`absent`),t.root.visible=!1}function _e(t){let r=Math.floor(E/Math.PI);E+=t*kP,Math.floor(E/Math.PI)!==r&&e.audio.play(`robotStep`,{position:n})}return e.events.on(`nightStart`,({night:e})=>{I=e,ne=0,L=!1,re=!1,ie=NO(e,se(),!1)}),e.events.on(`dayStart`,()=>{I=null,ie=se()}),{get present(){return se()},get health(){return _},get maxHealth(){return v},get enemiesLeftTonight(){return+!!NO(I,se(),re)},get enemiesTonight(){return+!!ie},targets:[{position:n,bodyRadius:_O,rayHitRadius:vO,rayHitHeight:gO,canBeHit:se,hurt:function(t,r,i,a){if(!se())return;if(_=ek(_,t*e.base.playerDamageMultiplier),N=jP,e.audio.play(`robotHurt`,{position:n}),_<=0){ge();return}pe();let o=Math.hypot(r,i);if(o<1e-6)return;let s=a*yO/AP/o;ee=r*s,te=i*s,P=AP}}],replicated:{position:n,get facing(){return x},get state(){return m}},onBoltFired(e){ae=e},noteProgressNear(e,t){se()&&Cv(n.x-e,n.z-t)&&pe()},summon(t){he(PO(t??e.dayNight.dayNumber))},update(d){r.update(d),function(e){if(c<=0)return;c=Math.max(0,c-e);let t=Math.min(1,c/(rF*.3));for(let n=0;n<nF;n+=1){let r=n*3,l=(o[r+1]??0)-iF*e,u=(a[r]??0)+(o[r]??0)*e,d=(a[r+1]??0)+l*e,f=(a[r+2]??0)+(o[r+2]??0)*e;d<oF&&(d=oF,l=-l*sF,o[r]=(o[r]??0)*cF,o[r+2]=(o[r+2]??0)*cF),o[r+1]=l,a[r]=u,a[r+1]=d,a[r+2]=f,s.position.set(u,d,f),s.rotation.set(c*7+n,c*5,0),s.scale.setScalar(t),s.updateMatrix(),i.setMatrixAt(n,s.matrix)}i.instanceMatrix.needsUpdate=!0,c===0&&(i.visible=!1)}(d),function(t){I!==null&&e.world.doorsClosed&&(ne+=t,function(e,t,n){return MO(e)&&!n&&t>=12}(I,ne,L)&&(L=!0,he(I)))}(d),m!==`absent`&&(N=Math.max(0,N-d),t.setTint(N>0?`hit`:`none`),function(i){(e.actors.length>1||y!==e.localActor)&&function(t){(b-=t)>0||(b+=DP,y=EP(e.actors,n.x,n.z,y,ue)??y)}(i);let a=y,o=a.state===`up`;if(h+=i,O=Math.max(0,O-i),k=Math.max(0,k-i),function(t){let r=sN(e,n.x,n.z,t);return r<=0||(_=ek(_,r),N=jP,_>0)?!1:(ge(),!0)}(i))return;ue(n.x,n.z)&&function(){let e=ue(y.position.x,y.position.z)?y.position:n;zC(dm,e.x,e.z,0,p),n.set(p.x,0,p.z),T=0,w=0,D=null,P=0,oe(`walking`),pe()}(),function(e){de()&&ew(dm,n.x,n.z)||y.invisible||y.state!==`up`?pe():(Sv(F,n.x,n.z,fe(),e),wv(F)&&(m!==`walking`&&oe(`walking`),me()))}(i),function(e){let t=Math.max(0,Math.min(e,P));t<=0||(P-=t,ce(ee*t,te*t))}(i);let s=a.position.x-n.x,c=a.position.z-n.z,d=Math.hypot(s,c),f=0;if(a.invisible||!o)m!==`walking`&&oe(`walking`),D=null,M+=i,t.setHeadTurn(function(e){return Math.sin(e*EO)*TO}(M));else{M=0,t.setHeadTurn(0);let _=function(){let t=y.position;l.set(n.x,_N,n.z),u.set(t.x-n.x,t.y+IP-_N,t.z-n.z);let r=u.length();return e.world.distanceToObstacle(l,u,r)<r-RP?!1:tk(n.x,n.z,u.x,u.z,1,e.building.zombieObstacles)>=1}(),v=function(e,t,n,r){return!r||n||!t?`none`:e<=2.4?`punch`:e>=4&&e<=28?`shoot`:`none`}(d,_,a.invisible,o);m===`walking`?v===`punch`?(D=null,le(s,c,i),k<=0&&oe(`windingUp`)):v===`shoot`&&O<=0?(D=null,oe(`charging`),e.audio.play(`robotCharge`,{position:n})):function(t,r,i){if(!de()||!ew(dm,n.x,n.z))return!1;zC(dm,y.position.x,y.position.z,0,p);let a=p.x-n.x,o=p.z-n.z,s=Math.hypot(a,o);if(s<=.15)return T=0,le(t,r,i),!0;if(T>=.5||(l.set(n.x,LP,n.z),u.set(a,0,o),e.world.distanceToObstacle(l,u,s)<s-RP))return!1;let c=Math.min(s,2*oN(e,n.x,n.z)*i),d=n.x,f=n.z;ce(a/s*c,o/s*c);let m=Math.hypot(n.x-d,n.z-f);return T=P0(T,m,c,i),le(a,o,i),_e(c),!0}(s,c,i)||function(t,r,i){if(function(t){if((w-=t)>0)return;w+=DP;let r=y.position,i=e.world.directionToward(n.x,n.z,r.x,r.z,!0),a=Math.hypot(i.x,i.z);S=a>1e-6?i.x/a:0,C=a>1e-6?i.z/a:0}(i),!(D=e.building.barricadeBlocking(n.x,n.z,ff,S,C))&&T>=.5&&(D=e.building.barricadeBlocking(n.x,n.z,ff,t,r)),le(S,C,i),D){k<=0&&oe(`windingUp`);return}let a=2*oN(e,n.x,n.z)*i,o=n.x,s=n.z;ce(S*a,C*a);let c=Math.hypot(n.x-o,n.z-s);T=P0(T,c,a,i),_e(a)}(s,c,i):m===`charging`?(le(s,c,i),v===`punch`&&k<=0?oe(`windingUp`):_?h>=.9&&(function(){let t=Math.sin(x),i=Math.cos(x),a=i*gN,o=-t*gN,s=a+t*vN,c=o+i*vN;l.set(n.x,_N,n.z),u.set(s,0,c);let d=u.length(),f=e.world.distanceToObstacle(l,u,d)>=d-RP&&tk(n.x,n.z,s,c,1,e.building.zombieObstacles)>=1;e.audio.play(`robotShot`,{position:n});let p=f?n.x+s:n.x,m=f?n.z+c:n.z;r.fire(y,p,_N,m,g.boltDamage),ae?.(y.seat,p,_N,m),pe()}(),O=RO,oe(`walking`)):oe(`walking`)):m===`windingUp`?(D?le(S,C,i):le(s,c,i),f=-Math.min(1,h/CO),h>=.5&&(function(t,r){let i=y;if(e.audio.play(`robotPunch`,{position:n}),function(e,t,n,r){return r&&!n&&t&&e<=2.9}(t,r,i.invisible,i.state===`up`)){{let e=n.x,t=n.z,r=i.position.x,a=i.position.z,o=x,s=p,c=r-e,l=a-t,u=Math.hypot(c,l);u<1e-6?(s.x=Math.sin(o),s.z=Math.cos(o)):(s.x=c/u,s.z=l/u)}let t=e.world.isInStorageRoom(i.position.x,i.position.z);i.takeDamage(g.punchDamage*Ck(t)),i.shove(p.x,p.z,3),pe(),e.zombies.noteProgressNear(n.x,n.z)}else D&&(e.building.damage(D,g.barricadeDamage),pe(),e.zombies.noteProgressNear(n.x,n.z))}(d,_),k=zO,oe(`followingThrough`))):m===`followingThrough`&&(f=Math.max(0,1-h/MP),h>=MP&&oe(`walking`))}let v=m===`charging`,I=NP*i;A=v?Math.min(1,A+I):Math.max(0,A-I),j=v?h/bO:Math.max(0,j-PP*i),t.setCharge(j),t.setPose(E,A,f)}(d))}}}(s)},s.zombies=p.zombies,s.robot=p.robot),s.enemies=function(e){let t=new B,n=[],r=[],i=[];function a(e,n){return R5(n.x,n.y,n.z,t.x,t.y,t.z,e.position.x,e.position.z,e.rayHitRadius,0,e.rayHitHeight)}function o(e){return t.copy(e),t.lengthSq()<1e-12?!1:(t.normalize(),!0)}return{anyWithin(t,n,r){for(let i of e)for(let e of i)if(e.canBeHit()&&Math.hypot(e.position.x-t,e.position.z-n)<=r)return!0;return!1},anyTouching(t){for(let n of e)for(let e of n)if(e.canBeHit()&&Ph(e.position.x,e.position.z,e.bodyRadius,t))return!0;return!1},damageInArc(t,n,r,i,a,o=iD){let s=0;for(let c of e)for(let e of c){if(!e.canBeHit())continue;let c=e.position.x-t.x,l=e.position.z-t.z;if(!L5(c,l,n.x,n.z,r,i,e.bodyRadius))continue;let u=Math.hypot(c,l)<.001;e.hurt(a,u?n.x:c,u?n.z:l,o,aD),s+=1}return s},damageInRadius(t,n,r,i){let a=0;for(let o of e)for(let e of o){if(!e.canBeHit())continue;let o=e.position.x-t.x,s=e.position.z-t.z,c=Math.hypot(o,s);if(c>n)continue;let l=c<.001;e.hurt(O3(c,n,r,i),l?1:o,l?0:s,oD,sD),a+=1}return a},damageAlongRay(n,r,i,s){if(!o(r))return!1;let c=null,l=i;for(let t of e)for(let e of t){if(!e.canBeHit())continue;let t=a(e,n);t<=l&&(c=e,l=t)}return c?(c.hurt(s,t.x,t.z,cD,lD),!0):!1},damagePiercingRay(s,c,l,u,d){if(!o(c))return 0;n.length=0,r.length=0;for(let t of e)for(let e of t)e.canBeHit()&&(n.push(e),r.push(a(e,s)));(function(e,t,n,r){if(r.length=0,n<=0)return r;for(let i=0;i<e.length;i++){let a=e[i];if(a===void 0||!(a<=t))continue;let o=r.length;for(;o>0&&(e[r[o-1]??-1]??1/0)>a;)--o;if(!(o>=n)){r.length<n&&r.push(i);for(let e=r.length-1;e>o;e--)r[e]=r[e-1]??i;r[o]=i}}return r})(r,l,d,i);for(let e of i)n[e]?.hurt(u,t.x,t.z,uD,dD);return i.length}}}([s.zombies.targets,s.robot.targets]),s.dayNight=l?l.dayNight:function(e){let t=eD(),n=!1;e.events.on(`doorsClosed`,()=>{n||(n=!0,e.events.emit(`dayStart`,{day:1}))});function r(){return e.zombies.enemiesLeftTonight+e.robot.enemiesLeftTonight}return{get started(){return n},get isNight(){return n&&t.phase===`night`},get dayNumber(){return t.dayNumber},get secondsLeftInDay(){return tD(t)},get enemiesLeft(){return r()},get enemiesTotal(){return e.zombies.enemiesTonight+e.robot.enemiesTonight},update(i){if(!n){e.world.setDaylight(1);return}let a=function(e,t,n){return e.phase===`night`&&e.secondsIntoPhase>0&&n<=0?(rD(e,`day`,e.dayNumber+1),`dayStarted`):(e.secondsIntoPhase+=Math.max(0,t),e.phase===`day`&&e.secondsIntoPhase>=30?(rD(e,`night`,e.dayNumber),`nightStarted`):`none`)}(t,i,r());a===`nightStarted`?e.events.emit(`nightStart`,{night:t.dayNumber}):a===`dayStarted`&&e.events.emit(`dayStart`,{day:t.dayNumber}),e.world.setDaylight(nD(t))}}}(s);let m=i&&p&&d?i.online.openHostSession(s,i.transport,{...p,seatABotCanFree:d.seatABotCanFree,retireBotInSeat:d.retireBotInSeat,letBotTakeFreeSeat:d.letBotTakeFreeSeat,ticketsOfReturningGuests:n?.ticketsOfReturningGuests,ticketsOfRemovedGuests:n?.ticketsOfRemovedGuests,admitsEveryoneWhoAsks:n===null},i.roomName):null;m&&(u=m.seatsHeldForGuests);let h=l??m;s.online=h?h.status:mB?oj:null,s.hud=function(e){let t=Q(e.hudRoot,`div`,`zs-hud`);t.dataset.phase=ex(e.phase,e.overlay);let n=CD(t,`zs-hud-touch`);n(e.input.touchMode);function r(){e.overlay=tx(e.phase,e.overlay)}function i(){yD(e)}let a=function(e,t,n){let r=t.input.virtual,i=Q(e,`div`,`zs-touch`),a=Q(i,`div`,`zs-touch-stick`),o=Q(a,`div`,`zs-touch-knob`),s=CD(a,`zs-visible`),c=Q(i,`div`,`zs-touch-button zs-touch-attack`),l=xD(c),u=CD(c,`zs-touch-held`),d=Q(i,`div`,`zs-touch-button zs-touch-interact zs-hidden`),f=xD(d),p=SD(d),m=Q(i,`div`,`zs-touch-button zs-touch-small zs-touch-drop zs-hidden`,`Ablegen`),h=SD(m),g=Q(i,`div`,`zs-touch-button zs-touch-small zs-touch-hand zs-hidden`,`Hand`),_=SD(g),v=Q(i,`div`,`zs-touch-button zs-touch-pause`,`⏸`),y={right:0,forward:0,running:!1},b=iO,x=!1,S=0,C=0,w={id:iO,lastX:0,lastY:0},T={id:iO,lastX:0,lastY:0};function E(){b=iO,x=!1,r.moveStick(0,0,!1),s(!1)}function D(){T.id=iO,r.holdAttack(!1),u(!1)}function O(e,t){e.id=t.identifier,e.lastX=t.clientX,e.lastY=t.clientY}function k(e,t){r.addLook((t.clientX-e.lastX)*ND,(t.clientY-e.lastY)*PD),e.lastX=t.clientX,e.lastY=t.clientY}function A(e,t){let n=Math.hypot(e,t),r=zD(e,n,56),i=zD(t,n,56);o.style.transform=`translate(${r}px, ${i}px)`}function j(e){let t=e.clientX-S,n=e.clientY-C;RD(t,n,56,y),x=y.right!==0||y.forward!==0,r.moveStick(y.right,y.forward,y.running),A(t,n)}function M(e){b!==iO&&!sO(e,b)&&E(),T.id!==iO&&!sO(e,T.id)&&D(),w.id!==iO&&!sO(e,w.id)&&(w.id=iO)}function N(e){let t=function(e,t,n){return e?t&&n?`ignored`:`stick`:`look`}(e.clientX<window.innerWidth/2,b!==iO,x);t===`stick`?function(e){b=e.identifier,x=!1,r.moveStick(0,0,!1),S=e.clientX,C=e.clientY,a.style.transform=`translate(${S}px, ${C}px)`,A(0,0),s(!0)}(e):t===`look`&&O(w,e)}function P(e){if(e.preventDefault(),M(e.touches),e.target===e.currentTarget)for(let t=0;t<e.changedTouches.length;t++){let n=e.changedTouches[t];n&&N(n)}}function ee(e){e.preventDefault();for(let t=0;t<e.changedTouches.length;t++){let n=e.changedTouches[t];n&&(n.identifier===b?j(n):n.identifier===w.id?k(w,n):n.identifier===T.id&&k(T,n))}}function te(e){for(let t=0;t<e.changedTouches.length;t++){let n=e.changedTouches[t]?.identifier;n===b?E():n===T.id?D():n===w.id&&(w.id=iO)}M(e.touches)}function F(e){e.addEventListener(`touchmove`,ee,{passive:!1}),e.addEventListener(`touchend`,te),e.addEventListener(`touchcancel`,te)}return i.addEventListener(`touchstart`,P,{passive:!1}),t.canvas.addEventListener(`touchstart`,function(e){ex(t.phase,t.overlay)===`playing`&&t.input.touchMode&&P(e)},{passive:!1}),c.addEventListener(`touchstart`,e=>{e.preventDefault();let t=e.changedTouches[0];t&&T.id===iO&&(O(T,t),r.holdAttack(!0),u(!0))},{passive:!1}),F(i),F(t.canvas),function(e,t,n){aO(e,t);let r=e=>{e.targetTouches.length===0&&n()};e.addEventListener(`touchend`,r),e.addEventListener(`touchcancel`,r)}(d,()=>{r.pressKey(tO),r.holdKey(tO,!0)},()=>r.holdKey(tO,!1)),aO(m,()=>r.pressKey(nO)),aO(g,()=>r.pressKey(rO)),aO(v,n),{showButtons(e,t,n,i){p(e!==null),e===null&&r.holdKey(tO,!1),e!==null&&f(e),l(t),h(n),_(i)},letGo:function(){E(),D(),w.id=iO,r.releaseAll()}}}(t,e,r),o=Q(t,`div`,`zs-ingame`),s=Q(o,`div`,`zs-nest-tint zs-hidden`),c=Q(o,`div`,`zs-top-stack`),l=function(e,t,n){let r=Q(t,`div`,`zs-invisible-vignette zs-hidden`),i=Q(n,`div`,`zs-panel zs-invisibility zs-hidden`),a=Q(i,`div`,`zs-invisibility-headline`);Q(a,`span`,`zs-invisibility-icon`,n1.invisibilityButton.icon);let o=xD(Q(a,`span`,`zs-invisibility-label`)),s=vA(Q(Q(i,`div`,`zs-invisibility-track`),`div`,`zs-invisibility-fill`)),c=SD(r),l=SD(i),u=CD(e,`zs-hud-invisible`),d=CD(e,`zs-hud-invisibility-ending`),f=0,p=1;return{update(e){let t=e>0;c(t),l(t),u(t),d(t1(e)),e>f&&(p=e),f=e,t&&(o(function(e){return`Unsichtbar ${Math.max(0,Math.ceil(e))} s`}(e)),s(_A(e,p)))}}}(t,o,c);Q(o,`div`,`zs-crosshair`);let u=Q(o,`div`,`zs-pickup-hint zs-hidden`),d=Q(o,`div`,`zs-build-status zs-hidden`),f=Q(c,`div`,`zs-panel zs-clock`),p=Q(f,`div`,`zs-clock-headline`),m=Q(p,`span`,`zs-clock-icon`),h=Q(p,`span`,`zs-clock-label`),g=Q(p,`span`,`zs-clock-seconds`),_=Q(f,`div`,`zs-clock-track`),v=Q(_,`div`,`zs-clock-fill`),y=Q(f,`div`,`zs-enemies-left zs-hidden`),b=function(e,t){let n=Q(t,`div`,`zs-panel zs-robot-bar zs-hidden`);Q(n,`span`,`zs-robot-bar-icon`,aA),Q(n,`span`,`zs-robot-bar-name`,DO);let r=vA(Q(Q(n,`div`,`zs-robot-bar-track`),`div`,`zs-robot-bar-fill`)),i=SD(n),a=CD(e,`zs-hud-robot`);return{update(e,t,n){i(e),a(e),e&&r(_A(t,n))}}}(t,c),x=function(e,t){let n=Q(e,`div`,`zs-enemy-arrow zs-hidden`,sA),r=SD(n),i={leftPercent:50,topPercent:50},a=bD(e=>{let t=e*cA;(function(e,t){let n=Math.sin(e),r=Math.cos(e),i=Math.abs(n)<1e-9?1/0:44/Math.abs(n),a=Math.abs(r)<1e-9?1/0:27/Math.abs(r),o=Math.min(i,a);t.leftPercent=50+n*o,t.topPercent=50-r*o})(t*Math.PI/180,i),n.style.left=`${i.leftPercent}%`,n.style.top=`${i.topPercent}%`,n.style.setProperty(`--zs-enemy-arrow-turn`,`${t}deg`)});function o(e,n){let r=t.player.position,i=n,a=i?Math.hypot(i.position.x-r.x,i.position.z-r.z):1/0;for(let t of e){if(!t.canBeHit())continue;let e=Math.hypot(t.position.x-r.x,t.position.z-r.z);e>=a||(i=t,a=e)}return i}return{update(e){let n=e?o(t.robot.targets,o(t.zombies.targets,null)):null;if(!n){r(!1);return}let{player:i}=t,s=Ev(i.position.x,i.position.z,i.yaw,n.position.x,n.position.z);r(function(e){return Math.abs(e)>=vv}(s)),a(Math.round(s*180/Math.PI/cA))}}}(o,e),S=function(e,t){let n=null,r=[],i=new B,a=new Uint8Array(4),o=0,s=0;function c(){o=0}function l(){return window.addEventListener(`resize`,c),Q(e,`div`,`zs-name-tags`)}function u(e){if(e<0||e>=4)return null;for(n??=l();r.length<4;)r.push(pO(n));return r[e]??null}function d(e,n){let r=e.state===`downed`,{position:a}=e,c=Math.hypot(a.x-t.camera.position.x,a.z-t.camera.position.z);if(i.set(a.x,a.y+(r?1:wD),a.z),i.project(t.camera),!(Math.abs(i.x)<=1.1&&Math.abs(i.y)<=1.1)||!function(e,t){return e<=30&&t>-1&&t<1}(c,i.z)){n.setVisible(!1);return}let l=OD(i.x,o,!1),u=OD(i.y,s,!0);n.placeAt(Math.max(0,l)*uO+Math.max(0,Math.min(16383,u))),n.describe(e,r),n.showStatus(function(e,t){return t?``:e?Of[e]:``}(e.status,r)),n.setHealthPercent(Math.round(Math.max(0,e.health)/e.maxHealth*100)),n.setVisible(!0)}return{update(){let{actors:n}=t;if(n.length===1)for(let e of r)e.setVisible(!1);else{t.camera.updateMatrixWorld(),o===0&&(o=e.clientWidth,s=e.clientHeight),a.fill(0);for(let e of n){if(e===t.localActor)continue;let n=u(e.seat);n&&(a[e.seat]=1,d(e,n))}for(let e=0;e<r.length;e+=1)a[e]===0&&r[e]?.setVisible(!1)}}}}(o,e),C=Q(o,`div`,`zs-panel zs-coins`);Q(C,`span`,`zs-coins-icon`,n1.coin.icon);let w=Q(C,`span`,`zs-coins-number`,`0`);Q(C,`span`,`zs-coins-shop-hint`,`⬆️ Automat`);let T=function(e,t){let n=Q(e,`div`,`zs-panel zs-quest`),r=Q(n,`div`,`zs-quest-icons`),i=[],a=Q(r,`div`,`zs-quest-stones`);for(let e=0;e<t;e++){let e=Q(a,`span`,`zs-quest-icon zs-quest-icon-stone`,`💎`);i.push({setState:bD(t=>{e.dataset.state=t})})}let o=Array.from({length:2},()=>{let e=Q(r,`span`,`zs-quest-icon zs-quest-icon-tool zs-quest-icon-cable`,`🔌`);return bD(t=>{e.dataset.state=t})}),s=Q(r,`span`,`zs-quest-icon zs-quest-icon-tool`,`🔑`),c=bD(e=>{s.dataset.state=e});return{stones:i,setCablesFound:e=>{for(let t=0;t<o.length;t++)o[t]?.(t<e?`placed`:`missing`)},setKeyFound:e=>c(e?`placed`:`missing`),setObjective:xD(Q(n,`div`,`zs-quest-objective`))}}(o,e.quest.stoneSlots.length),E=Q(o,`div`,`zs-vitals`),D=yA(E,`zs-bar-armor`,`🛡️`),O=yA(E,`zs-bar-health`,`❤️`),k=Q(o,`div`,`zs-hotbar-area`),A=SA(Q(k,`div`,`zs-active-item-name`)),j=Q(k,`div`,`zs-hand-hint`),M=xD(j),N=CD(j,`zs-visible`),P=Q(k,`div`,`zs-hands`),ee=xA(P,`zs-hand-left`,`L`),te=CD(Q(P,`span`,`zs-hands-bonus`,uA),`zs-visible`),F=xA(P,`zs-hand-right`,`R`),I=Q(k,`div`,`zs-hotbar`),ne=[];for(let t=0;t<6;t++)ne.push(bA(I,t+1,()=>e.input.virtual.pressKey(`Digit${t+1}`)));let L=Q(c,`div`,`zs-nest-warning zs-hidden`);Q(L,`div`,`zs-nest-warning-headline`,`☠️ ${bk}`),Q(L,`div`,`zs-nest-warning-detail`,xk);let re=Q(c,`div`,`zs-lock-hint zs-hidden`,`Klicke ins Spiel, um dich mit der Maus umzusehen`),ie=Q(t,`div`,`zs-damage-flash`),ae=Q(t,`div`,`zs-damage-flash zs-shock-flash`),oe=SA(Q(t,`div`,`zs-toast`)),se=Q(Q(t,`div`,`zs-screen zs-menu`),`div`,`zs-card`);Q(se,`h1`,`zs-title`,`Shop Locked Zombies`),Q(se,`p`,`zs-intro`,`Such dir im Supermarkt ein Schwert. Nachts kommen die Zombies von allen Seiten! ${_v} Burger und Cola machen dich gesund, mit Brettern baust du Barrikaden. Mit Münzen kaufst du am Upgrade-Automaten Waffen und Verbesserungen – alles ist billig! 🛋️ Bau dir ein Wohnzimmer: Jedes Brett wird in deiner Basis ein ganzes Möbelstück. Stehen alle Sofas rundherum, kommt kein Zombie mehr hinein. 📦 Hau Holzkisten kaputt – da sind Bretter drin!`),Q(se,`p`,`zs-intro zs-goal`,`⚡ Dein Ziel: Finde 6 Stromsteine, verbinde sie am Stromtisch mit 2 Kabeln, hol den Schlüssel aus der Kiste und entkomme!`);let ce=Q(se,`div`,`zs-controls zs-keyboard-only`);for(let[e,t]of dA)Q(ce,`span`,`zs-key`,e),Q(ce,`span`,`zs-key-description`,t);let le=Q(se,`div`,`zs-controls zs-touch-only`);for(let[e,t]of fA)Q(le,`span`,`zs-key`,e),Q(le,`span`,`zs-key-description`,t);let{online:ue}=e,de=e.role===`guest`?null:fO(e),fe=ue?xD(Q(se,`p`,`zs-intro zs-online-notice`)):null,pe=Q(se,`div`,`zs-start-row`);if(de?.add(pe),e.role===`solo`&&!ue&&typeof RTCPeerConnection==`function`){pe.classList.add(`zs-start-row-online`);let t=Q(pe,`button`,`zs-button zs-button-online`,Rk);t.type=`button`,oO(t,()=>{t.blur(),Pk(()=>import(`./lobby-_I2kQJY5.js`).then(t=>()=>t.openOnlineEntry(e)),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>e?.(),()=>_t(zk))})}let me=Q(pe,`button`,`zs-button`,`Spielen`);me.type=`button`,oO(me,()=>{me.blur(),ue?.mustReloadToPlay?vk():(!ue||ue.mayStartPlaying)&&i()});let he=Q(Q(t,`div`,`zs-screen zs-death`),`div`,`zs-card`);Q(he,`h1`,`zs-title zs-title-death`,`Die Zombies haben dich erwischt!`);let ge=CA(he);wA(he,de);let _e=Q(Q(t,`div`,`zs-screen zs-win`),`div`,`zs-card`);Q(_e,`h1`,`zs-title zs-title-win`,`Geschafft! Du bist entkommen!`);let ve=CA(_e);wA(_e,de);let ye=Q(Q(t,`div`,`zs-screen zs-pause`),`div`,`zs-card`);Q(ye,`h1`,`zs-title`,`Pause`),Q(ye,`p`,`zs-intro`,ue?ue.pauseNotice:`Die Zombies warten, bis du weiterspielst.`);let be=Q(ye,`button`,`zs-button`,`Weiter`);be.type=`button`,oO(be,()=>{be.blur(),i()});let xe=Q(t,`div`,`zs-rotate-phone`);Q(xe,`div`,`zs-rotate-phone-text zs-rotate-for-phone`,mA),Q(xe,`div`,`zs-rotate-phone-text zs-rotate-for-tablet`,hA),typeof document.documentElement.requestFullscreen==`function`&&hD()!==null&&Q(xe,`div`,`zs-rotate-by-tap`,gA),oO(xe,vD);let Se=typeof window.matchMedia==`function`?window.matchMedia(pA):null,Ce=function(e,t){let n=Q(Q(e,`div`,`zs-screen zs-shop`),`div`,`zs-shop-panel`),r=Q(n,`div`,`zs-shop-header`);Q(r,`h1`,`zs-shop-title`,`Upgrade-Automat`);let i=Q(r,`div`,`zs-shop-coins`);Q(i,`span`,`zs-coins-icon`,n1.coin.icon);let a=xD(Q(i,`span`,`zs-coins-number`,`0`)),o=Q(n,`div`,`zs-shop-tabs`),s=j3.map(e=>{let n=Q(o,`button`,`zs-shop-tab`,M3[e]);return n.type=`button`,oO(n,()=>{n.blur(),t.shop.showPage(e)}),{page:e,setActive:CD(n,`zs-shop-tab-active`)}});Q(o,`span`,`zs-shop-tabs-hint zs-keyboard-only`,sk);let c=Q(n,`div`,`zs-shop-grid`),l=A3.map(e=>function(e,t,n,r,i){let a=Q(e,`button`,`zs-shop-card`);a.type=`button`,a.disabled=!0,Q(a,`span`,`zs-shop-key zs-keyboard-only`,String(n));let o=xD(Q(a,`span`,`zs-shop-icon`)),s=xD(Q(a,`span`,`zs-shop-name`)),c=xD(Q(a,`span`,`zs-shop-effect`)),l=Q(a,`span`,`zs-shop-pips`),u=[],d=Q(a,`span`,`zs-shop-bottom`),f=xD(Q(d,`span`,`zs-shop-price`)),p=xD(Q(d,`span`,`zs-shop-action`)),m=bD(e=>{a.dataset.status=e,a.disabled=e!==`buyable`});return oO(a,()=>{a.blur(),r(t)}),{id:t,setVisible:SD(a),flash(){a.animate([{transform:`scale(1.07)`,filter:`brightness(1.9)`},{transform:`scale(1)`,filter:`brightness(1)`}],{duration:ck,easing:`ease-out`})},render(e){for(o(e.icon),s(e.title),c(i(e.effect));u.length<e.maxLevel;)u.push(CD(Q(l,`span`,`zs-shop-pip`),`zs-shop-pip-filled`));u.forEach((t,n)=>t(n<e.level)),f(e.price===null?``:`${n1.coin.icon} ${e.price}`),p(e.statusText??ik),m(e.status)}}}(c,e,F3(e),e=>t.shop.buy(e),e=>t.input.touchMode?eO(e):e)),u=bD(e=>{c.dataset.page=e}),d=Q(n,`div`,`zs-shop-footer`),f=xD(Q(d,`div`,`zs-shop-message`)),p=Q(d,`button`,`zs-button zs-shop-close`,`Weiter spielen`);p.type=`button`,oO(p,()=>{p.blur(),t.shop.close()}),Q(d,`div`,`zs-shop-close-hint zs-keyboard-only`,`oder Taste E`);let m=null,h=0,g=0,_=uk;return{update(e){(function(){let{shop:e,player:n}=t;if(e.cards!==m){m=e.cards,u(e.page);for(let t of s)t.setActive(t.page===e.page);for(let t of e.cards){let n=l.find(e=>e.id===t.id);n?.render(t),n?.setVisible(t.page===e.page)}f(e.purchaseMessage??(t.input.touchMode?ok:ak)),e.purchaseCount===h?g=n.coins:(h=e.purchaseCount,_=Math.max(uk,(g-n.coins)/lk),l.find(t=>t.id===e.lastBoughtCardId)?.flash())}})(),g=Math.max(t.player.coins,g-_*e),a(Math.ceil(g))}}}(t,e),we=function(e,t){let n=Q(Q(e,`div`,`zs-screen zs-storage`),`div`,`zs-storage-panel`),r=Q(n,`div`,`zs-storage-header`),i=xD(Q(r,`span`,`zs-storage-title-icon`)),a=xD(Q(r,`h1`,`zs-storage-title`)),o=xD(Q(n,`div`,`zs-storage-label`)),s=Q(n,`div`,`zs-storage-row`),c=Array.from({length:8},(e,n)=>pk(s,``,()=>t.base.moveFromStorage(n)));Q(n,`div`,`zs-storage-arrows`,`⬆️ ⬇️`),Q(n,`div`,`zs-storage-label`,`Deine Taschen`);let l=Q(n,`div`,`zs-storage-row`),u=Array.from({length:6},(e,n)=>pk(l,String(n+1),()=>t.base.moveFromPockets(n))),d=Q(n,`div`,`zs-shop-footer`),f=xD(Q(d,`div`,`zs-shop-message`)),p=Q(d,`button`,`zs-button zs-shop-close`,`Weiter spielen`);p.type=`button`,oO(p,()=>{p.blur(),t.base.close()}),Q(d,`div`,`zs-shop-close-hint zs-keyboard-only`,`oder Taste E`);let m=-1;return{update(){let{base:e,items:n}=t,r=e.openStorage;r&&e.storageRevision!==m&&(m=e.storageRevision,i(r.icon),a(r.title),o(r.weaponsOnly?`Am Waffenständer (nur Waffen)`:`In der Kiste`),c.forEach((e,t)=>{e.setVisible(t<r.slots.length),e.render(r.slots[t]??null)}),u.forEach((e,t)=>e.render(n.hotbar[t]??null)),f(e.storageMessage??(t.input.touchMode?dk:fk)))}}}(t,e),Te=Q(t,`button`,`zs-sound-toggle`);Te.type=`button`,Te.title=`Ton an/aus (M)`;let Ee=xD(Te),De=CD(Te,`zs-sound-toggle-muted`),Oe=xD(u),ke=SD(u),Ae=xD(d),je=SD(d),Me=xD(m),Ne=xD(h),R=xD(g),Pe=vA(v),Fe=SD(_),Ie=CD(f,`zs-clock-night`),Le=bD(e=>{y.textContent=function(e){return`Noch ${Math.max(0,e)} Gegner`}(e)}),z=SD(y),Re=xD(w),ze=CD(C,`zs-coins-can-buy`),et=SD(re),tt=SD(s),nt=SD(L),rt=CD(t,`zs-hud-in-nest`),it=ex(e.phase,e.overlay),at=null,ot=0,st=!1,ct=0,lt=!1,ut=e.input.touchMode,dt=null,ft=``,pt=null,mt=null,ht=!1,gt=20;function _t(t,n=Fk){e.localActor.state!==`downed`&&oe.show(e.input.touchMode?eO(t):t,n)}function vt(){Ee(e.audio.muted?`🔇`:`🔊`),De(e.audio.muted)}function yt(){e.audio.setMuted(!e.audio.muted),vt(),_t(e.audio.muted?`Ton aus`:`Ton an`,nA)}function bt(){e.input.touchMode&&r()}vt(),oO(Te,()=>{Te.blur(),yt()}),e.input.onKeyPressed(e=>e===tA&&(yt(),!0)),window.addEventListener(`pagehide`,bt),document.addEventListener(`visibilitychange`,()=>{document.hidden&&bt()});let xt=function(e,t,n){let r=null,i=!1;return{update(){let{team:a}=t,o=t.localActor.state===`downed`,s=function(e,t){return Math.max(e,t)}(a.reviveProgress,a.rescueProgress);!r&&!o&&s<=0||(r??=function(e){let t=Q(e,`div`,`zs-downed zs-hidden`);Q(t,`div`,`zs-downed-headline`,rv),Q(t,`div`,`zs-downed-detail`,iv);let n=Q(t,`div`,`zs-downed-countdown`),r=Q(e,`div`,`zs-revive-ring zs-hidden`);return Q(r,`span`,`zs-revive-ring-icon`,lO),{setOverlayVisible:SD(t),setCountdown:xD(n),setRingVisible:SD(r),setRingPercent:bD(e=>{r.style.setProperty(`--zs-revive`,`${e}%`)})}}(e),o&&!i&&n(),i=o,r.setOverlayVisible(o),o&&r.setCountdown(function(e){return String(Math.max(0,Math.ceil(e)))}(a.rescueSecondsLeft)),r.setRingVisible(s>0),s>0&&r.setRingPercent(function(e){return Math.round(Math.min(1,Math.max(0,e))*50)*2}(s)))}}}(o,e,()=>oe.hide());e.events.on(`doorsClosed`,()=>{let t=e.actors.length>1?e.actors.filter(e=>e.kind===`bot`).map(e=>Tf(e.nameIndex)):[];t.length===0?_t(Ik,4):_t(`${Ik} ${t.length===0?``:t.length===1?`${t[0]} spielt mit!`:`${t.slice(0,-1).join(`, `)} und ${t[t.length-1]} spielen mit!`}`,Lk)}),e.events.on(`nightStart`,({night:e})=>{_t(e===2?`Nacht ${e} – Achtung, schnelle Zombies!`:`Nacht ${e} – die Zombies kommen!`,4)}),e.events.on(`dayStart`,({day:e})=>{e<=1||(st=!0,ct=function(e){return Math.min(2,Math.max(0,e))}(oe.secondsLeft))}),e.events.on(`playerDied`,()=>{e.phase=`dead`});function St(t){var n;let{dayNight:r,player:i}=e,a=r.started?r.dayNumber-1:0;t.setNights(`🌙 ${a<=0?`Du hast noch keine Nacht überlebt.`:a===1?`Du hast 1 Nacht überlebt!`:`Du hast ${a} Nächte überlebt!`}`),t.setCoins(`${n1.coin.icon} ${(n=i.coinsCollected)===1?`1 Münze gesammelt`:`${n} Münzen gesammelt`}`),oe.hide(),document.pointerLockElement&&document.exitPointerLock()}return{showMessage:_t,flashDamage:function(e=`hurt`){let t=e===`shock`;(t?ae:ie).animate([{opacity:.85},{opacity:0}],{duration:t?iA:rA,easing:`ease-out`})},update(i){(function(){let{touchMode:t}=e.input;n(t),t!==ut&&(ut=t,t||a.letGo())})(),function(){let t=e.input.pointerLocked;lt&&!t&&!e.input.touchMode&&r(),lt=t}(),e.input.touchMode&&Se?.matches&&r();let o=function(){let n=ex(e.phase,e.overlay);return n===it||(it=n,t.dataset.phase=n,n!==`playing`&&a.letGo(),n===`dead`?St(ge):n===`won`&&St(ve)),n}();oe.update(i),o===`playing`&&function(e){st&&((ct-=e)>0||(st=!1,_t(gv,oA)))}(i),o===`shopping`&&Ce.update(i),o===`storing`&&we.update(),o===`menu`&&ue&&fe?.(ue.menuNotice),o===`playing`&&(function(){let{dayNight:t}=e;if(!t.started){Ie(!1),Me(`🛒`),Ne(`Geh in den Supermarkt!`),R(``),Fe(!1),z(!1),x.update(!1);return}let n=t.isNight;Ie(n),Fe(!0),z(n),n?function(){let{dayNight:t}=e,n=t.enemiesLeft,r=t.enemiesTotal;Me(`🌙`),Ne(`Nacht ${t.dayNumber}`),R(``),Pe(_A(Math.max(0,r-Math.max(0,n)),r)),Le(n),x.update(yv(n))}():function(){let{dayNight:t}=e,n=t.secondsLeftInDay;Me(`☀️`),Ne(`Tag ${t.dayNumber}`),R(`${Math.ceil(n)} s`),Pe(_A(n,30)),x.update(!1),n<=8&&ot!==t.dayNumber&&(ot=t.dayNumber,_t(`Es wird bald dunkel …`))}()}(),function(){let{player:t}=e;O.setPercent(_A(t.health,t.maxHealth)),O.setNumber(Math.max(Math.ceil(t.health),0)),D.setVisible(t.armor>0),D.setPercent(_A(t.armor,t.maxArmor)),D.setNumber(Math.ceil(t.armor)),Re(t.coins),ze(e.shop.hasAffordableUpgrade)}(),function(){let{quest:t}=e;for(let e=0;e<T.stones.length;e++)T.stones[e]?.setState(t.stoneSlots[e]??`missing`);T.setCablesFound(t.cablesFound),T.setKeyFound(t.hasKey),T.setObjective(t.objective)}(),function(t){let{items:n}=e;for(let e=0;e<ne.length;e++){let t=ne[e];if(!t)continue;let r=n.hotbar[e]??null;t.setActive(e===n.activeIndex),t.setLeftHand(e===n.leftHandIndex),t.setHandBadge(y4(e,n.activeIndex,n.leftHandIndex)),t.setFilled(r!==null),t.setIcon(r?n1[r.id].icon:``),t.setCount(r&&y1(r)?String(r.count):``)}let r=n.hotbar[n.activeIndex]?.id??null,i=n.leftHandIndex===null?null:n.hotbar[n.leftHandIndex]?.id??null;F.setIcon(r?n1[r].icon:lA),F.setHolding(r!==null),ee.setIcon(i?n1[i].icon:lA),ee.setHolding(i!==null),te(n.dualWielding);let o=n.leftHandHint;N(o!==null),o!==null&&M(o),r!==at&&(at=r,r?A.show(n1[r].name,eA):A.hide()),A.update(t);let{quest:s}=e,c=s.hintOffersAction?s.hint:null,l=e.team.hint??n.pickupHint??c??e.shop.hint??e.base.hint??e.building.hint??e.wire.hint??s.hint,u=e.player.alive?l:null;ke(u!==null),u!==null&&Oe(e.input.touchMode?(u!==dt&&(dt=u,ft=eO(u)),ft):u),e.input.touchMode&&a.showButtons((u!==pt&&(pt=u,mt=function(e){if(e===null||!(e!==null&&e.startsWith(ID)))return null;let t=(e.slice(4).split(/[:(]/)[0]?.trim()??``).split(/\s+/).pop()??``;return t===``?null:t.charAt(0).toLocaleUpperCase(`de`)+t.slice(1)}(u)),mt),r?n1[r].icon:lA,function(e,t){return e||t}(r!==null,i!==null),function(e,t){return e||t}(m4(r),n.leftHandIndex!==null));let d=e.base.statusText??e.building.statusText??e.wire.statusText;je(d!==null),d!==null&&Ae(d)}(i),function(t){let{position:n}=e.player,r=e.world.isInStorageRoom(n.x,n.z);gt+=t,function(e,t,n){return e&&!t&&n>=20}(r,ht,gt)&&(gt=0,_t(Sk,3)),ht=r,tt(r),nt(r),rt(r)}(i),S.update(),xt.update(),b.update(e.robot.present,e.robot.health,e.robot.maxHealth),l.update(e.player.invisibleSecondsLeft),et(!e.input.aiming))}}}(s),m?.tellTeamWhatTheHudShows(),n?.showLobby(s,{host:m,guest:l}),hB&&!n&&s.hud.showMessage(fB,pB),Object.assign(window,{__game:s,__session:h});let g=performance.now();function _(e){let t=Math.min(Math.max(0,e-g)/1e3,pf);g=e,h?.update(t),z8(s.phase,s.overlay,s.role)&&(s.player.update(t),s.world.update(t),s.dayNight.update(t),s.team.update(t),s.floorItems.update(t),s.items.update(t),s.quest.update(t),s.shop.update(t),s.base.update(t),s.building.update(t),s.crates.update(t),s.wire.update(t),s.zombies.update(t),s.robot.update(t)),s.hud.update(t),s.audio.update(t),uB(),s.input.endFrame()}function v(e){_(e),aB.render(oB,sB),requestAnimationFrame(v)}h&&i?.online.tickWhileHidden(_),requestAnimationFrame(v)}hB?Promise.all([Pk(()=>import(`./online-CvUsT_pp.js`),__vite__mapDeps([3,4,1]),import.meta.url),Pk(()=>import(`./onlineRoom-B0TpZA0J.js`),__vite__mapDeps([5,0,1,2,4]),import.meta.url)]).then(([e,t])=>gB(e,t),()=>gB(null,null)):mB?Pk(()=>import(`./online-CvUsT_pp.js`).then(e=>()=>gB(e,null)),__vite__mapDeps([3,4,1]),import.meta.url).then(e=>e?.(),()=>gB(null,null)):gB(null,null);export{ib as $,gO as A,kf as At,yD as B,_k as C,v1 as Ct,bO as D,hg as Dt,_O as E,ag as Et,kD as F,xf as Ft,rD as G,nD as H,Q as I,df as It,nx as J,_5 as K,CD as L,ff as Lt,vO as M,wf as Mt,fO as N,Tf as Nt,kO as O,oh as Ot,oO as P,bf as Pt,ob as Q,xD as R,B as Rt,kk as S,c0 as St,OO as T,n_ as Tt,eD as U,fD as V,tD as W,lb as X,Ib as Y,ab as Z,kA as _,fv as _t,SP as a,u6 as at,jA as b,M0 as bt,eN as c,Fy as ct,tj as d,nv as dt,ub as et,aj as f,R0 as ft,DA as g,dv as gt,EA as h,lv as ht,bR as i,A3 as it,CO as j,jf as jt,AO as k,H as kt,rj as l,L0 as lt,ej as m,tv as mt,DR as n,sb as nt,pP as o,e2 as ot,nj as p,ev as pt,v5 as q,vz as r,cb as rt,tN as s,Iy as st,eB as t,db as tt,ij as u,av as ut,MA as v,cv as vt,vk as w,k_ as wt,Pk as x,L1 as xt,OA as y,sv as yt,SD as z};