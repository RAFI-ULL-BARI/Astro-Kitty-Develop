/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wf=0,ru=1,Ef=2;var oa=1,Kl=2,$r=3,ws=0,hn=1,Sn=2,yn=0,Yr=1,ns=2,ou=3,au=4,jl=5;var ri=100,Tf=101,Af=102,Rf=103,Cf=104,ir=200,Pf=201,If=202,Df=203,lu=204,cu=205,aa=206,Lf=207,la=208,Nf=209,Uf=210,Ff=211,Of=212,zf=213,kf=214,_l=0,Ml=1,bl=2,Ir=3,Sl=4,wl=5,El=6,Tl=7,hu=0,Bf=1,Hf=2,Ni=0,ca=1,ha=2,ua=3,sr=4,da=5,fa=6,pa=7;var uu=300,rr=301,Zr=302,Ql=303,ec=304,vn=1e3,Ri=1001,Al=1002,on=1003,Gf=1004;var ma=1005;var Fn=1006,tc=1007;var is=1008;var Dn=1009,du=1010,fu=1011,Jr=1012,nc=1013,bi=1014,oi=1015,sn=1016,ic=1017,sc=1018,ss=1020,pu=35902,mu=35899,gu=1021,xu=1022,jn=1023,Qi=1026,Si=1027,rc=1028,oc=1029,Es=1030,ac=1031;var lc=1033,ga=33776,xa=33777,va=33778,ya=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37488,xc=37489,_a=37490,vc=37491,yc=37808,_c=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Dc=37821,Lc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,Ma=36285,zc=36286;var Ao=2300,Rl=2301,xl=2302,qh=2303,$h=2400,Yh=2401,Zh=2402;var Vf=3200;var ba=0,Wf=1,wi="",Wt="srgb",Ro="srgb-linear",Co="linear",Rt="srgb";var vl=7680;var Xf=519,qf=512,$f=513,Yf=514,vu=515,Zf=516,Jf=517,yu=518,_u=519,Mu=35044;var bu="300 es",ni=2e3,Dr=2001;function F0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Lr("canvas");return i.style.display="block",i}var kd={},Nr=null;function Po(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function jf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=jf(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=jf(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qs(...i){let e=i.join(" ");e in kd||(kd[e]=!0,nt(...i))}function Qf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep={[_l]:_l,[bl]:El,[Sl]:Sl,[Ir]:wl,[Ml]:Ml,[El]:bl,[Tl]:Tl,[wl]:Ir},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,So=Math.PI/180,$s=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Su(i,e){return(i%e+e)%e}function z0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function k0(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function B0(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function H0(i,e=1){return e-Math.abs(Su(i,e*2)-e)}function G0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function V0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function W0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function X0(i,e){return i+Math.random()*(e-i)}function q0(i){return i*(.5-Math.random())}function $0(i){i!==void 0&&(Bd=i);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y0(i){return i*So}function Z0(i){return i*$s}function J0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function K0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eu(i,e){if(e.constructor===Float32Array)return i;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tu(i,e){if(e.constructor===Float32Array)return i;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bc={DEG2RAD:So,RAD2DEG:$s,generateUUID:rs,clamp:vt,euclideanModulo:Su,mapLinear:z0,inverseLerp:k0,lerp:wo,damp:B0,pingpong:H0,smoothstep:G0,smootherstep:V0,randInt:W0,randFloat:X0,randFloatSpread:q0,seededRandom:$0,degToRad:Y0,radToDeg:Z0,isPowerOfTwo:J0,ceilPowerOfTwo:K0,floorPowerOfTwo:wu,setQuaternionFromProperEuler:j0,normalize:Tu,denormalize:Eu},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==m||h!==g){let f=l*d+c*m+h*g+u*x;f<0&&(d=-d,m=-m,g=-g,x=-x,f=-f);let p=1-a;if(f<.9995){let y=Math.acos(f),M=Math.sin(y);p=Math.sin(p*y)/M,a=Math.sin(a*y)/M,l=l*p+d*a,c=c*p+m*a,h=h*p+g*a,u=u*p+x*a}else{l=l*p+d*a,c=c*p+m*a,h=h*p+g*a,u=u*p+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-a*m,e[t+2]=c*g+h*m+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bh=new U,Hd=new ii,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],f=s[3],p=s[6],y=s[1],M=s[4],_=s[7],w=s[2],S=s[5],v=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*f+a*M+l*S,r[6]=o*p+a*_+l*v,r[1]=c*x+h*y+u*w,r[4]=c*f+h*M+u*S,r[7]=c*p+h*_+u*v,r[2]=d*x+m*y+g*w,r[5]=d*f+m*M+g*S,r[8]=d*p+m*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sh=new lt,Gd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q0(){let i={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ro]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Gd,fromXYZ:Vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var yt=Q0();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=Lr("canvas")),ur.width=e.width,ur.height=e.height;let s=ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eg=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var tg=0,Eh=new U,In=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Fn,o=is,a=jn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=rs(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=uu;In.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],f=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(m+1)/2,w=(p+1)/2,S=(h+d)/4,v=(u+x)/4,b=(g+f)/4;return M>_&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=v/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Io=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,f)}set(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,ig)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ps.crossVectors(n,$n),ps.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ps.crossVectors(n,$n)),ps.normalize(),Va.crossVectors($n,ps),s[0]=ps.x,s[4]=Va.x,s[8]=$n.x,s[1]=ps.y,s[5]=Va.y,s[9]=$n.y,s[2]=ps.z,s[6]=Va.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],f=n[10],p=n[14],y=n[3],M=n[7],_=n[11],w=n[15],S=s[0],v=s[4],b=s[8],A=s[12],T=s[1],C=s[5],P=s[9],N=s[13],D=s[2],F=s[6],G=s[10],k=s[14],Q=s[3],z=s[7],V=s[11],W=s[15];return r[0]=o*S+a*T+l*D+c*Q,r[4]=o*v+a*C+l*F+c*z,r[8]=o*b+a*P+l*G+c*V,r[12]=o*A+a*N+l*k+c*W,r[1]=h*S+u*T+d*D+m*Q,r[5]=h*v+u*C+d*F+m*z,r[9]=h*b+u*P+d*G+m*V,r[13]=h*A+u*N+d*k+m*W,r[2]=g*S+x*T+f*D+p*Q,r[6]=g*v+x*C+f*F+p*z,r[10]=g*b+x*P+f*G+p*V,r[14]=g*A+x*N+f*k+p*W,r[3]=y*S+M*T+_*D+w*Q,r[7]=y*v+M*C+_*F+w*z,r[11]=y*b+M*P+_*G+w*V,r[15]=y*A+M*N+_*k+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],f=e[11],p=e[15],y=l*m-c*d,M=a*m-c*u,_=a*d-l*u,w=o*m-c*h,S=o*d-l*h,v=o*u-a*h;return t*(x*y-f*M+p*_)-n*(g*y-f*w+p*S)+s*(g*M-x*w+p*v)-r*(g*_-x*S+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],f=e[14],p=e[15],y=t*a-n*o,M=t*l-s*o,_=t*c-r*o,w=n*l-s*a,S=n*c-r*a,v=s*c-r*l,b=h*x-u*g,A=h*f-d*g,T=h*p-m*g,C=u*f-d*x,P=u*p-m*x,N=d*p-m*f,D=y*N-M*P+_*C+w*T-S*A+v*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(a*N-l*P+c*C)*F,e[1]=(s*P-n*N-r*C)*F,e[2]=(x*v-f*S+p*w)*F,e[3]=(d*S-u*v-m*w)*F,e[4]=(l*T-o*N-c*A)*F,e[5]=(t*N-s*T+r*A)*F,e[6]=(f*_-g*v-p*M)*F,e[7]=(h*v-d*_+m*M)*F,e[8]=(o*P-a*T+c*b)*F,e[9]=(n*T-t*P-r*b)*F,e[10]=(g*S-x*_+p*y)*F,e[11]=(u*_-h*S-m*y)*F,e[12]=(a*A-o*C-l*b)*F,e[13]=(t*C-n*A+s*b)*F,e[14]=(x*M-g*w-f*y)*F,e[15]=(h*w-u*M+d*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,g=r*u,x=o*h,f=o*u,p=a*u,y=l*c,M=l*h,_=l*u,w=n.x,S=n.y,v=n.z;return s[0]=(1-(x+p))*w,s[1]=(m+_)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(m-_)*S,s[5]=(1-(d+p))*S,s[6]=(f+y)*S,s[7]=0,s[8]=(g+M)*v,s[9]=(f-y)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ni)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Dr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ni)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Dr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new U,fi=new _t,ng=new U(0,0,0),ig=new U(1,1,1),ps=new U,Va=new U,$n=new U,Wd=new _t,Xd=new ii,xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sg=0,qd=new U,fr=new ii,qi=new _t,Wa=new U,fo=new U,rg=new U,og=new ii,$d=new U(1,0,0),Yd=new U(0,1,0),Zd=new U(0,0,1),Jd={type:"added"},ag={type:"removed"},pr={type:"childadded",child:null},Th={type:"childremoved",child:null},Ct=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new xi,n=new ii,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new lt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis($d,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($d,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(fo,Wa,this.up):qi.lookAt(Wa,fo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(qi),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),pr.child=e,this.dispatchEvent(pr),pr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new U(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Su(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ah(o,r,e+1/3),this.g=Ah(o,r,e),this.b=Ah(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return yt.workingToColorSpace(Pn.copy(this),e),Math.round(vt(Pn.r*255,0,255))*65536+Math.round(vt(Pn.g*255,0,255))*256+Math.round(vt(Pn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Wt){yt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Xa);let n=wo(ms.h,Xa.h,t),s=wo(ms.s,Xa.s,t),r=wo(ms.l,Xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ne;Ne.NAMES=tp;var Lo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new U,$i=new U,Rh=new U,Yi=new U,mr=new U,gr=new U,Kd=new U,Ch=new U,Ph=new U,Ih=new U,Dh=new Zt,Lh=new Zt,Nh=new Zt,Ki=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pi.subVectors(s,t),$i.subVectors(n,t),Rh.subVectors(e,t);let o=pi.dot(pi),a=pi.dot($i),l=pi.dot(Rh),c=$i.dot($i),h=$i.dot(Rh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dh.setScalar(0),Lh.setScalar(0),Nh.setScalar(0),Dh.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,n),Nh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(e,t,n,s){return pi.subVectors(n,t),$i.subVectors(e,t),pi.cross($i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),pi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,n),gr.subVectors(r,n),Ch.subVectors(e,n);let l=mr.dot(Ch),c=gr.dot(Ch);if(l<=0&&c<=0)return t.copy(n);Ph.subVectors(e,s);let h=mr.dot(Ph),u=gr.dot(Ph);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(mr,o);Ih.subVectors(e,r);let m=mr.dot(Ih),g=gr.dot(Ih);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(gr,a);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Kd.subVectors(r,s),a=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Kd,a);let p=1/(f+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),$a.subVectors(this.max,po),xr.subVectors(e.a,po),vr.subVectors(e.b,po),yr.subVectors(e.c,po),gs.subVectors(vr,xr),xs.subVectors(yr,vr),Hs.subVectors(xr,yr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Hs.z,Hs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Hs.z,0,-Hs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Hs.y,Hs.x,0];return!Uh(t,xr,vr,yr,$a)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,xr,vr,yr,$a))?!1:(Ya.crossVectors(gs,xs),t=[Ya.x,Ya.y,Ya.z],Uh(t,xr,vr,yr,$a))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new U,new U,new U,new U,new U,new U,new U,new U],mi=new U,qa=new Pi,xr=new U,vr=new U,yr=new U,gs=new U,xs=new U,Hs=new U,po=new U,$a=new U,Ya=new U,Gs=new U;function Uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new U,Za=new ce,cg=0,Gn=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.array)}};var No=class extends Gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uo=class extends Gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hg=new Pi,mo=new U,Fh=new U,es=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(Fh)),this.expandByPoint(mo.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ug=0,ti=new _t,Oh=new Ct,_r=new U,Yn=new Pi,go=new Pi,xn=new U,zt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(F0(e)?Uo:No)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Yn.min,go.min),Yn.expandByPoint(xn),xn.addVectors(Yn.max,go.max),Yn.expandByPoint(xn)):(Yn.expandByPoint(go.min),Yn.expandByPoint(go.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(e,c),xn.add(_r)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;let h=new U,u=new U,d=new U,m=new ce,g=new ce,x=new ce,f=new U,p=new U;function y(A,T,C){c[A]=c[T]=c[C]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),m.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),u.sub(h),d.sub(h),g.sub(m),x.sub(m);let P=1/(g.x*x.y-x.x*g.y);isFinite(P)&&(f.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(P),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(P),a[A].add(f),a[T].add(f),a[C].add(f),l[A].add(p),l[T].add(p),l[C].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,T=M.length;A<T;++A){let C=M[A],P=C.start,N=C.count;for(let D=P,F=P+N;D<F;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new U,w=new U,S=new U,v=new U;function b(A){S.fromBufferAttribute(s,A),v.copy(S);let T=a[A];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),w.crossVectors(v,T);let P=w.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,T=n.count;A<T;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[m++]}return new Gn(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mu,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new U,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Eu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tu(e,this.data.array)}},zh=new U,dg=new U,fg=new lt,gi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zh.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fg.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pg=0,vi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Yr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ys=class extends vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,xo=new U,br=new U,Sr=new U,wr=new ce,vo=new ce,np=new _t,Ja=new U,yo=new U,Ka=new U,Qd=new ce,kh=new ce,ef=new ce,Zs=class extends Ct{constructor(e=new ys){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fo(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Or(n,3,0,!1)),Mr.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Sr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ja(Ja.set(-.5,-.5,0),Sr,o,br,s,r),ja(yo.set(.5,-.5,0),Sr,o,br,s,r),ja(Ka.set(.5,.5,0),Sr,o,br,s,r),Qd.set(0,0),kh.set(1,0),ef.set(1,1);let a=e.ray.intersectTriangle(Ja,yo,Ka,!1,xo);if(a===null&&(ja(yo.set(-.5,.5,0),Sr,o,br,s,r),kh.set(0,1),a=e.ray.intersectTriangle(Ja,Ka,yo,!1,xo),a===null))return;let l=e.ray.origin.distanceTo(xo);l<e.near||l>e.far||t.push({distance:l,point:xo.clone(),uv:Ki.getInterpolation(xo,Ja,yo,Ka,Qd,kh,ef,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ja(i,e,t,n,s,r){wr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(vo.x=r*wr.x-s*wr.y,vo.y=s*wr.x+r*wr.y):vo.copy(wr),i.copy(e),i.x+=vo.x,i.y+=vo.y,i.applyMatrix4(np)}var Ji=new U,Bh=new U,Qa=new U,el=new U,Oo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),el.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=el.dot(this.direction),l=-el.dot(Qa),c=el.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bh).addScaledVector(Qa,d),m}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,m=e.z-o.z,g=t.x-o.x,x=t.y-o.y,f=t.z-o.z,p=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,b,A,T,C,P,N,D,F,G,k,Q;if(_>=w&&_>=S?(A=l,P=u,F=g,Q=p,l>=0?(v=c,b=h,T=d,C=m,N=x,D=f,G=y,k=M):(v=h,b=c,T=m,C=d,N=f,D=x,G=M,k=y)):w>=S?(A=c,P=d,F=x,Q=y,c>=0?(v=h,b=l,T=m,C=u,N=f,D=g,G=M,k=p):(v=l,b=h,T=u,C=m,N=g,D=f,G=p,k=M)):(A=h,P=m,F=f,Q=M,h>=0?(v=l,b=c,T=u,C=d,N=g,D=x,G=p,k=y):(v=c,b=l,T=d,C=u,N=x,D=g,G=y,k=p)),A===0)return null;let z=v/A,V=b/A,W=1/A,fe=T-z*P,j=C-V*P,X=N-z*F,oe=D-V*F,_e=G-z*Q,Te=k-V*Q,ve=_e*oe-Te*X,ke=fe*Te-j*_e,ut=X*j-oe*fe;if(s){if(ve<0||ke<0||ut<0)return null}else if((ve<0||ke<0||ut<0)&&(ve>0||ke>0||ut>0))return null;let Oe=ve+ke+ut;if(Oe===0)return null;let ot=W*(ve*P+ke*F+ut*Q);return(Oe>0?ot<0:ot>0)?null:this.at(ot/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tf=new _t,Vs=new Oo,tl=new es,nf=new U,nl=new U,il=new U,sl=new U,Hh=new U,rl=new U,sf=new U,ol=new U,Ce=class extends Ct{constructor(e=new zt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Hh.fromBufferAttribute(u,e),o?rl.addScaledVector(Hh,h):rl.addScaledVector(Hh.sub(t),h))}t.add(rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(tl.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(tl,nf)===null||Vs.origin.distanceToSquared(nf)>(e.far-e.near)**2))&&(tf.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(tf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=o[f.materialIndex],y=Math.max(f.start,m.start),M=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let _=y,w=M;_<w;_+=3){let S=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);s=al(this,p,e,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let y=a.getX(f),M=a.getX(f+1),_=a.getX(f+2);s=al(this,o,e,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let f=d[g],p=o[f.materialIndex],y=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let _=y,w=M;_<w;_+=3){let S=_,v=_+1,b=_+2;s=al(this,p,e,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=g,p=x;f<p;f+=3){let y=f,M=f+1,_=f+2;s=al(this,o,e,n,c,h,u,y,M,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function mg(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ws,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=mg(i,e,t,n,nl,il,sl,sf);if(h){let u=new U;Ki.getBarycoord(sf,nl,il,sl,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Ki.getNormal(nl,il,sl,d.normal),h.face=d,h.barycoord=u}return h}var ts=class extends In{constructor(e=null,t=1,n=1,s,r,o,a,l,c=on,h=on,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new _t,rf=new _t,ll=[],of=new Pi,gg=new _t,_o=new Ce,Mo=new es,Zn=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),of.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Mo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Mo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(n),e.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),rf.multiplyMatrices(n,Er),_o.matrixWorld=rf,_o.raycast(e,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,rc,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ws=new es,xg=new ce(.5,.5),cl=new U,_s=class{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],g=r[8],x=r[9],f=r[10],p=r[11],y=r[12],M=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,m-h,p-g,w-y).normalize(),s[1].setComponents(c+o,m+h,p+g,w+y).normalize(),s[2].setComponents(c+a,m+u,p+x,w+M).normalize(),s[3].setComponents(c-a,m-u,p-x,w-M).normalize(),n)s[4].setComponents(l,d,f,_).normalize(),s[5].setComponents(c-l,m-d,p-f,w-_).normalize();else if(s[4].setComponents(c-l,m-d,p-f,w-_).normalize(),t===ni)s[5].setComponents(c+l,m+d,p+f,w+_).normalize();else if(t===Dr)s[5].setComponents(l,d,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=xg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new _t,Dl=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Js=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new _t,Jh=new Oo,hl=new es,ul=new U,Ii=class extends Ct{constructor(e=new zt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;lf.copy(s).invert(),Jh.copy(e.ray).applyMatrix4(lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let f=c.getX(g);ul.fromBufferAttribute(u,f),cf(ul,f,l,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m;g<x;g++)ul.fromBufferAttribute(u,g),cf(ul,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cf(i,e,t,n,s,r,o){let a=Jh.distanceSqToPoint(i);if(a<t){let l=new U;Jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends In{constructor(e=[],t=rr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vn=class extends In{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends In{constructor(e,t,n=bi,s,r,o,a=on,l=on,c,h=Qi,u=1){if(h!==Qi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ko=class extends yi{constructor(e,t=bi,n=rr,s,r,o=on,a=on,l,c=Qi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bo=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(x,f,p,y,M,_,w,S,v,b,A){let T=_/v,C=w/b,P=_/2,N=w/2,D=S/2,F=v+1,G=b+1,k=0,Q=0,z=new U;for(let V=0;V<G;V++){let W=V*C-N;for(let fe=0;fe<F;fe++){let j=fe*T-P;z[x]=j*y,z[f]=W*M,z[p]=D,c.push(z.x,z.y,z.z),z[x]=0,z[f]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(fe/v),u.push(1-V/b),k+=1}}for(let V=0;V<b;V++)for(let W=0;W<v;W++){let fe=d+W+F*V,j=d+W+F*(V+1),X=d+(W+1)+F*(V+1),oe=d+(W+1)+F*V;l.push(fe,j,oe),l.push(j,X,oe),Q+=6}a.addGroup(m,Q,A),m+=Q,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ks=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],f=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(m,2));function y(){let _=new U,w=new U,S=0,v=(t-e)/n;for(let b=0;b<=r;b++){let A=[],T=b/r,C=T*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,D=N*l+a,F=Math.sin(D),G=Math.cos(D);w.x=C*F,w.y=-T*n+f,w.z=C*G,u.push(w.x,w.y,w.z),_.set(F,v,G).normalize(),d.push(_.x,_.y,_.z),m.push(N,1-T),A.push(g++)}x.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let T=x[A][b],C=x[A+1][b],P=x[A+1][b+1],N=x[A][b+1];(e>0||A!==0)&&(h.push(T,C,N),S+=3),(t>0||A!==r-1)&&(h.push(C,P,N),S+=3)}c.addGroup(p,S,0),p+=S}function M(_){let w=g,S=new ce,v=new U,b=0,A=_===!0?e:t,T=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,f*T,0),d.push(0,T,0),m.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let D=P/s*l+a,F=Math.cos(D),G=Math.sin(D);v.x=A*G,v.y=f*T,v.z=A*F,u.push(v.x,v.y,v.z),d.push(0,T,0),S.x=F*.5+.5,S.y=G*.5*T+.5,m.push(S.x,S.y),g++}for(let P=0;P<s;P++){let N=w+P,D=C+P;_===!0?h.push(D,D+1,N):h.push(D+1,D,N),b+=3}c.addGroup(p,b,_===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Di=class i extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new U,_=new U,w=new U;for(let S=0;S<t.length;S+=3)m(t[S+0],M),m(t[S+1],_),m(t[S+2],w),l(M,_,w,y)}function l(y,M,_,w){let S=w+1,v=[];for(let b=0;b<=S;b++){v[b]=[];let A=y.clone().lerp(_,b/S),T=M.clone().lerp(_,b/S),C=S-b;for(let P=0;P<=C;P++)P===0&&b===S?v[b][P]=A:v[b][P]=A.clone().lerp(T,P/C)}for(let b=0;b<S;b++)for(let A=0;A<2*(S-b)-1;A++){let T=Math.floor(A/2);A%2===0?(d(v[b][T+1]),d(v[b+1][T]),d(v[b][T])):(d(v[b][T+1]),d(v[b+1][T+1]),d(v[b+1][T]))}}function c(y){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new U;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=f(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(_,1-w)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],w=o[y+4],S=Math.max(M,_,w),v=Math.min(M,_,w);S>.9&&v<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let y=new U,M=new U,_=new U,w=new U,S=new ce,v=new ce,b=new ce;for(let A=0,T=0;A<r.length;A+=9,T+=6){y.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),S.set(o[T+0],o[T+1]),v.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),w.copy(y).add(M).add(_).divideScalar(3);let C=f(w);x(S,T+0,y,C),x(v,T+2,M,C),x(b,T+4,_,C)}}function x(y,M,_,w){w<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=w/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},si=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new _t;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(vt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(vt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ll=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var hf=new U,uf=new U,Gh=new Au,Vh=new Au,Wh=new Au,Br=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),c=uf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Gh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,f),Vh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,f),Wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Gh.calc(l),Vh.calc(l),Wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function df(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function vg(i,e){let t=1-i;return t*t*e}function yg(i,e){return 2*(1-i)*i*e}function _g(i,e){return i*i*e}function Eo(i,e,t,n){return vg(i,e)+yg(i,t)+_g(i,n)}function Mg(i,e){let t=1-i;return t*t*t*e}function bg(i,e){let t=1-i;return 3*t*t*i*e}function Sg(i,e){return 3*(1-i)*i*i*e}function wg(i,e){return i*i*i*e}function To(i,e,t,n,s){return Mg(i,e)+bg(i,t)+Sg(i,n)+wg(i,s)}var Go=class extends Jn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Jn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(e,s.x,r.x,o.x,a.x),To(e,s.y,r.y,o.y,a.y),To(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends Jn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends Jn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Jn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Jn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y),Eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(df(a,l.x,c.x,h.x,u.x),df(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Br,CubicBezierCurve:Go,CubicBezierCurve3:Nl,EllipseCurve:kr,LineCurve:Vo,LineCurve3:Ul,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Xo,SplineCurve:qo}),Ol=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$o=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vo(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wo(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Go(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new kr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hr=class extends $o{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $o().fromJSON(s))}return this}};function Eg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ip(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Pg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let m=i[d],g=i[d+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Yo(r,o,t,a,l,c,0),o}function ip(i,e,t,n,s){let r;if(s===Hg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ff(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ff(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(Jo(r),r=r.next),r}function js(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ug(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ag(i,n,s,r):Tg(i)){e.push(l.i,i.i,c.i),Jo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Rg(js(i),e),Yo(i,e,t,n,s,r,2)):o===2&&Cg(i,e,t,n,s,r):Yo(js(i),e,t,n,s,r,1);break}}}function Tg(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&bo(s,a,r,l,o,c,g.x,g.y)&&Qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ag(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,m=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),f=Math.max(h,u,d),p=Kh(m,g,e,t,n),y=Kh(x,f,e,t,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&bo(a,h,l,u,c,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=m&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&bo(a,h,l,u,c,d,_.x,_.y)&&Qt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&bo(a,h,l,u,c,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==o&&bo(a,h,l,u,c,d,_.x,_.y)&&Qt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&rp(n,t,t.next,s)&&Zo(n,s)&&Zo(s,n)&&(e.push(n.i,t.i,s.i),Jo(t),Jo(t.next),t=i=s),t=t.next}while(t!==i);return js(t)}function Cg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zg(o,a)){let l=op(o,a);o=js(o,o.next),l=js(l,l.next),Yo(o,e,t,n,s,r,0),Yo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=ip(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Og(c))}s.sort(Ig);for(let r=0;r<s.length;r++)t=Dg(s[r],t);return t}function Ig(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dg(i,e){let t=Lg(i,e);if(!t)return e;let n=op(t,i);return js(n,n.next),js(t,t.next)}function Lg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&sp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Zo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ng(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ng(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Ug(i,e,t,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Kh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Og(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function bo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&sp(i,e,t,n,s,r,o,a)}function zg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kg(i,e)&&(Zo(i,e)&&Zo(e,i)&&Bg(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Gr(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function rp(i,e,t,n){let s=fl(Qt(i,e,t)),r=fl(Qt(i,e,n)),o=fl(Qt(t,n,i)),a=fl(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&dl(i,t,e)||r===0&&dl(i,n,e)||o===0&&dl(t,i,n)||a===0&&dl(t,e,n))}function dl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fl(i){return i>0?1:i<0?-1:0}function kg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Bg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function op(i,e){let t=jh(i.i,i.x,i.y),n=jh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ff(i,e,t,n){let s=jh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qh=class{static triangulate(e,t,n=2){return Eg(e,t,n)}},Xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];pf(e),mf(n,e);let o=e.length;t.forEach(pf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,mf(n,t[l]);let a=Qh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ko=class i extends zt{constructor(e=new Hr([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Gg,M,_=!1,w,S,v,b;if(p){M=p.getSpacedPoints(h),_=!0,d=!1;let q=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(h,q),S=new U,v=new U,b=new U}d||(f=0,m=0,g=0,x=0);let A=a.extractPoints(c),T=A.shape,C=A.holes;if(!Xs.isClockWise(T)){T=T.reverse();for(let q=0,ee=C.length;q<ee;q++){let K=C[q];Xs.isClockWise(K)&&(C[q]=K.reverse())}}function N(q){let K=10000000000000001e-36,pe=q[0];for(let he=1;he<=q.length;he++){let He=he%q.length,De=q[He],it=De.x-pe.x,Xe=De.y-pe.y,mt=it*it+Xe*Xe,H=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(pe.x),Math.abs(pe.y)),Yt=K*H*H;if(mt<=Yt){q.splice(He,1),he--;continue}pe=De}}N(T),C.forEach(N);let D=C.length,F=T;for(let q=0;q<D;q++){let ee=C[q];T=T.concat(ee)}function G(q,ee,K){return ee||st("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ee,K)}let k=T.length;function Q(q,ee,K){let pe,he,He,De=q.x-ee.x,it=q.y-ee.y,Xe=K.x-q.x,mt=K.y-q.y,H=De*De+it*it,Yt=De*mt-it*Xe;if(Math.abs(Yt)>Number.EPSILON){let dt=Math.sqrt(H),Dt=Math.sqrt(Xe*Xe+mt*mt),we=ee.x-it/dt,Gt=ee.y+De/dt,$e=K.x-mt/Dt,Qe=K.y+Xe/Dt,I=(($e-we)*mt-(Qe-Gt)*Xe)/(De*mt-it*Xe);pe=we+De*I-q.x,he=Gt+it*I-q.y;let E=pe*pe+he*he;if(E<=2)return new ce(pe,he);He=Math.sqrt(E/2)}else{let dt=!1;De>Number.EPSILON?Xe>Number.EPSILON&&(dt=!0):De<-Number.EPSILON?Xe<-Number.EPSILON&&(dt=!0):Math.sign(it)===Math.sign(mt)&&(dt=!0),dt?(pe=-it,he=De,He=Math.sqrt(H)):(pe=De,he=it,He=Math.sqrt(H/2))}return new ce(pe/He,he/He)}let z=[];for(let q=0,ee=F.length,K=ee-1,pe=q+1;q<ee;q++,K++,pe++)K===ee&&(K=0),pe===ee&&(pe=0),z[q]=Q(F[q],F[K],F[pe]);let V=[],W,fe=z.concat();for(let q=0,ee=D;q<ee;q++){let K=C[q];W=[];for(let pe=0,he=K.length,He=he-1,De=pe+1;pe<he;pe++,He++,De++)He===he&&(He=0),De===he&&(De=0),W[pe]=Q(K[pe],K[He],K[De]);V.push(W),fe=fe.concat(W)}let j;if(f===0)j=Xs.triangulateShape(F,C);else{let q=[],ee=[];for(let K=0;K<f;K++){let pe=K/f,he=m*Math.cos(pe*Math.PI/2),He=g*Math.sin(pe*Math.PI/2)+x;for(let De=0,it=F.length;De<it;De++){let Xe=G(F[De],z[De],He);ke(Xe.x,Xe.y,-he),pe===0&&q.push(Xe)}for(let De=0,it=D;De<it;De++){let Xe=C[De];W=V[De];let mt=[];for(let H=0,Yt=Xe.length;H<Yt;H++){let dt=G(Xe[H],W[H],He);ke(dt.x,dt.y,-he),pe===0&&mt.push(dt)}pe===0&&ee.push(mt)}}j=Xs.triangulateShape(q,ee)}let X=j.length,oe=g+x;for(let q=0;q<k;q++){let ee=d?G(T[q],fe[q],oe):T[q];_?(v.copy(w.normals[0]).multiplyScalar(ee.x),S.copy(w.binormals[0]).multiplyScalar(ee.y),b.copy(M[0]).add(v).add(S),ke(b.x,b.y,b.z)):ke(ee.x,ee.y,0)}for(let q=1;q<=h;q++)for(let ee=0;ee<k;ee++){let K=d?G(T[ee],fe[ee],oe):T[ee];_?(v.copy(w.normals[q]).multiplyScalar(K.x),S.copy(w.binormals[q]).multiplyScalar(K.y),b.copy(M[q]).add(v).add(S),ke(b.x,b.y,b.z)):ke(K.x,K.y,u/h*q)}for(let q=f-1;q>=0;q--){let ee=q/f,K=m*Math.cos(ee*Math.PI/2),pe=g*Math.sin(ee*Math.PI/2)+x;for(let he=0,He=F.length;he<He;he++){let De=G(F[he],z[he],pe);ke(De.x,De.y,u+K)}for(let he=0,He=C.length;he<He;he++){let De=C[he];W=V[he];for(let it=0,Xe=De.length;it<Xe;it++){let mt=G(De[it],W[it],pe);_?ke(mt.x,mt.y+M[h-1].y,M[h-1].x+K):ke(mt.x,mt.y,u+K)}}}_e(),Te();function _e(){let q=s.length/3;if(d){let ee=0,K=k*ee;for(let pe=0;pe<X;pe++){let he=j[pe];ut(he[2]+K,he[1]+K,he[0]+K)}ee=h+f*2,K=k*ee;for(let pe=0;pe<X;pe++){let he=j[pe];ut(he[0]+K,he[1]+K,he[2]+K)}}else{for(let ee=0;ee<X;ee++){let K=j[ee];ut(K[2],K[1],K[0])}for(let ee=0;ee<X;ee++){let K=j[ee];ut(K[0]+k*h,K[1]+k*h,K[2]+k*h)}}n.addGroup(q,s.length/3-q,0)}function Te(){let q=s.length/3,ee=0;ve(F,ee),ee+=F.length;for(let K=0,pe=C.length;K<pe;K++){let he=C[K];ve(he,ee),ee+=he.length}n.addGroup(q,s.length/3-q,1)}function ve(q,ee){let K=q.length;for(;--K>=0;){let pe=K,he=K-1;he<0&&(he=q.length-1);for(let He=0,De=h+f*2;He<De;He++){let it=k*He,Xe=k*(He+1),mt=ee+pe+it,H=ee+he+it,Yt=ee+he+Xe,dt=ee+pe+Xe;Oe(mt,H,Yt,dt)}}}function ke(q,ee,K){l.push(q),l.push(ee),l.push(K)}function ut(q,ee,K){ot(q),ot(ee),ot(K);let pe=s.length/3,he=y.generateTopUV(n,s,pe-3,pe-2,pe-1);re(he[0]),re(he[1]),re(he[2])}function Oe(q,ee,K,pe){ot(q),ot(ee),ot(pe),ot(ee),ot(K),ot(pe);let he=s.length/3,He=y.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);re(He[0]),re(He[1]),re(He[3]),re(He[1]),re(He[2]),re(He[3])}function ot(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function re(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,e.options)}},Gg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],g=e[s*3+2],x=e[r*3],f=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(d,1-g),new ce(x,1-p)]:[new ce(a,1-l),new ce(h,1-u),new ce(m,1-g),new ce(f,1-p)]}};function Vg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Li=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var cn=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,m=[],g=[],x=[],f=[];for(let p=0;p<h;p++){let y=p*d-o;for(let M=0;M<c;M++){let _=M*u-r;g.push(_,-y,0),x.push(0,0,1),f.push(M/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,_=y+c*(p+1),w=y+1+c*(p+1),S=y+1+c*p;m.push(M,_,S),m.push(_,w,S)}this.setIndex(m),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nt=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,m=[],g=[],x=[],f=[];for(let p=0;p<=n;p++){let y=[],M=p/n,_=o+M*a,w=e*Math.cos(_),S=Math.sqrt(e*e-w*w),v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let A=b/t,T=s+A*r;u.x=-S*Math.cos(T),u.y=w,u.z=S*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(A+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],_=h[p][y],w=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&m.push(M,_,S),(p!==n-1||l<Math.PI)&&m.push(_,w,S)}this.setIndex(m),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _i=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,m=new U,g=new U;for(let x=0;x<=n;x++){let f=o+x/n*a;for(let p=0;p<=s;p++){let y=p/s*r;m.x=(e+t*Math.cos(f))*Math.cos(y),m.y=(e+t*Math.cos(f))*Math.sin(y),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(m,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=s;f++){let p=(s+1)*x+f-1,y=(s+1)*(x-1)+f-1,M=(s+1)*(x-1)+f,_=(s+1)*x+f;l.push(p,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jo=class i extends zt{constructor(e=new Xo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ce,h=new U,u=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(m,2));function x(){for(let M=0;M<t;M++)f(M);f(r===!1?t:0),y(),p()}function f(M){h=e.getPointAt(M/t,h);let _=o.normals[M],w=o.binormals[M];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,b=Math.sin(v),A=-Math.cos(v);l.x=A*_.x+b*w.x,l.y=A*_.y+b*w.y,l.z=A*_.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let w=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),v=(s+1)*M+_,b=(s+1)*(M-1)+_;g.push(w,S,b),g.push(S,v,b)}}function y(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gf(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var On={clone:or,merge:Ln},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vr=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tt=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var zl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*n-t;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,f=x*g,p=-d*f+2*d*x-d*g,y=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-m)*f+(1.5+m)*x+.5*g,_=m*f-m*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+y*o[c+w]+M*o[l+w]+_*o[u+w];return r}},Hl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Gl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends Ms{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let f=0;f!==a;++f)r[f]=o[c+f]*x+o[l+f]*g;return r}let d=a*2,m=e-1;for(let g=0;g!==a;++g){let x=o[c+g],f=o[l+g],p=m*d+g*2,y=u[p],M=u[p+1],_=e*d+g*2,w=h[_],S=h[_+1],v=Yg(n,t,y,w,s);r[g]=ap(v,x,M,S,f)}return r}};function ap(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $g(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ap(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$g(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pl(e.settings)&&(n.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Rl:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pl(this.settings)&&(xf(this.settings.inTangents,e),xf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pl(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&O0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Rl;var bs=class extends Kn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ao;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Kn{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Ao;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};$l.prototype.ValueTypeName="vector";var yl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Yl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Yl,Wr=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,Zl=class extends Wr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ar.get(o);u===void 0&&(u=[],Ar.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Lr("img");function l(){h(),t&&t(this);let u=Ar.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onLoad&&m.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),yl.remove(`image:${e}`);let d=Ar.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(u)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Qs=class extends Wr{constructor(e){super(e)}load(e,t,n,s){let r=new In,o=new Zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},er=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new _t,_f=new U,Mf=new U,Xr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ml=new U,gl=new ii,Ai=new U,na=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ml,gl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new U,bf=new ce,Sf=new ce,bn=class extends na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,bf,Sf),t.subVectors(Sf,bf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Xr{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ia=class extends er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Xr{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends na{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Xr{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=-90,Cr=1,qr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new bn(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let o=new bn(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let a=new bn(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let l=new bn(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new bn(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jl=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ra=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Zg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Zg(){this._document.hidden===!1&&this.reset()}var Cu="\\[\\]\\.:\\/",Jg=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",Kg="[^"+Cu.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Qg=/(WCOD+)?/.source.replace("WCOD",Kg),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),nx=new RegExp("^"+jg+Qg+ex+tx+"$"),ix=["material","materials","bones","map"],iu=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(e){let t=nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=iu;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);var su=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Iu(i,e,t,n){let s=sx(n);switch(t){case gu:return i*e;case rc:return i*e/s.components*s.byteLength;case oc:return i*e/s.components*s.byteLength;case Es:return i*e*2/s.components*s.byteLength;case ac:return i*e*2/s.components*s.byteLength;case xu:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case lc:return i*e*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(e,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(e,8)/2;case fc:case pc:case gc:case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mc:case _a:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sx(i){switch(i){case Dn:case du:return{byteLength:1,components:1};case Jr:case fu:case sn:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case bi:case nc:case oi:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ev=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lv=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Iy=`#define PHONG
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
}`,Dy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,Fy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,By=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:dx,alphamap_pars_fragment:fx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:vx,batching_vertex:yx,begin_vertex:_x,beginnormal_vertex:Mx,bsdfs:bx,iridescence_fragment:Sx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Px,color_pars_vertex:Ix,color_vertex:Dx,common:Lx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Fx,emissivemap_fragment:Ox,emissivemap_pars_fragment:zx,colorspace_fragment:kx,colorspace_pars_fragment:Bx,envmap_fragment:Hx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:tv,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:$x,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Kx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:ev,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,lightprobes_pars_fragment:uv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:vv,map_particle_pars_fragment:yv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:Mv,morphinstance_vertex:bv,morphcolor_vertex:Sv,morphnormal_vertex:wv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Pv,normal_vertex:Iv,normalmap_pars_fragment:Dv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:Fv,opaque_fragment:Ov,packing:zv,premultiplied_alpha_fragment:kv,project_vertex:Bv,dithering_fragment:Hv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:$v,shadowmask_pars_fragment:Yv,skinbase_vertex:Zv,skinning_pars_vertex:Jv,skinning_vertex:Kv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:oy,uv_vertex:ay,worldpos_vertex:ly,background_vert:cy,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:xy,distance_frag:vy,equirect_vert:yy,equirect_frag:_y,linedashed_vert:My,linedashed_frag:by,meshbasic_vert:Sy,meshbasic_frag:wy,meshlambert_vert:Ey,meshlambert_frag:Ty,meshmatcap_vert:Ay,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Py,meshphong_vert:Iy,meshphong_frag:Dy,meshphysical_vert:Ly,meshphysical_frag:Ny,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:zy,shadow_vert:ky,shadow_frag:By,sprite_vert:Hy,sprite_frag:Gy},Ue={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Fi={basic:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ne(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([Ue.points,Ue.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([Ue.common,Ue.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([Ue.sprite,Ue.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Ln([Ue.lights,Ue.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Fi.physical={uniforms:Ln([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Hc={r:0,b:0,g:0},Vy=new _t,Ip=new lt;Ip.set(-1,0,0,0,1,0,0,0,1);function Wy(i,e,t,n,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(y){let M=!1,_=m(y);_===null?f(o,a):_&&_.isColor&&(f(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let _=m(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ce(new nn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:or(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ip),c.material.toneMapped=yt.getTransfer(_.colorSpace)!==Rt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ce(new cn(2,2),new At({name:"BackgroundMaterial",uniforms:or(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=yt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,M){y.getRGB(Hc,Ru(i)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,f(o,a)},render:g,addToRenderList:x,dispose:p}}function Xy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,P,N,D,F){let G=!1,k=u(C,D,N,P);r!==k&&(r=k,c(r.object)),G=m(C,D,N,F),G&&g(C,D,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(C,P,N,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,P,N,D){let F=D.wireframe===!0,G=n[P.id];G===void 0&&(G={},n[P.id]=G);let k=C.isInstancedMesh===!0?C.id:0,Q=G[k];Q===void 0&&(Q={},G[k]=Q);let z=Q[N.id];z===void 0&&(z={},Q[N.id]=z);let V=z[F];return V===void 0&&(V=d(l()),z[F]=V),V}function d(C){let P=[],N=[],D=[];for(let F=0;F<t;F++)P[F]=0,N[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:D,object:C,attributes:{},index:null}}function m(C,P,N,D){let F=r.attributes,G=P.attributes,k=0,Q=N.getAttributes();for(let z in Q)if(Q[z].location>=0){let W=F[z],fe=G[z];if(fe===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor)),W===void 0||W.attribute!==fe||fe&&W.data!==fe.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(C,P,N,D){let F={},G=P.attributes,k=0,Q=N.getAttributes();for(let z in Q)if(Q[z].location>=0){let W=G[z];W===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let fe={};fe.attribute=W,W&&W.data&&(fe.data=W.data),F[z]=fe,k++}r.attributes=F,r.attributesNum=k,r.index=D}function x(){let C=r.newAttributes;for(let P=0,N=C.length;P<N;P++)C[P]=0}function f(C){p(C,0)}function p(C,P){let N=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;N[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),F[C]!==P&&(i.vertexAttribDivisor(C,P),F[C]=P)}function y(){let C=r.newAttributes,P=r.enabledAttributes;for(let N=0,D=P.length;N<D;N++)P[N]!==C[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function M(C,P,N,D,F,G,k){k===!0?i.vertexAttribIPointer(C,P,N,F,G):i.vertexAttribPointer(C,P,N,D,F,G)}function _(C,P,N,D){x();let F=D.attributes,G=N.getAttributes(),k=P.defaultAttributeValues;for(let Q in G){let z=G[Q];if(z.location>=0){let V=F[Q];if(V===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let W=V.normalized,fe=V.itemSize,j=e.get(V);if(j===void 0)continue;let X=j.buffer,oe=j.type,_e=j.bytesPerElement,Te=oe===i.INT||oe===i.UNSIGNED_INT||V.gpuType===nc;if(V.isInterleavedBufferAttribute){let ve=V.data,ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ut=V.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<z.locationSize;Oe++)p(z.location+Oe,ve.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<z.locationSize;Oe++)f(z.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Oe=0;Oe<z.locationSize;Oe++)M(z.location+Oe,fe/z.locationSize,oe,W,ke*_e,(ut+fe/z.locationSize*Oe)*_e,Te)}else{if(V.isInstancedBufferAttribute){for(let ve=0;ve<z.locationSize;ve++)p(z.location+ve,V.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ve=0;ve<z.locationSize;ve++)f(z.location+ve);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ve=0;ve<z.locationSize;ve++)M(z.location+ve,fe/z.locationSize,oe,W,fe*_e,fe/z.locationSize*ve*_e,Te)}}else if(k!==void 0){let W=k[Q];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(z.location,W);break;case 3:i.vertexAttrib3fv(z.location,W);break;case 4:i.vertexAttrib4fv(z.location,W);break;default:i.vertexAttrib1fv(z.location,W)}}}}y()}function w(){A();for(let C in n){let P=n[C];for(let N in P){let D=P[N];for(let F in D){let G=D[F];for(let k in G)h(G[k].object),delete G[k];delete D[F]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let N in P){let D=P[N];for(let F in D){let G=D[F];for(let k in G)h(G[k].object),delete G[k];delete D[F]}}delete n[C.id]}function v(C){for(let P in n){let N=n[P];for(let D in N){let F=N[D];if(F[C.id]===void 0)continue;let G=F[C.id];for(let k in G)h(G[k].object),delete G[k];delete F[C.id]}}}function b(C){for(let P in n){let N=n[P],D=C.isInstancedMesh===!0?C.id:0,F=N[D];if(F!==void 0){for(let G in F){let k=F[G];for(let Q in k)h(k[Q].object),delete k[Q];delete F[G]}delete N[D],Object.keys(N).length===0&&delete n[P]}}}function A(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function qy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==jn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Dn&&v!==oi&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:S}}function Yy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new gi,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,M=y*4,_=p.clippingState||null;l.value=_,_=h(g,d,M,m);for(let w=0;w!==M;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let p=m+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let M=0,_=m;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(f,_),f[_+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var Ea=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:yn});r.uniforms.tEquirect.value=t;let o=new Ce(s,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=Fn),new qr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cp=256,Zy=3,Jy=20,Dp=256,Lp=16,Ky=3,jy=new U,Qy=new Ne,jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Ce(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Qy));let f=new qr(n,s,h);return f.position.copy(a),f.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cp,wu(e))}_fromTexture(e,t){e.mapping===rr||e.mapping===Zr?this._setSize(e.image.length===0?cp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hp(e,!1,!1),n=Math.log2(e)-Zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rr||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=t_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ky)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function hp(i,e,t){return new Ea(i,{minFilter:is,generateMipmaps:e,type:sn,colorSpace:Ro,depthBuffer:t})}function Ta(i,e,t){return new At({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:hn,blending:yn,depthTest:!1,depthWrite:!1})}function e_(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function t_(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function n_(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function up(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Ql||m===ec)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Ea(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===Ql||m===ec,x=m===rr||m===Zr;if(g||x){let f=t.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new jr(i)),f=g?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new jr(i)),f=g?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function a(d,m){return m===Ql?d.mapping=rr:m===ec&&(d.mapping=Zr),d}function l(d){let m=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&m++;return m===g}function c(d){let m=d.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function s_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("WebGLRenderer: "+n+" extension not supported."),s}}}function r_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let f in x)e.update(x[f],i.ARRAY_BUFFER)}function u(g){let x=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let y=x!==null?x.array.length:f.array.length/3-1,M=f.count>=65535?Uo:No,_=new M(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;p=x.version;for(let b=0,A=0;b<y;b+=3){let T=v[b+0],C=v[b+1],P=v[b+2];w[A++]=T,w[A++]=C,w[A++]=C,w[A++]=P,w[A++]=P,w[A++]=T}}else{p=f.version;for(let v=0,b=0;v<y;v+=3){let A=v+0,T=v+1,C=v+2;w[b++]=A,w[b++]=T,w[b++]=T,w[b++]=C,w[b++]=C,w[b++]=A}}_.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function d(g){let x=r.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function o_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let x=0;for(let f=0;f<m;f++)x+=d[f];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l_(i,e,t){let n=new WeakMap,s=new Zt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*w*4*u),v=new Io(S,_,w,u);v.type=oi,v.needsUpdate=!0;let b=M*4;for(let T=0;T<u;T++){let C=f[T],P=p[T],N=y[T],D=_*w*4*T;for(let F=0;F<C.count;F++){let G=F*b;m===!0&&(s.fromBufferAttribute(C,F),S[D+G+0]=s.x,S[D+G+1]=s.y,S[D+G+2]=s.z,S[D+G+3]=0),g===!0&&(s.fromBufferAttribute(P,F),S[D+G+4]=s.x,S[D+G+5]=s.y,S[D+G+6]=s.z,S[D+G+7]=0),x===!0&&(s.fromBufferAttribute(N,F),S[D+G+8]=s.x,S[D+G+9]=s.y,S[D+G+10]=s.z,S[D+G+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new ce(_,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var h_={[ca]:"LINEAR_TONE_MAPPING",[ha]:"REINHARD_TONE_MAPPING",[ua]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[fa]:"AGX_TONE_MAPPING",[pa]:"NEUTRAL_TONE_MAPPING",[da]:"CUSTOM_TONE_MAPPING"};function u_(i,e,t,n,s,r){let o=new Jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new zt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let u=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ce(h,u),m=new nr(-1,1,1,-1,0,1),g=null,x=null,f=!1,p,y=null,M=[],_=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let S=o.width,v=o.height;M.length>0&&a===null&&(a=new Jt(S,v,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(S,v,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(A=>A.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new yi(S,v),r===!0&&(c.format=Si,c.type=ss)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let A=0;A<M.length;A++){let T=M[A];T.setSize&&T.setSize(S,v),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,S){if(f||w.toneMapping===Ni&&M.length===0)return!1;if(y=S,S!==null){let v=S.width,b=S.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return _===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Ni,!0},this.hasRenderPass=function(){return _},this.end=function(w,S){w.toneMapping=p,f=!0;let v=o,b=a;for(let A=0;A<M.length;A++){let T=M[A];T.enabled!==!1&&(T.render(w,b,v,S),T.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,u.defines={},yt.getTransfer(g)===Rt&&(u.defines.SRGB_TRANSFER="");let A=h_[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(d,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Np=new In,Up=new yi(1,1),Fp=new ko(1),Op=new Io,zp=new Il,kp=new zo,fp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),xp=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wc(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function d_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function g_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),fn(t,n)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),fn(t,n)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),fn(t,n)}}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Xc(i){return i.version===0&&(i.compareFunction=_u,i.needsUpdate=!0),i}function A_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(Up):r=Np,t.setTexture2D(e||r,s)}function R_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zp,s)}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(Fp):r=kp,t.setTextureCube(e||r,s)}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Op,s)}function I_(i){switch(i){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return S_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}function D_(i,e){i.uniform1fv(this.addr,e)}function L_(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function N_(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function U_(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function F_(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O_(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z_(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k_(i,e){i.uniform1iv(this.addr,e)}function B_(i,e){i.uniform2iv(this.addr,e)}function H_(i,e){i.uniform3iv(this.addr,e)}function G_(i,e){i.uniform4iv(this.addr,e)}function V_(i,e){i.uniform1uiv(this.addr,e)}function W_(i,e){i.uniform2uiv(this.addr,e)}function X_(i,e){i.uniform3uiv(this.addr,e)}function q_(i,e){i.uniform4uiv(this.addr,e)}function $_(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xc(Up):o=Np;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Y_(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zp,r[o])}function Z_(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xc(Fp):o=kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function J_(i,e,t){let n=this.cache,s=e.length,r=Wc(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Op,r[o])}function K_(i){switch(i){case 5126:return D_;case 35664:return L_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return B_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function vp(i,e){i.seq.push(e),i.map[e.id]=e}function j_(i,e,t){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),o=Du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vp(t,c===void 0?new Nu(a,i,e):new Uu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Fu(a),vp(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);j_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q_=37297,eM=0;function tM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _p=new lt;function nM(i){yt._getMatrix(_p,yt.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Co:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(e),a)}else return r}function iM(i,e){let t=nM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[ca]:"Linear",[ha]:"Reinhard",[ua]:"Cineon",[sr]:"ACESFilmic",[fa]:"AgX",[pa]:"Neutral",[da]:"Custom"};function rM(i,e){let t=sM[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new U;function oM(){yt.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function lM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function wa(i){return i!==""}function bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(hM,uM)}function uM(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ou(t)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(dM,fM)}function fM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var pM={[oa]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function mM(i){return pM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[Zr]:"ENVMAP_MODE_REFRACTION"};function xM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function yM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xM(t),u=yM(t),d=aM(t),m=lM(r),g=s.createProgram(),x,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wa).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wa).join(`
`),f.length>0&&(f+=`
`)):(x=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),f=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?rM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,iM("linearToOutputTexel",t.outputColorSpace),oM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=Ou(o),o=bp(o,t),o=Sp(o,t),a=Ou(a),a=bp(a,t),a=Sp(a,t),o=wp(o),a=wp(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=p+x+o,M=p+f+a,_=yp(s,s.VERTEX_SHADER,y),w=yp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,_),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(w)||"",D=C.trim(),F=P.trim(),G=N.trim(),k=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,w);else{let z=Mp(s,_,"vertex"),V=Mp(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+z+`
`+V)}else D!==""?nt("WebGLProgram: Program Info Log:",D):(F===""||G==="")&&(Q=!1);Q&&(T.diagnostics={runnable:k,programLog:D,vertexShader:{log:F,prefix:x},fragmentShader:{log:G,prefix:f}})}s.deleteShader(_),s.deleteShader(w),v=new Kr(s,g),b=cM(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Q_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}var MM=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ku(e),t.set(e,n)),n}},ku=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function bM(i){return i===Es||i===_a||i===Ma}function SM(i,e,t,n,s,r){let o=new Do,a=new zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,A,T,C,P){let N=T.fog,D=C.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||F,G),Q=d[v.type],z=n.precision;v.precision!==null&&(z=n.getMaxPrecision(v.precision),z!==v.precision&&nt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=V!==void 0?V.length:0,fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let j,X,oe,_e;if(Q){let Le=Fi[Q];j=Le.vertexShader,X=Le.fragmentShader}else{j=v.vertexShader,X=v.fragmentShader;let Le=a.getVertexShaderStage(v),Ot=a.getFragmentShaderStage(v);a.update(v,Le,Ot),oe=Le.id,_e=Ot.id}let Te=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ke=C.isInstancedMesh===!0,ut=C.isBatchedMesh===!0,Oe=!!v.map,ot=!!v.matcap,re=!!k,q=re&&k.isPMREMTexture===!0,ee=!!v.aoMap,K=!!v.lightMap,pe=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,He=!!v.displacementMap,De=!!v.emissiveMap,it=!!v.metalnessMap,Xe=!!v.roughnessMap,mt=v.anisotropy>0,H=v.clearcoat>0,Yt=v.diffuseRoughness>0,dt=v.dispersion>0,Dt=v.retroreflectivity>0,we=v.iridescence>0,Gt=v.sheen>0,$e=v.transmission>0,Qe=mt&&!!v.anisotropyMap,I=H&&!!v.clearcoatMap,E=H&&!!v.clearcoatNormalMap,$=H&&!!v.clearcoatRoughnessMap,me=Yt&&!!v.diffuseRoughnessMap,le=we&&!!v.iridescenceMap,ye=we&&!!v.iridescenceThicknessMap,Ee=Gt&&!!v.sheenColorMap,te=Gt&&!!v.sheenRoughnessMap,se=!!v.specularMap,Me=!!v.specularColorMap,O=!!v.specularIntensityMap,ae=$e&&!!v.transmissionMap,ne=$e&&!!v.thicknessMap,Re=!!v.gradientMap,Se=!!v.alphaMap,Ae=v.alphaTest>0,Ye=!!v.alphaHash,gt=!!v.extensions,xe=Ni;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Ke=q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ft={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:X,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ut,batchingColor:ut&&C._colorsTexture!==null,instancing:ke,instancingColor:ke&&C.instanceColor!==null,instancingMorph:ke&&C.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Oe,matcap:ot,envMap:re,envMapMode:re&&k.mapping,envMapPMREM:q,envMapMaxLod:q?Ke.length-1:null,envMapSize:q?Ke[0].width:null,aoMap:ee,lightMap:K,bumpMap:pe,normalMap:he,displacementMap:He,emissiveMap:De,normalMapObjectSpace:he&&v.normalMapType===Wf,normalMapTangentSpace:he&&v.normalMapType===ba,packedNormalMap:he&&v.normalMapType===ba&&bM(v.normalMap.format),metalnessMap:it,roughnessMap:Xe,anisotropy:mt,anisotropyMap:Qe,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:Yt,diffuseRoughnessMap:me,dispersion:dt,retroreflection:Dt,iridescence:we,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:Gt,sheenColorMap:Ee,sheenRoughnessMap:te,specularMap:se,specularColorMap:Me,specularIntensityMap:O,transmission:$e,transmissionMap:ae,thicknessMap:ne,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Yr&&v.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ae,alphaHash:Ye,combine:v.combine,mapUv:Oe&&m(v.map.channel),aoMapUv:ee&&m(v.aoMap.channel),lightMapUv:K&&m(v.lightMap.channel),bumpMapUv:pe&&m(v.bumpMap.channel),normalMapUv:he&&m(v.normalMap.channel),displacementMapUv:He&&m(v.displacementMap.channel),emissiveMapUv:De&&m(v.emissiveMap.channel),metalnessMapUv:it&&m(v.metalnessMap.channel),roughnessMapUv:Xe&&m(v.roughnessMap.channel),anisotropyMapUv:Qe&&m(v.anisotropyMap.channel),clearcoatMapUv:I&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(v.sheenRoughnessMap.channel),specularMapUv:se&&m(v.specularMap.channel),specularColorMapUv:Me&&m(v.specularColorMap.channel),specularIntensityMapUv:O&&m(v.specularIntensityMap.channel),transmissionMapUv:ae&&m(v.transmissionMap.channel),thicknessMapUv:ne&&m(v.thicknessMap.channel),alphaMapUv:Se&&m(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||mt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Oe||Se),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Oe&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:gt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&v.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(f(b,v),p(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function f(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function p(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=d[v.type],A;if(b){let T=Fi[b];A=On.clone(T.uniforms)}else A=v.uniforms;return A}function M(v,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new _M(i,b,v,s),c.push(A),h.set(b,A)),A}function _(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function wM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function EM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ap(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,g,x,f,p){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:m,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:p},i[e]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=g,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=f,y.group=p),e++,y}function l(d,m,g,x,f,p,y){y.reversedDepth===!0&&(f=-f);let M=a(d,m,g,x,f,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(d,m,g,x,f,p){let y=a(d,m,g,x,f,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,m){t.length>1&&t.sort(d||EM),n.length>1&&n.sort(m||Tp),s.length>1&&s.sort(m||Tp)}function u(){for(let d=e,m=i.length;d<m;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function TM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ap,i.set(n,[o])):s>=r.length?(o=new Ap,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function PM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function IM(i){let e=new AM,t=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new _t,o=new _t;function a(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let m=0,g=0,x=0,f=0,p=0,y=0,M=0,_=0,w=0,S=0,v=0,b=0,A=0,T=0;c.sort(PM);for(let P=0,N=c.length;P<N;P++){let D=c[P],F=D.color,G=D.intensity,k=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Es?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(D.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(D.sh.coefficients[z],G);T++}else if(D.isSunLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=Q;let fe=V.getViewportCount();for(let j=0;j<fe;j++)n.sunShadowMatrix[x+j]=V.getMatrix(j),n.sunShadowCascade[x+j]=V._cascadeData[j];x+=fe,g++}n.sun[m]=z,m++}else if(D.isDirectionalLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=D.shadow.matrix,w++}n.directional[f]=z,f++}else if(D.isSpotLight){let z=e.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(F).multiplyScalar(G),z.distance=k,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[y]=z;let V=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,V.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[y]=V.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=Q,v++}y++}else if(D.isRectAreaLight){let z=e.get(D);z.color.copy(F).multiplyScalar(G),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=z,M++}else if(D.isPointLight){let z=e.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let V=D.shadow,W=t.get(D);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=D.shadow.matrix,S++}n.point[p]=z,p++}else if(D.isHemisphereLight){let z=e.get(D);z.skyColor.copy(D.color).multiplyScalar(G),z.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[_]=z,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==m||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==T)&&(n.sun.length=m,n.directional.length=f,n.spot.length=y,n.rectArea.length=M,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,C.sunLength=m,C.directionalLength=f,C.pointLength=p,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=T,n.version=CM++)}function l(c,h){let u=0,d=0,m=0,g=0,x=0,f=0,p=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),m++}else if(_.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),f++}}}return{setup:a,setupView:l,state:n}}function Rp(i){let e=new IM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function DM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rp(i),e.set(s,[a])):r>=o.length?(a=new Rp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,UM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],FM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Cp=new _t,Sa=new U,Lu=new U;function OM(i,e,t){let n=new _s,s=new ce,r=new ce,o=new Zt,a=new zl,l=new kl,c={},h=t.maxTextureSize,u={[ws]:hn,[hn]:ws,[Sn]:Sn},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:LM,fragmentShader:NM}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new Gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let p=this.type;this.render=function(S,v,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Kl&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let A=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(yn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==this.type;N&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=S.length;D<F;D++){let G=S[D],k=G.shadow;if(k===void 0){nt("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=z,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$r){if(G.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jt(s.x,s.y,{format:Es,type:sn,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new yi(s.x,s.y,oi),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Qi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on}else G.isPointLight?(k.map=new Ea(s.x),k.map.depthTexture=new ko(s.x,bi)):(k.map=new Jt(s.x,s.y),k.map.depthTexture=new yi(s.x,s.y,bi)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Qi,this.type===oa?(k.map.depthTexture.compareFunction=z?yu:vu,k.map.depthTexture.minFilter=Fn,k.map.depthTexture.magFilter=Fn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,b);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let fe=0;fe<V;fe++){let j=k.getCamera(fe);if(G.isPointLight){let X=k.camera,oe=k.matrix,_e=G.distance||X.far;_e!==X.far&&(X.far=_e,X.updateProjectionMatrix()),Sa.setFromMatrixPosition(G.matrixWorld),X.position.copy(Sa),Lu.copy(X.position),Lu.add(UM[fe]),X.up.copy(FM[fe]),X.lookAt(Lu),X.updateMatrixWorld(),oe.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Cp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Cp,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(k.map),i.clear());let X=k.getViewport(fe);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),P.viewport(o)}n=k.getFrustum(fe),_(v,b,j,G,W,this.type)}k.isPointLightShadow!==!0&&this.type===$r&&y(k,b),k.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(A,T,C)};function y(S,v){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Jt(s.x,s.y,{format:Es,type:sn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,b,m,x,null)}function M(S,v,b,A){let T=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=T.uuid,N=v.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let F=D[N];F===void 0&&(F=T.clone(),D[N]=F,v.addEventListener("dispose",w)),T=F}if(T.visible=v.visible,T.wireframe=v.wireframe,A===$r?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=b}return T}function _(S,v,b,A,T,C){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===$r)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let D=e.update(S),F=S.material;if(Array.isArray(F)){let G=D.groups;for(let k=0,Q=G.length;k<Q;k++){let z=G[k],V=F[z.materialIndex];if(V&&V.visible){let W=M(S,V,A,C);S.onBeforeShadow(i,S,v,b,D,W,z),i.renderBufferDirect(b,null,D,W,S,z),S.onAfterShadow(i,S,v,b,D,W,z)}}}else if(F.visible){let G=M(S,F,A,C);S.onBeforeShadow(i,S,v,b,D,G,null),i.renderBufferDirect(b,null,D,G,S,null),S.onAfterShadow(i,S,v,b,D,G,null)}}let N=S.children;for(let D=0,F=N.length;D<F;D++)_(N[D],v,b,A,T,C)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let A=c[b],T=S.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function zM(i,e){function t(){let O=!1,ae=new Zt,ne=null,Re=new Zt(0,0,0,0);return{setMask:function(Se){ne!==Se&&!O&&(i.colorMask(Se,Se,Se,Se),ne=Se)},setLocked:function(Se){O=Se},setClear:function(Se,Ae,Ye,gt,xe){xe===!0&&(Se*=gt,Ae*=gt,Ye*=gt),ae.set(Se,Ae,Ye,gt),Re.equals(ae)===!1&&(i.clearColor(Se,Ae,Ye,gt),Re.copy(ae))},reset:function(){O=!1,ne=null,Re.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,ne=null,Re=null,Se=null;return{setReversed:function(Ae){if(ae!==Ae){let Ye=e.get("EXT_clip_control");Ae?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ae=Ae;let gt=Se;Se=null,this.setClear(gt)}},getReversed:function(){return ae},setTest:function(Ae){Ae?ve(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(Ae){ne!==Ae&&!O&&(i.depthMask(Ae),ne=Ae)},setFunc:function(Ae){if(ae&&(Ae=ep[Ae]),Re!==Ae){switch(Ae){case _l:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ae}},setLocked:function(Ae){O=Ae},setClear:function(Ae){Se!==Ae&&(Se=Ae,ae&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){O=!1,ne=null,Re=null,Se=null,ae=!1}}}function s(){let O=!1,ae=null,ne=null,Re=null,Se=null,Ae=null,Ye=null,gt=null,xe=null;return{setTest:function(Ke){O||(Ke?ve(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ke){ae!==Ke&&!O&&(i.stencilMask(Ke),ae=Ke)},setFunc:function(Ke,ft,Le){(ne!==Ke||Re!==ft||Se!==Le)&&(i.stencilFunc(Ke,ft,Le),ne=Ke,Re=ft,Se=Le)},setOp:function(Ke,ft,Le){(Ae!==Ke||Ye!==ft||gt!==Le)&&(i.stencilOp(Ke,ft,Le),Ae=Ke,Ye=ft,gt=Le)},setLocked:function(Ke){O=Ke},setClear:function(Ke){xe!==Ke&&(i.clearStencil(Ke),xe=Ke)},reset:function(){O=!1,ae=null,ne=null,Re=null,Se=null,Ae=null,Ye=null,gt=null,xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,g=[],x=null,f=!1,p=null,y=null,M=null,_=null,w=null,S=null,v=null,b=new Ne(0,0,0),A=0,T=!1,C=null,P=null,N=null,D=null,F=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=Q>=2);let V=null,W={},fe=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),X=new Zt().fromArray(fe),oe=new Zt().fromArray(j);function _e(O,ae,ne,Re){let Se=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(O,Ae),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ne;Ye++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ae+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ae}let Te={};Te[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Ir),pe(!1),he(ru),ve(i.CULL_FACE),ee(yn);function ve(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ke(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ut(O,ae){return d[O]!==ae?(i.bindFramebuffer(O,ae),d[O]=ae,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Oe(O,ae){let ne=g,Re=!1;if(O){ne=m.get(ae),ne===void 0&&(ne=[],m.set(ae,ne));let Se=O.textures;if(ne.length!==Se.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ye=Se.length;Ae<Ye;Ae++)ne[Ae]=i.COLOR_ATTACHMENT0+Ae;ne.length=Se.length,Re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ne)}function ot(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let re={[ri]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};re[Rf]=i.MIN,re[Cf]=i.MAX;let q={[ir]:i.ZERO,[Pf]:i.ONE,[If]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[la]:i.DST_COLOR,[aa]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(O,ae,ne,Re,Se,Ae,Ye,gt,xe,Ke){if(O===yn){f===!0&&(ke(i.BLEND),f=!1);return}if(f===!1&&(ve(i.BLEND),f=!0),O!==jl){if(O!==p||Ke!==T){if((y!==ri||w!==ri)&&(i.blendEquation(i.FUNC_ADD),y=ri,w=ri),Ke)switch(O){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",O);break}else switch(O){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",O);break}M=null,_=null,S=null,v=null,b.set(0,0,0),A=0,p=O,T=Ke}return}Se=Se||ae,Ae=Ae||ne,Ye=Ye||Re,(ae!==y||Se!==w)&&(i.blendEquationSeparate(re[ae],re[Se]),y=ae,w=Se),(ne!==M||Re!==_||Ae!==S||Ye!==v)&&(i.blendFuncSeparate(q[ne],q[Re],q[Ae],q[Ye]),M=ne,_=Re,S=Ae,v=Ye),(gt.equals(b)===!1||xe!==A)&&(i.blendColor(gt.r,gt.g,gt.b,xe),b.copy(gt),A=xe),p=O,T=!1}function K(O,ae){O.side===Sn?ke(i.CULL_FACE):ve(i.CULL_FACE);let ne=O.side===hn;ae&&(ne=!ne),pe(ne),O.blending===Yr&&O.transparent===!1?ee(yn):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Re=O.stencilWrite;a.setTest(Re),Re&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),De(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){C!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),C=O)}function he(O){O!==wf?(ve(i.CULL_FACE),O!==P&&(O===ru?i.cullFace(i.BACK):O===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),P=O}function He(O){O!==N&&(k&&i.lineWidth(O),N=O)}function De(O,ae,ne){O?(ve(i.POLYGON_OFFSET_FILL),(D!==ae||F!==ne)&&(D=ae,F=ne,o.getReversed()&&(ae=-ae,ne=-ne),i.polygonOffset(ae,ne))):ke(i.POLYGON_OFFSET_FILL)}function it(O){O?ve(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Xe(O){O===void 0&&(O=i.TEXTURE0+G-1),V!==O&&(i.activeTexture(O),V=O)}function mt(O,ae,ne){ne===void 0&&(V===null?ne=i.TEXTURE0+G-1:ne=V);let Re=W[ne];Re===void 0&&(Re={type:void 0,texture:void 0},W[ne]=Re),(Re.type!==O||Re.texture!==ae)&&(V!==ne&&(i.activeTexture(ne),V=ne),i.bindTexture(O,ae||Te[O]),Re.type=O,Re.texture=ae)}function H(){let O=W[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Dt(){try{i.texSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function we(){try{i.texSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Qe(){try{i.texStorage2D(...arguments)}catch(O){st("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){st("WebGLState:",O)}}function E(){try{i.texImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function $(){try{i.texImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function me(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function le(O,ae){u[O]!==ae&&(i.pixelStorei(O,ae),u[O]=ae)}function ye(O){X.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function Ee(O){oe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),oe.copy(O))}function te(O,ae){let ne=c.get(ae);ne===void 0&&(ne=new WeakMap,c.set(ae,ne));let Re=ne.get(O);Re===void 0&&(Re=i.getUniformBlockIndex(ae,O.name),i.uniformBlockBinding(ae,Re,Re),ne.set(O,Re))}function se(O,ae,ne){let Se=c.get(ae).get(O);l[Se]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ne),l[Se]=ne)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,W={},d={},l={},m=new WeakMap,g=[],x=null,f=!1,p=null,y=null,M=null,_=null,w=null,S=null,v=null,b=new Ne(0,0,0),A=0,T=!1,C=null,P=null,N=null,D=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:ke,bindFramebuffer:ut,drawBuffers:Oe,useProgram:ot,setBlending:ee,setMaterial:K,setFlipSided:pe,setCullFace:he,setLineWidth:He,setPolygonOffset:De,setScissorTest:it,activeTexture:Xe,bindTexture:mt,unbindTexture:H,compressedTexImage2D:Yt,compressedTexImage3D:dt,texImage2D:E,texImage3D:$,pixelStorei:le,getParameter:me,updateUBOMapping:te,uniformBlockBinding:se,texStorage2D:Qe,texStorage3D:I,texSubImage2D:Dt,texSubImage3D:we,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$e,scissor:ye,viewport:Ee,reset:Me}}function kM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return f?new OffscreenCanvas(I,E):Lr("canvas")}function y(I,E,$){let me=1,le=Qe(I);if((le.width>$||le.height>$)&&(me=$/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ye=Math.floor(me*le.width),Ee=Math.floor(me*le.height);d===void 0&&(d=p(ye,Ee));let te=E?p(ye,Ee):d;return te.width=ye,te.height=Ee,te.getContext("2d").drawImage(I,0,0,ye,Ee),nt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+Ee+")."),te}else return"data"in I&&nt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function M(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,E,$,me,le,ye=!1){if(I!==null){if(i[I]!==void 0)return i[I];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee;me&&(Ee=e.get("EXT_texture_norm16"),Ee||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===i.RED&&($===i.FLOAT&&(te=i.R32F),$===i.HALF_FLOAT&&(te=i.R16F),$===i.UNSIGNED_BYTE&&(te=i.R8),$===i.UNSIGNED_SHORT&&Ee&&(te=Ee.R16_EXT),$===i.SHORT&&Ee&&(te=Ee.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.R8UI),$===i.UNSIGNED_SHORT&&(te=i.R16UI),$===i.UNSIGNED_INT&&(te=i.R32UI),$===i.BYTE&&(te=i.R8I),$===i.SHORT&&(te=i.R16I),$===i.INT&&(te=i.R32I)),E===i.RG&&($===i.FLOAT&&(te=i.RG32F),$===i.HALF_FLOAT&&(te=i.RG16F),$===i.UNSIGNED_BYTE&&(te=i.RG8),$===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RG16_EXT),$===i.SHORT&&Ee&&(te=Ee.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RG8UI),$===i.UNSIGNED_SHORT&&(te=i.RG16UI),$===i.UNSIGNED_INT&&(te=i.RG32UI),$===i.BYTE&&(te=i.RG8I),$===i.SHORT&&(te=i.RG16I),$===i.INT&&(te=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGB8UI),$===i.UNSIGNED_SHORT&&(te=i.RGB16UI),$===i.UNSIGNED_INT&&(te=i.RGB32UI),$===i.BYTE&&(te=i.RGB8I),$===i.SHORT&&(te=i.RGB16I),$===i.INT&&(te=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),$===i.UNSIGNED_INT&&(te=i.RGBA32UI),$===i.BYTE&&(te=i.RGBA8I),$===i.SHORT&&(te=i.RGBA16I),$===i.INT&&(te=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RGB16_EXT),$===i.SHORT&&Ee&&(te=Ee.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),E===i.RGBA){let se=ye?Co:yt.getTransfer(le);$===i.FLOAT&&(te=i.RGBA32F),$===i.HALF_FLOAT&&(te=i.RGBA16F),$===i.UNSIGNED_BYTE&&(te=se===Rt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RGBA16_EXT),$===i.SHORT&&Ee&&(te=Ee.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(I,E){let $;return I?E===null||E===bi||E===ss?$=i.DEPTH24_STENCIL8:E===oi?$=i.DEPTH32F_STENCIL8:E===Jr&&($=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===ss?$=i.DEPTH_COMPONENT24:E===oi?$=i.DEPTH_COMPONENT32F:E===Jr&&($=i.DEPTH_COMPONENT16),$}function b(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),x.register(I,E,E)}function T(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function C(I){N(I.target)}function P(I){D(I.target)}function N(I){I.removeEventListener("dispose",C),T(I),G(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",P),T(I),Q(I)}function F(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):N(E))}g.clear(),u.clear()}function G(I){let E=n.get(I);if(E.__webglInit===void 0)return;let $=I.source,me=m.get($);if(me){let le=me[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&k(I),Object.keys(me).length===0&&m.delete($)}n.remove(I)}function k(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let $=I.source,me=m.get($);delete me[E.__cacheKey],o.memory.textures--}function Q(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=I.depthTexture;if($&&$.renderTarget===I&&N($),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let ye=0;ye<E.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(E.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)i.deleteFramebuffer(E.__webglFramebuffer[le]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let me=I.textures;for(let le=0,ye=me.length;le<ye;le++){let Ee=n.get(me[le]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(me[le])}n.remove(I)}let z=0;function V(){z=0}function W(){return z}function fe(I){z=I}function j(){let I=z;return I>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function X(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function oe(I,E){let $=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let me=I.image;if(me===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{K($,I,E);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function _e(I,E){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){K($,I,E);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function Te(I,E){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){K($,I,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function ve(I,E){let $=n.get(I);if(I.version>0&&$.__version!==I.version){pe($,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let ke={[vn]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},ut={[on]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},Oe={[qf]:i.NEVER,[_u]:i.ALWAYS,[$f]:i.LESS,[vu]:i.LEQUAL,[Yf]:i.EQUAL,[yu]:i.GEQUAL,[Zf]:i.GREATER,[Jf]:i.NOTEQUAL};function ot(I,E){if(E.type===oi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===tc||E.magFilter===ma||E.magFilter===is||E.minFilter===Fn||E.minFilter===tc||E.minFilter===ma||E.minFilter===is)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ke[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ke[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ke[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ut[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ut[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===on||E.minFilter!==ma&&E.minFilter!==is||E.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function re(I,E){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),A(E));let me=E.source,le=m.get(me);le===void 0&&(le={},m.set(me,le));let ye=X(E);if(ye!==I.__cacheKey){le[ye]===void 0&&(le[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[ye].usedTimes++;let Ee=le[I.__cacheKey];Ee!==void 0&&(le[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&k(E)),I.__cacheKey=ye,I.__webglTexture=le[ye].texture}return $}function q(I,E,$){return Math.floor(Math.floor(I/$)/E)}function ee(I,E,$,me){let ye=I.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,me,E.data);else{ye.sort((O,ae)=>O.start-ae.start);let Ee=0;for(let O=1;O<ye.length;O++){let ae=ye[Ee],ne=ye[O],Re=ae.start+ae.count,Se=q(ne.start,E.width,4),Ae=q(ae.start,E.width,4);ne.start<=Re+1&&Se===Ae&&q(ne.start+ne.count-1,E.width,4)===Se?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++Ee,ye[Ee]=ne)}ye.length=Ee+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let O=0,ae=ye.length;O<ae;O++){let ne=ye[O],Re=Math.floor(ne.start/4),Se=Math.ceil(ne.count/4),Ae=Re%E.width,Ye=Math.floor(Re/E.width),gt=Se,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ye,gt,xe,$,me,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function K(I,E,$){let me=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=i.TEXTURE_3D);let le=re(I,E),ye=E.source;t.bindTexture(me,I.__webglTexture,i.TEXTURE0+$);let Ee=n.get(ye);if(ye.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let xe=yt.getPrimaries(yt.workingColorSpace),Ke=E.colorSpace===wi?null:yt.getPrimaries(E.colorSpace),ft=E.colorSpace===wi||xe===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let se=y(E.image,!1,s.maxTextureSize);se=$e(E,se);let Me=r.convert(E.format,E.colorSpace),O=r.convert(E.type),ae=S(E.internalFormat,Me,O,E.normalized,E.colorSpace,E.isVideoTexture);ot(me,E);let ne,Re=E.mipmaps,Se=E.isVideoTexture!==!0,Ae=Ee.__version===void 0||le===!0,Ye=ye.dataReady,gt=b(E,se);if(E.isDepthTexture)ae=v(E.format===Si,E.type),Ae&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,Me,O,null));else if(E.isDataTexture)if(Re.length>0){Se&&Ae&&t.texStorage2D(i.TEXTURE_2D,gt,ae,Re[0].width,Re[0].height);for(let xe=0,Ke=Re.length;xe<Ke;xe++)ne=Re[xe],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Me,O,ne.data):t.texImage2D(i.TEXTURE_2D,xe,ae,ne.width,ne.height,0,Me,O,ne.data);E.generateMipmaps=!1}else Se?(Ae&&t.texStorage2D(i.TEXTURE_2D,gt,ae,se.width,se.height),Ye&&ee(E,se,Me,O)):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,Me,O,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ae,Re[0].width,Re[0].height,se.depth);for(let xe=0,Ke=Re.length;xe<Ke;xe++)if(ne=Re[xe],E.format!==jn)if(Me!==null)if(Se){if(Ye)if(E.layerUpdates.size>0){let ft=Iu(ne.width,ne.height,E.format,E.type);for(let Le of E.layerUpdates){let Ot=ne.data.subarray(Le*ft/ne.data.BYTES_PER_ELEMENT,(Le+1)*ft/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Le,ne.width,ne.height,1,Me,Ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,se.depth,Me,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ae,ne.width,ne.height,se.depth,0,ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,se.depth,Me,O,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ae,ne.width,ne.height,se.depth,0,Me,O,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Ae&&t.texStorage2D(i.TEXTURE_2D,gt,ae,Re[0].width,Re[0].height);for(let xe=0,Ke=Re.length;xe<Ke;xe++)ne=Re[xe],E.format!==jn?Me!==null?Se?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Me,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ae,ne.width,ne.height,0,ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Me,O,ne.data):t.texImage2D(i.TEXTURE_2D,xe,ae,ne.width,ne.height,0,Me,O,ne.data)}else if(E.isDataArrayTexture)if(Se){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ae,se.width,se.height,se.depth),Ye)if(E.layerUpdates.size>0){let xe=Iu(se.width,se.height,E.format,E.type);for(let Ke of E.layerUpdates){let ft=se.data.subarray(Ke*xe/se.data.BYTES_PER_ELEMENT,(Ke+1)*xe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,se.width,se.height,1,Me,O,ft)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,O,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,Me,O,se.data);else if(E.isData3DTexture)Se?(Ae&&t.texStorage3D(i.TEXTURE_3D,gt,ae,se.width,se.height,se.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,O,se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,Me,O,se.data);else if(E.isFramebufferTexture){if(Ae)if(Se)t.texStorage2D(i.TEXTURE_2D,gt,ae,se.width,se.height);else{let xe=se.width,Ke=se.height;for(let ft=0;ft<gt;ft++)t.texImage2D(i.TEXTURE_2D,ft,ae,xe,Ke,0,Me,O,null),xe>>=1,Ke>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),se.parentNode!==xe){xe.appendChild(se),u.add(E),xe.onpaint=Ke=>{let ft=Ke.changedElements;for(let Le of u)ft.includes(Le.image)&&(Le.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let ft=i.RGBA,Le=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Le,Ot,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&Ae){let xe=Qe(Re[0]);t.texStorage2D(i.TEXTURE_2D,gt,ae,xe.width,xe.height)}for(let xe=0,Ke=Re.length;xe<Ke;xe++)ne=Re[xe],Se?Ye&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Me,O,ne):t.texImage2D(i.TEXTURE_2D,xe,ae,Me,O,ne);E.generateMipmaps=!1}else if(Se){if(Ae){let xe=Qe(se);t.texStorage2D(i.TEXTURE_2D,gt,ae,xe.width,xe.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,O,se)}else t.texImage2D(i.TEXTURE_2D,0,ae,Me,O,se);M(E)&&E.mipmapsAutoUpdate===!0&&_(me),Ee.__version=ye.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function pe(I,E,$){if(E.image.length!==6)return;let me=re(I,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let ye=n.get(le);if(le.version!==ye.__version||me===!0){t.activeTexture(i.TEXTURE0+$);let Ee=yt.getPrimaries(yt.workingColorSpace),te=E.colorSpace===wi?null:yt.getPrimaries(E.colorSpace),se=E.colorSpace===wi||Ee===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Me=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,ae=[];for(let Le=0;Le<6;Le++)!Me&&!O?ae[Le]=y(E.image[Le],!0,s.maxCubemapSize):ae[Le]=O?E.image[Le].image:E.image[Le],ae[Le]=$e(E,ae[Le]);let ne=ae[0],Re=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),Ae=S(E.internalFormat,Re,Se,E.normalized,E.colorSpace),Ye=E.isVideoTexture!==!0,gt=ye.__version===void 0||me===!0,xe=le.dataReady,Ke=b(E,ne);ot(i.TEXTURE_CUBE_MAP,E);let ft;if(E.isDepthTexture){if(Ae=v(E.format===Si,E.type),gt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ne.width,ne.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,ne.width,ne.height,0,Re,Se,null)}else if(Me){Ye&&gt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,ne.width,ne.height);for(let Le=0;Le<6;Le++){ft=ae[Le].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){let mn=ft[Ot];E.format!==jn?Re!==null?Ye?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot,0,0,mn.width,mn.height,Re,mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot,Ae,mn.width,mn.height,0,mn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot,0,0,mn.width,mn.height,Re,Se,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot,Ae,mn.width,mn.height,0,Re,Se,mn.data)}}}else{if(ft=E.mipmaps,Ye&&gt){ft.length>0&&Ke++;let Le=Qe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ae,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(O){Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ae[Le].width,ae[Le].height,Re,Se,ae[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,ae[Le].width,ae[Le].height,0,Re,Se,ae[Le].data);for(let Ot=0;Ot<ft.length;Ot++){let ds=ft[Ot].image[Le].image;Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot+1,0,0,ds.width,ds.height,Re,Se,ds.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot+1,Ae,ds.width,ds.height,0,Re,Se,ds.data)}}else{Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Re,Se,ae[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,Re,Se,ae[Le]);for(let Ot=0;Ot<ft.length;Ot++){let mn=ft[Ot];Ye?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot+1,0,0,Re,Se,mn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ot+1,Ae,Re,Se,mn.image[Le])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ye.__version=le.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function he(I,E,$,me,le,ye){let Ee=r.convert($.format,$.colorSpace),te=r.convert($.type),se=S($.internalFormat,Ee,te,$.normalized,$.colorSpace),Me=n.get(E),O=n.get($);if(O.__renderTarget=E,!Me.__hasExternalTextures){let ae=Math.max(1,E.width>>ye),ne=Math.max(1,E.height>>ye);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,se,ae,ne,E.depth,0,Ee,te,null):t.texImage2D(le,ye,se,ae,ne,0,Ee,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),we(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,le,O.__webglTexture,0,Dt(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,le,O.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(I,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let me=E.depthTexture,le=me&&me.isDepthTexture?me.type:null,ye=v(E.stencilBuffer,le),Ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(E),ye,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(E),ye,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let me=E.textures;for(let le=0;le<me.length;le++){let ye=me[le],Ee=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),se=S(ye.internalFormat,Ee,te,ye.normalized,ye.colorSpace);we(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(E),se,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(E),se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,se,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(I,E,$){let me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(E.depthTexture);le.__renderTarget=E;let ye=me?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||ye.width!==E.width||ye.height!==E.height)&&(ye.width=E.width,ye.height=E.height,E.depthTexture.needsUpdate=!0),me?ve(E.depthTexture,0):oe(E.depthTexture,0);let Ee=le.__webglTexture,te=Dt(E),se=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Me=E.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Qi)we(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,se,Ee,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Me,se,Ee,0);else if(E.depthTexture.format===Si)we(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,se,Ee,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Me,se,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(I){let E=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let me=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=me}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let me=0;me<6;me++)De(E.__webglFramebuffer[me],I,me);else I.texture.mipmaps.length>0?De(E.__webglFramebuffer[0],I,0):De(E.__webglFramebuffer,I,0);else if($){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=i.createRenderbuffer(),He(E.__webglDepthbuffer[me],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),He(E.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(I,E,$){let me=n.get(I);E!==void 0&&he(me.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&it(I)}function mt(I){let E=I.texture,$=n.get(I),me=n.get(E);I.addEventListener("dispose",P),A(I);let le=I.textures,ye=I.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=E.version,o.memory.textures++),ye){$.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){$.__webglFramebuffer[te]=[];for(let se=0;se<E.mipmaps.length;se++)$.__webglFramebuffer[te][se]=i.createFramebuffer()}else $.__webglFramebuffer[te]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)$.__webglFramebuffer[te]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let te=0,se=le.length;te<se;te++){let Me=n.get(le[te]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let te=0;te<le.length;te++){let se=le[te];$.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[te]);let Me=r.convert(se.format,se.colorSpace),O=r.convert(se.type),ae=S(se.internalFormat,Me,O,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),ne=Dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ae,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,$.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),He($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ot(i.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)he($.__webglFramebuffer[te][se],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se);else he($.__webglFramebuffer[te],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let te=0,se=le.length;te<se;te++){let Me=le[te],O=n.get(Me),ae=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),ot(ae,Me),he($.__webglFramebuffer,I,Me,i.COLOR_ATTACHMENT0+te,ae,0),M(Me)&&_(ae)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,me.__webglTexture),ot(te,E),E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)he($.__webglFramebuffer[se],I,E,i.COLOR_ATTACHMENT0,te,se);else he($.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,te,0);M(E)?_(te):E.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&it(I)}function H(I){let E=I.textures;for(let $=0,me=E.length;$<me;$++){let le=E[$];if(M(le)&&le.mipmapsAutoUpdate===!0){let ye=w(I),Ee=n.get(le).__webglTexture;t.bindTexture(ye,Ee),_(ye),t.unbindTexture()}}}let Yt=[];function dt(I){if(I.samples>0){if(we(I)===!1){let E=I.textures,$=I.width,me=I.height,le=i.COLOR_BUFFER_BIT,ye=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),te=E.length>1;if(te)for(let Me=0;Me<E.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<E.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let O=n.get(E[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,$,me,0,0,$,me,le,i.NEAREST),l===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Yt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Me=0;Me<E.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let O=n.get(E[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Dt(I){return Math.min(s.maxSamples,I.samples)}function we(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function $e(I,E){let $=I.colorSpace,me=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Ro&&$!==wi&&(yt.getTransfer($)===Rt?(me!==jn||le!==Dn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",$)),E}function Qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=V,this.getTextureUnits=W,this.setTextureUnits=fe,this.setTexture2D=oe,this.setTexture2DArray=_e,this.setTexture3D=Te,this.setTextureCube=ve,this.rebindTextures=Xe,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=he,this.useMultisampledRTT=we,this.dispose=F}function BM(i,e){function t(n,s=wi){let r,o=yt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===fu)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===gu)return i.ALPHA;if(n===xu)return i.RGB;if(n===jn)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===ga||n===xa||n===va||n===ya)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===_a||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Nc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===Ma||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GM=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:HM,fragmentShader:GM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",f=new Bu,p={},y=t.getContextAttributes(),M=null,_=null,w=[],S=[],v=new ce,b=null,A=null,T=new bn;T.viewport=new Zt;let C=new bn;C.viewport=new Zt;let P=[T,C],N=new Jl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=w[X];return oe===void 0&&(oe=new Fr,w[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=w[X];return oe===void 0&&(oe=new Fr,w[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=w[X];return oe===void 0&&(oe=new Fr,w[X]=oe),oe.getHandSpace()};function G(X){let oe=S.indexOf(X.inputSource);if(oe===-1)return;let _e=w[oe];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||o),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<w.length;X++){let oe=S[X];oe!==null&&(S[X]=null,w[X].disconnect(oe))}D=null,F=null,f.reset();for(let X in p)delete p[X];if(e.setRenderTarget(M),m=null,d=null,u=null,s=null,_=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Te=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Si:Qi,Te=y.stencil?ss:bi);let ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Jt(d.textureWidth,d.textureHeight,{format:jn,type:Dn,depthTexture:new yi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Jt(m.framebufferWidth,m.framebufferHeight,{format:jn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(X){for(let oe=0;oe<X.removed.length;oe++){let _e=X.removed[oe],Te=S.indexOf(_e);Te>=0&&(S[Te]=null,w[Te].disconnect(_e))}for(let oe=0;oe<X.added.length;oe++){let _e=X.added[oe],Te=S.indexOf(_e);if(Te===-1){for(let ke=0;ke<w.length;ke++)if(ke>=S.length){S.push(_e),Te=ke;break}else if(S[ke]===null){S[ke]=_e,Te=ke;break}if(Te===-1)break}let ve=w[Te];ve&&ve.connect(_e)}}function z(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,_e=X.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(_e=f.depthFar)),N.near=C.near=T.near=oe,N.far=C.far=T.far=_e,(D!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),D=N.near,F=N.far),N.layers.mask=X.layers.mask|6,T.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Te=X.parent,ve=N.cameras;z(N,Te);for(let ke=0;ke<ve.length;ke++)z(ve[ke],Te);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),V(X,N,Te)};function V(X,oe,_e){_e===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=$s*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let W=null;function fe(X,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let _e=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let Te=!1;_e.length!==N.cameras.length&&(N.cameras.length=0,Te=!0);for(let Oe=0;Oe<_e.length;Oe++){let ot=_e[Oe],re=null;if(m!==null)re=m.getViewport(ot);else{let ee=u.getViewSubImage(d,ot);re=ee.viewport,Oe===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let q=P[Oe];q===void 0&&(q=new bn,q.layers.enable(Oe),q.viewport=new Zt,P[Oe]=q),q.matrix.fromArray(ot.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ot.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(re.x,re.y,re.width,re.height),Oe===0&&(N.matrix.copy(q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Te===!0&&N.cameras.push(q)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Oe=u.getDepthInformation(_e[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<_e.length;Oe++){let ot=_e[Oe].camera;if(ot){let re=p[ot];re||(re=new Bo,p[ot]=re);let q=u.getCameraImage(ot);re.sourceTexture=q}}}}for(let _e=0;_e<w.length;_e++){let Te=S[_e],ve=w[_e];Te!==null&&ve!==void 0&&ve.update(Te,oe,c||o)}W&&W(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let j=new Pp;j.setAnimationLoop(fe),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},VM=new _t,Bp=new lt;Bp.set(-1,0,0,0,1,0,0,0,1);function WM(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Ru(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,M,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),u(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,_)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,y,M):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===hn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===hn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,_=y.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Bp),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,M){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=M*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let y=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XM(i,e,t,n){let s={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,M){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",f));let w=M.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,v=_.length;S<v;S++){let b=_[S];if(Array.isArray(b))for(let A=0,T=b.length;A<T;A++)h(b[A],S,A,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,_,w){if(d(y,M,_,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let A=0;A<v.length;A++){let T=v[A],C=x(T,!0);u(T,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function d(y,M,_,w){let S=y.value,v=M+"_"+_;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let b=w[v],A=!1;for(let T=0;T<S.length;T++)m(S[T],b,T)===!0&&(A=!0);return A}return m(S,w,v)}function m(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let w=M[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let M=y.uniforms,_=0,w=16;for(let v=0,b=M.length;v<b;v++){let A=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,C=A.length;T<C;T++){let P=A[T],N=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(M[v])||Array.isArray(P.value),F=_;for(let k=0,Q=N.length;k<Q;k++){let z=N[k],V=x(z,D),W=_%w,fe=W%V.boundary,j=W+fe;_+=fe,j!==0&&w-j<V.storage&&(_+=w-j),k===0&&(F=_),_+=V.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((_-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let S=_%w;return S>0&&(_+=w-S),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(y){let M=y.target;M.removeEventListener("dispose",f),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function $M(){return Ui===null&&(Ui=new ts(qM,16,16,Es,sn),Ui.name="DFG_LUT",Ui.minFilter=Fn,Ui.magFilter=Fn,Ui.wrapS=Ri,Ui.wrapT=Ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Vc=class{constructor(e={}){let{canvas:t=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Dn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=m,f=new Set([lc,ac,oc]),p=new Set([Dn,bi,Jr,ss,ic,sc]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,S=null,v=[],b=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,P=null,N=null,D=null,F=null;this._outputColorSpace=Wt;let G=0,k=0,Q=null,z=-1,V=null,W=new Zt,fe=new Zt,j=null,X=new Ne(0),oe=0,_e=t.width,Te=t.height,ve=1,ke=null,ut=null,Oe=new Zt(0,0,_e,Te),ot=new Zt(0,0,_e,Te),re=!1,q=new _s,ee=new Dl,K=!1,pe=!1,he=new _t,He=new U,De=new Zt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function mt(){return Q===null?ve:1}let H=n;function Yt(R,B){return t.getContext(R,B)}let dt,Dt,we,Gt,$e,Qe,I,E,$,me,le,ye,Ee,te,se,Me,O,ae,ne,Re,Se,Ae,Ye;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Le,!1),H===null){let B="webgl2";if(H=Yt(B,R),H===null)throw Yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(R){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),st("WebGLRenderer: "+R.message),R}function gt(){dt=new s_(H),dt.init(),Se=new BM(H,dt),Dt=new $y(H,dt,e,Se),we=new zM(H,dt),Dt.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),N=H.createFramebuffer(),D=H.createFramebuffer(),F=H.createFramebuffer(),Gt=new a_(H),$e=new wM,Qe=new kM(H,dt,we,$e,Dt,Se,Gt),I=new i_(T),E=new cx(H),Ae=new Xy(H,E),$=new r_(H,E,Gt,Ae),me=new c_(H,$,E,Ae,Gt),ae=new l_(H,Dt,Qe),se=new Yy($e),le=new SM(T,I,dt,Dt,Ae,se),ye=new WM(T,$e),Ee=new TM,te=new DM(dt),O=new Wy(T,I,we,me,g,l),Me=new OM(T,me,Dt),Ye=new XM(H,Gt,Dt,we),ne=new qy(H,dt,Gt),Re=new o_(H,dt,Gt),Gt.programs=le.programs,T.capabilities=Dt,T.extensions=dt,T.properties=$e,T.renderLists=Ee,T.shadowMap=Me,T.state=we,T.info=Gt}x!==Dn&&(A=new u_(x,t.width,t.height,a,s,r));let xe=new Hu(T,H);this.xr=xe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R!==void 0&&(ve=R,this.setSize(_e,Te,!1))},this.getSize=function(R){return R.set(_e,Te)},this.setSize=function(R,B,J=!0){if(xe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=R,Te=B,t.width=Math.floor(R*ve),t.height=Math.floor(B*ve),J===!0&&(t.style.width=R+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(_e*ve,Te*ve).floor()},this.setDrawingBufferSize=function(R,B,J){_e=R,Te=B,ve=J,t.width=Math.floor(R*J),t.height=Math.floor(B*J),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(x===Dn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(W)},this.getViewport=function(R){return R.copy(Oe)},this.setViewport=function(R,B,J,Y){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,B,J,Y),we.viewport(W.copy(Oe).multiplyScalar(mt()).round())},this.getScissor=function(R){return R.copy(ot)},this.setScissor=function(R,B,J,Y){R.isVector4?ot.set(R.x,R.y,R.z,R.w):ot.set(R,B,J,Y),we.scissor(fe.copy(ot).multiplyScalar(mt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){we.setScissorTest(re=R)},this.setOpaqueSort=function(R){ke=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,J=!0){let Y=0;if(R){let Z=!1;if(Q!==null){let Ie=Q.texture.format;Z=f.has(Ie)}if(Z){let Ie=Q.texture.type,Be=p.has(Ie),Pe=O.getClearColor(),Fe=O.getClearAlpha(),qe=Pe.r,ct=Pe.g,Mt=Pe.b;Be?(y[0]=qe,y[1]=ct,y[2]=Mt,y[3]=Fe,H.clearBufferuiv(H.COLOR,0,y)):(M[0]=qe,M[1]=ct,M[2]=Mt,M[3]=Fe,H.clearBufferiv(H.COLOR,0,M))}else Y|=H.COLOR_BUFFER_BIT}B&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),O.dispose(),Ee.dispose(),te.dispose(),Qe.dispose(),$e.dispose(),I.dispose(),me.dispose(),$.dispose(),Ae.dispose(),Ye.dispose(),le.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Cd),xe.removeEventListener("sessionend",Pd),zs.stop()};function Ke(R){R.preventDefault(),Po("WebGLRenderer: Context Lost."),C=!0}function ft(){Po("WebGLRenderer: Context Restored."),C=!1;let R=Gt.autoReset,B=Me.enabled,J=Me.autoUpdate,Y=Me.needsUpdate,Z=Me.type;gt(),Gt.autoReset=R,Me.enabled=B,Me.autoUpdate=J,Me.needsUpdate=Y,Me.type=Z}function Le(R){st("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ot(R){let B=R.target;B.removeEventListener("dispose",Ot),mn(B)}function mn(R){ds(R),$e.remove(R)}function ds(R){let B=$e.get(R).programs;B!==void 0&&(B.forEach(function(J){le.releaseProgram(J)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,J,Y,Z,Ie){B===null&&(B=it);let Be=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Pe=L0(R,B,J,Y,Z);we.setMaterial(Y,Be);let Fe=J.index,qe=1;if(Y.wireframe===!0){if(Fe=$.getWireframeAttribute(J),Fe===void 0)return;qe=2}let ct=J.drawRange,Mt=J.attributes.position,Ge=ct.start*qe,bt=(ct.start+ct.count)*qe;Ie!==null&&(Ge=Math.max(Ge,Ie.start*qe),bt=Math.min(bt,(Ie.start+Ie.count)*qe)),Fe!==null?(Ge=Math.max(Ge,0),bt=Math.min(bt,Fe.count)):Mt!=null&&(Ge=Math.max(Ge,0),bt=Math.min(bt,Mt.count));let an=bt-Ge;if(an<0||an===1/0)return;Ae.setup(Z,Y,Pe,J,Fe);let Xt,Vt=ne;if(Fe!==null&&(Xt=E.get(Fe),Vt=Re,Vt.setIndex(Xt)),Z.isMesh)Y.wireframe===!0?(we.setLineWidth(Y.wireframeLinewidth*mt()),Vt.setMode(H.LINES)):Vt.setMode(H.TRIANGLES);else if(Z.isLine){let An=Y.linewidth;An===void 0&&(An=1),we.setLineWidth(An*mt()),Z.isLineSegments?Vt.setMode(H.LINES):Z.isLineLoop?Vt.setMode(H.LINE_LOOP):Vt.setMode(H.LINE_STRIP)}else Z.isPoints?Vt.setMode(H.POINTS):Z.isSprite&&Vt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let An=Z._multiDrawStarts,Ve=Z._multiDrawCounts,Nn=Z._multiDrawCount,Lt=Fe?E.get(Fe).bytesPerElement:1,ks=$e.get(Y).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)ks.setValue(H,"_gl_DrawID",Rn),Vt.render(An[Rn]/Lt,Ve[Rn])}else if(Z.isInstancedMesh)Vt.renderInstances(Ge,an,Z.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ve=Math.min(J.instanceCount,An);Vt.renderInstances(Ge,an,Ve)}else Vt.render(Ge,an)};function Rd(R,B,J,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),K===!0&&se.setState(R,J,!1),R.transparent===!0&&R.side===Sn&&R.forceSinglePass===!1?(R.side=hn,R.needsUpdate=!0,uo(R,B,Y),R.side=ws,R.needsUpdate=!0,uo(R,B,Y),R.side=Sn):uo(R,B,Y)}this.compile=function(R,B,J=null){J===null&&(J=R),P!==null&&P.renderStart(R,B,J),S=te.get(J),S.init(B),b.push(S),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),R!==J&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,K=se.init(this.clippingPlanes,pe),K===!0&&se.setGlobalState(this.clippingPlanes,B),P!==null&&Me.render(S.state.shadowsArray,J,B);let Y=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ie=Z.material;if(Ie)if(Array.isArray(Ie))for(let Be=0;Be<Ie.length;Be++){let Pe=Ie[Be];Rd(Pe,J,B,Z),Y.add(Pe)}else Rd(Ie,J,B,Z),Y.add(Ie)}),S=b.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,B,J=null){let Y=this.compile(R,B,J);return new Promise(Z=>{function Ie(){if(Y.forEach(function(Be){let Fe=$e.get(Be).currentProgram;(Fe===void 0||Fe.isReady())&&Y.delete(Be)}),Y.size===0){Z(R);return}setTimeout(Ie,10)}dt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let _h=null;function I0(R){_h&&_h(R)}function Cd(){zs.stop()}function Pd(){zs.start()}let zs=new Pp;zs.setAnimationLoop(I0),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(R){_h=R,xe.setAnimationLoop(R),R===null?zs.stop():zs.start()},xe.addEventListener("sessionstart",Cd),xe.addEventListener("sessionend",Pd),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,B);let J=xe.enabled===!0&&xe.isPresenting===!0,Y=A!==null&&(Q===null||J)&&A.begin(T,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(B),B=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,B,Q),S=te.get(R,b.length),S.init(B),S.state.textureUnits=Qe.getTextureUnits(),b.push(S),he.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ee.setFromArrayCamera(B):q.setFromProjectionMatrix(he,ni,B.reversedDepth),pe=this.localClippingEnabled,K=se.init(this.clippingPlanes,pe),w=Ee.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Be=T.xr.getDepthSensingMesh();Be!==null&&Mh(Be,B,-1/0,T.sortObjects)}Mh(R,B,0,T.sortObjects),w.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(ke,ut),Xe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Xe&&O.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),K===!0&&se.beginShadows();let Z=S.state.shadowsArray;if(Me.render(Z,R,B),K===!0&&se.endShadows(),(Y&&A.hasRenderPass())===!1){let Be=w.opaque,Pe=w.transmissive;if(S.setupLights(),B.isArrayCamera){let Fe=B.cameras;if(Pe.length>0)for(let qe=0,ct=Fe.length;qe<ct;qe++){let Mt=Fe[qe];Dd(Be,Pe,R,Mt)}Xe&&O.render(R);for(let qe=0,ct=Fe.length;qe<ct;qe++){let Mt=Fe[qe];Id(w,R,Mt,Mt.viewport)}}else Pe.length>0&&Dd(Be,Pe,R,B),Xe&&O.render(R),Id(w,R,B)}Q!==null&&k===0&&(Qe.updateMultisampleRenderTarget(Q),Qe.updateRenderTargetMipmap(Q)),Y&&A.end(T),R.isScene===!0&&R.onAfterRender(T,R,B),Ae.resetDefaultState(),z=-1,V=null,b.pop(),b.length>0?(S=b[b.length-1],Qe.setTextureUnits(S.state.textureUnits),K===!0&&se.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,P!==null&&P.renderEnd()};function Mh(R,B,J,Y){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Be=B.isArrayCamera?ee:q;if(!R.frustumCulled||R.intersectsFrustum(Be)){Y&&De.setFromMatrixPosition(R.matrixWorld).applyMatrix4(he);let Pe=me.update(R),Fe=R.material;Fe.visible&&w.push(R,Pe,Fe,J,De.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let Be=B.isArrayCamera?ee:q;if(!R.frustumCulled||R.intersectsFrustum(Be)){let Pe=me.update(R),Fe=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),De.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),De.copy(Pe.boundingSphere.center)),De.applyMatrix4(R.matrixWorld).applyMatrix4(he)),Array.isArray(Fe)){let qe=Pe.groups;for(let ct=0,Mt=qe.length;ct<Mt;ct++){let Ge=qe[ct],bt=Fe[Ge.materialIndex];bt&&bt.visible&&w.push(R,Pe,bt,J,De.z,Ge,B)}}else Fe.visible&&w.push(R,Pe,Fe,J,De.z,null,B)}}}let Ie=R.children;for(let Be=0,Pe=Ie.length;Be<Pe;Be++)Mh(Ie[Be],B,J,Y)}function Id(R,B,J,Y){let{opaque:Z,transmissive:Ie,transparent:Be}=R;S.setupLightsView(J),K===!0&&se.setGlobalState(T.clippingPlanes,J),Y&&we.viewport(W.copy(Y)),Z.length>0&&Ha(Z,B,J),Ie.length>0&&Ha(Ie,B,J),Be.length>0&&Ha(Be,B,J),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Dd(R,B,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Ge=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Jt(1,1,{generateMipmaps:!0,type:Ge?sn:Dn,minFilter:is,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ie=S.state.transmissionRenderTarget[Y.id],Be=Y.viewport||W;Ie.setSize(Be.z*T.transmissionResolutionScale,Be.w*T.transmissionResolutionScale);let Pe=T.getRenderTarget(),Fe=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(X),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),Xe&&O.render(J);let ct=T.toneMapping;T.toneMapping=Ni;let Mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),K===!0&&se.setGlobalState(T.clippingPlanes,Y),Ha(R,J,Y),Qe.updateMultisampleRenderTarget(Ie),Qe.updateRenderTargetMipmap(Ie),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let bt=0,an=B.length;bt<an;bt++){let Xt=B[bt],{object:Vt,geometry:An,material:Ve,group:Nn}=Xt;if(Ve.side===Sn&&Vt.layers.test(Y.layers)){let Lt=Ve.side;Ve.side=hn,Ve.needsUpdate=!0,Ld(Vt,J,Y,An,Ve,Nn),Ve.side=Lt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Qe.updateMultisampleRenderTarget(Ie),Qe.updateRenderTargetMipmap(Ie))}T.setRenderTarget(Pe,Fe,qe),T.setClearColor(X,oe),Mt!==void 0&&(Y.viewport=Mt),T.toneMapping=ct}function Ha(R,B,J){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Ie=R.length;Z<Ie;Z++){let Be=R[Z],{object:Pe,geometry:Fe,group:qe}=Be,ct=Be.material;ct.allowOverride===!0&&Y!==null&&(ct=Y),Pe.layers.test(J.layers)&&Ld(Pe,B,J,Fe,ct,qe)}}function Ld(R,B,J,Y,Z,Ie){P!==null&&Z.isNodeMaterial&&P.setObject(R,Z),R.onBeforeRender(T,B,J,Y,Z,Ie),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(T,B,J,Y,R,Ie),Z.transparent===!0&&Z.side===Sn&&Z.forceSinglePass===!1?(Z.side=hn,Z.needsUpdate=!0,T.renderBufferDirect(J,B,Y,Z,R,Ie),Z.side=ws,Z.needsUpdate=!0,T.renderBufferDirect(J,B,Y,Z,R,Ie),Z.side=Sn):T.renderBufferDirect(J,B,Y,Z,R,Ie),R.onAfterRender(T,B,J,Y,Z,Ie)}function Nd(R){let B=0;for(let J of R)J.texture!==null&&B++;return B}function uo(R,B,J){B.isScene!==!0&&(B=it);let Y=$e.get(R),Z=S.state.lights,Ie=S.state.shadowsArray,Be=Z.state.version,Pe=le.getParameters(R,Z.state,Ie,B,J,S.state.lightProbeGridArray),Fe=le.getProgramCacheKey(Pe),qe=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let ct=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=I.get(R.envMap||Y.environment,ct),Y.envMapRotation=Y.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",Ot),qe=new Map,Y.programs=qe,Y.programVariants=new Map);let Mt=qe.get(Fe);if(Mt!==void 0){if(Y.currentProgram===Mt&&Y.lightsStateVersion===Be)return Fd(R,Pe),Mt}else Pe.uniforms=le.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,J,Pe),R.onBeforeCompile(Pe,T),Mt=le.acquireProgram(Pe,Fe),qe.set(Fe,Mt),Y.uniforms=Pe.uniforms;let Ge=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=se.uniform),Fd(R,Pe),Y.needsLights=U0(R),Y.lightsStateVersion=Be,Y.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.lightProbe.value=Z.state.probe,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Nd(S.state.lightProbeGridArray),Y.currentProgram=Mt,Y.uniformsList=null,Mt}function D0(R,B,J,Y,Z){let Ie=$e.get(R),Be=Ie.currentProgram.id+","+Y+","+Z,Pe=Ie.programVariants.get(Be);return Pe===void 0?(Pe=uo(R,B,J),Ie.programVariants.set(Be,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=Y,Ie.toneMapping=Z),Pe}function Ud(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Kr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Fd(R,B){let J=$e.get(R);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function L0(R,B,J,Y,Z){B.isScene!==!0&&(B=it),Qe.resetTextureUnits();let Ie=B.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Pe=Q===null?T.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:yt.workingColorSpace,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qe=I.get(Y.envMap||Be,Fe),ct=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!J.morphAttributes.position,bt=!!J.morphAttributes.normal,an=!!J.morphAttributes.color,Xt=Ni;Y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=T.toneMapping);let Vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Vt!==void 0?Vt.length:0,Ve=$e.get(Y),Nn=S.state.lights;if(K===!0&&(pe===!0||R!==V)){let jt=R===V&&Y.id===z;se.setState(Y,R,jt)}let Lt=!1,ks=!1;Y.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Nn.state.version||Z.isBatchedMesh&&Ve.batching===!1||!Z.isBatchedMesh&&Ve.batching===!0||Z.isBatchedMesh&&Ve.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ve.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ve.instancing===!1||!Z.isInstancedMesh&&Ve.instancing===!0||Z.isSkinnedMesh&&Ve.skinning===!1||!Z.isSkinnedMesh&&Ve.skinning===!0||Z.isInstancedMesh&&Ve.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ve.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ve.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ve.instancingMorph===!1&&Z.morphTexture!==null||Ve.envMap!==qe||Y.fog===!0&&Ve.fog!==Ie||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==se.numPlanes||Ve.numIntersection!==se.numIntersection)||Ve.vertexAlphas!==ct||Ve.vertexTangents!==Mt||Ve.morphTargets!==Ge||Ve.morphNormals!==bt||Ve.morphColors!==an||Ve.morphTargetsCount!==An||Ve.numLightProbeGrids!==Nd(S.state.lightProbeGridArray)?Lt=!0:(Ve.outputColorSpace!==Pe||Ve.toneMapping!==Xt)&&(ks=!0):(Lt=!0,Ve.__version=Y.version);let Rn=Ve.currentProgram;(Lt===!0||ks===!0)&&(Rn=ks===!0?D0(Y,B,Z,Pe,Xt):uo(Y,B,Z),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,Rn,Ve));let Ga=!1,fs=!1,Bs=!1,Tt=Rn.getUniforms(),Mn=Ve.uniforms;if(we.useProgram(Rn.program)&&(Ga=!0,fs=!0,Bs=!0),Y.id!==z&&(z=Y.id,fs=!0),Ga||V!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Tt.setValue(H,"projectionMatrix",R.projectionMatrix),Tt.setValue(H,"viewMatrix",R.matrixWorldInverse);let gn=Tt.map.cameraPosition;gn!==void 0&&gn.setValue(H,He.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&Tt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Tt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,fs=!0,Bs=!0)}if(Ve.needsLights&&(Nn.state.sunShadowMap.length>0&&Tt.setValue(H,"sunShadowMap",Nn.state.sunShadowMap,Qe),Nn.state.directionalShadowMap.length>0&&Tt.setValue(H,"directionalShadowMap",Nn.state.directionalShadowMap,Qe),Nn.state.spotShadowMap.length>0&&Tt.setValue(H,"spotShadowMap",Nn.state.spotShadowMap,Qe),Nn.state.pointShadowMap.length>0&&Tt.setValue(H,"pointShadowMap",Nn.state.pointShadowMap,Qe)),Z.isSkinnedMesh){Tt.setOptional(H,Z,"bindMatrix"),Tt.setOptional(H,Z,"bindMatrixInverse");let jt=Z.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Tt.setValue(H,"boneTexture",jt.boneTexture,Qe))}Z.isBatchedMesh&&(Tt.setOptional(H,Z,"batchingTexture"),Tt.setValue(H,"batchingTexture",Z._matricesTexture,Qe),Tt.setOptional(H,Z,"batchingIdTexture"),Tt.setValue(H,"batchingIdTexture",Z._indirectTexture,Qe),Tt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Tt.setValue(H,"batchingColorTexture",Z._colorsTexture,Qe));let di=J.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ae.update(Z,J,Rn),(fs||Ve.receiveShadow!==Z.receiveShadow)&&(Ve.receiveShadow=Z.receiveShadow,Tt.setValue(H,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=$M()),fs){if(Tt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ve.needsLights&&N0(Mn,Bs),Ie&&Y.fog===!0&&ye.refreshFogUniforms(Mn,Ie),ye.refreshMaterialUniforms(Mn,Y,ve,Te,S.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let jt=_,gn=0;for(let Xi of S.state.lightProbeGridArray)Xi.texture!==null&&(jt.textures[gn]=Xi.texture,jt.min[gn]=Xi.boundingBox.min,jt.max[gn]=Xi.boundingBox.max,jt.resolution[gn]=Xi.resolution,gn++);for(let Xi in jt)jt[Xi].length=gn;Mn.probesSH.value=jt.textures,Mn.probesMin.value=jt.min,Mn.probesMax.value=jt.max,Mn.probesResolution.value=jt.resolution}Kr.upload(H,Ud(Ve),Mn,Qe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Kr.upload(H,Ud(Ve),Mn,Qe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Tt.setValue(H,"center",Z.center),Tt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Tt.setValue(H,"normalMatrix",Z.normalMatrix),Tt.setValue(H,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let jt=Y.uniformsGroups;for(let gn=0,Xi=jt.length;gn<Xi;gn++){let zd=jt[gn];Ye.update(zd,Rn),Ye.bind(zd,Rn)}}return Rn}function N0(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function U0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,B,J){let Y=$e.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),$e.get(R.texture).__webglTexture=B,$e.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let J=$e.get(R);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,J=0){Q=R,G=B,k=J;let Y=null,Z=!1,Ie=!1;if(R){let Pe=$e.get(R);if(Pe.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),W.copy(R.viewport),fe.copy(R.scissor),j=R.scissorTest,we.viewport(W),we.scissor(fe),we.setScissorTest(j),z=-1;return}else if(Pe.__webglFramebuffer===void 0)Qe.setupRenderTarget(R);else if(Pe.__hasExternalTextures)Qe.rebindTextures(R,$e.get(R.texture).__webglTexture,$e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ct=R.depthTexture;if(Pe.__boundDepthTexture!==ct){if(ct!==null&&$e.has(ct)&&(R.width!==ct.image.width||R.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);let qe=$e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?Y=qe[B][J]:Y=qe[B],Z=!0):R.samples>0&&Qe.useMultisampledRTT(R)===!1?Y=$e.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?Y=qe[J]:Y=qe,W.copy(R.viewport),fe.copy(R.scissor),j=R.scissorTest}else W.copy(Oe).multiplyScalar(ve).floor(),fe.copy(ot).multiplyScalar(ve).floor(),j=re;if(J!==0&&(Y=N),we.bindFramebuffer(H.FRAMEBUFFER,Y)&&we.drawBuffers(R,Y),we.viewport(W),we.scissor(fe),we.setScissorTest(j),Z){let Pe=$e.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pe.__webglTexture,J)}else if(Ie){let Pe=B;for(let Fe=0;Fe<R.textures.length;Fe++){let qe=$e.get(R.textures[Fe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Fe,qe.__webglTexture,J,Pe)}}else if(R!==null&&J!==0){let Pe=$e.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,J)}z=-1};function Od(R){let B=$e.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Dt.textureFormatReadable(R.format),B.__typeReadable=Dt.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,J,Y,Z,Ie,Be,Pe=0){if(!(R&&R.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){we.bindFramebuffer(H.FRAMEBUFFER,Fe);try{let qe=R.textures[Pe],ct=qe.format,Mt=qe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let Ge=Od(qe);if(Ge.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Y&&J>=0&&J<=R.height-Z&&H.readPixels(B,J,Y,Z,Se.convert(ct),Se.convert(Mt),Ie)}finally{let qe=Q!==null?$e.get(Q).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(R,B,J,Y,Z,Ie,Be,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(B>=0&&B<=R.width-Y&&J>=0&&J<=R.height-Z){we.bindFramebuffer(H.FRAMEBUFFER,Fe);let qe=R.textures[Pe],ct=qe.format,Mt=qe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let Ge=Od(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(B,J,Y,Z,Se.convert(ct),Se.convert(Mt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let an=Q!==null?$e.get(Q).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,an);let Xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Qf(H,Xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,bt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(bt),H.deleteSync(Xt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(R.image.width*Y),Ie=Math.floor(R.image.height*Y),Be=B!==null?B.x:0,Pe=B!==null?B.y:0;Qe.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Be,Pe,Z,Ie),we.unbindTexture()},this.copyTextureToTexture=function(R,B,J=null,Y=null,Z=0,Ie=0){let Be,Pe,Fe,qe,ct,Mt,Ge,bt,an,Xt=R.isCompressedTexture?R.mipmaps[Ie]:R.image;if(J!==null)Be=J.max.x-J.min.x,Pe=J.max.y-J.min.y,Fe=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,ct=J.min.y,Mt=J.isBox3?J.min.z:0;else{let Tt=Math.pow(2,-Z);Be=Math.floor(Xt.width*Tt),Pe=Math.floor(Xt.height*Tt),R.isDataArrayTexture?Fe=Xt.depth:R.isData3DTexture?Fe=Math.floor(Xt.depth*Tt):Fe=1,qe=0,ct=0,Mt=0}Y!==null?(Ge=Y.x,bt=Y.y,an=Y.z):(Ge=0,bt=0,an=0);let Vt=Se.convert(B.format),An=Se.convert(B.type),Ve;B.isData3DTexture?(Qe.setTexture3D(B,0),Ve=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qe.setTexture2DArray(B,0),Ve=H.TEXTURE_2D_ARRAY):(Qe.setTexture2D(B,0),Ve=H.TEXTURE_2D),we.activeTexture(H.TEXTURE0),we.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),we.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),we.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Nn=we.getParameter(H.UNPACK_ROW_LENGTH),Lt=we.getParameter(H.UNPACK_IMAGE_HEIGHT),ks=we.getParameter(H.UNPACK_SKIP_PIXELS),Rn=we.getParameter(H.UNPACK_SKIP_ROWS),Ga=we.getParameter(H.UNPACK_SKIP_IMAGES);we.pixelStorei(H.UNPACK_ROW_LENGTH,Xt.width),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xt.height),we.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),we.pixelStorei(H.UNPACK_SKIP_ROWS,ct),we.pixelStorei(H.UNPACK_SKIP_IMAGES,Mt);let fs=R.isDataArrayTexture||R.isData3DTexture,Bs=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Tt=$e.get(R),Mn=$e.get(B),di=$e.get(Tt.__renderTarget),jt=$e.get(Mn.__renderTarget);we.bindFramebuffer(H.READ_FRAMEBUFFER,di.__webglFramebuffer),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let gn=0;gn<Fe;gn++)fs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.get(R).__webglTexture,Z,Mt+gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.get(B).__webglTexture,Ie,an+gn)),H.blitFramebuffer(qe,ct,qe+Be,ct+Pe,Ge,bt,Ge+Be,bt+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||$e.has(R)){let Tt=$e.get(R),Mn=$e.get(B);we.bindFramebuffer(H.READ_FRAMEBUFFER,D),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let di=0;di<Fe;di++)fs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Tt.__webglTexture,Z,Mt+di):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,Z),Bs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mn.__webglTexture,Ie,an+di):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mn.__webglTexture,Ie),Z!==0?H.blitFramebuffer(qe,ct,qe+Be,ct+Pe,Ge,bt,Ge+Be,bt+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):Bs?H.copyTexSubImage3D(Ve,Ie,Ge,bt,an+di,qe,ct,Be,Pe):H.copyTexSubImage2D(Ve,Ie,Ge,bt,qe,ct,Be,Pe);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Bs?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ve,Ie,Ge,bt,an,Be,Pe,Fe,Vt,An,Xt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Ie,Ge,bt,an,Be,Pe,Fe,Vt,Xt.data):H.texSubImage3D(Ve,Ie,Ge,bt,an,Be,Pe,Fe,Vt,An,Xt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Ge,bt,Be,Pe,Vt,An,Xt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Ge,bt,Xt.width,Xt.height,Vt,Xt.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Ge,bt,Be,Pe,Vt,An,Xt);we.pixelStorei(H.UNPACK_ROW_LENGTH,Nn),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt),we.pixelStorei(H.UNPACK_SKIP_PIXELS,ks),we.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),we.pixelStorei(H.UNPACK_SKIP_IMAGES,Ga),Ie===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),we.unbindTexture()},this.initRenderTarget=function(R){$e.get(R).__webglFramebuffer===void 0&&Qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Qe.setTextureCube(R,0):R.isData3DTexture?Qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Qe.setTexture2DArray(R,0):Qe.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){G=0,k=0,Q=null,we.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Aa=new U;function ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Aa.copy(e),Aa[n]=0,Aa.normalize();let c=.5*o/(o+a),h=1-Aa.angleTo(i)/l;return Math.sign(Aa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var eo=class i extends nn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,g=u.length/6,x=new U,f=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),m[y+0]=ai(x,c,"z","y",r,n),m[y+1]=1-ai(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),m[y+0]=1-ai(x,c,"z","y",r,n),m[y+1]=1-ai(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),m[y+0]=1-ai(x,c,"x","z",r,e),m[y+1]=ai(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),m[y+0]=1-ai(x,c,"x","z",r,e),m[y+1]=1-ai(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),m[y+0]=1-ai(x,c,"x","y",r,e),m[y+1]=1-ai(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),m[y+0]=ai(x,c,"x","y",r,e),m[y+1]=1-ai(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Je=Math.PI*2,Wn=Math.PI/180,ht=(i,e,t)=>Math.max(e,Math.min(t,i)),at=(i,e,t)=>i+(e-i)*t,Ut=(i,e,t)=>{let n=ht((t-i)/(e-i),0,1);return n*n*(3-2*n)},kt=(i,e,t,n)=>at(i,e,1-Math.exp(-t*n)),os=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),Oi=(i,e,t,n)=>i+os(i,e)*(1-Math.exp(-t*n));function zi(i){let e=i>>>0||1;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Ra(i){let e=2166136261;for(let t of String(i))e^=t.codePointAt(0),e=Math.imul(e,16777619);return e>>>0}var Hp=(i,e,t)=>{let n=e.map(t),s=n.reduce((o,a)=>o+a,0);if(s<=0)return null;let r=i()*s;for(let o=0;o<e.length;o++)if(r-=n[o],r<=0)return e[o];return e[e.length-1]};function qc(i,e,t){let n=Math.imul(i,1402946737)^Math.imul(e,1597334677)^t;return n=Math.imul(n^n>>>16,2146121005),((n^n>>>15)>>>0)/4294967295}function Ei(i,e,t=0){let n=Math.floor(i),s=Math.floor(e),r=i-n,o=e-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return at(at(qc(n,s,t),qc(n+1,s,t),a),at(qc(n,s+1,t),qc(n+1,s+1,t),a),l)}function rn(i,e,t=0,n=4){let s=0,r=.5,o=1,a=0;for(let l=0;l<n;l++)s+=r*(Ei(i*o,e*o,t+l*131)*2-1),a+=r,o*=2.03,r*=.5;return s/a}function Gu(i,e,t=0,n=4){let s=0,r=.5,o=1,a=0;for(let l=0;l<n;l++){let c=1-Math.abs(Ei(i*o,e*o,t+l*71)*2-1);s+=r*c*c,a+=r,o*=2.1,r*=.5}return s/a}var YM=["regolith","rock","panel","metal","printed","fabric","cloth","plate","rubber","soil","fur","solar"],ZM=new Set(["regolith","panel","metal","fabric","cloth","plate","rubber","fur"]),JM=1/.75,Ts={},Gp=null,Bt={enabled:!1,dustColor:{value:new Ne("#b07a5c")},dustAmount:{value:1}};async function Vu(i,{quality:e="high",base:t=new URL("./assets/tex/",import.meta.url)}={}){if(e==="low"||Bt.enabled)return Bt.enabled;let n=new Qs,s=Math.min(e==="high"?8:4,i?.capabilities?.getMaxAnisotropy?.()??8),r=(o,a)=>n.loadAsync(new URL(o,t).href).then(l=>(l.wrapS=l.wrapT=vn,l.colorSpace=a?Wt:wi,l.anisotropy=s,l));try{let o=YM.map(async a=>{let[l,c]=await Promise.all([r(`${a}_albedo.webp`,!0),r(`${a}_normal.webp`,!1)]);Ts[a]={albedo:l,normal:c}});o.push(r("grime.webp",!1).then(a=>{Gp=a})),await Promise.race([Promise.all(o),new Promise((a,l)=>setTimeout(()=>l(new Error("slow")),12e3))]),Bt.enabled=!0}catch{Bt.enabled=!1}return Bt.enabled}var KM=`
varying vec3 vRPos;
varying vec3 vRNrm;
varying float vRLow;
#ifdef R_OBJECT
varying vec3 vRX;
varying vec3 vRY;
varying vec3 vRZ;
#endif`,jM=`
{
  vec4 rp = vec4(transformed, 1.0);
  vec3 rn = objectNormal;
  #ifdef FLIP_SIDED
    rn = -rn;
  #endif
  #ifdef USE_INSTANCING
    rp = instanceMatrix * rp;
    rn = mat3(instanceMatrix) * rn;
  #endif
  vRLow = rp.y;
  #ifdef R_OBJECT
    vRPos = rp.xyz;
    vRNrm = rn;
    vRX = normalMatrix[0];
    vRY = normalMatrix[1];
    vRZ = normalMatrix[2];
  #else
    vec4 rw = modelMatrix * rp;
    vRPos = rw.xyz;
    vRNrm = normalize(mat3(modelMatrix) * rn);
  #endif
}`,QM=`
uniform sampler2D rAlbedo;
uniform sampler2D rNormal;
uniform sampler2D rGrime;
uniform float rScale;
uniform float rGain;
uniform float rNormalScale;
uniform float rDust;
uniform float rLow;
uniform float rRoughMix;
uniform vec3 rDustColor;
uniform float rDustAmount;
#ifdef R_TERRAIN
uniform sampler2D rAlbedo2;
uniform sampler2D rNormal2;
uniform float rScale2;
#endif
varying vec3 vRPos;
varying vec3 vRNrm;
varying float vRLow;
#ifdef R_OBJECT
varying vec3 vRX;
varying vec3 vRY;
varying vec3 vRZ;
#endif
vec3 rNormalW;
vec4 rAlb;
vec3 rGr;
float rDustF;
vec3 rUnpack(vec3 t) { return t * 2.0 - 1.0; }
// Triplanar sample with the "whiteout" normal blend (Ben Golus), returns the bent world normal.
vec3 rTriNormal(sampler2D tex, vec3 p, vec3 n, vec3 w, float strength) {
  #ifdef R_PLANAR
    vec3 ty = rUnpack(texture2D(tex, p.xz).xyz);
    ty.xy *= strength;
    ty = vec3(ty.xy + n.xz, abs(ty.z) * n.y);
    return normalize(ty.xzy);
  #else
    vec3 tx = rUnpack(texture2D(tex, p.zy).xyz);
    vec3 ty = rUnpack(texture2D(tex, p.xz).xyz);
    vec3 tz = rUnpack(texture2D(tex, p.xy).xyz);
    tx.xy *= strength; ty.xy *= strength; tz.xy *= strength;
    tx = vec3(tx.xy + n.zy, abs(tx.z) * n.x);
    ty = vec3(ty.xy + n.xz, abs(ty.z) * n.y);
    tz = vec3(tz.xy + n.xy, abs(tz.z) * n.z);
    return normalize(tx.zyx * w.x + ty.xzy * w.y + tz.xyz * w.z);
  #endif
}
vec4 rTri(sampler2D tex, vec3 p, vec3 w) {
  #ifdef R_PLANAR
    return texture2D(tex, p.xz);
  #else
    return texture2D(tex, p.zy) * w.x + texture2D(tex, p.xz) * w.y + texture2D(tex, p.xy) * w.z;
  #endif
}
// the same, heavily blurred (a low mip level): only the big light and dark patches remain
vec4 rTriSoft(sampler2D tex, vec3 p, vec3 w) {
  #ifdef R_PLANAR
    return texture(tex, p.xz, 6.0);
  #else
    return texture(tex, p.zy, 6.0) * w.x + texture(tex, p.xz, 6.0) * w.y + texture(tex, p.xy, 6.0) * w.z;
  #endif
}`,e1=`
{
  vec3 n = normalize(vRNrm);
  vec3 w = pow(abs(n), vec3(4.0));
  w /= (w.x + w.y + w.z);
  vec3 p = vRPos * rScale;
  rAlb = rTri(rAlbedo, p, w);
  rNormalW = rTriNormal(rNormal, p, n, w, rNormalScale);
  #ifdef R_TERRAIN
    // a second, larger copy hides the repeat; steep slopes show bare rock
    vec3 p2 = vRPos * rScale * 0.071 + vec3(0.37, 0.0, 0.71);
    vec4 big = rTriSoft(rGrime, p2, w);
    rAlb.rgb *= 0.78 + 0.44 * big.r;
    float rocky = 1.0 - smoothstep(0.62, 0.82, n.y);
    if (rocky > 0.001) {
      vec3 pr = vRPos * rScale2;
      vec4 ra = rTri(rAlbedo2, pr, w);
      rAlb = mix(rAlb, vec4(ra.rgb * 1.6, ra.a), rocky);
      rNormalW = normalize(mix(rNormalW, rTriNormal(rNormal2, pr, n, w, 1.0), rocky));
    }
  #endif
  vec3 pg = vRPos * 0.25;
  rGr = rTri(rGrime, pg, w).rgb;
  diffuseColor.rgb *= rAlb.rgb * rGain;
}`,t1=`
{
  float top = smoothstep(0.3, 0.92, rNormalW.y);
  float low = (1.0 - smoothstep(0.0, 1.5, vRLow)) * rLow;
  float streak = (1.0 - abs(rNormalW.y)) * smoothstep(0.35, 0.95, rGr.g) * 0.35;
  rDustF = clamp((top * (0.25 + 0.75 * rGr.r) + low * (0.35 + 0.65 * rGr.b) + streak) * rDust * rDustAmount, 0.0, 0.94);
  diffuseColor.rgb = mix(diffuseColor.rgb, rDustColor * (0.82 + 0.36 * rGr.b), rDustF);
  rNormalW = normalize(mix(rNormalW, normalize(vRNrm), rDustF * 0.75));
}`,n1=`
roughnessFactor = mix(roughnessFactor, rAlb.a, rRoughMix);
roughnessFactor = mix(roughnessFactor, 0.97, rDustF);`,i1=`
metalnessFactor = mix(metalnessFactor, 0.0, rDustF);`,s1=`
#ifdef R_OBJECT
  normal = normalize(mat3(vRX, vRY, vRZ) * rNormalW);
#else
  normal = normalize((viewMatrix * vec4(rNormalW, 0.0)).xyz);
#endif
#ifdef DOUBLE_SIDED
  normal *= faceDirection;
#endif`;function As(i,e,{scale:t=1,dust:n=.6,low:s=.5,normal:r=1,rough:o=.75,gain:a=null,object:l=!1,planar:c=!1,terrain:h=null}={}){if(!Bt.enabled||!Ts[e]||Object.hasOwn(i,"onBeforeCompile"))return i;let u=Ts[e],d={rAlbedo:{value:u.albedo},rNormal:{value:u.normal},rGrime:{value:Gp},rScale:{value:1/t},rGain:{value:a??(ZM.has(e)?JM:1)},rNormalScale:{value:r},rDust:{value:n},rLow:{value:s},rRoughMix:{value:o},rDustColor:Bt.dustColor,rDustAmount:Bt.dustAmount},m={};return l&&(m.R_OBJECT=""),c&&(m.R_PLANAR=""),h&&(m.R_TERRAIN="",d.rAlbedo2={value:Ts[h.rock??"rock"].albedo},d.rNormal2={value:Ts[h.rock??"rock"].normal},d.rScale2={value:1/(h.rockScale??3)}),i.defines={...i.defines,...m},i.userData.realism={set:e,opts:{scale:t,dust:n,low:s,normal:r,rough:o,gain:a,object:l,planar:c,terrain:h}},i.onBeforeCompile=g=>{Object.assign(g.uniforms,d),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${KM}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${jM}`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
${QM}`).replace("#include <map_fragment>",`#include <map_fragment>
${e1}`).replace("#include <color_fragment>",`#include <color_fragment>
${t1}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${n1}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${i1}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${s1}`)},i.customProgramCacheKey=()=>"realism-v1",i.needsUpdate=!0,i}function Vp(i){if(!Bt.enabled)return i;let e=Ts.solar;return new Mi({color:"#ffffff",map:e.albedo,roughnessMap:null,normalMap:e.normal,normalScale:new ce(.6,.6),roughness:.18,metalness:.25,clearcoat:1,clearcoatRoughness:.08})}function to(i,e,t=4,n=.6){if(!Bt.enabled||!Ts[e])return i;let s=Ts[e].normal.clone();return s.repeat.set(t,t),s.needsUpdate=!0,i.normalMap=s,i.normalScale=new ce(n,n),i.needsUpdate=!0,i}function Wp(i,e,{size:t=128}={}){let n=new jr(i),s=new Ys,r=new Ce(new Nt(50,48,24),e);r.frustumCulled=!1,s.add(r);let o=new Kt({color:"#6b4232",fog:!1}),a=new Ce(new Ks(48,48).rotateX(-Math.PI/2),o);a.position.y=-1.5,s.add(a);let l=null,c="",h=-1e9;return{update(u,d,m,g,x=2.5){if(m===c||g-h<x)return!1;c=m,h=g,o.color.copy(d);let f=e.uniforms.envMode;f&&(f.value=1);let p=n.fromScene(s,0,.1,120,{size:t});return f&&(f.value=0),u.environment=p.texture,l?.dispose(),l=p,!0},dispose(){l?.dispose(),n.dispose()}}}function Xp(i,e=2){let t=i*9301+49297,n=()=>(t=(t*9301+49297)%233280)/233280,s=new Li(1,e),r=s.attributes.position,o=[],a=3+Math.floor(n()*4);for(let h=0;h<a;h++){let u=new U(n()*2-1,n()*1.6-.4,n()*2-1).normalize();o.push({n:u,d:.62+n()*.25})}let l=new U,c=[.8+n()*.5,.65+n()*.35,.8+n()*.5];for(let h=0;h<r.count;h++){l.fromBufferAttribute(r,h);let u=1+.22*rn(l.x*1.7+i,l.y*1.7+l.z*1.3,i%97)+.06*rn(l.x*5,l.z*5+l.y*4,i%89+7);l.multiplyScalar(u);for(let d of o){let m=l.dot(d.n)-d.d;m>0&&l.addScaledVector(d.n,-m*.92)}l.set(l.x*c[0],Math.max(l.y*c[1],-.32),l.z*c[2]),r.setXYZ(h,l.x,l.y,l.z)}return s.computeVertexNormals(),s}function qp(i){let e=i.clone(),t=i.userData.realism;return t&&As(e,t.set,t.opts),e}var r1=new Nt(1,24,16),o1=new eo(1,1,1,3,.18),a1=new Pt(1,1,1,20),as=(i,e=.73,t=.02)=>new tt({color:i,roughness:e,metalness:t});function Ca(i,e,t,n,s,r,o,a,l){let c=new Ce(e,t);return c.position.set(n,s,r),c.scale.set(o,a,l),c.castShadow=!0,i.add(c),c}function l1(){let i=new Hr;i.moveTo(-.175,0),i.quadraticCurveTo(-.175,.16,-.105,.31),i.quadraticCurveTo(-.092,.35,-.047,.304),i.quadraticCurveTo(.1,.16,.174,0),i.lineTo(-.175,0);let e=new Ko(i,{depth:.06,bevelEnabled:!0,bevelThickness:.032,bevelSize:.035,bevelSegments:3,steps:1});return e.translate(0,0,-.03),e}var $p=l1();function $c(i,e={}){let t=new ze,n=new ze;t.add(n),i.add(t);let s=Bt.enabled,r=to(as(e.suit??"#e9dcd1",.88),"cloth",7,.55),o=to(as("#a99aa5",.85),"cloth",7,.55),a=to(as(e.pack??"#3e3d58",.6,s?.25:.02),"panel",2,.4),l=to(as(e.trim??"#e79459",.8),"cloth",7,.5),c=as(s?"#9ea2ab":"#737684",s?.28:.38,s?.85:.25),h=j=>s?to(new Mi({color:j,roughness:.82,sheen:1,sheenRoughness:.5,sheenColor:new Ne(j).lerp(new Ne("#ffffff"),.35)}),"fur",5,.45):as(j),u=h(e.fur??"#d9a376"),d=h(e.cream??"#fae0bc"),m=as(e.inner??"#d88685",.7),g=s?new Mi({color:"#1d1820",roughness:.15,clearcoat:1,clearcoatRoughness:.05}):as("#302735"),x=as(e.nose??"#302735",.45),f=h(e.stripe??"#9d6549"),p=new tt({color:"#7ac2c2",emissive:"#3a8885",emissiveIntensity:.42}),y=(j,X,...oe)=>Ca(j,r1,X,...oe),M=(j,X,...oe)=>Ca(j,o1,X,...oe),_=(j,X,...oe)=>Ca(j,a1,X,...oe);y(n,r,0,.99,0,.35,.44,.229),M(n,a,0,.73,0,.58,.13,.43),M(n,l,0,.74,.23,.11,.095,.055),_(n,o,0,1.31,0,.285,.1,.25),_(n,a,0,1.35,0,.254,.046,.227);let w=new ze;w.position.set(0,1.04,.225),n.add(w),M(w,a,0,0,0,.57,.59,.25),M(w,r,0,.005,.134,.43,.48,.13),M(w,c,0,-.15,.2,.27,.107,.045);for(let j of[-1,1])_(w,r,j*.255,-.016,.125,.08,.385,.08),_(w,l,j*.255,.07,.125,.082,.05,.082),M(w,a,j*.113,-.154,.228,.045,.026,.01);M(w,p,.048,-.154,.228,.057,.024,.01),y(w,l,0,.045,.208,.055,.041,.009);for(let[j,X]of[[-.06,.089],[-.022,.115],[.022,.115],[.06,.089]])y(w,l,j,X,.208,.016,.021,.009);let S=new ze;S.position.set(0,1.68,-.024),n.add(S),y(S,u,0,0,0,.334,.287,.282),y(S,d,0,-.074,-.11,.29,.19,.205);let v=[],b=[];for(let j of[-1,1]){let X=Ca(S,$p,u,j*.2,.145,.013,j,1.02,1.25);X.rotation.z=j*-.25;let oe=Ca(S,$p,m,j*.2,.173,-.036,j*.65,.74,.27);oe.rotation.z=X.rotation.z,v.push({ear:X,lining:oe,side:j}),b.push(y(S,g,j*.11,-.018,-.277,.037,.055,.019));let _e=y(S,f,j*.115,.072,.255,.035,.119,.03);_e.rotation.z=j*-.35,y(S,f,j*.258,.003,.166,.044,.046,.025)}y(S,f,0,.117,.258,.032,.089,.03),y(S,x,0,-.1,-.304,.04,.027,.021);let A=new ze;A.position.set(0,1.66,0),n.add(A);let T=new Ce(new _i(.343,.039,10,36),c);T.rotation.x=Math.PI/2,T.scale.set(1,.87,1),T.position.y=-.249,A.add(T);for(let j of[-1,1])y(A,a,j*.351,-.035,.005,.07,.115,.104),y(A,r,j*.388,-.035,.005,.046,.084,.078),y(A,l,j*.417,-.035,.005,.025,.045,.041);let C=s?new Mi({color:"#e8d2a6",metalness:.65,roughness:.05,transparent:!0,opacity:.3,depthWrite:!1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.8}):new At({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 viewNormal;
      varying vec3 eye;
      void main() {
        vec4 point = modelViewMatrix * vec4(position, 1.0);
        eye = normalize(-point.xyz);
        viewNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * point;
      }`,fragmentShader:`
      varying vec3 viewNormal;
      varying vec3 eye;
      void main() {
        vec3 n = normalize(viewNormal);
        float edge = pow(1.0 - max(dot(n, normalize(eye)), 0.0), 3.1);
        float reflection = pow(max(dot(n, normalize(vec3(-0.62,0.86,0.38))), 0.0), 19.0);
        gl_FragColor = vec4(mix(vec3(0.47,0.69,0.94),vec3(1.0,0.85,0.67),reflection),
          0.035 + edge * 0.57 + reflection * 0.21);
        #include <colorspace_fragment>
      }`}),P=y(A,C,0,.067,-.025,.408,.477,.371);P.castShadow=!1,P.renderOrder=4;let N=[],D=[];for(let j of[-1,1]){let X=new ze,oe=new ze;X.position.set(j*.34,1.21,.005),X.rotation.z=j*.16,oe.position.set(j*.051,-.258,0),y(X,r,j*.029,-.1,0,.126,.223,.137),y(X,l,j*.084,-.056,.005,.079,.09,.086),y(oe,a,0,.01,0,.09,.08,.093),y(oe,r,0,-.087,-.009,.104,.142,.112),_(oe,l,0,-.172,0,.094,.046,.093),y(oe,a,0,-.226,-.01,.096,.11,.102),y(oe,a,-j*.065,-.205,-.039,.052,.072,.058),X.add(oe),n.add(X),N.push({arm:X,elbow:oe});let _e=new ze,Te=new ze;_e.position.set(j*.16,.73,0),Te.position.set(0,-.305,0),y(_e,r,0,-.125,0,.142,.229,.145),y(Te,o,0,.017,-.05,.131,.096,.127),y(Te,r,0,-.132,0,.12,.168,.12),_(Te,l,0,-.232,0,.125,.053,.117),M(Te,a,0,-.356,-.065,.294,.111,.414),M(Te,r,0,-.298,-.072,.273,.128,.37),_e.add(Te),n.add(_e),D.push({leg:_e,shin:Te})}let F=[],G=new ze;G.position.set(0,.74,.25),n.add(G);for(let j=0;j<6;j++){let X=.075-j*.008;y(G,j===0?r:j===5?d:u,0,0,.07,X,X,.1),F.push(G);let oe=new ze;oe.position.set(0,0,.13),G.add(oe),G=oe}let k=0,Q=0,z=0,V=2.5,W=4,fe={value:1};return{rig:t,head:S,helmet:A,materials:{suit:r,trim:l,indigo:a,fur:u,cream:d,stripe:f,innerEar:m,nose:x},setHelmet(j){A.visible=j},cheer(){z=1},animate(j,X,oe,_e,Te){z=Math.max(0,z-j/1.1),V-=j;let ve=!Te&&V<.12;V<0&&(V=2.2+Math.random()*3.5);for(let K of b)K.scale.y=ve?.008:.055;W-=j,W<0&&(W=3+Math.random()*5,fe.value=Math.random()<.5?-1:1);let ke=!Te&&W>0&&W<.25?Math.sin(W/.25*Math.PI)*.35:0;for(let{ear:K,lining:pe,side:he}of v){let He=he*-.25+(he===fe.value?ke*he:0);K.rotation.z=He,pe.rotation.z=He}let ut=Te?0:Math.abs(Math.sin(z*Math.PI*2))*z,Oe=Bc.clamp(X/2.5,0,1);k+=X*j*4.7,Q+=j;let ot=Math.sin(k)*Oe,re=(1-Math.cos(k*2))*Oe,q=_e>0?Math.sin(Math.PI*_e):0;n.position.y=oe+ut*.5+(Te?0:re*.043+Math.sin(Q*2.7)*.012),n.rotation.z=Te?0:ot*.048,n.rotation.x=Oe*-.06+q*-.15,S.rotation.y=Te?0:Math.sin(k*.37)*Oe*.12+Math.sin(Q*.81)*(1-Oe)*.09,S.rotation.x=q*.13;let ee=Te?0:Math.sin(Q*(2.2+z*6))*(.18+z*.3+Oe*.1);F.forEach((K,pe)=>{K.rotation.y=ee*(.4+pe*.12)+Math.sin(Q*1.3+pe)*.04,K.rotation.x=pe===0?-.6:-.12-Oe*.05});for(let K=0;K<2;K++){let pe=k+Math.PI*K,he=Math.sin(pe)*Oe;D[K].leg.rotation.x=he*.63,D[K].shin.rotation.x=Math.max(0,Math.cos(pe))*Oe*.69,N[K].arm.rotation.x=-he*.5-(K===1?q*.76:0)-(ut>0?2.4*Math.min(1,z*3):0),N[K].elbow.rotation.x=-.2-Math.max(0,he)*.34-(K===1?q*.38:0)}}}}var Yc={mishti:{name:"Mishti",ear:"#e2a982",face:"#efbb95",inner:"#ba8183",suit:"#b6a3e6"},megh:{name:"Megh",ear:"#efe3d2",face:"#fbf4ea",inner:"#e3a9a4",suit:"#f2b36b"},neel:{name:"Neel",ear:"#7f93b8",face:"#aebbd6",inner:"#d7a3ad",suit:"#5fb0e8"},tara:{name:"Tara",ear:"#6f5763",face:"#8f727c",inner:"#c98f96",suit:"#f09ab0"}},c1="astro-kitty-avatar";function Zc(i=globalThis.localStorage){try{let e=i?.getItem(c1);return Object.hasOwn(Yc,e??"")?e:"mishti"}catch{return"mishti"}}var Yp=(i,e)=>{let t=parseInt(i.slice(1),16);return"#"+[t>>16&255,t>>8&255,t&255].map(s=>Math.max(0,Math.min(255,Math.round(s*e)))).map(s=>s.toString(16).padStart(2,"0")).join("")};function Jc(i){let e=Yc[i]??Yc.mishti;return{name:e.name,fur:e.ear,cream:e.face,inner:e.inner,stripe:Yp(e.ear,.72),nose:Yp(e.inner,.85),trim:e.suit}}function Zp(i){return Object.keys(Yc).filter(e=>e!==i)}var Jp="astro-kitty-sound-v3";function Kp(){try{return localStorage.getItem(Jp)!=="off"}catch{return!0}}function jp(i){try{localStorage.setItem(Jp,i?"on":"off");let e=JSON.parse(localStorage.getItem("astro-kitty-profile-v1")||"{}");localStorage.setItem("astro-kitty-profile-v1",JSON.stringify({...e,voice:i,captions:!0}))}catch{}}function h1(i=globalThis.CanvasRenderingContext2D?.prototype){!i||i.roundRect||(i.roundRect=function(e,t,n,s,r=0){let o=Array.isArray(r)?r:[r];if(o.length<1||o.length>4)throw new RangeError("Invalid radii");let a=o.map(g=>typeof g=="number"?{x:g,y:g}:g);if(a.some(g=>g.x<0||g.y<0))throw new RangeError("Negative radius");let l=a[0],c=a[1]??l,h=a[3]??a[1]??l,u=a[2]??l;n<0&&(e+=n,n=-n,[l,c,u,h]=[c,l,h,u]),s<0&&(t+=s,s=-s,[l,c,u,h]=[h,u,c,l]);let d=Math.min(1,n/(l.x+c.x||1),n/(h.x+u.x||1),s/(l.y+h.y||1),s/(c.y+u.y||1));return[l,c,u,h]=[l,c,u,h].map(g=>({x:g.x*d,y:g.y*d})),this.moveTo(e+l.x,t),this.lineTo(e+n-c.x,t),this.quadraticCurveTo(e+n,t,e+n,t+c.y),this.lineTo(e+n,t+s-u.y),this.quadraticCurveTo(e+n,t+s,e+n-u.x,t+s),this.lineTo(e+h.x,t+s),this.quadraticCurveTo(e,t+s,e,t+s-h.y),this.lineTo(e,t+l.y),this.quadraticCurveTo(e,t,e+l.x,t),this.closePath(),this})}h1();function u1(){try{return JSON.parse(localStorage.getItem("astro-kitty-profile-v1")||"{}")||{}}catch{return{}}}if(typeof document<"u"){let i=u1();document.body?.classList.toggle("big-text",!!i.bigText),document.body?.classList.toggle("reduce-motion",!!i.reduceMotion)}function Qp(i=globalThis.speechSynthesis){if(!i)return Promise.resolve([]);let e=i.getVoices();return e.length?Promise.resolve(e):new Promise(t=>{let n,s=()=>{clearTimeout(n),i.removeEventListener?.("voiceschanged",r),t(i.getVoices())},r=()=>{i.getVoices().length&&s()};i.addEventListener?.("voiceschanged",r),n=setTimeout(s,1800),r()})}var d1=/natural|neural|premium|enhanced|online/i,f1=/Samantha|Ava|Allison|Serena|Karen|Moira|Tessa|Aria|Jenny|Sonia|Libby|Neerja|Google (UK|US) English|Google English/i,p1=/eSpeak|Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|compact/i;function em(i=[],e=/^en[-_]/i){let t=null,n=-1e9;for(let s of i){if(!e.test(s.lang||""))continue;let r=0;d1.test(s.name)&&(r+=60),f1.test(s.name)&&(r+=25),p1.test(s.name)&&(r-=200),/^en[-_](US|GB|IN|AU)/i.test(s.lang)&&(r+=4),s.default&&(r+=2),r>n&&(n=r,t=s)}return t}function Pa(i){return String(i??"").replace(/\s+/g," ").trim()}function Wu(i){let e=Pa(i),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return"v_"+t.toString(16).padStart(8,"0")+".mp3"}function m1(i){return Pa(i).split(/(?<=[.!?…][)"”’']*)\s+/).filter(Boolean)}function Kc(i,e){let t=Pa(i);if(!t)return[];if(e(Wu(t)))return[Wu(t)];let n=m1(t),s=n.length,r=Array(s+1).fill(null);r[0]=[];for(let o=0;o<s;o++)if(r[o])for(let a=o+1;a<=s;a++){let l=Wu(n.slice(o,a).join(" "));e(l)&&(!r[a]||r[a].length>r[o].length+1)&&(r[a]=[...r[o],l])}return r[s]}function g1({synth:i=globalThis.speechSynthesis,Utterance:e=globalThis.SpeechSynthesisUtterance,AudioClass:t=globalThis.Audio,fetcher:n=globalThis.fetch,storage:s=(()=>{try{return globalThis.localStorage}catch{return null}})()}={}){let r=!1,o=0,a=null,l=null,c={},h="",u=!1,d=!1,m=!1,g=null,x="device",f=null,p=new Set,y=new Set,M=(async()=>{let A;try{let P=await Promise.race([(async()=>{let N=await n(new URL("../audio/voice/manifest.json",import.meta.url));return N.ok?await N.json():null})(),new Promise(N=>{A=setTimeout(()=>N(null),6e3)})]);if(P?.complete===!0&&P.voiceId&&P.lines&&Object.keys(P.lines).length>=100){f=P,x="recorded";return}Array.isArray(P?.files)&&(p=new Set(P.files.filter(N=>/^v_[0-9a-f]{8}\.mp3$/.test(N))))}catch{}finally{clearTimeout(A)}let T=await Qp(i),C;try{C=s?.getItem("astro-kitty-narrator-voice")}catch{}g=T.find(P=>P.voiceURI===C)||em(T);try{g&&s?.setItem("astro-kitty-narrator-voice",g.voiceURI)}catch{}})();function _(A="ended"){d=!1,m=!1,c.onend?.(A),l?.(A),l=null}function w(){o++,a?.pause?.(),a=null,i?.cancel(),_("cancelled"),u=!1}async function S(A,T={}){w(),h=Pa(A),y.add(h),c=T;let C=o;return d=!0,await M,C!==o?"cancelled":new Promise(P=>{l=P;let N=()=>{C===o&&(m=!0,c.onstart?.())},D=()=>{C===o&&_()},F=G=>{C===o&&(G?.name==="NotAllowedError"||G?.error==="not-allowed"?(u=!0,c.onblocked?.()):c.onunavailable?.(),_("unavailable"))};if(x==="recorded"){let G=new Set(Object.values(f.lines).filter(V=>/^v_[0-9a-f]{8}\.mp3$/.test(V)&&f.files.includes(V))),k=f.lines[h]&&G.has(f.lines[h])?[f.lines[h]]:Kc(h,V=>G.has(V));if(!k?.length){F();return}let Q=0,z=()=>{if(C===o){if(Q===k.length){D();return}a=new t(new URL("../audio/voice/"+k[Q++],import.meta.url).href),a.onended=z,a.onerror=F,u||a.play().then(N).catch(F)}};z()}else if(t&&p.size&&Kc(h,G=>p.has(G))?.length){let G=Kc(h,V=>p.has(V)),k=0,Q=()=>{if(C===o){if(!i||!e){F();return}a=new e(h.replace(/\bDhrubo\b/g,"Dhroobo")),a.voice=g,a.lang=g?.lang||"en-US",a.rate=.94,a.pitch=1.03,a.volume=1,a.onstart=N,a.onend=D,a.onerror=F,u||(i.resume(),i.speak(a))}},z=()=>{if(C!==o)return;if(k===G.length){D();return}let V=k===0;a=new t(new URL("../audio/voice/"+G[k++],import.meta.url).href),r=!0,a.onended=z,a.onerror=()=>{r=!1,V?Q():D()},u||a.play().then(()=>{V&&N()}).catch(W=>{r=!1,W?.name==="NotAllowedError"?F(W):V?Q():D()})};z()}else i&&e?(r=!1,a=new e(h.replace(/\bDhrubo\b/g,"Dhroobo")),a.voice=g,a.lang=g?.lang||"en-US",a.rate=.94,a.pitch=1.03,a.volume=1,a.onstart=N,a.onend=D,a.onerror=F,u||(i.resume(),i.speak(a))):F()})}function v(){u=!0,x==="recorded"||r?a?.pause?.():i?.pause()}async function b(){if(u){if(u=!1,!d){h&&S(h,c);return}if(x==="recorded"||r)try{await a?.play(),m=!0,c.onstart?.()}catch{c.onblocked?.()}else a&&!m?(i?.resume(),i?.speak(a)):i?.resume()}}return{play:S,stop:w,pause:v,resume:b,ready:M,heard:y,get busy(){return d},get started(){return m},get mode(){return x},get voice(){return g}}}var x1;function tm(){return x1??=g1()}var v1=1495978707e-1,y1=299792.458,nm=668.5991,_1=25.19*Wn,rm=i=>i.getTime()/864e5+24405875e-1,M1=[[.0071,2.2353,49.409],[.0057,2.7543,168.173],[.0039,1.1177,191.837],[.0037,15.7866,21.736],[.0021,2.1354,15.704],[.002,2.4694,95.528],[.0018,32.8493,49.095]];function om(i){let e=rm(i)+.0008007407407407408,t=e-2451545,n=(19.3871+.52402073*t)*Wn,s=270.3871+.524038496*t,r=M1.reduce((c,[h,u,d])=>c+h*Math.cos((.985626*t/u+d)*Wn),0),o=(10.691+3e-7*t)*Math.sin(n)+.623*Math.sin(2*n)+.05*Math.sin(3*n)+.005*Math.sin(4*n)+5e-4*Math.sin(5*n)+r,a=((s+o)%360+360)%360,l=(e-24055220028779e-7)/1.0274912517;return{ls:a,msd:l}}var b1=om(new Date(Date.UTC(2024,10,12,12))).msd,im=["spring","summer","autumn","winter"];function am(i=new Date,e=0){let{ls:t,msd:n}=om(i),s=(n%1+1)%1*24,r=((s+e/15)%24+24)%24,o=t/360*nm,a=38+Math.round((n-b1-o)/nm),l=Math.floor(t/90)%4;return{ls:t,msd:n,sol:Math.floor(n),mtc:s,lmst:r,marsYear:a,northernSeason:im[l],southernSeason:im[(l+2)%4],dustSeason:t>=180&&t<=330}}function lm(i){let e=Math.floor(i),t=Math.floor((i-e)*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function Xu(i,e,t){let n=Math.asin(Math.sin(_1)*Math.sin(t*Wn)),s=(i-12)*15*Wn,r=e*Wn,o=Math.asin(Math.sin(r)*Math.sin(n)+Math.cos(r)*Math.cos(n)*Math.cos(s)),a=Math.atan2(-Math.cos(n)*Math.sin(s),Math.sin(n)*Math.cos(r)-Math.cos(n)*Math.sin(r)*Math.cos(s));return{elevation:o,azimuth:(a+Je)%Je}}var qu=(i,e)=>[Math.sin(i)*Math.cos(e),Math.sin(e),-Math.cos(i)*Math.cos(e)],S1={earth:[[1.00000261,562e-8],[.01671123,-4392e-8],[-1531e-8,-.01294668],[100.46457166,35999.37244981],[102.93768193,.32327364],[0,0]],mars:[[1.52371034,1847e-8],[.0933941,7882e-8],[1.84969142,-.00813131],[-4.55343205,19140.30268499],[-23.94362959,.44441088],[49.55953891,-.29257343]]};function sm(i,e){let t=(e-2451545)/36525,[n,s,r,o,a,l]=S1[i].map(([_,w])=>_+w*t),c=(a-l)*Wn,h=(((o-a+180)%360+360)%360-180)*Wn,u=h+s*Math.sin(h);for(let _=0;_<10;_++)u-=(u-s*Math.sin(u)-h)/(1-s*Math.cos(u));let d=n*(Math.cos(u)-s),m=n*Math.sqrt(1-s*s)*Math.sin(u),g=Math.cos(c),x=Math.sin(c),f=Math.cos(l*Wn),p=Math.sin(l*Wn),y=Math.cos(r*Wn),M=Math.sin(r*Wn);return[(g*f-x*p*y)*d+(-x*f-g*p*y)*m,(g*p+x*f*y)*d+(-x*p+g*f*y)*m,x*M*d+g*M*m]}function jc(i=new Date){let e=rm(i),t=sm("earth",e),n=sm("mars",e),s=t.map((h,u)=>h-n[u]),r=n.map(h=>-h),o=h=>Math.hypot(...h),a=o(s),l=s.reduce((h,u,d)=>h+u*r[d],0)/(a*o(r)),c=a*v1;return{km:c,lightMinutes:c/y1/60,elongation:Math.acos(Math.max(-1,Math.min(1,l)))/Wn}}var Qc=class{constructor(){this.grid=new Map,this.items=[],this.disabled=new Set}_cells(e,t,n,s,r){for(let o=Math.floor(e/8);o<=Math.floor(n/8);o++)for(let a=Math.floor(t/8);a<=Math.floor(s/8);a++)r(`${o},${a}`)}_insert(e,t,n,s,r){return e.index=this.items.length,this.items.push(e),this._cells(t,n,s,r,o=>{this.grid.has(o)||this.grid.set(o,[]),this.grid.get(o).push(e)}),e}segment(e,t,n,s,r=null){return this._insert({kind:"seg",ax:e,az:t,bx:n,bz:s,tag:r},Math.min(e,n),Math.min(t,s),Math.max(e,n),Math.max(t,s))}circle(e,t,n,s=null){return this._insert({kind:"circle",x:e,z:t,r:n,tag:s},e-n,t-n,e+n,t+n)}setEnabled(e,t){t?this.disabled.delete(e):this.disabled.add(e)}near(e,t,n){let s=new Set;return this._cells(e-n,t-n,e+n,t+n,r=>{for(let o of this.grid.get(r)??[])this.disabled.has(o.tag)||s.add(o)}),s}resolve(e,t,n){for(let s=0;s<3;s++){let r=!1;for(let o of this.near(e,t,n+1))if(o.kind==="circle"){let a=e-o.x,l=t-o.z,c=Math.hypot(a,l),h=n+o.r;c<h&&c>1e-6&&(e=o.x+a/c*h,t=o.z+l/c*h,r=!0)}else{let a=o.bx-o.ax,l=o.bz-o.az,c=a*a+l*l||1,h=Math.max(0,Math.min(1,((e-o.ax)*a+(t-o.az)*l)/c)),u=o.ax+a*h,d=o.az+l*h,m=e-u,g=t-d,x=Math.hypot(m,g);if(x<n){let f=x>1e-6?m/x:-l/Math.sqrt(c),p=x>1e-6?g/x:a/Math.sqrt(c);e=u+f*n,t=d+p*n,r=!0}}if(!r)break}return{x:e,z:t}}raycast(e,t,n,s,r=.25){let o=1,a=Math.min(e,n)-r,l=Math.max(e,n)+r,c=Math.min(t,s)-r,h=Math.max(t,s)+r,u=new Set;return this._cells(a,c,l,h,d=>{for(let m of this.grid.get(d)??[]){if(u.has(m)||this.disabled.has(m.tag)||m.kind!=="seg")continue;u.add(m);let g=w1(e,t,n,s,m.ax,m.az,m.bx,m.bz);g!==null&&g<o&&(o=g)}}),o}};function w1(i,e,t,n,s,r,o,a){let l=t-i,c=n-e,h=o-s,u=a-r,d=l*u-c*h;if(Math.abs(d)<1e-9)return null;let m=((s-i)*u-(r-e)*h)/d,g=((s-i)*c-(r-e)*l)/d;return m>=0&&m<=1&&g>=0&&g<=1?m:null}var li=1.7,ar=1.7,cm=4.2,E1={hub:{shape:"dome",r:11,wall:3.4,top:8.6},greenhouse:{shape:"dome",r:10.5,wall:2.2,top:8.4,glass:!0},power:{shape:"hall",hd:7,hw:8.5,h:5.2},life:{shape:"hall",hd:7,hw:9.5,h:5.2},garage:{shape:"hall",hd:7.5,hw:8.5,h:6.4,wideDoor:!0},lab:{shape:"dome",r:7.5,wall:3.2,top:6.8},greenhouse2:{shape:"dome",r:8.5,wall:2.2,top:7,glass:!0},observatory:{shape:"dome",r:6.5,wall:3,top:6.2},playroom:{shape:"dome",r:7.5,wall:3,top:6.4}},T1=[{id:"hub",type:"hub",x:0,z:0,airlocks:[3*Math.PI/4]},{id:"greenhouse",type:"greenhouse",angle:-Math.PI/2,dist:29,backAirlock:!0},{id:"power",type:"power",angle:0,dist:25,backAirlock:!0},{id:"life",type:"life",angle:Math.PI,dist:25,backAirlock:!0},{id:"garage",type:"garage",angle:Math.PI/2,dist:25.5,backAirlock:!0},{id:"lab",type:"lab",angle:-Math.PI/4,dist:26,backAirlock:!0}],Ht={solarFarm:{x0:39,x1:67,z0:-17,z1:17,cols:5,rows:6},solarFarm2:{x0:39,x1:67,z0:-33,z1:-24,cols:5,rows:2},iceDrill:{x:-50,z:10},comms:{x:20,z:-46},landingPad:{x:-46,z:46,r:10},weather:{x:-15,z:-15},reactor:{x:60,z:46},fuel:{x:-30,z:27},printer:{x:-52,z:-16}},Ia=[{id:"solar2",kind:"outdoor",cost:{metal:6,ice:0,science:0},effect:{solar:10}},{id:"reactor",kind:"outdoor",cost:{metal:14,ice:0,science:20},effect:{reactor:1}},{id:"greenhouse2",kind:"module",x:-32,z:-36,cost:{metal:10,ice:6,science:10},effect:{farm:1}},{id:"observatory",kind:"module",x:42,z:-46,cost:{metal:8,ice:0,science:25},effect:{science:1}},{id:"playroom",kind:"module",x:31,z:31,cost:{metal:6,ice:2,science:5},effect:{happy:1}},{id:"fuel",kind:"outdoor",cost:{metal:10,ice:8,science:15},effect:{fuel:1}},{id:"printer",kind:"outdoor",cost:{metal:5,ice:0,science:10},effect:{repair:1}},{id:"drone",kind:"gadget",cost:{metal:4,ice:0,science:8},effect:{drone:1}},{id:"batteries",kind:"upgrade",cost:{metal:6,ice:0,science:5},effect:{battery:1}}];function um(i=[]){let e=[];for(let t of T1)e.push(hm(t));for(let t of Ia)if(t.kind==="module"&&i.includes(t.id)){let n=Math.atan2(t.z,t.x);e.push(hm({id:t.id,type:t.id,x:t.x,z:t.z,facing:n+Math.PI,frontAirlock:!0}))}return e}function hm(i){let e=E1[i.type],t=i.x??Math.cos(i.angle)*i.dist,n=i.z??Math.sin(i.angle)*i.dist,s=i.facing??(i.angle!==void 0?i.angle+Math.PI:0);return{...i,...e,x:t,z:n,facing:s}}function ls(i,e,t){let n=Math.cos(i.facing),s=Math.sin(i.facing);return[i.x+e*n-t*s,i.z+e*s+t*n]}function A1(i,e,t){let n=e-i.x,s=t-i.z,r=Math.cos(i.facing),o=Math.sin(i.facing);return[n*r+s*o,-n*o+s*r]}function no(i){let e=i.find(t=>t.id==="hub");return i.filter(t=>t.angle!==void 0).map(t=>{let n=t.angle,s=Math.cos(n),r=Math.sin(n),o=t.shape==="dome"?t.r:t.hd,a=[e.x+s*(e.r-.3),e.z+r*(e.r-.3)],l=[t.x-s*(o-.3),t.z-r*(o-.3)];return{id:`tunnel-${t.id}`,to:t.id,angle:n,start:a,end:l,length:Math.hypot(l[0]-a[0],l[1]-a[1])}})}function eh(i,e){let t=[];if(i.id==="hub"){for(let n of e)n.angle!==void 0&&t.push({angle:n.angle,kind:"tunnel",to:n.id});for(let n of i.airlocks??[])t.push({angle:n,kind:"airlock"});return t}return i.angle!==void 0&&t.push({local:0,kind:"tunnel",to:"hub"}),i.backAirlock&&t.push({local:Math.PI,kind:"airlock",wide:!!i.wideDoor}),i.frontAirlock&&t.push({local:0,kind:"airlock"}),t.map(n=>n.local===void 0?n:{...n,angle:i.facing+n.local})}function th(i){let e=[];for(let t of i)for(let n of eh(t,i)){if(n.kind!=="airlock")continue;let s=t.shape==="dome"?t.r:Math.abs(Math.cos(n.angle-t.facing))>.5?t.hd:t.hw,r=Math.cos(n.angle),o=Math.sin(n.angle),a=n.wide?3.6:ar+.2;e.push({id:`airlock-${t.id}-${e.length}`,module:t.id,angle:n.angle,half:a,wide:!!n.wide,inner:[t.x+r*(s-.2),t.z+o*(s-.2)],outer:[t.x+r*(s+cm),t.z+o*(s+cm)]})}return e}function dm(i){let e=[],t=(n,s,r,o,a=null)=>e.push({ax:n,az:s,bx:r,bz:o,tag:a});for(let n of i){let s=eh(n,i);if(n.shape==="dome"){let r=Math.max(40,Math.round(n.r*6));for(let o=0;o<r;o++){let a=o/r*Je,l=(o+1)/r*Je,c=(a+l)/2;s.some(u=>{let d=Math.asin(Math.min(.99,((u.wide?3.6:ar)+.15)/n.r));return Math.abs(os(c,u.angle))<d})||t(n.x+Math.cos(a)*n.r,n.z+Math.sin(a)*n.r,n.x+Math.cos(l)*n.r,n.z+Math.sin(l)*n.r)}}else{let{hd:r,hw:o}=n,a=s.some(u=>u.local===0),l=s.find(u=>u.local===Math.PI),c=u=>u?.wide?3.6:ar+.15,h=(u,d,m,g)=>t(...ls(n,u,d),...ls(n,m,g));h(-r,-o,r,-o),h(-r,o,r,o),a?(h(r,-o,r,-c()),h(r,c(),r,o)):h(r,-o,r,o),l?(h(-r,-o,-r,-c(l)),h(-r,c(l),-r,o)):h(-r,-o,-r,o)}}for(let n of no(i)){let s=-Math.sin(n.angle)*li,r=Math.cos(n.angle)*li;t(n.start[0]+s,n.start[1]+r,n.end[0]+s,n.end[1]+r),t(n.start[0]-s,n.start[1]-r,n.end[0]-s,n.end[1]-r)}for(let n of th(i)){let s=-Math.sin(n.angle)*n.half,r=Math.cos(n.angle)*n.half;t(n.inner[0]+s,n.inner[1]+r,n.outer[0]+s,n.outer[1]+r),t(n.inner[0]-s,n.inner[1]-r,n.outer[0]-s,n.outer[1]-r),t(n.outer[0]+s,n.outer[1]+r,n.outer[0]-s,n.outer[1]-r,n.id)}return e}function nh(i,e,t){for(let n of th(i)){let s=n.outer[0]-n.inner[0],r=n.outer[1]-n.inner[1],o=Math.hypot(s,r),a=((e-n.inner[0])*s+(t-n.inner[1])*r)/(o*o),l=Math.abs((e-n.inner[0])*r-(t-n.inner[1])*s)/o;if(a>=-.05&&a<=1&&l<n.half)return{kind:"airlock",id:n.id,module:n.module,t:a}}for(let n of i)if(n.shape==="dome"){if(Math.hypot(e-n.x,t-n.z)<n.r)return{kind:"module",id:n.id,module:n.id}}else{let[s,r]=A1(n,e,t);if(Math.abs(s)<n.hd&&Math.abs(r)<n.hw)return{kind:"module",id:n.id,module:n.id}}for(let n of no(i)){let s=n.end[0]-n.start[0],r=n.end[1]-n.start[1],o=((e-n.start[0])*s+(t-n.start[1])*r)/(n.length*n.length),a=Math.abs((e-n.start[0])*r-(t-n.start[1])*s)/n.length;if(o>=0&&o<=1&&a<li)return{kind:"tunnel",id:n.id,module:o<.5?"hub":n.to}}return null}function fm(i,e=[]){let t=i.map(s=>({x:s.x,z:s.z,r:(s.shape==="dome"?s.r:Math.hypot(s.hd,s.hw))+6})),n=Ht.solarFarm;t.push({x:(n.x0+n.x1)/2,z:0,r:26});for(let s of["iceDrill","comms","landingPad","weather","reactor","fuel","printer"])t.push({...Ht[s],r:12});return e.includes("solar2")&&t.push({x:53,z:-28,r:16}),t}var io=["power","water","oxygen","food"];function pm(){return{tanks:{power:80,water:75,oxygen:85,food:70},stuff:{metal:4,ice:2,science:0,samples:0},dust:.15,crops:.35,crew:4,emergency:!1,built:[],breakers:!0,stats:{harvests:0,fixes:0,sols:0}}}function R1(i,e){let t=y=>i.built.includes(y),n=Math.max(0,Math.sin(e.sunElevation)),s=30+(t("solar2")?10:0),r=e.storm??0,o=i.breakers&&i.tanks.power>.5,a=e.problems??{},l=s*1.25*n*(1-i.dust*.85)*(1-r*.8),c=t("reactor")?4.5:0,h=e.night?3.2+(a.coldSnap?2.5:0):1.2,u=2.4+(t("greenhouse2")?.8:0)+(t("observatory")?.4:0),d=o?2.8:0,m=o&&!a.drillJam?1.6:0,g=o&&!a.filterClog?Math.min(m*1.4,2.6):0,x=o&&i.tanks.water>2?2.3:0,f=1+(t("greenhouse2")?.7:0),p=o&&i.tanks.water>2&&!a.mold;return{power:l+c-h-u-d,water:g-.55*i.crew*.25-(x?.5:0)-(p?.35*f:0),oxygen:x-.62*i.crew*.25-(a.leak?3.2:0)*(i.emergency?.4:1),food:-.42*i.crew*.25+(p?.25*f*i.crops:0),crops:p?.018*f:-.004,dust:r>.2?.02*r:.0015,solar:l,reactor:c}}var C1=260;function mm(i,e,t){let n=R1(i,e),s=i.built.includes("batteries")?1.6:1,r={power:100/(C1*s),water:2.2,oxygen:2.4,food:1.8};for(let a of io)i.tanks[a]=ht(i.tanks[a]+n[a]*r[a]*t,0,100);return i.crops=ht(i.crops+n.crops*t,0,1),i.dust=ht(i.dust+n.dust*t,0,1),io.some(a=>i.tanks[a]<=.5)?i.emergency=!0:i.emergency&&io.every(a=>i.tanks[a]>15)&&(i.emergency=!1),n}function ih(i,e){return["metal","ice","science"].every(t=>(i.stuff[t]??0)>=(e[t]??0))}function gm(i,e){for(let t of["metal","ice","science"])i.stuff[t]-=e[t]??0}function xm(i){if(i.crops<.8)return 0;let e=Math.round(18+22*i.crops);return i.tanks.food=ht(i.tanks.food+e,0,100),i.crops=.25,i.stats.harvests++,e}var zn={dustStorm:{weight:i=>i.dustSeason?2.2:.7,duration:140,warn:18,auto:!0,fix:{where:"solarFarm",how:"scrub",after:!0}},leak:{weight:()=>1.2,warn:6,fix:{where:"module",how:"hold"},problem:"leak"},mold:{weight:i=>i.built.includes("greenhouse")?1:0,warn:4,fix:{where:"greenhouse",how:"balance"},problem:"mold"},solarFlare:{weight:i=>i.realFlare?2.5:.8,duration:60,warn:15,auto:!0,fix:{where:"hub",how:"shelter"}},filterClog:{weight:()=>1,warn:4,fix:{where:"life",how:"tap"},problem:"filterClog"},drillJam:{weight:()=>1,warn:4,fix:{where:"iceDrill",how:"timing"},problem:"drillJam"},powerSurge:{weight:()=>.9,warn:3,fix:{where:"power",how:"sequence"},problem:"surge"},comms:{weight:()=>.8,warn:4,fix:{where:"comms",how:"align"},problem:"comms"},coldSnap:{weight:i=>i.night?1.4:.1,duration:90,warn:8,auto:!0,problem:"coldSnap"},roverStuck:{weight:i=>i.site==="home"?.7:0,warn:5,fix:{where:"rover",how:"hold"},problem:"rover"},supplyDrop:{weight:()=>.9,warn:12,good:!0,fix:{where:"drop",how:"fetch"}},dustDevilClean:{weight:i=>i.dust>.3?1.2:.2,warn:0,good:!0,auto:!0,duration:25},meteorite:{weight:()=>.6,warn:0,good:!0,fix:{where:"meteorite",how:"hold"}}};function vm(i=1){return{seed:i,clock:0,cooldown:75,skill:1,active:[],history:[],count:0}}var P1=95;function ym(i,e,t){let n=zi(i.seed+i.count*7919+Math.floor(i.clock));i.clock+=e,i.cooldown-=e;for(let a of i.active){a.age+=e,a.phase==="warning"&&a.age>=zn[a.id].warn&&(a.phase="active",a.age=0);let l=zn[a.id];a.phase==="active"&&l.auto&&l.duration&&a.age>=l.duration&&(a.phase=l.fix?.after?"cleanup":"done",a.age=0)}let s=i.active.filter(a=>a.phase==="done");i.active=i.active.filter(a=>a.phase!=="done");let r=i.active.filter(a=>!zn[a.id].good).length<(i.skill>1.25?2:1),o=null;if(i.cooldown<=0&&r&&!t.paused){let a=i.history.slice(-3),l=Hp(n,Object.keys(zn),c=>{let h=zn[c];return i.active.some(u=>u.id===c)?0:a.includes(c)?h.weight(t)*.15:c==="roverStuck"&&t.site!=="home"||h.fix?.where&&t.available&&!t.available(h.fix.where)?0:h.weight(t)*(h.good?1:ht(i.skill,.6,1.6))});l?(o=$u(i,l,n,t),i.cooldown=(P1+n()*60)/ht(i.skill,.6,1.6)):i.cooldown=20}return{started:o,finished:s}}function $u(i,e,t=Math.random,n={}){let s=zn[e],r={id:e,uid:++i.count,phase:s.warn>0?"warning":"active",age:0,seed:Math.floor(t()*1e9)};return e==="leak"&&(r.module=I1(t,n.leakModules??["hub"])),e==="solarFlare"&&n.realFlare&&(r.real=n.realFlare),i.active.push(r),i.history.push(e),i.history.length>20&&i.history.shift(),r}var I1=(i,e)=>e[Math.floor(i()*e.length)];function Yu(i,e,t){let n=i.active.find(o=>o.uid===e);if(!n)return null;n.phase="done";let s=t<45,r=t>120;return i.skill=ht(i.skill+(s?.08:r?-.12:.02),.6,1.6),i.active=i.active.filter(o=>o.uid!==e),n}function Zu(i){let e={};for(let t of i.active){if(t.phase!=="active")continue;let n=zn[t.id];n.problem&&(e[n.problem]=!0)}return e}var _m=i=>{let e=i.active.find(t=>t.id==="dustStorm");return e?e.phase==="warning"?Math.min(.3,e.age/zn.dustStorm.warn*.3):e.phase==="active"?Math.min(1,.3+e.age/20):0:0};var Da=(i,e,t=.75)=>{let n=Math.floor(i/e),s=i/e-n;return(n+Ut(t*.5,1-t*.5,s))*e},_n={home:{name:{en:"Home Base \xB7 Arcadia Planitia",bn:"\u09B9\u09CB\u09AE \u09AC\u09C7\u09B8 \xB7 \u0986\u09B0\u09CD\u0995\u09BE\u09A1\u09BF\u09AF\u09BC\u09BE \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u09A8\u09BF\u09B6\u09BF\u09AF\u09BC\u09BE"},lat:47.2,lon:184,gravity:3.71,sky:"mars",size:330,palette:["#6f4337","#b67b5c","#8a6a5f"],fact:{en:"NASA maps show water ice buried just under the ground here. That makes it a top pick for the first human base.",bn:"\u09A8\u09BE\u09B8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0 \u09A6\u09C7\u0996\u09BE\u09AF\u09BC, \u098F\u0996\u09BE\u09A8\u09C7 \u09AE\u09BE\u099F\u09BF\u09B0 \u09A0\u09BF\u0995 \u09A8\u09BF\u099A\u09C7 \u09AC\u09B0\u09AB \u0986\u099B\u09C7\u0964 \u09A4\u09BE\u0987 \u09AA\u09CD\u09B0\u09A5\u09AE \u09AE\u09BE\u09A8\u09C1\u09B7\u09C7\u09B0 \u0998\u09BE\u0981\u099F\u09BF\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u099F\u09BE \u09B8\u09C7\u09B0\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0997\u09C1\u09B2\u09CB\u09B0 \u098F\u0995\u099F\u09BE\u0964"},source:"https://science.nasa.gov/resource/swim-map-shows-subsurface-water-ice-on-mars/",spawn:{x:-13,z:15},height(i,e){let t=Math.hypot(i,e),n=Ut(80,125,t),s=rn(i/70,e/70,11)*4+rn(i/20,e/20,12)*.7,r=Gu(i/90,e/90,13)*16*Ut(120,165,t);return at(rn(i/30,e/30,14)*.25,s+r,n)}},jezero:{name:{en:"Jezero Crater",bn:"\u099C\u09C7\u099C\u09C7\u09B0\u09CB \u0996\u09BE\u09A6"},lat:18.4,lon:77.5,gravity:3.71,sky:"mars",size:300,palette:["#6a4a40","#b98b6c","#8f7468"],difficulty:1,fact:{en:"Billions of years ago a river flowed into a lake here and built a delta. Perseverance left 10 sample tubes on the ground at a spot called Three Forks.",bn:"\u09B6\u09A4 \u0995\u09CB\u099F\u09BF \u09AC\u099B\u09B0 \u0986\u0997\u09C7 \u098F\u0996\u09BE\u09A8\u09C7 \u098F\u0995\u099F\u09BE \u09A8\u09A6\u09C0 \u09B9\u09CD\u09B0\u09A6\u09C7 \u09AA\u09A1\u09BC\u09C7 \u09AC\u09A6\u09CD\u09AC\u09C0\u09AA \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09C7\u099B\u09BF\u09B2\u0964 \u09AA\u09BE\u09B0\u09B8\u09BF\u09AD\u09BF\u09AF\u09BC\u09BE\u09B0\u09C7\u09A8\u09CD\u09B8 \u09A5\u09CD\u09B0\u09BF \u09AB\u09B0\u09CD\u0995\u09B8 \u09A8\u09BE\u09AE\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u09AF\u09BC \u09AE\u09BE\u099F\u09BF\u09A4\u09C7 \u09E7\u09E6\u099F\u09BE \u09A8\u09AE\u09C1\u09A8\u09BE\u09B0 \u099F\u09BF\u0989\u09AC \u09B0\u09C7\u0996\u09C7 \u0997\u09C7\u099B\u09C7\u0964"},source:"https://science.nasa.gov/mission/mars-2020-perseverance/",spawn:{x:0,z:40},height(i,e){let t=Ut(10,-40,e)*Ut(110,40,Math.abs(i+e*.3)),n=Math.exp(-((i+.25*e+8*Math.sin(e/18))**2)/40)*Ut(0,-30,e),s=Da(t*14+rn(i/25,e/25,21)*2,3.2)-n*5,r=Ut(120,150,Math.hypot(i,e-60))*30;return s+rn(i/12,e/12,22)*.6+r},landmarks:[{type:"perseverance",x:18,z:4,rot:-.6},{type:"tubes",x:-14,z:18},{type:"ingenuity",x:30,z:-12}],pool:["tubes","samples","visit:perseverance","scan:delta"]},gale:{name:{en:"Gale Crater \xB7 Mount Sharp",bn:"\u0997\u09C7\u09B2 \u0996\u09BE\u09A6 \xB7 \u09AE\u09BE\u0989\u09A8\u09CD\u099F \u09B6\u09BE\u09B0\u09CD\u09AA"},lat:-5.4,lon:137.8,gravity:3.71,sky:"mars",size:300,palette:["#5b3c34","#c08a66","#9a7a6d"],difficulty:2,fact:{en:"Mount Sharp is a mountain made of stacked rock layers, like pages in a history book. Curiosity has been climbing it since 2014.",bn:"\u09AE\u09BE\u0989\u09A8\u09CD\u099F \u09B6\u09BE\u09B0\u09CD\u09AA \u09B8\u09CD\u09A4\u09B0\u09C7 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AA\u09BE\u09A5\u09B0\u09C7\u09B0 \u09AA\u09BE\u09B9\u09BE\u09A1\u09BC, \u09AF\u09C7\u09A8 \u0987\u09A4\u09BF\u09B9\u09BE\u09B8 \u09AC\u0987\u09AF\u09BC\u09C7\u09B0 \u09AA\u09BE\u09A4\u09BE\u0964 \u0995\u09BF\u0989\u09B0\u09BF\u0993\u09B8\u09BF\u099F\u09BF \u09E8\u09E6\u09E7\u09EA \u09B8\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u098F\u09A4\u09C7 \u0989\u09A0\u099B\u09C7\u0964"},source:"https://science.nasa.gov/mission/msl-curiosity/",spawn:{x:-40,z:40},height(i,e){let t=Math.hypot(i-70,e+70),n=Ut(160,20,t)*46,s=Da(n+rn(i/30,e/30,31)*2.5,2.6,.65),r=Math.exp(-((t-95)**2)/300)*(1.4+Math.sin(i*.32+e*.12)*1.1);return s+r+rn(i/10,e/10,32)*.5},landmarks:[{type:"curiosity",x:10,z:-2,rot:.8}],pool:["samples","scan:layers","visit:curiosity","summit"]},olympus:{name:{en:"Olympus Mons",bn:"\u0985\u09B2\u09BF\u09AE\u09CD\u09AA\u09BE\u09B8 \u09AE\u09A8\u09B8"},lat:18.65,lon:226.2,gravity:3.71,sky:"thin",size:320,palette:["#5a3a35","#a3735f","#7d6058"],difficulty:2,fact:{en:"The tallest volcano in the solar system: about 22 km high, but 600 km wide, so its slopes are gentle. Up here the sky is darker because the air is so thin.",bn:"\u09B8\u09CC\u09B0\u099C\u0997\u09A4\u09C7\u09B0 \u09B8\u09AC\u099A\u09C7\u09AF\u09BC\u09C7 \u0989\u0981\u099A\u09C1 \u0986\u0997\u09CD\u09A8\u09C7\u09AF\u09BC\u0997\u09BF\u09B0\u09BF: \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09E8\u09E8 \u0995\u09BF\u09AE\u09BF \u0989\u0981\u099A\u09C1, \u0995\u09BF\u09A8\u09CD\u09A4\u09C1 \u09EC\u09E6\u09E6 \u0995\u09BF\u09AE\u09BF \u099A\u0993\u09A1\u09BC\u09BE, \u09A4\u09BE\u0987 \u09A2\u09BE\u09B2 \u0996\u09C1\u09AC \u0995\u09AE\u0964 \u098F\u0996\u09BE\u09A8\u09C7 \u09AC\u09BE\u09A4\u09BE\u09B8 \u098F\u09A4 \u09AA\u09BE\u09A4\u09B2\u09BE \u09AF\u09C7 \u0986\u0995\u09BE\u09B6 \u09AC\u09C7\u09B6\u09BF \u0997\u09BE\u09A2\u09BC\u0964"},source:"https://science.nasa.gov/mars/facts/",spawn:{x:80,z:0},height(i,e){let t=-i*.08,n=Math.hypot(i+95,e+10),s=-Ut(70,40,n)*28,r=Da(s,5,.5)*Ut(30,45,n)+s*Ut(45,30,n);return t+r+rn(i/20,e/20,41)*1.2+Gu(i/40,e/40,42)*2},pool:["summit","samples","scan:caldera"]},valles:{name:{en:"Valles Marineris",bn:"\u09AD\u09CD\u09AF\u09BE\u09B2\u09C7\u09B8 \u09AE\u09C7\u09B0\u09BF\u09A8\u09BE\u09B0\u09BF\u09B8"},lat:-13.9,lon:300.8,gravity:3.71,sky:"mars",size:320,palette:["#5d3d38","#b37d61","#8b675c"],difficulty:3,fact:{en:"A giant canyon about 4,000 km long and up to 7 km deep. Its walls show many layers of old rock, and huge landslides have tumbled down them.",bn:"\u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09EA,\u09E6\u09E6\u09E6 \u0995\u09BF\u09AE\u09BF \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09B0 \u09ED \u0995\u09BF\u09AE\u09BF \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0997\u09AD\u09C0\u09B0 \u09AC\u09BF\u09B6\u09BE\u09B2 \u0997\u09BF\u09B0\u09BF\u0996\u09BE\u09A4\u0964 \u098F\u09B0 \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A5\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u09B8\u09CD\u09A4\u09B0, \u0986\u09B0 \u09AC\u09BF\u09B6\u09BE\u09B2 \u09AD\u09C2\u09AE\u09BF\u09A7\u09B8 \u09A8\u09C7\u09AE\u09C7\u099B\u09C7\u0964"},source:"https://science.nasa.gov/mars/facts/",spawn:{x:-60,z:0},height(i,e){let t=Ut(28,70,Math.abs(e+Math.sin(i/40)*10)),n=Da(t*62+rn(i/25,e/25,51)*4,7,.55),s=Math.exp(-((i-30)**2/500+(e-30)**2/200))*9;return n+s+rn(i/9,e/9,52)*.5},hazards:["rockfall"],pool:["samples","scan:layers","meteorite"]},arsia:{name:{en:"Arsia Mons \xB7 cave skylight",bn:"\u0986\u09B0\u09CD\u09B8\u09BF\u09AF\u09BC\u09BE \u09AE\u09A8\u09B8 \xB7 \u0997\u09C1\u09B9\u09BE\u09B0 \u09AE\u09C1\u0996"},lat:-9.1,lon:239.5,gravity:3.71,sky:"thin",size:300,palette:["#4e3532","#8f6555","#5f4a45"],difficulty:3,fact:{en:"Orbiters have spotted deep round pits on the sides of volcanoes like Arsia Mons. They may be skylights into lava tube caves, which could one day shelter explorers.",bn:"\u0985\u09B0\u09AC\u09BF\u099F\u09BE\u09B0 \u0986\u09B0\u09CD\u09B8\u09BF\u09AF\u09BC\u09BE \u09AE\u09A8\u09B8\u09C7\u09B0 \u09AE\u09A4\u09CB \u0986\u0997\u09CD\u09A8\u09C7\u09AF\u09BC\u0997\u09BF\u09B0\u09BF\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u0997\u09AD\u09C0\u09B0 \u0997\u09CB\u09B2 \u0997\u09B0\u09CD\u09A4 \u09A6\u09C7\u0996\u09C7\u099B\u09C7\u0964 \u098F\u0997\u09C1\u09B2\u09CB \u09B2\u09BE\u09AD\u09BE-\u09B8\u09C1\u09A1\u09BC\u0999\u09CD\u0997 \u0997\u09C1\u09B9\u09BE\u09B0 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09AF\u09BE \u098F\u0995\u09A6\u09BF\u09A8 \u0985\u09AD\u09BF\u09AF\u09BE\u09A4\u09CD\u09B0\u09C0\u09A6\u09C7\u09B0 \u0986\u09B6\u09CD\u09B0\u09AF\u09BC \u09A6\u09BF\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964"},source:"https://science.nasa.gov/mission/mars-odyssey/",spawn:{x:-50,z:30},cave:{x:35,z:-10,r:9,depth:16,length:46,angle:.15},height(i,e){let t=Math.sin(i/28+rn(i/60,e/60,61)*3)*1.2,n=-Math.exp(-((e-20-12*Math.sin(i/35))**2)/30)*3,s=Math.hypot(i-35,e+10),r=-Ut(10.5,8.5,s)*16,o=Math.max(0,1-Math.hypot(i-29,e+3)/11)*Ut(8.5,10.5,s+3)*9;return t+n+Math.min(0,r+o)+rn(i/14,e/14,62)*.8},pool:["cave","samples","scan:lava"]},southpole:{name:{en:"South Pole \xB7 ice and geysers",bn:"\u09A6\u0995\u09CD\u09B7\u09BF\u09A3 \u09AE\u09C7\u09B0\u09C1 \xB7 \u09AC\u09B0\u09AB \u0986\u09B0 \u0997\u09BF\u099C\u09BE\u09B0"},lat:-85.5,lon:75,gravity:3.71,sky:"polar",size:300,palette:["#9c8a88","#f1e6e1","#b9a6a2"],ice:!0,difficulty:3,fact:{en:"In spring, sunlight warms the ground under the frozen carbon dioxide. Gas bursts out in jets and carves dark shapes that look like giant spiders.",bn:"\u09AC\u09B8\u09A8\u09CD\u09A4\u09C7 \u09B8\u09C2\u09B0\u09CD\u09AF\u09C7\u09B0 \u0986\u09B2\u09CB \u099C\u09AE\u09BE\u099F \u0995\u09BE\u09B0\u09CD\u09AC\u09A8 \u09A1\u09BE\u0987-\u0985\u0995\u09CD\u09B8\u09BE\u0987\u09A1\u09C7\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09AE\u09BE\u099F\u09BF \u0997\u09B0\u09AE \u0995\u09B0\u09C7\u0964 \u0997\u09CD\u09AF\u09BE\u09B8 \u09AB\u09CB\u09AF\u09BC\u09BE\u09B0\u09BE\u09B0 \u09AE\u09A4\u09CB \u09AC\u09C7\u09B0\u09BF\u09AF\u09BC\u09C7 \u098F\u09B8\u09C7 \u09AC\u09BF\u09B6\u09BE\u09B2 \u09AE\u09BE\u0995\u09A1\u09BC\u09B8\u09BE\u09B0 \u09AE\u09A4\u09CB \u0995\u09BE\u09B2\u09CB \u09A6\u09BE\u0997 \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09C7\u0964"},source:"https://science.nasa.gov/mission/mars-reconnaissance-orbiter/",spawn:{x:0,z:50},height(i,e){return Da(rn(i/80,e/80,71)*14+i*.04,3.4,.8)+Ei(i/6,e/6,72)*.3},hazards:["geysers"],pool:["ice","samples","scan:spiders"]},meridiani:{name:{en:"Meridiani Planum",bn:"\u09AE\u09C7\u09B0\u09BF\u09A1\u09BF\u09AF\u09BC\u09BE\u09A8\u09BF \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u09A8\u09BE\u09AE"},lat:-1.95,lon:354.5,gravity:3.71,sky:"mars",size:300,palette:["#6e4638","#bb8460","#94705f"],difficulty:1,fact:{en:'Opportunity found tiny round stones here nicknamed "blueberries", made of a mineral that forms in water. It also found the first meteorite ever spotted on another planet.',bn:'\u0985\u09AA\u09B0\u099A\u09C1\u09A8\u09BF\u099F\u09BF \u098F\u0996\u09BE\u09A8\u09C7 "\u09AC\u09CD\u09B2\u09C1\u09AC\u09C7\u09B0\u09BF" \u09A8\u09BE\u09AE\u09C7\u09B0 \u099B\u09CB\u099F \u0997\u09CB\u09B2 \u09AA\u09BE\u09A5\u09B0 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09BF\u09B2, \u09AF\u09BE \u09AA\u09BE\u09A8\u09BF\u09A4\u09C7 \u09A4\u09C8\u09B0\u09BF \u09B9\u0993\u09AF\u09BC\u09BE \u0996\u09A8\u09BF\u099C \u09A6\u09BF\u09AF\u09BC\u09C7 \u0997\u09A1\u09BC\u09BE\u0964 \u0985\u09A8\u09CD\u09AF \u0997\u09CD\u09B0\u09B9\u09C7 \u09AA\u09CD\u09B0\u09A5\u09AE \u0989\u09B2\u09CD\u0995\u09BE\u09AA\u09BF\u09A3\u09CD\u09A1\u0993 \u098F\u099F\u09BE\u0987 \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09BF\u09B2\u0964'},source:"https://science.nasa.gov/mission/mer-opportunity/",spawn:{x:0,z:0},height(i,e){let t=Math.hypot(i,e),n=-Ut(11,3,t)*2.6+Math.exp(-((t-11)**2)/4)*.8,s=Math.hypot(i-90,e+80),r=-Ut(48,10,s)*14+Math.exp(-((s-48)**2)/30)*2.5;return n+r+rn(i/40,e/40,81)*.8},landmarks:[{type:"opportunity",x:70,z:-45,rot:2.2},{type:"heatshieldrock",x:-35,z:-40}],pool:["blueberries","meteorite","visit:opportunity"]},utopia:{name:{en:"Utopia Planitia",bn:"\u0987\u0989\u099F\u09CB\u09AA\u09BF\u09AF\u09BC\u09BE \u09AA\u09CD\u09B2\u09CD\u09AF\u09BE\u09A8\u09BF\u09B6\u09BF\u09AF\u09BC\u09BE"},lat:25.1,lon:109.9,gravity:3.71,sky:"mars",size:300,palette:["#6a4339","#b07f63","#8c6c62"],difficulty:2,fact:{en:"NASA's Viking 2 landed on this huge plain in 1976 and photographed frost on the ground. China's Zhurong rover explored here in 2021. Scalloped hollows hint at ice below.",bn:"\u09A8\u09BE\u09B8\u09BE\u09B0 \u09AD\u09BE\u0987\u0995\u09BF\u0982 \u09E8 \u09E7\u09EF\u09ED\u09EC \u09B8\u09BE\u09B2\u09C7 \u098F\u0987 \u09AC\u09BF\u09B6\u09BE\u09B2 \u09B8\u09AE\u09AD\u09C2\u09AE\u09BF\u09A4\u09C7 \u09A8\u09C7\u09AE\u09C7 \u09AE\u09BE\u099F\u09BF\u09A4\u09C7 \u09A4\u09C1\u09B7\u09BE\u09B0\u09C7\u09B0 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u09C7\u099B\u09BF\u09B2\u0964 \u099A\u09C0\u09A8\u09C7\u09B0 \u099D\u09C1\u09B0\u0982 \u09B0\u09CB\u09AD\u09BE\u09B0 \u09E8\u09E6\u09E8\u09E7 \u09B8\u09BE\u09B2\u09C7 \u098F\u0996\u09BE\u09A8\u09C7 \u0998\u09C1\u09B0\u09C7\u099B\u09C7\u0964 \u0996\u09BE\u0981\u099C\u0995\u09BE\u099F\u09BE \u0997\u09B0\u09CD\u09A4\u0997\u09C1\u09B2\u09CB \u09A8\u09BF\u099A\u09C7 \u09AC\u09B0\u09AB\u09C7\u09B0 \u0987\u0999\u09CD\u0997\u09BF\u09A4 \u09A6\u09C7\u09AF\u09BC\u0964"},source:"https://science.nasa.gov/mission/viking-2/",spawn:{x:-30,z:30},height(i,e){let t=rn(i/50,e/50,91)*2;for(let n=0;n<7;n++){let s=Math.sin(n*2.4)*80,r=Math.cos(n*1.7)*70,o=Math.hypot((i-s)*1.3,e-r);t-=Ut(16,3,o)*(2.5+(e<r?1.5:0))}return t},landmarks:[{type:"zhurong",x:25,z:-10,rot:1.2},{type:"viking",x:-60,z:-55,rot:.4}],pool:["ice","visit:zhurong","visit:viking","samples"]},phobos:{name:{en:"Phobos, the moon of Mars",bn:"\u09AB\u09CB\u09AC\u09CB\u09B8, \u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u099A\u09BE\u0981\u09A6"},lat:0,lon:0,gravity:.6,sky:"space",size:260,palette:["#3d3634","#77706b","#5a524f"],difficulty:2,moon:!0,fact:{en:"Phobos is only about 22 km wide and races around Mars three times a day. Its gravity is so weak that a jump here would last more than 20 minutes! (We made it shorter for the game.)",bn:"\u09AB\u09CB\u09AC\u09CB\u09B8 \u09AE\u09BE\u09A4\u09CD\u09B0 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09E8\u09E8 \u0995\u09BF\u09AE\u09BF \u099A\u0993\u09A1\u09BC\u09BE \u0986\u09B0 \u09A6\u09BF\u09A8\u09C7 \u09A4\u09BF\u09A8\u09AC\u09BE\u09B0 \u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0998\u09CB\u09B0\u09C7\u0964 \u098F\u09B0 \u09AE\u09BE\u09A7\u09CD\u09AF\u09BE\u0995\u09B0\u09CD\u09B7\u09A3 \u098F\u09A4 \u09A6\u09C1\u09B0\u09CD\u09AC\u09B2 \u09AF\u09C7 \u098F\u0996\u09BE\u09A8\u09C7 \u098F\u0995\u099F\u09BE \u09B2\u09BE\u09AB \u09E8\u09E6 \u09AE\u09BF\u09A8\u09BF\u099F\u09C7\u09B0 \u09AC\u09C7\u09B6\u09BF \u099A\u09B2\u09A4! (\u0996\u09C7\u09B2\u09BE\u09AF\u09BC \u0986\u09AE\u09B0\u09BE \u099B\u09CB\u099F \u0995\u09B0\u09C7\u099B\u09BF\u0964)"},source:"https://science.nasa.gov/mars/moons/phobos/",spawn:{x:0,z:30},height(i,e){let t=-(i*i+e*e)/1040,n=-Math.abs(Math.sin((i*.9+e*.4)/9))*1.4,s=Math.hypot(i+50,e+40),r=-Ut(30,4,s)*9+Math.exp(-((s-30)**2)/25)*2;return t+n+r+rn(i/15,e/15,99)*.8},pool:["beacon","samples","summit"]}},Mm=["home","jezero","meridiani","gale","utopia","olympus","valles","arsia","southpole","phobos"];function bm(i){let e=_n[i];return e.cave?(t,n,s=!1)=>s&&Ju(e.cave,t,n)?-e.cave.depth+Ei(t/4,n/4,7)*.4:e.height(t,n):(t,n)=>e.height(t,n)}function Ju(i,e,t){let n=e-i.x,s=t-i.z,r=n*Math.cos(i.angle)+s*Math.sin(i.angle),o=-n*Math.sin(i.angle)+s*Math.cos(i.angle);return r>-2&&r<i.length&&Math.abs(o)<5.2||Math.hypot(n,s)<i.r-1}var Sm={samples:{count:5,text:{en:"Collect {n} interesting rocks",bn:"{n}\u099F\u09BE \u09AE\u099C\u09BE\u09B0 \u09AA\u09BE\u09A5\u09B0 \u09B8\u0982\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09CB"},reward:{science:4}},blueberries:{count:12,text:{en:'Collect {n} "blueberries"',bn:'{n}\u099F\u09BE "\u09AC\u09CD\u09B2\u09C1\u09AC\u09C7\u09B0\u09BF" \u09B8\u0982\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09CB'},reward:{science:6}},tubes:{count:10,text:{en:"Find the {n} sample tubes at Three Forks",bn:"\u09A5\u09CD\u09B0\u09BF \u09AB\u09B0\u09CD\u0995\u09B8\u09C7\u09B0 {n}\u099F\u09BE \u09A8\u09AE\u09C1\u09A8\u09BE \u099F\u09BF\u0989\u09AC \u0996\u09C1\u0981\u099C\u09C7 \u09AC\u09C7\u09B0 \u0995\u09B0\u09CB"},reward:{science:10}},ice:{count:4,text:{en:"Dig up {n} chunks of ice",bn:"{n}\u099F\u09BE \u09AC\u09B0\u09AB\u09C7\u09B0 \u099F\u09C1\u0995\u09B0\u09CB \u0996\u09C1\u0981\u09A1\u09BC\u09C7 \u09A4\u09CB\u09B2\u09CB"},reward:{ice:4}},meteorite:{count:1,text:{en:"Find the metal meteorite",bn:"\u09A7\u09BE\u09A4\u09AC \u0989\u09B2\u09CD\u0995\u09BE\u09AA\u09BF\u09A3\u09CD\u09A1 \u0996\u09C1\u0981\u099C\u09C7 \u09AC\u09C7\u09B0 \u0995\u09B0\u09CB"},reward:{metal:6}},summit:{count:1,text:{en:"Reach the highest point",bn:"\u09B8\u09AC\u099A\u09C7\u09AF\u09BC\u09C7 \u0989\u0981\u099A\u09C1 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u09AF\u09BC \u09AA\u09CC\u0981\u099B\u09BE\u0993"},reward:{science:5}},cave:{count:1,text:{en:"Explore to the end of the lava tube",bn:"\u09B2\u09BE\u09AD\u09BE-\u09B8\u09C1\u09A1\u09BC\u0999\u09CD\u0997\u09C7\u09B0 \u09B6\u09C7\u09B7 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u09AF\u09BE\u0993"},reward:{science:12,ice:2}},beacon:{count:3,text:{en:"Plant {n} radio beacons",bn:"{n}\u099F\u09BE \u09B0\u09C7\u09A1\u09BF\u0993 \u09AC\u09C0\u0995\u09A8 \u09AC\u09B8\u09BE\u0993"},reward:{science:8}},visit:{count:1,text:{en:"Find {thing} and say hello",bn:"{thing} \u0996\u09C1\u0981\u099C\u09C7 \u09AC\u09C7\u09B0 \u0995\u09B0\u09C7 \u09B9\u09CD\u09AF\u09BE\u09B2\u09CB \u09AC\u09B2\u09CB"},reward:{science:6}},scan:{count:3,text:{en:"Scan {n} spots of {thing}",bn:"{thing}-\u098F\u09B0 {n}\u099F\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u0995\u09CD\u09AF\u09BE\u09A8 \u0995\u09B0\u09CB"},reward:{science:7}}},L1={perseverance:{en:"Perseverance",bn:"\u09AA\u09BE\u09B0\u09B8\u09BF\u09AD\u09BF\u09AF\u09BC\u09BE\u09B0\u09C7\u09A8\u09CD\u09B8"},curiosity:{en:"Curiosity",bn:"\u0995\u09BF\u0989\u09B0\u09BF\u0993\u09B8\u09BF\u099F\u09BF"},opportunity:{en:"Opportunity",bn:"\u0985\u09AA\u09B0\u099A\u09C1\u09A8\u09BF\u099F\u09BF"},zhurong:{en:"Zhurong",bn:"\u099D\u09C1\u09B0\u0982"},viking:{en:"Viking 2",bn:"\u09AD\u09BE\u0987\u0995\u09BF\u0982 \u09E8"},delta:{en:"the old river delta",bn:"\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09A8\u09A6\u09C0\u09B0 \u09AC\u09A6\u09CD\u09AC\u09C0\u09AA"},layers:{en:"rock layers",bn:"\u09AA\u09BE\u09A5\u09B0\u09C7\u09B0 \u09B8\u09CD\u09A4\u09B0"},caldera:{en:"the volcano crater",bn:"\u0986\u0997\u09CD\u09A8\u09C7\u09AF\u09BC\u0997\u09BF\u09B0\u09BF\u09B0 \u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09AE\u09C1\u0996"},lava:{en:"old lava",bn:"\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09B2\u09BE\u09AD\u09BE"},spiders:{en:'the "spiders"',bn:'"\u09AE\u09BE\u0995\u09A1\u09BC\u09B8\u09BE"'}};function wm(i,e){let t=[..._n[i].pool??["samples"]],n=[];for(;n.length<Math.min(3,t.length);){let s=Math.floor(e()*t.length);n.push(t.splice(s,1)[0])}return n.map(s=>{let[r,o]=s.split(":"),a=Sm[r];return{kind:r,thing:o??null,need:a.count,have:0,reward:a.reward,done:!1}})}function Em(i,e){return Sm[i.kind].text[e].replace("{n}",i.need).replace("{thing}",i.thing?L1[i.thing][e]:"")}function Tm(i,e){if(i.moon||e.moon)return 6e3;let t=3389.5,n=Math.PI/180,s=Math.sin((e.lat-i.lat)*n/2)**2+Math.cos(i.lat*n)*Math.cos(e.lat*n)*Math.sin((e.lon-i.lon)*n/2)**2;return 2*t*Math.asin(Math.min(1,Math.sqrt(s)))}var Am=i=>ht(_n[i].difficulty??1,1,3);var N1=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,U1=`
varying vec3 vDir;
uniform vec3 sunDir;
uniform vec3 earthDir;
uniform float storm;
uniform float thin;
uniform float space;
uniform float polar;
uniform float time;
uniform float envMode;
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec3 dir = normalize(vDir);
  float up = clamp(dir.y, -0.2, 1.0);
  float sunUp = sunDir.y;
  float day = smoothstep(-0.12, 0.18, sunUp);
  float twilight = smoothstep(-0.25, 0.0, sunUp) * (1.0 - smoothstep(0.0, 0.32, sunUp));
  float cosSun = dot(dir, normalize(sunDir));
  vec3 horizonDay = mix(vec3(0.80, 0.64, 0.50), vec3(0.88, 0.76, 0.66), polar);
  vec3 zenithDay = mix(vec3(0.55, 0.41, 0.33), vec3(0.36, 0.31, 0.36), thin);
  // dust haze: the sky near the horizon is brighter and greyer
  horizonDay = mix(horizonDay, vec3(0.78, 0.70, 0.62), 0.18 * (1.0 - smoothstep(0.0, 0.25, up)));
  vec3 col = mix(horizonDay, zenithDay, pow(smoothstep(0.0, 0.85, up), 0.7));
  // The whole sky dims as the Sun gets low, and a blue halo grows around it:
  // fine Mars dust scatters blue light forward, so Mars sunsets are blue.
  float bright = smoothstep(-0.15, 0.45, sunUp);
  col *= mix(0.05, 0.86, bright);
  float halo = pow(max(cosSun, 0.0), 5.0);
  float glowBand = pow(max(cosSun, 0.0), 40.0);
  vec3 blue = vec3(0.2, 0.44, 0.92);
  col = mix(col, blue * mix(0.55, 1.0, bright), halo * (0.18 + twilight * 1.1) * (1.0 - storm));
  col += vec3(0.45, 0.7, 1.0) * glowBand * twilight * 1.3 * (1.0 - storm);
  vec3 night = vec3(0.025, 0.028, 0.055) + vec3(0.06, 0.05, 0.07) * (1.0 - up);
  col = mix(night, col, day);
  col += vec3(0.08, 0.06, 0.05) * twilight * (1.0 - halo) * smoothstep(0.3, 0.0, up);
  // stars and a faint band of the Milky Way at night (always in space)
  float dark = max(1.0 - day, space) * (1.0 - envMode);
  vec3 cell = floor(dir * 160.0);
  float star = step(0.9975, hash(cell)) * (0.6 + 0.4 * sin(time * 2.0 + hash(cell + 3.0) * 30.0));
  float band = exp(-pow(dot(dir, normalize(vec3(0.3, 0.6, -0.74))) * 4.0, 2.0)) * 0.08;
  col += (vec3(star) + vec3(0.7, 0.75, 1.0) * band) * dark * (1.0 - storm * 0.9);
  // Earth: a bright blue-white star near the Sun after sunset
  float earth = smoothstep(0.99985, 0.99995, dot(dir, normalize(earthDir)));
  col += vec3(0.6, 0.8, 1.0) * earth * 3.0 * (1.0 - day) * (1.0 - storm) * (1.0 - envMode);
  // the Sun itself: smaller and dimmer than from Earth
  float disc = smoothstep(0.99955, 0.99975, cosSun);
  // (in the sky-light pass the disc is left out: the sunlight itself already adds it)
  col += (vec3(1.3, 1.15, 1.0) * disc * (1.0 - storm * 0.85) + vec3(0.6, 0.4, 0.25) * pow(max(cosSun, 0.0), 300.0)) * (1.0 - envMode);
  // thin wispy ice clouds drifting by
  vec2 cuv = dir.xz / max(dir.y, 0.08) * 0.7 + vec2(time * 0.01, time * 0.004);
  float cloud = smoothstep(0.55, 0.9, sin(cuv.x * 2.1 + sin(cuv.y * 3.0)) * sin(cuv.y * 1.7 + 1.3) * 0.5 + 0.5);
  col += vec3(0.25, 0.22, 0.22) * cloud * smoothstep(0.05, 0.4, up) * day * (1.0 - space) * 0.35;
  // dust storm: thick orange haze
  vec3 dust = mix(vec3(0.62, 0.38, 0.22), vec3(0.18, 0.10, 0.07), 1.0 - day);
  col = mix(col, dust, storm * 0.85);
  // space: black sky even in daytime
  col = mix(col, vec3(star) + vec3(0.7, 0.75, 1.0) * band + vec3(1.3, 1.15, 1.0) * disc, space);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,F1=new U(.35,.82,-.45).normalize();function Rm(i,{space:e=!1,thin:t=!1,polar:n=!1}={}){let s=new At({vertexShader:N1,fragmentShader:U1,side:hn,depthWrite:!1,uniforms:{sunDir:{value:new U(0,1,0)},earthDir:{value:new U(0,.1,-1)},storm:{value:0},thin:{value:t?1:0},space:{value:e?1:0},polar:{value:n?1:0},time:{value:0},envMode:{value:0}}}),r=new Ce(new Nt(400,40,20),s);r.frustumCulled=!1,r.renderOrder=-10,r.userData.noAO=!0,i.add(r);let o=new tt({color:"#8f8580",roughness:1,emissive:"#2a2624",emissiveIntensity:.6,fog:!1}),a=new Li(1,2),l=a.attributes.position;for(let x=0;x<l.count;x++){let f=new U().fromBufferAttribute(l,x);f.multiplyScalar(1+.13*Math.sin(f.x*4+f.y*3)+.08*Math.cos(f.z*5)),f.x*=1.3,l.setXYZ(x,f.x,f.y,f.z)}a.computeVertexNormals();let c=new Ce(a,o);c.scale.setScalar(e?.001:2.4);let h=new Ce(new Li(1,1),o);h.scale.setScalar(e?.001:.9),r.add(c,h);let u=new sa("#ffe2c0",3);u.castShadow=!0,u.shadow.bias=-2e-4,u.shadow.normalBias=.05;let d=new ta("#f0d3c4","#7a4c40",1.4);i.add(u,u.target,d);let m=new U;return{dome:r,sun:u,hemi:d,material:s,phobos:c,deimos:h,update({sunDir:x,earthDir:f,hours:p,storm:y=0,focus:M,indoors:_=0,time:w=0,shadowSize:S=60}){let v=s.uniforms;v.sunDir.value.copy(x),v.earthDir.value.copy(f),v.storm.value=y,v.time.value=w;let b=Ut(-.1,.2,x.y),A=1-Ut(.05,.5,x.y),T=1-Ut(-.12,.06,x.y);u.color.setRGB(at(1,.55,T),at(at(.88,.62,A),.66,T),at(at(.75,.45,A),1,T)),u.intensity=3.1*b*(1-y*.75)+T*.55,d.intensity=at(.62,1.45,b)*(1-y*.25)+_*.1,d.color.setRGB(at(.42,.95,b),at(.46,.82,b),at(.7,.77,b)),d.groundColor.setRGB(at(.16,.48,b),at(.14,.3,b),at(.2,.25,b)),m.copy(T>.5?F1:x).normalize().multiplyScalar(80),u.position.copy(M).add(m.y>4?m:m.setY(4)),u.target.position.copy(M);let C=u.shadow.camera;C.right!==S&&(Object.assign(C,{left:-S,right:S,top:S,bottom:-S,near:1,far:220}),C.updateProjectionMatrix());let P=p/11.1%1*Math.PI*2;c.position.set(-Math.cos(P)*330,Math.sin(P)*200-20,-60),c.rotation.y=P,c.visible=c.position.y>-10;let N=p/131%1*Math.PI*2;return h.position.set(Math.cos(N)*340,Math.sin(N)*230-10,90),h.visible=h.position.y>-5,{day:b,low:A}},fogColor(x,f=0){let p=Ut(-.12,.42,g().sunDir.value.y);return x.setRGB(at(.08,.72,p),at(.07,.5,p),at(.1,.4,p)),x.lerp(new Ne(at(.15,.62,p),at(.09,.38,p),at(.06,.22,p)),f),x}};function g(){return s.uniforms}}function O1(i,e){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=s.createImageData(256,256),o=zi(1708);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=c/256*Je,u=l/256*Je,d=Math.sin(h*3+u*15+1.9*Math.sin(h*2+u)),m=(e?228:205)+Math.sin(h*2+1.3*Math.sin(u))*Math.sin(u*3+h)*12+d*8+o()*30;r.data.set([m,m-(e?2:6),m-(e?0:11),255],(c+l*256)*4)}s.putImageData(r,0,0);for(let l=0;l<1400;l++){let c=o()*256,h=o()*256,u=.3+o()**5*2.4,d=Math.round(110+o()*80);s.fillStyle=`rgb(${d},${d-6},${d-10})`,s.beginPath(),s.ellipse(c,h,u*1.4,u*.7,o()*Je,0,Je),s.fill()}let a=new Vn(n);return a.colorSpace=Wt,a.wrapS=a.wrapT=vn,a.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),a}function z1(i,e,t){let n=1/0;for(let s of i)for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=l-o,u=c-a,d=h*h+u*u,m=Math.max(0,Math.min(1,((e-o)*h+(t-a)*u)/d));n=Math.min(n,Math.hypot(e-o-h*m,t-a-u*m))}return n}function Cm(i,e,t,n,{clear:s=[],paths:r=[],quality:o=1,seed:a=1}={}){let l=new ze;i.add(l);let[c,h,u]=t.palette.map(z=>new Ne(z));if(Bt.enabled)for(let z of[c,h,u]){let V=z.r*.3+z.g*.55+z.b*.15;z.lerp(new Ne(V*1.12,V*.94,V*.82),.3)}let d=["gale","valles","olympus","southpole"].includes(t.id),m=Math.round(t.size/(o>1?1.5:2.1)),g=new cn(t.size,t.size,m,m).rotateX(-Math.PI/2),x=g.attributes.position,f=g.attributes.uv,p=[],y=new Ne,M=new Ne,_=c.clone().lerp(h,.35);for(let z=0;z<x.count;z++){let V=x.getX(z),W=x.getZ(z),fe=n(V,W);x.setY(z,fe),f.setXY(z,V/4,W/4);let j=.65*Ei(V/11,W/11,a+6)+.35*Ei(V/1.7,W/1.7,a+7);y.copy(c).lerp(h,j);let X=Math.abs(n(V+.8,W)-n(V-.8,W))+Math.abs(n(V,W+.8)-n(V,W-.8));if(y.lerp(u,Ut(.5,1.8,X)*.75),d){let oe=.5+.5*Math.sin(fe*1.1+Ei(V/30,W/30,9)*2);M.copy(h).lerp(u,.3).multiplyScalar(.82+oe*.3),y.lerp(M,Ut(.4,1.4,X)*.6)}if(t.id==="gale"&&y.lerp(new Ne("#3b302f"),Math.exp(-((Math.hypot(V-70,W+70)-95)**2)/260)*.75),r.length&&y.lerp(_,(1-Ut(1.4,3.2,z1(r,V,W)))*.55),t.id==="home"){let oe=Math.abs(Math.sin(V/7+Math.sin(W/9)))*Math.abs(Math.sin(W/7+Math.cos(V/11)));y.multiplyScalar(1-(1-Ut(.02,.09,oe))*.12)}p.push(y.r,y.g,y.b)}g.setAttribute("color",new je(p,3)),g.computeVertexNormals();let w=Bt.enabled?As(new tt({vertexColors:!0,roughness:.95}),(t.ice,"regolith"),{scale:2.5,dust:0,low:0,rough:.9,normal:1.1,planar:o<2,terrain:{rock:"rock",rockScale:3}}):(()=>{let z=O1(e,!!t.ice);return new tt({vertexColors:!0,roughness:.96,map:z,bumpMap:z,bumpScale:.05})})(),S=new Ce(g,w);S.receiveShadow=!0,l.add(S);let v=new cn(t.size*5,t.size*5,70,70).rotateX(-Math.PI/2),b=v.attributes.position,A=[];for(let z=0;z<b.count;z++){let V=b.getX(z),W=b.getZ(z),fe=Math.max(Math.abs(V),Math.abs(W))<t.size/2-4,j=rn(V/160,W/160,a+3)*18+Ut(t.size*.6,t.size*2.2,Math.hypot(V,W))*40;b.setY(z,fe?n(V,W)-3:n(Math.max(-t.size/2,Math.min(t.size/2,V)),Math.max(-t.size/2,Math.min(t.size/2,W)))+j*Ut(t.size/2,t.size,Math.max(Math.abs(V),Math.abs(W)))),y.copy(c).lerp(h,.45+Ei(V/60,W/60,4)*.3),A.push(y.r,y.g,y.b)}v.setAttribute("color",new je(A,3)),v.computeVertexNormals();let T=new tt({vertexColors:!0,roughness:1});l.add(new Ce(v,Bt.enabled?As(T,"regolith",{scale:9,dust:0,low:0,planar:!0,normal:.7}):T));let C=zi(a+4711),P=Bt.enabled?As(new tt({color:"#ffffff",roughness:.9}),"rock",{scale:1.4,dust:.85,low:.6,normal:1.2}):new tt({color:"#ffffff",roughness:.95}),N=[],D=Bt.enabled?[c,h,u].map(z=>z.clone().lerp(new Ne("#ffffff"),.62)):[c,h,u].map(z=>z.clone().lerp(new Ne("#ffffff"),.05)),F=new Ct,G=t.size/2-6,k=Math.round((t.id==="meridiani"?120:260)*(o>0?1:.5));for(let z=0;z<4;z++){let V=new Zn(Xp(a+z*97,z===0&&o>1?3:2),P,k),W=0;for(let fe=0;fe<k*2&&W<k;fe++){let j=(C()-.5)*2*G,X=(C()-.5)*2*G,oe=.08+C()**4*(z===0?2.4:.9);if(s.some(Te=>Math.hypot(j-Te.x,X-Te.z)<Te.r+oe)||t.cave&&Math.hypot(j-t.cave.x,X-t.cave.z)<t.cave.r+3)continue;let _e=oe*(.35+C()*.6);F.position.set(j,n(j,X)+_e*.12,X),F.rotation.set(C()*.3,C()*Je,C()*.3),F.scale.set(oe*(.9+C()*.5),_e,oe),F.updateMatrix(),V.setMatrixAt(W,F.matrix),V.setColorAt(W,D[Math.floor(C()*3)]),oe>.7&&N.push({x:j,z:X,r:oe*.8}),W++}V.count=W,V.castShadow=z===0,V.receiveShadow=!0,l.add(V)}let Q={};return t.id==="meridiani"&&(Q.blueberries=k1(l,n,C,700,.045,"#3c3a4a",s,G)),t.id==="southpole"&&B1(l,n,C,G),t.cave&&(Q.cave=H1(l,t.cave)),{group:l,ground:S,blockers:N,extras:Q}}function k1(i,e,t,n,s,r,o,a){let l=new Zn(new Nt(1,8,6),new tt({color:r,roughness:.35,metalness:.3}),n),c=new Ct,h=0;for(let u=0;u<n*2&&h<n;u++){let d=(t()-.5)*2*a*.7,m=(t()-.5)*2*a*.7;o.some(g=>Math.hypot(d-g.x,m-g.z)<g.r)||(c.position.set(d,e(d,m)+s*.6,m),c.scale.setScalar(s*(.7+t()*.6)),c.updateMatrix(),l.setMatrixAt(h++,c.matrix))}return l.count=h,i.add(l),l}function B1(i,e,t,n){let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");r.strokeStyle="#2d2626",r.lineCap="round";let o=(c,h,u,d,m)=>{if(d<6||m<.6)return;let g=c+Math.cos(u)*d,x=h+Math.sin(u)*d;r.lineWidth=m,r.beginPath(),r.moveTo(c,h),r.lineTo(g,x),r.stroke(),o(g,x,u+(t()-.5)*.9,d*.7,m*.7),t()<.6&&o(g,x,u+(t()-.5)*1.8,d*.6,m*.6)};for(let c=0;c<9;c++)o(128,128,c/9*Je+t()*.3,34,7);let a=new Vn(s);a.colorSpace=Wt;let l=new Kt({map:a,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});for(let c=0;c<26;c++){let h=(t()-.5)*2*n*.8,u=(t()-.5)*2*n*.8,d=6+t()*9,m=new Ce(new cn(d,d).rotateX(-Math.PI/2),l);m.position.set(h,e(h,u)+.06,u),m.rotation.y=t()*Je,i.add(m)}}function H1(i,e){let t=[];for(let g=0;g<=8;g++){let x=g/8,f=-4+x*(e.length+4),p=Math.sin(x*5)*2.5;t.push(new U(e.x+Math.cos(e.angle)*f-Math.sin(e.angle)*p,-e.depth+2.6,e.z+Math.sin(e.angle)*f+Math.cos(e.angle)*p))}let n=new Br(t),s=new jo(n,80,6,14,!1),r=s.attributes.position;for(let g=0;g<r.count;g++){let x=new U().fromBufferAttribute(r,g),f=Ei(x.x/2,x.z/2+x.y,5)-.5;r.setY(g,Math.max(x.y+f*1.2,-e.depth-.4))}s.computeVertexNormals();let o=new tt({color:Bt.enabled?"#b8a49a":"#4a3832",roughness:1,side:hn});As(o,"rock",{scale:2.2,dust:.5,low:0,normal:1.4});let a=new Ce(s,o);a.receiveShadow=!0,i.add(a);let l=n.getPoint(1),c=new Ce(new Nt(6.1,18,12),o);c.position.copy(l),i.add(c);let h=n.getPoint(1),u=new ze,d=new tt({color:"#c9f3ff",emissive:"#5fd6ff",emissiveIntensity:1.2,roughness:.15,transparent:!0,opacity:.85});for(let g=0;g<9;g++){let x=new Ce(new Di(.25+g%3*.12,1+g%4*.5,5),d);x.position.set(h.x+Math.sin(g*2.1)*1.8,-e.depth+.5,h.z+Math.cos(g*1.3)*1.8),x.rotation.set(Math.sin(g)*.4,g,Math.cos(g)*.4),u.add(x)}let m=new tr("#7fe4ff",6,14,1.6);return m.position.set(h.x,-e.depth+2,h.z),u.add(m),i.add(u),{mesh:a,curve:n,end:h,crystals:u}}function Im(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][d]);let g=Pm(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Pm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ku=new Map;function en(i,e){return Ku.has(i)||Ku.set(i,e()),Ku.get(i)}var wt=(i,e=.62,t=.12,n={})=>new tt({color:i,roughness:e,metalness:t,...n}),Xn=()=>Bt.enabled,Qu={shell:[()=>wt("#e8e2d8",.5,.1),"panel",{scale:4.8,dust:.55,low:.7}],shellShade:[()=>wt("#c4bcb1",.56,.12),"panel",{scale:4.8,dust:.5,low:.7}],foundation:[()=>Xn()?wt("#ffffff",.95,0):wt("#c9bcae",.56,.16),"printed",{scale:1,dust:.85,low:.9}],frame:[()=>wt(Xn()?"#6a6a70":"#5c5562",.45,Xn()?.6:.35),"metal",{scale:1.2,dust:.45,low:.5}],trim:[()=>wt(Xn()?"#c8743f":"#e3884c",.5,.1),"panel",{scale:4.8,dust:.45,low:.4}],indigo:[()=>wt(Xn()?"#3a3d4c":"#3f3e5a",.55,.2),"panel",{scale:1.6,dust:.4,low:.4}],steel:[()=>wt("#a9adb5",.32,.85),"metal",{scale:1,dust:.3,low:.3}],darkSteel:[()=>wt("#545862",.4,.7),"metal",{scale:1,dust:.35,low:.45}],rubber:[()=>wt("#2a2a2e",.9,0),"rubber",{scale:.4,dust:.55,low:.9}],floor:[()=>Xn()?wt("#8a929c",.5,.55):wt("#6b7585",.7,.2,{map:ed("#6b7585","#5b6474")}),"plate",{scale:.6,dust:0,low:0}],wallIn:[()=>wt("#e2dfe2",.6,.05),"panel",{scale:1.2,dust:0,low:0}],wood:[()=>wt("#b98b5e",.75,0),null],fabric:[()=>wt("#5e7fa3",.95,0),"cloth",{scale:.3,dust:0,low:0}],fabricWarm:[()=>wt("#c46e60",.95,0),"cloth",{scale:.3,dust:0,low:0}],soil:[()=>Xn()?wt("#ffffff",.98,0):wt("#4a3026",.98,0),"soil",{scale:.6,dust:0,low:0}],regolith:[()=>Xn()?wt("#ffffff",.95,0):wt("#a46e56",.97,0,{map:G1()}),"printed",{scale:1,dust:.75,low:.6}],hazard:[()=>wt("#ffffff",.6,.1,{map:V1()}),"panel",{scale:1.2,dust:.45,low:.5}],glass:[()=>new Mi({color:"#dcefff",roughness:.04,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,side:Sn,...Xn()?{ior:1.5,specularIntensity:1,envMapIntensity:1.4}:{}}),null],window:[()=>wt(Xn()?"#1e2a38":"#334a6e",Xn()?.05:.12,Xn()?.1:.5,{emissive:"#1d2f4d",emissiveIntensity:.35,envMapIntensity:1.6}),null],water:[()=>new tt({color:"#5fb6e8",roughness:.1,metalness:.05,transparent:!0,opacity:.62,emissive:"#1d5f88",emissiveIntensity:.35}),null],lampWarm:[()=>wt("#ffe2b5",.4,0,{emissive:"#ffcf8a",emissiveIntensity:2.2}),null],lampCool:[()=>wt("#c8fff4",.4,0,{emissive:"#7ef4e0",emissiveIntensity:2}),null],lampPink:[()=>wt("#ffb3ef",.4,0,{emissive:"#ff5fd2",emissiveIntensity:2.6}),null],lampRed:[()=>wt("#ff8a7a",.4,0,{emissive:"#ff3b2f",emissiveIntensity:2.4}),null],lampGreen:[()=>wt("#b6ffb0",.4,0,{emissive:"#52e05c",emissiveIntensity:2.2}),null],solarCell:[()=>Vp(wt("#ffffff",.25,.55,{map:W1()})),null],leaf:[()=>wt("#6fae5c",.8,0),null],leafDark:[()=>wt("#3f7d45",.8,0),null],fruitRed:[()=>wt("#e2452f",.45,0),null],fruitYellow:[()=>wt("#f4c542",.5,0),null],potato:[()=>wt("#b98a55",.9,0),null],rice:[()=>wt("#a8c95b",.85,0),null]};function Dm(i,e){let[t,n,s]=Qu[i],r=t();if(n&&Xn()){let o=e==="in"?{...s,dust:0,low:0,object:!0}:e==="obj"?{...s,object:!0,low:0}:{...s,object:!0};As(r,n,o)}return r}var be={},de={},It={};for(let i of Object.keys(Qu)){be[i]=()=>en(i,()=>Dm(i,"out"));let e=t=>()=>Qu[i][1]&&Xn()?en(`${i}:${t}`,()=>Dm(i,t)):be[i]();de[i]=e("in"),It[i]=e("obj")}function Rs(i,e,t,n=null){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Vn(s);return r.colorSpace=Wt,n&&(r.wrapS=r.wrapT=vn,r.repeat.set(...n)),r}function ed(i,e){return Rs(128,128,t=>{t.fillStyle=i,t.fillRect(0,0,128,128),t.strokeStyle=e,t.lineWidth=3,t.strokeRect(1.5,1.5,125,125),t.fillStyle=e;for(let[n,s]of[[10,10],[118,10],[10,118],[118,118]])t.fillRect(n-2,s-2,4,4)},[1,1])}function G1(){return Rs(128,64,i=>{i.fillStyle="#a46e56",i.fillRect(0,0,128,64);for(let e=0;e<2;e++)for(let t=-1;t<3;t++){let n=t*50+(e?25:0);i.fillStyle=e?"#b47b60":"#a8725a",i.beginPath(),i.roundRect(n+2,e*32+2,46,28,10),i.fill(),i.strokeStyle="#7b4c3b",i.lineWidth=2,i.stroke()}},[8,1])}function V1(){return Rs(64,64,i=>{i.fillStyle="#f2b13a",i.fillRect(0,0,64,64),i.fillStyle="#2b2733";for(let e=-64;e<64;e+=22)i.beginPath(),i.moveTo(e,64),i.lineTo(e+11,64),i.lineTo(e+75,0),i.lineTo(e+64,0),i.fill()},[4,1])}function W1(){return Rs(256,128,i=>{let e=i.createLinearGradient(0,128,256,0);e.addColorStop(0,"#13204a"),e.addColorStop(.6,"#2b4280"),e.addColorStop(1,"#5a5f99"),i.fillStyle="#c7c9d6",i.fillRect(0,0,256,128);for(let t=0;t<8;t++)for(let n=0;n<4;n++)i.fillStyle=e,i.fillRect(t*32+2,n*32+2,28,28),i.fillStyle="#ffffff22",i.fillRect(t*32+2,n*32+15,28,1)})}function X1(i,e,t,{bg:n="#262b3d",fg:s="#fff1d9",accent:r="#e3884c"}={}){return Bt.enabled?Rs(512,160,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"#3a3e45"),c.addColorStop(1,"#2a2d33"),o.fillStyle=c,o.fillRect(0,0,a,l);for(let u=0;u<260;u++)o.fillStyle=`rgba(255,255,255,${Math.random()*.035})`,o.fillRect(Math.random()*a,Math.random()*l,40+Math.random()*160,1);if(i==="\u{1F1E7}\u{1F1E9}")o.fillStyle="#006a4e",o.fillRect(22,30,96,64),o.fillStyle="#f42a41",o.beginPath(),o.arc(64,62,19,0,Math.PI*2),o.fill();else{o.save(),o.beginPath(),o.rect(18,18,26,l-36),o.clip(),o.fillStyle=r==="#e3884c"?"#e5b23a":r,o.fillRect(18,18,26,l-36),o.fillStyle="#1d1e22";for(let u=-40;u<l+40;u+=22)o.beginPath(),o.moveTo(18,u),o.lineTo(44,u-18),o.lineTo(44,u-7),o.lineTo(18,u+11),o.fill();o.restore()}o.fillStyle="#9aa0a8";for(let[u,d]of[[8,8],[a-8,8],[8,l-8],[a-8,l-8]])o.beginPath(),o.arc(u,d,3.5,0,Math.PI*2),o.fill();let h=i==="\u{1F1E7}\u{1F1E9}"?134:62;o.fillStyle="#eceae4",o.textBaseline="middle",o.font='700 50px "Arial Narrow", "Roboto Condensed", "DIN Condensed", system-ui, sans-serif',o.letterSpacing="3px",o.fillText(e,h,58,a-h-18),o.letterSpacing="0px",o.fillStyle="#b8bcc3",o.font='34px "Noto Sans Bengali", "Hind Siliguri", system-ui, sans-serif',o.fillText(t,h+2,114,a-h-18)}):Rs(512,160,(o,a,l)=>{o.fillStyle=n,o.fillRect(0,0,a,l),o.fillStyle=r,o.fillRect(0,l-14,a,14),o.font='84px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif',o.textBaseline="middle",o.fillText(i,22,72),o.fillStyle=s,o.font="bold 54px system-ui, sans-serif",o.fillText(e,132,56),o.fillStyle="#c8c3d4",o.font='38px "Noto Sans Bengali", "Hind Siliguri", system-ui, sans-serif',o.fillText(t,134,112)})}function cs(i,e,t,n=3.4,s){let r=X1(i,e,t,s),o=Bt.enabled?new tt({map:r,roughness:.5,metalness:.35,emissive:"#ffffff",emissiveMap:r,emissiveIntensity:.12}):new Kt({map:r,toneMapped:!1});return new Ce(new cn(n,n*160/512),o)}function Na(i,e,t=256){let n=document.createElement("canvas");n.width=t,n.height=Math.round(t*e/i);let s=new Vn(n);return s.colorSpace=Wt,{mesh:new Ce(new cn(i,e),new Kt({map:s,toneMapped:!1})),canvas:n,ctx:n.getContext("2d"),update(){s.needsUpdate=!0}}}var q1=new nn(1,1,1),$1=new eo(1,1,1,2,.12),ju=new Map,Y1=(i,e=1,t=!1)=>{let n=`${i}-${e}-${t}`;return ju.has(n)||ju.set(n,new Pt(e,1,1,i,1,t)),ju.get(n)},Z1=new Nt(1,20,14),La=new Ct,Ze=class{constructor(){this.parts=new Map}add(e,t,n=0,s=0,r=0,o=1,a=1,l=1,c=0,h=0,u=0){La.position.set(n,s,r),La.rotation.set(c,h,u),La.scale.set(o,a,l),La.updateMatrix();let d=e.clone().applyMatrix4(La.matrix);return this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(d),this}raw(e,t){return this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(e),this}box(e,t,n,s,r,o,a,l=0,c=0,h=0){return this.add(q1,e,t,n,s,r,o,a,c,l,h)}round(e,t,n,s,r,o,a,l=0,c=0,h=0){return this.add($1,e,t,n,s,r,o,a,c,l,h)}cyl(e,t,n,s,r,o,a=18,l=0,c=0,h=0,u=1){return this.add(Y1(a,u),e,t,n,s,r,o,r,l,c,h)}ball(e,t,n,s,r,o=r,a=r){return this.add(Z1,e,t,n,s,r,o,a)}build(e,{shadows:t=!0,receive:n=!0}={}){let s=[];for(let[r,o]of this.parts){let a=Im(o.map(J1)),l=new Ce(a,r);l.castShadow=t&&!r.transparent,l.receiveShadow=n,e.add(l),s.push(l)}return this.parts.clear(),s}};function J1(i){let e=i.index?i.toNonIndexed():i;for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e.attributes.uv||e.setAttribute("uv",new je(new Float32Array(e.attributes.position.count*2),2)),e}function Um(i,e,t,n,s=48){let r=new Nt(1,s,16,0,Math.PI*2,0,Math.PI/2);return r.scale(i,t-e,i),r.translate(0,e,0),new Ce(r,n)}var Lm=null;function td(){return Lm??=Rs(32,32,i=>{let e=i.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"#ffffffff"),e.addColorStop(.6,"#ffffff99"),e.addColorStop(1,"#ffffff00"),i.fillStyle=e,i.fillRect(0,0,32,32)}),Lm}var Nm=null;function un(i,e=1,t=.8){Nm??=Rs(64,64,s=>{let r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#ffffffff"),r.addColorStop(.3,"#ffffff88"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,64,64)});let n=new Zs(new ys({map:Nm,color:i,transparent:!0,opacity:t,depthWrite:!1,blending:ns}));return n.scale.setScalar(e),n}function Cs(i){let e=qp(i);return e.transparent=!0,e.userData.fade=!0,e}function sh(i,e){for(let t of i)t.opacity=e,t.depthWrite=e>.95,t.visible=e>.02}var We=.32,K1={hub:["\u{1F3E0}","HABITAT","\u09AC\u09BE\u09B8\u09B8\u09CD\u09A5\u09BE\u09A8"],greenhouse:["\u{1F331}","GREENHOUSE","\u0997\u09CD\u09B0\u09BF\u09A8\u09B9\u09BE\u0989\u09B8"],power:["\u26A1","POWER PLANT","\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE\u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0"],life:["\u{1F4A7}","WATER + OXYGEN","\u09AA\u09BE\u09A8\u09BF + \u0985\u0995\u09CD\u09B8\u09BF\u099C\u09C7\u09A8"],garage:["\u{1F6DE}","GARAGE","\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C"],lab:["\u{1F52C}","SCIENCE LAB","\u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8 \u09B2\u09CD\u09AF\u09BE\u09AC"],greenhouse2:["\u{1F33B}","GREENHOUSE 2","\u0997\u09CD\u09B0\u09BF\u09A8\u09B9\u09BE\u0989\u09B8 \u09E8"],observatory:["\u{1F52D}","OBSERVATORY","\u09AE\u09BE\u09A8\u09AE\u09A8\u09CD\u09A6\u09BF\u09B0"],playroom:["\u{1F9F6}","PLAYROOM","\u0996\u09C7\u09B2\u09BE\u0998\u09B0"]},j1=null;function Q1(){return j1??=ed("#707b8c","#5c6676"),be.floor()}function rh(i,e){let t=i.attributes.position,n=i.attributes.uv;for(let r=0;r<t.count;r++)n.setXY(r,t.getX(r)/2,t.getZ(r)/2);let s=new Ce(i,Q1());return s.position.y=e,s.receiveShadow=!0,s}function Fm(i,e,t=It.shellShade()){let n=new ze,s=[];for(let r of[-1,1]){let o=new ze,a=new Ze;a.round(t,0,e/2,0,.16,e,i/2),a.box(It.window(),0,e*.72,0,.2,e*.18,i/2*.5),a.box(It.trim(),0,.35,0,.18,.08,i/2*.9),a.build(o),n.add(o),s.push({p:o,side:r})}return{group:n,set(r){for(let{p:o,side:a}of s)o.position.z=a*(i/4+r*i*.47)}}}function eb(i,e,t){let n=new ze;n.position.set(i.x,0,i.z);let s=new Ze,r=new Ze,o=i.glass?be.glass():be.shell(),a=be.frame(),l=Cs(a);t.push(l),s.cyl(be.foundation(),0,We/2-.55,0,i.r+.7,We+1.1,48);let c=Math.max(40,Math.round(i.r*6));for(let m=0;m<c;m++){let g=m/c*Je,x=(m+1)/c*Je,f=(g+x)/2;if(e.some(S=>Math.abs(os(f,S.angle))<Math.asin(Math.min(.99,((S.wide?3.6:ar)+.15)/i.r))))continue;let y=2*i.r*Math.sin(Math.PI/c)+.04,M=Math.cos(f)*i.r,_=Math.sin(f)*i.r,w=-(f+Math.PI/2);i.glass?(s.box(a,M,We+i.wall/2,_,.14,i.wall,.14,w),s.box(o,M,We+i.wall/2,_,y,i.wall,.06,w)):(s.box(o,M,We+i.wall/2,_,y,i.wall,.34,w),s.box(be.wallIn(),M*.975,We+i.wall/2,_*.975,y,i.wall-.1,.06,w),s.box(be.trim(),M*1.012,We+i.wall-.45,_*1.012,y,.16,.06,w),m%4===2&&s.box(be.window(),M,We+1.75,_,y*.7,.9,.42,w)),i.id==="hub"&&s.box(be.regolith(),M*1.07,We+.75,_*1.07,y*1.08,1.5,.9,w)}let h=i.top-i.wall;for(let m=0;m<12;m++){let g=m/12*Je;for(let x=0;x<8;x++){let f=x/8*Math.PI/2,p=(x+1)/8*Math.PI/2,y=(f+p)/2,M=(i.r+.2)*Math.cos(y),_=We+i.wall+h*Math.sin(y),w=Math.hypot(i.r*(Math.cos(f)-Math.cos(p)),h*(Math.sin(p)-Math.sin(f)))+.05,S=Math.atan2(i.r*Math.sin(y),h*Math.cos(y)),v=new nn(.14,w,.14);v.rotateZ(S),v.rotateY(-g),v.translate(Math.cos(g)*M,_,Math.sin(g)*M),r.raw(v,l)}}for(let m of[.35,.7]){let g=(i.r+.2)*Math.cos(m*Math.PI/2),x=We+i.wall+h*Math.sin(m*Math.PI/2);r.add(new _i(1,.07/g,6,48),l,0,x,0,g,g,g,Math.PI/2)}s.build(n),r.build(n,{shadows:!0});let u=Cs(i.glass?be.glass():be.shell());i.glass&&(u.opacity=u.userData.base=.16),t.push(u);let d=Um(i.r+.17,We+i.wall,We+i.top,u);return d.castShadow=!i.glass,n.add(d),n.add(rh(new Ks(i.r-.1,64).rotateX(-Math.PI/2),We+.005)),n}function tb(i,e,t){let n=new ze;n.position.set(i.x,0,i.z),n.rotation.y=-i.facing;let s=new Ze,r=new Ze,o=Cs(be.shell()),a=Cs(be.frame());t.push(o,a);let{hd:l,hw:c,h}=i,u=e.some(x=>x.local===0),d=e.find(x=>x.local===Math.PI),m=x=>x?.wide?3.6:ar+.15;s.box(be.foundation(),0,We/2-.55,0,l*2+1.2,We+1.1,c*2+1.2);let g=(x,f,p,y)=>{let M=Math.hypot(p-x,y-f),_=(x+p)/2,w=(f+y)/2,S=-Math.atan2(y-f,p-x),v=-(y-f)/M,b=(p-x)/M,A=Math.sign(-(_*v+w*b))||1;s.box(be.shell(),_,We+h/2,w,M+.3,h,.34,S),s.box(be.wallIn(),_+v*A*.2,We+h/2,w+b*A*.2,M,h-.1,.06,S),s.box(be.trim(),_-v*A*.2,We+h-.6,w-b*A*.2,M+.3,.2,.06,S),s.box(be.shellShade(),_-v*A*.2,We+.4,w-b*A*.2,M+.3,.8,.08,S);for(let T=-M/2+2.5;T<M/2-1.5;T+=4.2){let C=_+(p-x)/M*T,P=w+(y-f)/M*T;s.box(be.window(),C,We+2.4,P,1.6,.85,.42,S)}};g(-l,-c,l,-c),g(-l,c,l,c),u?(g(l,-c,l,-m()),g(l,m(),l,c)):g(l,-c,l,c),d?(g(-l,-c,-l,-m(d)),g(-l,m(d),-l,c)):g(-l,-c,-l,c),u&&s.box(be.shell(),l,We+h-.7,0,.34,1.4,m()*2),d&&s.box(be.shell(),-l,We+h-(d.wide?.6:.7),0,.34,d.wide?1.2:1.4,m(d)*2),r.box(o,0,We+h+.2,0,l*2+.7,.4,c*2+.7);for(let x=-l+1.5;x<l;x+=3)r.box(a,x,We+h+.48,0,.18,.18,c*2+.4);return r.round(a,-l*.4,We+h+.75,c*.4,1.4,.6,1.4),r.cyl(a,l*.4,We+h+.8,-c*.4,.5,.8,14),s.build(n),r.build(n),n.add(rh(new cn(l*2,c*2).rotateX(-Math.PI/2),We+.005)),n}function nb(i,e){let t=new ze;t.position.set(i.start[0],0,i.start[1]),t.rotation.y=-i.angle;let n=new Ze,s=new Ze,r=Cs(be.shell()),o=Cs(be.frame());e.push(r,o);let a=i.length;n.box(be.shellShade(),a/2,We/2-.4,0,a,We+.8,li*2+.8);for(let c of[-1,1])n.box(be.shell(),a/2,We+.6,c*(li+.12),a,1.2,.24),n.box(be.lampCool(),a/2,We+.12,c*(li-.12),a-.6,.05,.08),n.box(be.regolith(),a/2,We+.5,c*(li+.75),a,1,.8);let l=new Pt(li+.24,li+.24,a,20,1,!0,0,Math.PI);l.rotateZ(Math.PI/2),l.rotateX(Math.PI/2),l.translate(a/2,We+1.2,0),s.add(l,r);for(let c=.5;c<a;c+=1.8)s.add(new _i(li+.3,.08,6,20,Math.PI),o,c,We+1.2,0,1,1,1,0,Math.PI/2);return n.build(t),s.build(t),t.add(rh(new cn(a,li*2).rotateX(-Math.PI/2).translate(a/2,0,0),We+.01)),t}function ib(i,e){let t=new ze;t.position.set(i.inner[0],0,i.inner[1]),t.rotation.y=-i.angle;let n=Math.hypot(i.outer[0]-i.inner[0],i.outer[1]-i.inner[1]),s=new Ze,r=new Ze,o=Cs(be.shell());e.push(o);let a=i.wide?5.6:3.3;s.box(be.shellShade(),n/2,We/2-.4,0,n+.4,We+.8,i.half*2+.9);for(let d of[-1,1])s.box(be.shell(),n/2,We+a/2,d*(i.half+.15),n,a,.3),s.box(be.hazard(),n/2,We+.25,d*(i.half-.02),n,.2,.05),s.box(be.frame(),n,We+a/2,d*(i.half+.1),.5,a+.2,.5);s.box(be.frame(),n,We+a+.1,0,.5,.4,i.half*2+.6),r.box(o,n/2,We+a+.15,0,n+.3,.3,i.half*2+.7),s.build(t),r.build(t),t.add(rh(new cn(n,i.half*2).rotateX(-Math.PI/2).translate(n/2,0,0),We+.01));let l=Fm(i.half*2,a-.1);l.group.position.set(n-.05,We,0),t.add(l.group);let c=new tt({color:"#ff8a7a",emissive:"#ff3b2f",emissiveIntensity:2.4}),h=new Ce(new Nt(.16,12,8),c);h.position.set(n+.3,We+a-.2,i.half-.3),t.add(h);let u=cs("\u{1F6AA}","AIRLOCK","\u098F\u09AF\u09BC\u09BE\u09B0\u09B2\u0995",2.4);return u.position.set(n+.27,We+a+.62,0),u.rotation.y=Math.PI/2,t.add(u),{group:t,door:l,lamp:h,lampOn:c,length:n}}function Om(i,e){let t=new ze;i.add(t);let n=new Map;for(let o of e){let a=eh(o,e),l=[],c=o.shape==="dome"?eb(o,a,l):tb(o,a,l);t.add(c);let h=[];for(let x of a.filter(f=>f.kind==="tunnel")){let f=o.shape==="dome"?o.r:o.hd,p=Fm(ar*2,2.9),y=o.x+Math.cos(x.angle)*(f-.1),M=o.z+Math.sin(x.angle)*(f-.1);p.group.position.set(y,We,M),p.group.rotation.y=-x.angle,t.add(p.group),h.push({door:p,x:y,z:M,open:0})}let[u,d,m]=K1[o.type]??["\u{1F3E0}",o.id.toUpperCase(),""],g=cs(u,d,m,4.2);if(o.shape==="dome"){let x=(o.id==="hub"?5*Math.PI/4:o.facing+Math.PI)+.35;g.position.set(o.x+Math.cos(x)*(o.r+.45),We+o.wall+.9,o.z+Math.sin(x)*(o.r+.45)),g.rotation.y=Math.atan2(Math.cos(x),Math.sin(x))}else{let[x,f]=ls(o,-o.hd-.25,o.hw*.55);g.position.set(x,We+o.h-1.3,f),g.rotation.y=Math.atan2(-Math.cos(o.facing),-Math.sin(o.facing))}t.add(g),n.set(o.id,{m:o,group:c,roofMats:l,fade:1,tunnelDoors:h})}let s=no(e).map(o=>{let a=[],l=nb(o,a);return t.add(l),{t:o,group:l,roofMats:a,fade:1}}),r=th(e).map(o=>{let a=[],l=ib(o,a);return t.add(l.group),{a:o,...l,roofMats:a,fade:1,open:0,cycle:0,want:!1}});return{root:t,modules:n,tunnels:s,airlocks:r,update(o,a,l,c){let h=a?.module;for(let[u,d]of n){let m=h===u?.02:1;d.fade=c?m:kt(d.fade,m,7,o);for(let g of d.roofMats)sh([g],d.fade*(g.userData.base??1));for(let g of d.tunnelDoors){let x=l.some(f=>Math.hypot(f.x-g.x,f.z-g.z)<3.2);g.open=c?Number(x):kt(g.open,Number(x),6,o),g.door.set(g.open)}}for(let u of s){let d=a?.kind==="tunnel"&&a.id===u.t.id;u.fade=c?+!d:kt(u.fade,d?.02:1,7,o);for(let m of u.roofMats)sh([m],u.fade)}for(let u of r){let m=a?.kind==="airlock"&&a.id===u.a.id?.02:1;u.fade=c?m:kt(u.fade,m,7,o);for(let g of u.roofMats)sh([g],u.fade)}},driveAirlock(o,a,l,c){a?o.cycle=Math.min(1.4,o.cycle+l):o.cycle=Math.max(0,o.cycle-l*2);let h=o.cycle>=1.2;o.open=c?Number(h):kt(o.open,Number(h),5,l),o.door.set(o.open);let u=o.open>.6;return o.lampOn.emissive.set(u?"#52e05c":o.cycle>0?"#ffb23a":"#ff3b2f"),o.lampOn.color.set(u?"#b6ffb0":"#ff8a7a"),o.open}}}var ie=We,Is={time:{value:0},growth:{value:.5},mold:{value:0},dust:{value:0}};function nd(i){let e=document.createElement("canvas");e.width=64,e.height=8;let t=e.getContext("2d");t.fillStyle="#d5dbe4",t.fillRect(0,0,64,8),t.fillStyle=i;for(let s=0;s<64;s+=16)t.fillRect(s,0,7,8);let n=new Vn(e);return n.colorSpace=Wt,n.wrapS=n.wrapT=vn,n.repeat.set(6,1),n}var hs={water:()=>en("flowWater",()=>new tt({map:nd("#3f9ee0"),roughness:.4,metalness:.3,emissive:"#11324a",emissiveIntensity:.4})),power:()=>en("flowPower",()=>new tt({map:nd("#5ef0d6"),roughness:.4,metalness:.3,emissive:"#2fd8c0",emissiveIntensity:.9})),oxygen:()=>en("flowOxygen",()=>new tt({map:nd("#7ee08a"),roughness:.4,metalness:.3,emissive:"#1f5a2a",emissiveIntensity:.5}))};function Hm(i,e={}){hs.water().map.offset.x-=i*.6*(e.water??1),hs.power().map.offset.x-=i*1.2*(e.power??1),hs.oxygen().map.offset.x-=i*.5*(e.oxygen??1)}function Ps(i){let e=new tt({color:i,roughness:.8,side:Sn});return e.onBeforeCompile=t=>{t.uniforms.uTime=Is.time,t.uniforms.uGrowth=Is.growth,t.uniforms.uMold=Is.mold,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uGrowth; varying vec3 vWorldPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float bed = ${(ie+.78).toFixed(2)};
        float above = max(transformed.y - bed, 0.0);
        transformed.y = bed + above * (0.35 + 0.65 * uGrowth);
        vec4 wp = modelMatrix * vec4(transformed, 1.0);
        float sway = sin(uTime * 1.8 + wp.x * 0.9 + wp.z * 0.7) * 0.05 + sin(uTime * 3.1 + wp.z * 2.0) * 0.015;
        transformed.x += sway * above;
        transformed.z += sway * above * 0.6;
        vWorldPos = wp.xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uMold; varying vec3 vWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        float spot = step(0.72, fract(sin(dot(floor(vWorldPos * 9.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.86, 0.8), spot * uMold * 0.9);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.8, 0.75, 0.55), uMold * 0.4);`)},e}function sb(){let t=[],n=[];for(let r=0;r<=7;r++){let o=r/7,a=Math.pow(Math.sin(Math.PI*Math.min(.999,o*.92+.04)),.8)*(1-.25*o);for(let l=0;l<=5;l++){let c=l/5*2-1;t.push(c*a*.5,o,-.18*c*c*a+.22*o*o)}}for(let r=0;r<7;r++)for(let o=0;o<5;o++){let a=r*6+o,l=a+5+1;n.push(a,l,a+1,a+1,l,l+1)}let s=new zt;return s.setAttribute("position",new je(t,3)),s.setIndex(n),s.computeVertexNormals(),s.toNonIndexed()}var rb=sb(),zm=new _t,ob=new ii,km=new xi,ab=new U,lb=new U;function lr(i,e,t,n,s,r,o,a,l,c=0){km.set(a,l,c,"YXZ"),zm.compose(ab.set(t,n,s),ob.setFromEuler(km),lb.set(o*2,r,o*2)),i.raw(rb.clone().applyMatrix4(zm),e)}var wn={leaf:()=>en("pLeaf",()=>Ps("#6fb35e")),leafDark:()=>en("pLeafDark",()=>Ps("#3f8a4a")),lettuce:()=>en("pLettuce",()=>Ps("#9bd36a")),rice:()=>en("pRice",()=>Ps("#a9cf5c")),stem:()=>en("pStem",()=>Ps("#4f7a3c")),petal:()=>en("pPetal",()=>Ps("#f6c73b")),seed:()=>en("pSeed",()=>Ps("#6b4a2b")),fruit:()=>en("pFruit",()=>Ps("#e2452f"))};function Ds(i){let e=new ze;return e.position.set(i.x,0,i.z),e.rotation.y=-i.facing,e}function ci(i,e,t,n,s,r=40,o=22){let a=new tr(e,r,o,1.6);return a.position.set(t,n,s),i.add(a),a}var ki=(i,e,t)=>ls(i,e,t);function En(i,e,t,n,s,r,o,a="tap"){let[l,c]=ki(e,n,s);i.push({id:t,module:e.id,x:l,z:c,r,label:o,verb:a})}function id(i,e,t,n,s,r){let o=[[t-s,n-r],[t+s,n-r],[t+s,n+r],[t-s,n+r]].map(([a,l])=>ki(e,a,l));for(let a=0;a<4;a++)i.segs.push([...o[a],...o[(a+1)%4]])}function qn(i,e,t,n,s){let[r,o]=ki(e,t,n);i.push({x:r,z:o,r:s})}var Ft=(i,e)=>[Math.cos(i)*e,Math.sin(i)*e];function cb(i,e,t,n){i.round(de.shell(),e,ie+.55,t,2.5,1.1,1.25,n),i.box(de.fabric(),e,ie+.72,t,2.1,.22,.95,n),i.round(de.fabricWarm(),e+Math.cos(-n)*.8,ie+.9,t+Math.sin(-n)*.8,.45,.18,.7,n)}function hb(i,e){let t=Ds(i),n=new Ze,s=i.r;n.cyl(de.frame(),0,ie+.45,0,1.35,.9,32),n.cyl(de.shell(),0,ie+.93,0,1.45,.08,32),n.cyl(de.lampCool(),0,ie+.98,0,1.2,.03,32);for(let P=3.5;P<4.4;P+=.21){let[N,D]=Ft(P,s-1);n.box(de.shellShade(),N,ie+.48,D,1.6,.95,.75,-P+Math.PI/2),n.box(de.wood(),N,ie+.98,D,1.65,.06,.8,-P+Math.PI/2)}let[r,o]=Ft(4.5,s-1.1);n.round(de.steel(),r,ie+1.1,o,1,2.2,.8,-4.5+Math.PI/2);let[a,l]=Ft(3.93,5.9);n.cyl(de.wood(),a,ie+.78,l,1.15,.08,24),n.cyl(de.frame(),a,ie+.4,l,.14,.78,10);for(let P=0;P<4;P++){let[N,D]=Ft(P*Math.PI/2+.4,1.6);n.cyl(de.trim(),a+N,ie+.42,l+D,.32,.12,14),n.cyl(de.frame(),a+N,ie+.2,l+D,.07,.4,8)}n.cyl(de.fabricWarm(),a,ie+.02,l,2.6,.03,32);for(let P of[-1.42,-1,-.6,-.18])cb(n,...Ft(P,s-1.5),-P+Math.PI/2);let[c,h]=Ft(Math.PI/4,6.4);for(let P=0;P<12;P++){let N=P/12*Je;Math.abs(Math.atan2(Math.sin(N-(Math.PI/4+Math.PI)),Math.cos(N-(Math.PI/4+Math.PI))))<.5||(n.cyl(de.water(),c+Math.cos(N)*2.2,ie+1.25,h+Math.sin(N)*2.2,.48,2.5,14),n.cyl(de.frame(),c+Math.cos(N)*2.2,ie+2.55,h+Math.sin(N)*2.2,.5,.1,14))}n.cyl(de.frame(),c,ie+2.75,h,2.75,.18,32),n.box(de.fabric(),c+.6,ie+.35,h+.6,1.6,.5,.6,-Math.PI/4),["#e9dcd1","#e3884c","#6b8fb5","#b07ad6"].forEach((P,N)=>{let D=1.72+N*.17,[F,G]=Ft(D,s-.9);n.box(de.frame(),F,ie+1.2,G,1,2.4,.5,-D+Math.PI/2);let k=en(`suit-${P}`,()=>new tt({color:P,roughness:.7}));n.round(k,F*.97,ie+1.2,G*.97,.6,.9,.35,-D+Math.PI/2),n.ball(de.glass(),F*.97,ie+1.95,G*.97,.3)});let[d,m]=Ft(2.8,s-2.2);n.round(de.shell(),d,ie+.5,m,2.2,.75,1,-2.8+Math.PI/2),n.box(de.fabric(),d,ie+.9,m,2,.12,.9,-2.8+Math.PI/2);let[g,x]=Ft(.3,5.3);n.round(de.darkSteel(),g,ie+.45,x,1.4,.35,.45,-.3),n.cyl(de.frame(),g+.4,ie+.75,x,.06,.8,8);let[f,p]=Ft(-.5,3.6);n.cyl(de.frame(),f,ie+.05,p,.75,.1,24),n.cyl(de.lampCool(),f,ie+.11,p,.55,.02,24);for(let P of[1.2,2.3,3.2,4.8]){let[N,D]=Ft(P,s-.9);n.cyl(de.trim(),N,ie+.35,D,.38,.7,14,0,0,0,1.2),n.ball(de.leafDark(),N,ie+1,D,.55,.65,.55)}n.build(t);let y=new ze;y.position.set(0,ie+1.35,0);let M=new Kt({color:"#7ef4e0",wireframe:!0,transparent:!0,opacity:.55});y.add(new Ce(new Nt(.42,12,6,0,Je,0,Math.PI/2),M));for(let P=0;P<5;P++){let N=new Ce(new Nt(.18,8,4,0,Je,0,Math.PI/2),M);N.position.set(Math.cos(P/5*Je)*.95,0,Math.sin(P/5*Je)*.95),y.add(N)}let _=new Ce(new Pt(1.2,1.2,.9,24,1,!0),new Kt({color:"#7ef4e0",transparent:!0,opacity:.08,side:Sn,depthWrite:!1}));_.position.y=-.1,y.add(_),t.add(y);let w=Na(.9,.55,192);w.mesh.position.set(...[Ft(2.8,s-.45)].flatMap(([P,N])=>[P,ie+1.9,N])),w.mesh.rotation.y=-2.8-Math.PI/2,t.add(w.mesh);let S=cs("\u{1F1E7}\u{1F1E9}","KHULNA SPACE CENTER","\u0996\u09C1\u09B2\u09A8\u09BE \u09AE\u09B9\u09BE\u0995\u09BE\u09B6 \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0",2.6),[v,b]=Ft(Math.PI*1.52,s-.45);S.position.set(v,ie+2.4,b),S.rotation.y=-Math.PI*1.52-Math.PI/2,t.add(S);let A=cs("\u{1F6E1}\uFE0F","STORM SHELTER","\u099D\u09A1\u09BC\u09C7\u09B0 \u0986\u09B6\u09CD\u09B0\u09AF\u09BC",2.3,{accent:"#5fb6e8"});A.position.set(c-1.9,ie+3.3,h-1.9),A.rotation.y=-Math.PI/4-Math.PI/2+Math.PI,t.add(A);let T=[ci(t,"#ffe2c0",-3,ie+6,3,14,24),ci(t,"#ffe2c0",3.5,ie+6,-3,14,24)];En(e.spots,i,"planner",0,0,2.6,{en:"Plan the base",bn:"\u0998\u09BE\u0981\u099F\u09BF\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE"}),En(e.spots,i,"wardrobe",...Ft(1.97,s-2.6),1.8,{en:"Suit locker",bn:"\u09B8\u09CD\u09AF\u09C1\u099F \u09B2\u0995\u09BE\u09B0"}),En(e.spots,i,"shelter",c,h,2,{en:"Storm shelter",bn:"\u099D\u09A1\u09BC\u09C7\u09B0 \u0986\u09B6\u09CD\u09B0\u09AF\u09BC"}),En(e.spots,i,"med",...Ft(2.8,s-3.4),1.6,{en:"Med bay",bn:"\u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0995\u0995\u09CD\u09B7"},"hold"),En(e.spots,i,"kitchen",...Ft(3.93,4.2),1.6,{en:"Have a snack",bn:"\u09A8\u09BE\u09B8\u09CD\u09A4\u09BE \u0996\u09BE\u0993"}),qn(e.colliders,i,0,0,1.5),qn(e.colliders,i,a,l,1.25);for(let P=0;P<12;P++){let N=P/12*Je;Math.abs(Math.atan2(Math.sin(N-Math.PI*1.25),Math.cos(N-Math.PI*1.25)))<.5||qn(e.colliders,i,c+Math.cos(N)*2.2,h+Math.sin(N)*2.2,.5)}e.waypoints.hub=[[0,2.6],[a*.7,l*.7],[c,h],[...Ft(-.8,6.5)],[...Ft(2.8,6.5)],[g-.6,x]],e.anchors.bike=[g,x],e.anchors.dock=[f,p],e.anchors.shelter=[c,h],e.anchors.leak={hub:[...Ft(-2.4,s-.4)]};let C=0;return{group:t,lights:T,animate(P,N,D){if(y.rotation.y=P*.5,M.opacity=.45+Math.sin(P*7)*.08+(Math.random()<.02?-.3:0),C+=N,C>.12&&D.near){C=0;let F=w.ctx,G=w.canvas.width,k=w.canvas.height;F.drawImage(w.canvas,-4,0),F.fillStyle="#10202a",F.fillRect(G-4,0,4,k);let Q=P*1.3%1,z=Q<.1?k*.2:Q<.15?k*.8:k*.55;F.fillStyle="#5ef08a",F.fillRect(G-4,z,4,3),w.update()}}}}function Bm(i,e,t=!1){let n=Ds(i),s=new Ze,r=new Ze,o=new Ze,a=i.r;s.box(de.darkSteel(),0,ie+.03,0,a*2-1,.04,2.2);let l=t?[-3.4,3.4,6.2]:[-8.4,-6,-3.2,3.2,6,8.4],c=t?["lettuce","tomato","sunflower"]:["rice","potato","lettuce","tomato","strawberry","sunflower"];l.forEach((w,S)=>{let v=Math.sqrt(Math.max(0,a*a-(Math.abs(w)+1.1)**2))-1.3;if(v<1)return;s.box(de.shellShade(),0,ie+.38,w,v*2,.75,1.6),s.box(de.soil(),0,ie+.77,w,v*2-.2,.04,1.4),s.box(de.trim(),0,ie+.7,w+.81,v*2,.1,.02),s.box(de.lampPink(),0,ie+3.4,w,v*2-.4,.06,.12),s.box(de.frame(),0,ie+3.47,w,v*2-.2,.05,.16);for(let A of[-v+.5,v-.5])s.cyl(de.frame(),A,ie+4.6,w,.02,2.2,4);let b=c[S];b==="rice"&&s.box(de.water(),0,ie+.8,w,v*2-.3,.05,1.3);for(let A=-v+.5;A<v-.3;A+=b==="rice"?.35:.85)for(let T of b==="rice"?[-.4,0,.4]:[-.3,.3]){let C=A,P=w+T,N=ie+.79,D=(C*7.1+P*3.7)%(Math.PI*2);if(b==="lettuce")for(let F=0;F<10;F++){let G=F>=6;lr(r,wn.lettuce(),C,N+.02,P,G?.18:.26,G?.12:.17,G?.45:1.05,D+F*2.4)}else if(b==="rice")for(let F=0;F<7;F++)lr(r,wn.rice(),C+(F%3-1)*.03,N,P,.55+F%3*.12,.025,.15+F%4*.12,D+F*.9);else if(b==="potato"){r.cyl(wn.stem(),C,N+.22,P,.02,.45,5);for(let F=0;F<14;F++)lr(r,F%3?wn.leaf():wn.leafDark(),C,N+.1+F%5*.08,P,.2,.11,.7+F%3*.25,D+F*2.39)}else if(b==="strawberry"){for(let F=0;F<9;F++)lr(r,wn.leaf(),C,N+.04,P,.15,.1,.9+F%3*.15,D+F*2.1);o.ball(wn.fruit(),C+.15,N+.06,P+.1,.05,.065,.05),o.ball(wn.fruit(),C-.12,N+.06,P-.08,.045,.06,.045)}else if(b==="tomato"){r.cyl(wn.stem(),C,N+.8,P,.022,1.6,6);for(let F=0;F<12;F++)lr(r,wn.leaf(),C,N+.25+F*.11,P,.24,.1,1.1,D+F*2.4);o.ball(wn.fruit(),C+.12,N+.9,P,.075),o.ball(wn.fruit(),C-.1,N+1.25,P+.05,.065),o.ball(wn.fruit(),C+.04,N+.62,P-.11,.06)}else if(b==="sunflower"){r.cyl(wn.stem(),C,N+.9,P,.03,1.8,6);for(let G=0;G<6;G++)lr(r,wn.leaf(),C,N+.35+G*.22,P,.28,.16,1,D+G*2.5);let F=new U(C,N+1.85,P);for(let G=0;G<16;G++){let k=G/16*Math.PI*2;lr(r,wn.petal(),F.x+Math.cos(k)*.1,F.y+Math.sin(k)*.1*.96,F.z+.03,.17,.06,0,0,-k+Math.PI/2*-1+Math.PI)}r.add(new Pt(.12,.12,.06,16),wn.seed(),C,F.y,P+.04,1,1,1,Math.PI/2)}}s.add(new Pt(.07,.07,v*2,8),hs.water(),0,ie+.88,w-.75,1,1,1,0,0,Math.PI/2)}),s.round(de.wood(),a-3.2,ie+.35,-1.9,1,.6,.8),s.ball(de.fruitRed(),a-3.35,ie+.72,-1.9,.14),s.ball(de.potato(),a-3.05,ie+.72,-1.75,.13),s.ball(de.fruitYellow(),a-3.1,ie+.72,-2.1,.12),s.box(de.frame(),-a+2.4,ie+1.1,1.9,.5,2.2,1.2),s.build(n),r.build(n,{shadows:!1});let h=o.build(n,{shadows:!1}),u=Na(1,.7,160);u.mesh.position.set(-a+2.67,ie+1.6,1.9),u.mesh.rotation.y=Math.PI/2,n.add(u.mesh);let d=[];for(let w of[-1,1]){let S=new ze;S.position.set(0,ie+2.6,w*(a-1));let v=new Ze;v.cyl(de.frame(),0,0,0,.15,.2,10,Math.PI/2);for(let b=0;b<4;b++)v.box(de.shell(),Math.cos(b*Math.PI/2)*.35,Math.sin(b*Math.PI/2)*.35,0,.5,.12,.03,0,0,b*Math.PI/2);v.build(S,{shadows:!1}),n.add(S),d.push(S)}let m=new Ze;m.box(de.frame(),0,ie+4.4,0,a*1.6,.1,.1),m.build(n);let g=new ze,x=new Ze;x.round(de.shell(),0,0,0,.7,.4,.6),x.box(de.trim(),0,-.1,.31,.5,.08,.02),x.cyl(de.steel(),0,-.6,0,.05,.9,8),x.box(de.lampCool(),0,.05,.31,.2,.08,.02),x.build(g);let f=new Ce(new _i(.14,.03,6,12,Math.PI),de.steel());f.position.y=-1.05,f.rotation.z=Math.PI,g.add(f),g.position.set(0,ie+4.15,0),n.add(g);let p=new Ii(new zt().setAttribute("position",new je(new Float32Array(720),3)),new Js({color:"#e6f6ff",size:.22,map:td(),transparent:!0,opacity:.5,depthWrite:!1}));p.frustumCulled=!1,n.add(p);let y=Array.from({length:240},(w,S)=>[Math.sin(S*12.9)*(a-2.5),l[S%l.length]??0,S*.618%1]),M=[ci(n,"#ff7fdc",-a*.35,ie+3,0,9,16),ci(n,"#ff9fe6",a*.35,ie+3,0,9,16)];t||(En(e.spots,i,"harvest",a-3.2,-.9,1.8,{en:"Harvest the crops",bn:"\u09AB\u09B8\u09B2 \u09A4\u09CB\u09B2\u09CB"},"hold"),En(e.spots,i,"climate",-a+3.3,1.9,1.6,{en:"Climate control",bn:"\u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE \u09A8\u09BF\u09AF\u09BC\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3"}),e.anchors.leak.greenhouse=ki(i,0,-a+.3)),l.forEach(w=>{let S=Math.sqrt(Math.max(0,a*a-(Math.abs(w)+1.1)**2))-1.3;S>=1&&id(e,i,0,w,S,.8)}),qn(e.colliders,i,a-3.2,-1.9,.6),e.waypoints[i.id]=[[a-2,0],[0,0],[-a+3,.6]];let _=0;return{group:n,lights:M,animate(w,S,v){for(let T of d)T.rotation.z=w*6;g.position.x=Math.sin(w*.23)*(a*.7),f.position.y=-1.05+Math.max(0,Math.sin(w*1.3))*.25;for(let T of h)T.visible=v.crops>.65;let b=p.geometry.attributes.position,A=w%9<3;if(p.visible=A&&v.near,p.visible){for(let T=0;T<y.length;T++){let[C,P,N]=y[T],D=(w+N*3)%3/3;b.setXYZ(T,C+Math.sin(w+T)*.2,ie+1+D*1.4,P+Math.cos(w*.7+T)*.3)}b.needsUpdate=!0}if(_-=S,_<=0&&v.near){_=.5;let T=u.ctx,C=u.canvas.width,P=u.canvas.height;T.fillStyle="#132029",T.fillRect(0,0,C,P),T.fillStyle=v.mold?"#ff8a7a":"#7ef4e0",T.font="bold 22px system-ui",T.fillText(v.mold?"HUMIDITY HIGH!":"CLIMATE OK",10,30),T.fillStyle="#fff1d9",T.font="18px system-ui",T.fillText(`\u{1F321} 22\xB0C  \u{1F4A7} ${v.mold?92:60}%`,10,62),T.fillText(`\u{1F331} ${Math.round(v.crops*100)}% grown`,10,90),u.update()}}}}function ub(i,e){let t=Ds(i),n=new Ze,s=[];for(let x of[-6.6,-3.9])for(let f=-5.2;f<=5.2;f+=2)n.round(de.indigo(),f,ie+1.15,x,1.7,2.3,.85),n.box(de.frame(),f,ie+2.35,x,1.75,.08,.9),s.push([f,x+.44]);let r=new Zn(new nn(1,1,1),new Kt({toneMapped:!1}),s.length*8),o=new Ct,a=0;for(let[x,f]of s)for(let p=0;p<8;p++)o.position.set(x,ie+.45+p*.22,f),o.scale.set(1.2,.14,.03),o.updateMatrix(),r.setMatrixAt(a++,o.matrix);t.add(r),n.box(de.frame(),-3.5,ie+.3,5.4,2.6,.6,1.4);let l=new Ce(new Pt(1,1,.5,32),de.steel());l.position.set(-3.5,ie+1.6,5.4),l.rotation.x=Math.PI/2,l.castShadow=!0;let c=new Ce(new nn(1.9,.1,.52),de.trim());l.add(c),t.add(l),n.round(de.shell(),3.6,ie+.5,5.6,2.8,1,1),n.box(de.darkSteel(),3.6,ie+1.05,5.4,2.6,.08,.7,0,-.3),n.box(de.frame(),1.8,ie+2.9,8.2,5.4,3,.2),n.box(de.frame(),-6.75,ie+1.5,4.6,.2,2,2.4),n.build(t);let h=Na(5,2.6,320);h.mesh.position.set(1.8,ie+2.9,8.08),h.mesh.rotation.y=Math.PI,t.add(h.mesh);let u=[];for(let x=0;x<6;x++){let f=new Ce(new nn(.22,.32,.08),new tt({color:"#b6ffb0",emissive:"#52e05c",emissiveIntensity:2}));f.position.set(-6.6,ie+1.9-Math.floor(x/3)*.7,3.8+x%3*.8),t.add(f),u.push(f)}let d=[ci(t,"#dff8ff",0,ie+4.4,-3,12,20),ci(t,"#dff8ff",0,ie+4.4,4,12,20)];En(e.spots,i,"breakers",-5.5,4.6,1.8,{en:"Breaker panel",bn:"\u09AC\u09CD\u09B0\u09C7\u0995\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2"}),En(e.spots,i,"powerdesk",3.6,4.4,1.6,{en:"Power report",bn:"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u0996\u09AC\u09B0"}),id(e,i,-.2,-6.6,6,.5),id(e,i,-.2,-3.9,6,.5),qn(e.colliders,i,-3.5,5.4,1.4),qn(e.colliders,i,3.6,5.6,1.3),e.anchors.leak.power=ki(i,0,-8.2),e.waypoints.power=[[5,0],[0,0],[3.6,4.2],[-4,-1.5]];let m=new Ne,g=0;return{group:t,lights:d,animate(x,f,p){l.rotation.y=x*(p.breakers?9:1);let y=p.tanks.power/100;for(let M=0;M<r.count;M++){let _=M%8,w=_/8<y,S=Math.max(0,1-Math.abs(x*1.5%1.6-_/8)*6)*(p.charging?1:0);m.set(p.breakers?w?y<.25?"#ff6b5b":y<.5?"#ffc34d":"#5ef08a":"#1d2b33":"#3a2a2a"),m.offsetHSL(0,0,S*.25),r.setColorAt(M,m)}r.instanceColor.needsUpdate=!0,u.forEach((M,_)=>{let w=p.surge&&(_%2===0||Math.sin(x*13+_)>.6);M.material.emissive.set(w?"#ff3b2f":"#52e05c")});for(let M of d)M.intensity=p.surge?4+Math.random()*18:12;if(g-=f,g<=0&&p.near){g=.25;let M=h.ctx,_=h.canvas.width,w=h.canvas.height;M.fillStyle="#0f1824",M.fillRect(0,0,_,w),M.font="bold 20px system-ui",M.fillStyle="#fff1d9",M.fillText("POWER FLOW",12,26);let S=[["\u2600\uFE0F Sun",50,70,p.rates.solar],["\u269B\uFE0F Reactor",50,130,p.rates.reactor],["\u{1F50B} Battery",160,100,p.tanks.power],["\u{1F3E0} Base",270,100,0]];M.font="15px system-ui";for(let[b,A,T,C]of S)M.fillStyle="#22344a",M.beginPath(),M.roundRect(A-40,T-18,80,36,8),M.fill(),M.fillStyle="#fff1d9",M.fillText(b,A-34,T-2),M.fillStyle="#7ef4e0",M.fillText(b.includes("Battery")?`${Math.round(C)}%`:b.includes("Base")?"using":`${C.toFixed(1)} kW`,A-34,T+14);let v=(b,A,T,C,P)=>{M.strokeStyle=P>.05?"#5ef0d6":"#33434f",M.lineWidth=4,M.setLineDash([10,8]),M.lineDashOffset=-x*40*Math.min(2,P),M.beginPath(),M.moveTo(b,A),M.lineTo(T,C),M.stroke(),M.setLineDash([])};v(90,70,120,95,p.rates.solar/10),v(90,130,120,105,p.rates.reactor/5),v(200,100,230,100,1),h.update()}}}}function db(i,e){let t=Ds(i),n=new Ze;n.round(de.steel(),-4.2,ie+1.4,-6.6,2.2,2.8,2),n.box(de.frame(),-4.2,ie+3,-6.6,1.2,.5,1.2),n.cyl(de.shellShade(),-1.2,ie+1.3,-6.8,1,2.6,24),n.cyl(de.lampWarm(),-1.2,ie+1.3,-5.79,.35,.06,16,Math.PI/2);for(let c=0;c<3;c++)n.cyl(de.shell(),1.4+c*.9,ie+1.2,-7.3,.36,2.4,16);n.add(new Pt(.1,.1,9,8),hs.water(),.3,ie+2.9,-8,1,1,1,0,0,Math.PI/2),n.round(de.indigo(),-3.6,ie+1.3,6.8,2.6,2.6,1.8),n.box(de.lampWarm(),-3.6,ie+1.5,5.88,1.6,.8,.05),n.cyl(de.glass(),.2,ie+1.3,7.1,.9,2.6,24);for(let c=0;c<3;c++)n.cyl(en("o2tank",()=>new tt({color:"#6fd17a",roughness:.4,metalness:.3})),3+c*1.1,ie+1.3,7.6,.45,2.6,18);n.add(new Pt(.1,.1,9,8),hs.oxygen(),.3,ie+2.9,8.2,1,1,1,0,0,Math.PI/2),n.build(t);let s=[];for(let c of[-3.4,-6.8]){let h=new Ce(new Pt(.85,.85,2.8,24,1,!0),de.glass());h.position.set(4.9,ie+1.4,c),t.add(h);let u=new Ce(new Pt(.8,.8,1,24),de.water());u.position.set(4.9,ie,c),t.add(u),s.push(u)}let r=new zt().setAttribute("position",new je(new Float32Array(270),3)),o=new Ii(r,new Js({color:"#e8fbff",size:.12,map:td(),transparent:!0,opacity:.85,depthWrite:!1}));o.frustumCulled=!1,t.add(o);let a=[];for(let c=0;c<3;c++){let h=new Ce(new Pt(.38,.38,.25,16),new tt({color:"#6fc1ff",emissive:"#2a7bbf",emissiveIntensity:1}));h.position.set(1.4+c*.9,ie+2.5,-7.3),t.add(h),a.push(h)}let l=[ci(t,"#bfe8ff",0,ie+4.4,-4,12,18),ci(t,"#ffe2c0",0,ie+4.4,4,12,18)];En(e.spots,i,"filter",2.3,-5.6,1.8,{en:"Water filters",bn:"\u09AA\u09BE\u09A8\u09BF\u09B0 \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0"}),En(e.spots,i,"moxie",-3.6,5,1.6,{en:"Oxygen maker",bn:"\u0985\u0995\u09CD\u09B8\u09BF\u099C\u09C7\u09A8 \u09AF\u09A8\u09CD\u09A4\u09CD\u09B0"});for(let[c,h,u]of[[-4.2,-6.6,1.3],[-1.2,-6.8,1.1],[2.3,-7.3,1.3],[4.9,-3.4,.9],[4.9,-6.8,.9],[-3.6,6.8,1.4],[.2,7.1,1],[4.1,7.6,1.5]])qn(e.colliders,i,c,h,u);return e.anchors.leak.life=ki(i,0,9.2),e.waypoints.life=[[5,0],[0,0],[2.3,-4.8],[-3.6,4.6]],{group:t,lights:l,animate(c,h,u){if(s.forEach((d,m)=>{let g=ht(u.tanks.water/100,.05,1)*2.6;d.scale.y=g+Math.sin(c*2+m)*.03,d.position.y=ie+.1+d.scale.y/2}),a.forEach((d,m)=>d.material.emissive.set(u.filterClog?Math.sin(c*6+m)>0?"#ff3b2f":"#5a2a1a":"#2a7bbf")),u.near){let d=r.attributes.position;for(let m=0;m<90;m++){let g=(c*.6+m*.137)%1;d.setXYZ(m,.2+Math.sin(m*7.1)*.6,ie+.2+g*2.3,7.1+Math.cos(m*3.3)*.6)}d.needsUpdate=!0}}}}function fb(i,e){let t=Ds(i),n=new Ze;n.box(de.hazard(),-1.5,ie+.02,-2.6,8,.02,.2),n.box(de.hazard(),-1.5,ie+.02,2.6,8,.02,.2),n.box(de.wood(),3.6,ie+.9,-7.4,4.2,.12,1.2),n.box(de.frame(),3.6,ie+.45,-7.4,4,.9,1),n.box(de.shellShade(),3.6,ie+2.4,-8.1,4.4,2,.08);for(let m=0;m<7;m++)n.box(de.steel(),1.9+m*.55,ie+2.3+m%2*.3,-8,.08,.6,.06);for(let m=-6;m<=-1;m+=1.25)for(let g=0;g<3;g++)n.round(de.wood(),m,ie+.42+g*.82,7.8,1.1,.75,.75);for(let m=0;m<3;m++)n.cyl(de.rubber(),-6.2,ie+.3+m*.6,-6.8,.55,.45,18);n.round(de.shell(),4.6,ie+1.2,6.3,2.4,2.4,2),n.box(de.glass(),4.6,ie+1.5,5.25,2,1.6,.05),n.round(de.shellShade(),-2.2,ie+.6,7,.8,1.2,.8),n.build(t);let s=new Ce(new nn(.3,.3,.3),de.trim());s.position.set(4.6,ie+1.8,6.3),t.add(s);let r=new Ce(new Pt(.5,.5,1,20),de.rubber());r.rotation.x=Math.PI/2,r.position.set(4.6,ie+.8,6.3),t.add(r);let o=new ze;o.position.set(.5,ie,6.6);let a=new ze,l=new ze,c=new Ze;c.cyl(de.frame(),0,.2,0,.45,.4,16),c.build(o);let h=new Ze;h.round(de.trim(),0,.8,0,.3,1.6,.3),h.build(a),a.position.y=.4,l.position.y=1.6;let u=new Ze;u.round(de.shell(),0,.6,0,.25,1.2,.25),u.ball(de.lampCool(),0,1.25,0,.12),u.build(l),a.add(l),o.add(a),t.add(o);let d=[ci(t,"#ffe2c0",0,ie+5.4,0,16,24)];En(e.spots,i,"printer",3.4,5,1.7,{en:"3D printer",bn:"\u09A5\u09CD\u09B0\u09BF\u09A1\u09BF \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BE\u09B0"});for(let[m,g,x]of[[3.6,-7.4,1.4],[4.6,6.3,1.4],[.5,6.6,.6],[-6.2,-6.8,.6],[-3.5,7.8,1.6],[-2.2,7,.6]])qn(e.colliders,i,m,g,x);return e.anchors.roverPark=ki(i,-1.5,0),e.anchors.roverDoor=ki(i,-i.hd-6,0),e.anchors.roverFacing=i.facing+Math.PI,e.anchors.leak.garage=ki(i,2,-8.3),e.waypoints.garage=[[6,0],[1,-2],[3.4,-5.8],[2,4.6]],{group:t,lights:d,animate(m){let g=m/30%1;r.scale.y=.05+g*.4,r.position.y=ie+.8,s.position.x=4.6+Math.sin(m*3)*.4,s.position.z=6.3+Math.cos(m*2.3)*.4,a.rotation.z=Math.sin(m*.7)*.5,l.rotation.z=Math.sin(m*1.1+1)*.8,o.rotation.y=Math.sin(m*.4)*1.2}}}function pb(i,e,t){let n=Ds(i),s=new Ze,r=i.r;s.cyl(de.frame(),0,ie+.45,0,.9,.9,24),s.cyl(de.lampCool(),0,ie+.92,0,.7,.03,24);for(let v of[-1,1]){let b=v*Math.PI/2,[A,T]=Ft(b,r-.9);for(let C=0;C<3;C++)s.box(de.wood(),A,ie+.6+C*.7,T,3.6,.06,.6,-b+Math.PI/2);s.box(de.frame(),A,ie+1.3,T,3.7,2.6,.05,-b+Math.PI/2)}let[o,a]=Ft(1.15,r-1.6);s.box(de.shell(),o,ie+.85,a,2,.08,1,-1.15+Math.PI/2),s.box(de.frame(),o,ie+.42,a,1.8,.84,.9,-1.15+Math.PI/2),s.cyl(de.darkSteel(),o,ie+1.25,a,.12,.7,10);let[l,c]=Ft(-1.95,r-1.6);s.box(de.shell(),l,ie+.85,c,2,.08,1,1.95+Math.PI/2),s.box(de.frame(),l,ie+.42,c,1.8,.84,.9,1.95+Math.PI/2),s.cyl(de.steel(),l+.4,ie+1.4,c,.04,1.1,6);let[h,u]=Ft(-1,r-2.4);s.ball(de.shellShade(),h,ie+.1,u,.55,.45,.55),s.build(n);let d=new Ce(new Nt(.85,48,24),new tt({map:t??null,color:t?"#ffffff":"#c1704f",roughness:.9,emissive:"#3a1a10",emissiveIntensity:.25}));d.position.set(0,ie+2,0),n.add(d);let m=new Ce(new _i(1.1,.025,6,48),de.lampCool());m.position.copy(d.position),m.rotation.x=Math.PI/2.4,n.add(m);let g=Na(1.6,.9,256),[x,f]=Ft(Math.PI*.75,r-.5);g.mesh.position.set(x,ie+2,f),g.mesh.rotation.y=-Math.PI*.75-Math.PI/2,n.add(g.mesh);let p=new Zn(new si(.16,0),new tt({vertexColors:!1,color:"#ad765d",flatShading:!0}),30),y=new Ct,M=0;for(let v of[-1,1]){let b=v*Math.PI/2;for(let A=0;A<3;A++)for(let T=0;T<5;T++){let C=(T-2)*.65,[P,N]=Ft(b,r-.95);y.position.set(P+Math.cos(b+Math.PI/2)*C,ie+.75+A*.7,N+Math.sin(b+Math.PI/2)*C),y.rotation.set(T,A,T+A),y.updateMatrix(),p.setMatrixAt(M,y.matrix),p.setColorAt(M,new Ne().setHSL(.04+M%5*.015,.4,.35+M%3*.08)),M++}}n.add(p);let _=new Ce(new nn(.02,.4,.02),de.trim());_.position.set(h,ie+.75,u),n.add(_);let w=[ci(n,"#d6f3ff",0,ie+4.6,0,12,18)];En(e.spots,i,"globe",1.6,0,2.2,{en:"Mars globe: travel",bn:"\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u0997\u09CD\u09B2\u09CB\u09AC: \u09AD\u09CD\u09B0\u09AE\u09A3"}),En(e.spots,i,"radio",...Ft(-1.95,r-3),1.6,{en:"Call Earth",bn:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u0995\u09C7 \u0995\u09B2 \u0995\u09B0\u09CB"}),En(e.spots,i,"microscope",...Ft(1.15,r-3),1.6,{en:"Microscope",bn:"\u0985\u09A3\u09C1\u09AC\u09C0\u0995\u09CD\u09B7\u09A3 \u09AF\u09A8\u09CD\u09A4\u09CD\u09B0"}),qn(e.colliders,i,0,0,1),qn(e.colliders,i,o,a,1),qn(e.colliders,i,l,c,1),e.anchors.leak.lab=ki(i,...Ft(2.4,r-.3)),e.waypoints.lab=[[r-2,0],[-1.8,1.4],[...Ft(1.15,r-3)],[...Ft(-1.95,r-3)]];let S=0;return{group:n,lights:w,weather:g,animate(v,b,A){if(d.rotation.y=v*.25,m.rotation.z=v*.4,_.rotation.z=Math.sin(v*13)*.1*(.3+Math.sin(v*.7)**8),p.count=Math.min(30,A.samples),S-=b,S<=0&&A.near&&A.clock){S=1;let T=g.ctx,C=g.canvas.width,P=g.canvas.height;T.fillStyle="#0f1824",T.fillRect(0,0,C,P),T.fillStyle="#7ef4e0",T.font="bold 18px system-ui",T.fillText("REAL MARS TODAY",10,24),T.fillStyle="#fff1d9",T.font="15px system-ui",T.fillText(`Mars Year ${A.clock.marsYear} \xB7 Sol ${A.clock.sol}`,10,50),T.fillText(`Season: northern ${A.clock.northernSeason}`,10,72),T.fillText(`Earth is ${(A.earth.km/1e6).toFixed(0)} million km away`,10,94),T.fillText(`Radio takes ${A.earth.lightMinutes.toFixed(1)} minutes`,10,116),T.fillStyle=A.clock.dustSeason?"#ffb23a":"#9ad7a0",T.fillText(A.clock.dustSeason?"Dust storm season!":"Calm season",10,138),g.update()}}}}function mb(i,e){let t=Ds(i),n=new Ze;n.cyl(de.frame(),0,ie+.6,0,.8,1.2,16),n.build(t);let s=new ze;s.position.set(0,ie+1.6,0);let r=new Ce(new Pt(.45,.55,3.2,20),de.shell());r.rotation.z=Math.PI/3,r.position.y=.6,s.add(r),t.add(s);let o=[ci(t,"#c9b8ff",0,ie+4,0,9,14)];return En(e.spots,i,"telescope",1.5,0,1.8,{en:"Telescope",bn:"\u09A6\u09C2\u09B0\u09AC\u09C0\u09A8"}),qn(e.colliders,i,0,0,1),{group:t,lights:o,animate(a){s.rotation.y=a*.1}}}function gb(i,e){let t=Ds(i),n=new Ze;n.cyl(de.frame(),-2.5,ie+.35,2,2,.7,24);let s=["#ff6b6b","#ffd166","#06d6a0","#4cc9f0","#b07ad6"];for(let l=0;l<60;l++){let c=l*2.4,h=Math.sqrt(l/60)*1.7;n.ball(en(`ball-${l%5}`,()=>new tt({color:s[l%5],roughness:.5})),-2.5+Math.cos(c)*h,ie+.7+l%3*.12,2+Math.sin(c)*h,.17)}n.cyl(de.wood(),2.6,ie+1.4,-2,.25,2.8,12),n.cyl(de.fabricWarm(),2.6,ie+2.9,-2,1,.15,20),n.cyl(de.fabric(),2.6,ie+1.6,-2,.8,.12,20),n.build(t);let r=new Ce(new Pt(1.4,1.4,.1,24),de.indigo());r.position.set(1.5,ie+.6,3),t.add(r);let o=new Ce(new Nt(.3,14,10),de.fabricWarm());t.add(o);let a=[ci(t,"#ffd6a8",0,ie+4,0,10,16)];return En(e.spots,i,"trampoline",1.5,3,1.6,{en:"Bounce!",bn:"\u09B2\u09BE\u09AB\u09BE\u0993!"}),qn(e.colliders,i,-2.5,2,2),qn(e.colliders,i,2.6,-2,1),{group:t,lights:a,animate(l){o.position.set(Math.cos(l*.8)*3.5,ie+.3,Math.sin(l*.8)*3.5-1),o.rotation.z=-l*2.5,r.scale.y=1+Math.sin(l*6)*.3}}}function Gm(i,e,{marsTexture:t}={}){let n={spots:[],colliders:[],segs:[],waypoints:{},anchors:{leak:{}}},s=[];for(let r of e){let o={hub:hb,greenhouse:(l,c)=>Bm(l,c,!1),power:ub,life:db,garage:fb,lab:(l,c)=>pb(l,c,t),greenhouse2:(l,c)=>Bm(l,c,!0),observatory:mb,playroom:gb}[r.type];if(!o)continue;let a=o(r,n);i.add(a.group),s.push({id:r.id,m:r,...a})}return{list:s,...n}}function Vm(i,e){for(let t of i)for(let n of t.lights)n.visible=t.id===e}function xb(){let i=new ze,e=new Ze;e.box(be.frame(),0,-.05,0,3.4,.08,2.2),e.build(i);let t=new Ce(new cn(3.3,2.1).rotateX(-Math.PI/2),be.solarCell());return t.position.y=0,t.receiveShadow=!0,i.add(t),i}function Wm(i,e,t,{extraSpots:n,extraColliders:s}){let r=new ze;i.add(r);let o=[],a=n,l=s,c=[],h=[Ht.solarFarm,...t.includes("solar2")?[Ht.solarFarm2]:[]];for(let re of h){let q=new Ze;for(let ee=0;ee<re.cols;ee++)for(let K=0;K<re.rows;K++){let pe=at(re.x0,re.x1,re.cols>1?ee/(re.cols-1):.5),he=at(re.z0,re.z1,re.rows>1?K/(re.rows-1):.5),He=e(pe,he);q.cyl(be.shellShade(),pe,He+.15,he,.45,.3,12),q.cyl(be.frame(),pe,He+1.1,he,.12,1.8,8);let De=new ze;De.position.set(pe,He+2.05,he);let it=xb();De.add(it),r.add(De),c.push({mount:De,pivot:it}),l.push({x:pe,z:he,r:.45})}for(let ee=0;ee<re.rows;ee++){let K=at(re.z0,re.z1,re.rows>1?ee/(re.rows-1):.5);a.push({id:`panels-${a.filter(pe=>pe.id.startsWith("panels")).length}`,x:re.x0-2.2,z:K,r:2.2,verb:"hold",label:{en:"Brush the panels",bn:"\u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09AC\u09CD\u09B0\u09BE\u09B6 \u0995\u09B0\u09CB"}})}q.build(r)}let u=cs("\u2600\uFE0F","SOLAR FARM","\u09B8\u09CB\u09B2\u09BE\u09B0 \u0996\u09BE\u09AE\u09BE\u09B0",4);u.position.set(Ht.solarFarm.x0-3,e(Ht.solarFarm.x0-3,-21)+2.6,-21),u.rotation.y=-Math.PI/2+.4,r.add(u);let d=new Ze;d.cyl(be.frame(),Ht.solarFarm.x0-3,e(Ht.solarFarm.x0-3,-21)+1,-21,.08,2,8),d.build(r);let m=new Ze,g=re=>e(re,.6)+.12;for(let re=32.5;re<Ht.solarFarm.x0;re+=2)m.add(new Pt(.12,.12,2.02,6),hs.power(),re+1,g(re+1),.6,1,1,1,0,0,Math.PI/2);for(let re=Ht.solarFarm.z0;re<Ht.solarFarm.z1;re+=2)m.add(new Pt(.1,.1,2.02,6),hs.power(),Ht.solarFarm.x0-1,e(Ht.solarFarm.x0-1,re+1)+.1,re+1,1,1,1,Math.PI/2);m.build(r,{shadows:!1});let x=Ht.iceDrill,f=e(x.x,x.z),p=new Ze;for(let re=0;re<3;re++){let q=re/3*Je;p.box(be.trim(),x.x+Math.cos(q)*1.4,f+3.2,x.z+Math.sin(q)*1.4,.22,6.6,.22,-q,0,.2)}p.round(be.shell(),x.x,f+6.4,x.z,1.4,.9,1.4),p.round(be.indigo(),x.x+2.6,f+.8,x.z+1.2,2.4,1.6,1.8),p.cyl(en("ice",()=>new tt({color:"#dff4ff",roughness:.25,emissive:"#6fb7d8",emissiveIntensity:.2})),x.x+2.8,f+.4,x.z-2.2,1.2,.8,10,0,0,0,.3),p.build(r);let y=new ze;y.position.set(x.x,f,x.z);let M=new Ze;M.cyl(be.steel(),0,3.2,0,.16,6.2,10);for(let re=0;re<8;re++)M.box(be.darkSteel(),0,.6+re*.7,0,.5,.06,.14,re*.8);M.build(y),r.add(y),l.push({x:x.x,z:x.z,r:1.8},{x:x.x+2.6,z:x.z+1.2,r:1.5}),a.push({id:"drill",x:x.x+2.6,z:x.z+3.4,r:2.2,verb:"tap",label:{en:"Ice drill",bn:"\u09AC\u09B0\u09AB \u09A1\u09CD\u09B0\u09BF\u09B2"}});let _=new U(x.x+3.5,f+1.2,x.z),w=new U(-36.5,e(-36.5,0)+1.4,0),S=new Ze,v=10;for(let re=0;re<v;re++){let q=_.clone().lerp(w,re/v),ee=_.clone().lerp(w,(re+1)/v),K=q.clone().add(ee).multiplyScalar(.5),pe=q.distanceTo(ee),he=Math.atan2(ee.z-q.z,ee.x-q.x);S.add(new Pt(.32,.32,pe,10,1,!0),be.glass(),K.x,K.y,K.z,1,1,1,0,-he,Math.PI/2),S.box(be.frame(),K.x,e(K.x,K.z)+(K.y-e(K.x,K.z))/2,K.z,.12,K.y-e(K.x,K.z),.12)}S.build(r,{shadows:!1});let b=new Zn(new si(.18,0),en("ice"),12);r.add(b);let A=Ht.comms,T=e(A.x,A.z),C=new Ze;for(let re=0;re<4;re++){let q=re/4*Je+Math.PI/4;C.box(be.frame(),A.x+Math.cos(q)*1,T+8,A.z+Math.sin(q)*1,.14,16,.14,-q,0,0)}for(let re=1;re<16;re+=1.6)for(let q=0;q<4;q++){let ee=q/4*Je+Math.PI/4,K=ee+Math.PI/2,pe=A.x+Math.cos(ee)*1,he=A.z+Math.sin(ee)*1,He=A.x+Math.cos(K)*1,De=A.z+Math.sin(K)*1;C.box(be.frame(),(pe+He)/2,T+re,(he+De)/2,Math.hypot(He-pe,De-he),.07,.07,-Math.atan2(De-he,He-pe))}C.round(be.shell(),A.x+2.6,T+1.1,A.z,2.6,2.2,2.2),C.build(r);let P=new ze;P.position.set(A.x,T+16.3,A.z);let N=new ze;P.add(N);let D=new Ce(new Nt(2.4,32,12,0,Je,0,1),new tt({color:"#e7e1da",roughness:.45,metalness:.25,side:Sn}));D.rotation.x=-Math.PI/2,D.position.z=2,D.castShadow=!0,N.add(D);let F=new Ce(new Pt(.05,.05,2,6),be.frame());F.rotation.x=Math.PI/2,F.position.z=.4,N.add(F),r.add(P);let G=un("#ff4b3a",2.4,.9);G.position.set(A.x,T+17.8,A.z),r.add(G),l.push({x:A.x,z:A.z,r:1.4},{x:A.x+2.6,z:A.z,r:1.5}),a.push({id:"dish",x:A.x+2.6,z:A.z+2.4,r:2.2,verb:"tap",label:{en:"Radio dish",bn:"\u09B0\u09C7\u09A1\u09BF\u0993 \u09A1\u09BF\u09B6"}});let k=Ht.landingPad,Q=e(k.x,k.z),z=new Ze;z.cyl(en("pad",()=>new tt({color:"#7d7a80",roughness:.85})),k.x,Q+.12,k.z,k.r,.3,48),z.cyl(be.trim(),k.x,Q+.28,k.z,k.r*.55,.03,48),z.cyl(en("pad"),k.x,Q+.3,k.z,k.r*.5,.03,48);let V=k.x+3,W=k.z-2;z.cyl(be.shell(),V,Q+3.6,W,1.6,3.6,20,0,0,0,.75),z.cyl(be.indigo(),V,Q+5.7,W,.9,.8,18,0,0,0,.4),z.cyl(be.darkSteel(),V,Q+1.5,W,1.2,.8,16,0,0,0,.7);for(let re=0;re<4;re++){let q=re/4*Je;z.box(be.frame(),V+Math.cos(q)*1.9,Q+1.2,W+Math.sin(q)*1.9,.14,2.6,.14,-q,0,.45),z.cyl(be.frame(),V+Math.cos(q)*2.5,Q+.1,W+Math.sin(q)*2.5,.4,.12,10)}z.build(r);let fe=[];for(let re=0;re<16;re++){let q=re/16*Je,ee=un("#ffcf8a",1,0);ee.position.set(k.x+Math.cos(q)*(k.r-.3),Q+.45,k.z+Math.sin(q)*(k.r-.3)),r.add(ee),fe.push(ee)}l.push({x:V,z:W,r:2.6}),a.push({id:"pad",x:k.x-2,z:k.z+2,r:3,verb:"tap",label:{en:"Landing pad",bn:"\u0985\u09AC\u09A4\u09B0\u09A3 \u09AA\u09CD\u09AF\u09BE\u09A1"}});let j=Ht.weather,X=e(j.x,j.z),oe=new Ze;oe.cyl(be.frame(),j.x,X+1.6,j.z,.06,3.2,8),oe.round(be.shell(),j.x,X+.4,j.z,.7,.8,.5),oe.box(be.shell(),j.x,X+2.4,j.z,.8,.06,.06),oe.build(r);let _e=new ze;_e.position.set(j.x,X+3.25,j.z);for(let re=0;re<3;re++){let q=new Ce(new nn(.5,.03,.03),be.frame());q.position.x=.25;let ee=new Ce(new Nt(.09,8,6,0,Math.PI),be.trim());ee.position.set(.5,0,0);let K=new ze;K.rotation.y=re/3*Je,K.add(q,ee),_e.add(K)}r.add(_e),l.push({x:j.x,z:j.z,r:.5}),a.push({id:"weather",x:j.x+1.4,z:j.z+1,r:1.8,verb:"tap",label:{en:"Weather station",bn:"\u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0"}});let Te=[];for(let[re,q,ee,K]of[[-11,11,-40,40],[-36,0,-48,8],[36,0,39,0],[0,37,0,50],[18,-30,20,-42]]){let pe=Math.max(1,Math.floor(Math.hypot(ee-re,K-q)/9));for(let he=0;he<=pe;he++){let He=he/pe,De=at(re,ee,He)+1.8,it=at(q,K,He)+1.8;Te.push([De,it])}}let ve=new Ze,ke=[];for(let[re,q]of Te){let ee=e(re,q);ve.cyl(be.frame(),re,ee+1.6,q,.06,3.2,8),ve.box(be.shell(),re,ee+3.25,q,.5,.14,.3);let K=un("#ffd9a0",2.2,0);K.position.set(re,ee+3.1,q),r.add(K),ke.push(K),l.push({x:re,z:q,r:.25})}ve.build(r);let ut={};t.includes("reactor")&&(ut.reactor=vb(r,e,l,a)),t.includes("fuel")&&(ut.fuel=yb(r,e,l,a)),t.includes("printer")&&(ut.printer=_b(r,e,l,a));let Oe=new Ct,ot=new U;return{group:r,panels:c,update(re,q,ee){let K=ee.sunDir,pe=K.y>.03&&ee.storm<.5,he=Math.atan2(K.x,K.z),He=pe?Math.PI/2-Math.asin(ht(K.y,0,1)):0;for(let Xe of c)Xe.mount.rotation.y=pe?at(Xe.mount.rotation.y,he,.03):Xe.mount.rotation.y,Xe.pivot.rotation.x=at(Xe.pivot.rotation.x,He*.85,.03);be.solarCell().color.setRGB(1-ee.dust*.45,1-ee.dust*.55,1-ee.dust*.68);let De=!ee.drillJam;y.rotation.y+=q*(De?4:0),y.position.y=f-(De?Math.sin(re*.7)*.3+.3:0)+(ee.drillJam?Math.sin(re*40)*.03:0);for(let Xe=0;Xe<b.count;Xe++){let mt=De?(re*.05+Xe/b.count)%1:Xe/b.count;ot.copy(_).lerp(w,mt),Oe.position.copy(ot),Oe.rotation.set(Xe,re*(De?1:0),Xe*2),Oe.updateMatrix(),b.setMatrixAt(Xe,Oe.matrix)}b.instanceMatrix.needsUpdate=!0;let it=ee.earthDir;P.rotation.y=Math.atan2(it.x,it.z)+(ee.comms?Math.sin(re*.8)*.9:0),N.rotation.x=-Math.asin(ht(it.y,-.2,.9))+(ee.comms?.4:0),G.material.opacity=re%1.6<.5?.95:.1,fe.forEach((Xe,mt)=>{Xe.material.opacity=(Math.floor(re*8)%16===mt?1:.25)*(.3+ee.night*.7)}),_e.rotation.y+=q*(3+ee.storm*14+Math.sin(re*.3)*1.5);for(let Xe of ke)Xe.material.opacity=ee.night*.85;for(let Xe of Object.values(ut))Xe.update?.(re,q,ee)}}}function vb(i,e,t,n){let s=Ht.reactor,r=e(s.x,s.z),o=new Ze;o.cyl(be.regolith(),s.x,r+.9,s.z,8.5,1.8,40,0,0,0,.92),o.cyl(be.shellShade(),s.x,r+2.4,s.z,1.2,3.6,20),o.cyl(be.trim(),s.x,r+4.3,s.z,1.25,.25,20),o.build(i);let a=new ze;a.position.set(s.x,r+3.4,s.z);let l=new tt({color:"#4a4e5c",roughness:.4,metalness:.5,emissive:"#ff5a2a",emissiveIntensity:.6});for(let h=0;h<8;h++){let u=new Ce(new nn(3.4,2.2,.06),l);u.position.set(Math.cos(h/8*Je)*2.9,0,Math.sin(h/8*Je)*2.9),u.rotation.y=-h/8*Je,a.add(u)}i.add(a);let c=cs("\u269B\uFE0F","FISSION POWER","\u09AA\u09BE\u09B0\u09AE\u09BE\u09A3\u09AC\u09BF\u0995 \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE",3.4);return c.position.set(s.x-8,r+2.2,s.z),c.rotation.y=-Math.PI/2,i.add(c),t.push({x:s.x,z:s.z,r:8.6}),n.push({id:"reactor",x:s.x-10,z:s.z,r:2.5,verb:"tap",label:{en:"Fission power unit",bn:"\u09AA\u09BE\u09B0\u09AE\u09BE\u09A3\u09AC\u09BF\u0995 \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u0987\u0989\u09A8\u09BF\u099F"}}),{update(h){l.emissiveIntensity=.5+Math.sin(h*1.4)*.2}}}function yb(i,e,t,n){let s=Ht.fuel,r=e(s.x,s.z),o=new Ze;for(let l=0;l<3;l++)o.cyl(en("fuelTank",()=>new tt({color:"#e9e6ee",roughness:.35,metalness:.4})),s.x+l*3,r+2.6,s.z,1.2,5.2,20);o.round(be.indigo(),s.x+3,r+.8,s.z+3.4,7,1.6,2.2),o.build(i);let a=un("#f5fbff",3,0);return a.position.set(s.x+6,r+5.6,s.z),i.add(a),t.push({x:s.x+3,z:s.z,r:4.6}),n.push({id:"fuel",x:s.x+3,z:s.z+6,r:2.4,verb:"tap",label:{en:"Rocket fuel plant",bn:"\u09B0\u0995\u09C7\u099F \u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u0995\u09BE\u09B0\u0996\u09BE\u09A8\u09BE"}}),{update(l){let c=l%7/7;a.material.opacity=c<.3?Math.sin(c/.3*Math.PI)*.6:0,a.position.y=r+5.6+c*3}}}function _b(i,e,t,n){let s=Ht.printer,r=e(s.x,s.z),o=new Ze;o.box(be.frame(),s.x,r+3.5,s.z-3,.2,7,.2),o.box(be.frame(),s.x,r+3.5,s.z+3,.2,7,.2),o.box(be.frame(),s.x,r+7,s.z,.25,.25,6.2),o.build(i);let a=new Ce(new nn(1.2,1,5.6),be.regolith());a.position.set(s.x+2.2,r,s.z),i.add(a);let l=new Ce(new Di(.25,.6,10),be.trim());return l.rotation.x=Math.PI,i.add(l),t.push({x:s.x+2.2,z:s.z,r:3}),n.push({id:"printerYard",x:s.x-2,z:s.z,r:2.2,verb:"tap",label:{en:"Brick printer",bn:"\u0987\u099F \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BE\u09B0"}}),{update(c){let h=c/60%1*2.4+.2;a.scale.y=h,a.position.y=r+h/2,l.position.set(s.x+2.2,r+h+.4,s.z+Math.sin(c*1.5)*2.6)}}}function Xm(i){let e=new ze,t=new ze;e.add(t);let n=new Ze;n.ball(It.shell(),0,0,0,.42,.38,.4),n.cyl(It.trim(),0,-.05,0,.43,.06,24),n.cyl(It.frame(),0,.38,0,.03,.3,6);for(let f of[-1,1])n.ball(It.indigo(),f*.44,-.02,0,.09,.16,.16);n.build(t);let s=document.createElement("canvas");s.width=128,s.height=80;let r=s.getContext("2d"),o=new Vn(s);o.colorSpace=Wt;let a=new Ce(new Nt(.4,24,16,-.9+Math.PI,1.8,1.05,.95),new Kt({map:o,toneMapped:!1}));a.rotation.y=Math.PI,t.add(a);let l=un("#7ef4e0",.35,1);l.position.y=.56,t.add(l);let c=un("#8fdcff",.6,.7);c.position.y=-.42,t.add(c),i.add(e);let h=2,u="happy",d=0,m="";function g(f){let p=`${f}-${u}-${d>0?Math.floor(d*8)%2:0}`;if(p!==m){m=p,r.fillStyle="#1b2433",r.fillRect(0,0,128,80),r.fillStyle=u==="worried"?"#ffb23a":"#7ef4e0";for(let y of[42,86])r.beginPath(),f?r.fillRect(y-12,34,24,4):r.ellipse(y,36,9,u==="worried"?9:13,0,0,Je),r.fill();r.strokeStyle=r.fillStyle,r.lineWidth=4,r.beginPath(),d>0&&Math.floor(d*8)%2?r.ellipse(64,60,8,6,0,0,Je):u==="worried"?(r.moveTo(54,64),r.lineTo(74,62)):r.arc(64,52,12,.3,Math.PI-.3),r.stroke(),o.needsUpdate=!0}}g(!1);let x=new U;return{root:e,say(f=2.5){d=f},setMood(f){u=f},update(f,p,y,M,_){let w=y;e.position.x=kt(e.position.x,w.x,3,f),e.position.z=kt(e.position.z,w.z,3,f),e.position.y=kt(e.position.y,w.y+(_?0:Math.sin(p*2.1)*.12),4,f),x.copy(M);let S=Math.atan2(x.x-e.position.x,x.z-e.position.z);e.rotation.y=Oi(e.rotation.y,S,5,f),t.rotation.z=_?0:Math.sin(p*1.3)*.08,t.position.y=d>0&&!_?Math.abs(Math.sin(p*14))*.04:0,d=Math.max(0,d-f),h-=f,h<0&&(h=2+Math.random()*3),g(h<.12),l.material.opacity=.5+.5*Math.abs(Math.sin(p*3)),c.scale.setScalar(.5+Math.sin(p*20)*.08)}}}var Mb=["#6b8fb5","#b07ad6","#5fbf8a"],bb=()=>Zp(Zc()).map((i,e)=>({...Jc(i),suit:"#e9dcd1",trim:Mb[e]}));function Sb(i,e){let t=i.find(r=>r.id==="hub"),n=new Map,s=new Map(no(i).map(r=>[r.to,r]));for(let r of i){let o=(e.waypoints[r.id]??[[0,0]]).map(([a,l])=>r.id==="hub"?[a,l]:ls(r,a,l));n.set(r.id,o)}return{path(r,o){if(r===o)return[];let a=[],l=u=>[t.x+Math.cos(u)*6.2,t.z+Math.sin(u)*6.2],c=u=>{let d=s.get(u);return[d.end,[(d.start[0]+d.end[0])/2,(d.start[1]+d.end[1])/2],d.start,l(d.angle)]},h=null;if(r!=="hub"&&s.has(r)&&(a.push(...c(r)),h=s.get(r).angle),o!=="hub"&&s.has(o)){let u=s.get(o);h!==null&&Math.abs(os(h,u.angle))>1.7&&a.push(l(h+os(h,u.angle)/2)),a.push(l(u.angle),u.start,[(u.start[0]+u.end[0])/2,(u.start[1]+u.end[1])/2],u.end)}return a},spots:r=>n.get(r)??[[0,0]]}}function qm(i,e,t,{onLeft:n}={}){let s=Sb(e,t),r=e.map(u=>u.id).filter(u=>t.waypoints[u]),o=[-1.42,-1,-.6],a=o.map(u=>[Math.cos(u)*9.5,Math.sin(u)*9.5]),l=[],c=bb().map((u,d)=>{let m=$c(i,u);m.setHelmet(!1);let g=s.spots("hub")[d%s.spots("hub").length];m.rig.position.set(g[0],We,g[1]);let x=wb();return i.add(x),l.push(x),{name:u.name,kitty:m,at:"hub",path:[],goal:null,wait:2+d*3,heading:0,task:null,sleeping:!1,z:x}});function h(u,d){if(d==="shelter")return{module:"hub",point:t.anchors.shelter.map((p,y)=>p+[.6,-.6,.3][u.index??0]*(y?-1:1)),task:"shelter"};if(d==="sleep"){let p=c.indexOf(u);return{module:"hub",point:a[p],task:"sleep"}}if(d.startsWith("help:")){let p=d.slice(5);if(r.includes(p))return{module:p,point:s.spots(p)[0],task:"point"}}let m=r[Math.floor(Math.random()*r.length)],g=s.spots(m),x=g[Math.floor(Math.random()*g.length)],f=m==="hub"&&Math.random()<.3?"bike":"work";return{module:m,point:f==="bike"?t.anchors.bike:x,task:f}}return{members:c,update(u,d,m,g){c.forEach((x,f)=>{x.index=f;let p=m==="normal"?null:m;p&&x.mode!==p&&(x.path=[],x.goal=null,x.wait=Math.random()*1.5,x.mode=p),!p&&x.mode&&(x.mode=null,x.wait=Math.random()*3),x.sleeping=!1;let y=0,M=x.kitty.rig.position;if(x.path.length){let[v,b]=x.path[0],A=v-M.x,T=b-M.z,C=Math.hypot(A,T),P=p==="shelter"?3.4:1.9;if(C<.25)x.path.shift(),x.path.length||(x.arrived=!0);else{let N=Math.min(C,P*u);M.x+=A/C*N,M.z+=T/C*N,y=P,x.heading=Oi(x.heading,Math.atan2(-A,-T),9,u)}}else if(x.goal?.task==="sleep"&&x.arrived&&(x.sleeping=!0),x.wait-=u,x.wait<=0&&!(x.goal?.task==="sleep"&&p==="sleep")&&!(x.goal?.task==="shelter"&&p==="shelter")){let v=h(x,p??"normal");x.path=[...s.path(x.at,v.module),v.point],x.goal=v,x.arrived=!1,x.at=v.module,x.wait=v.task==="bike"?18:6+Math.random()*12}let _=x.sleeping,w=x.kitty.rig;if(w.rotation.order="YXZ",_){let v=o[f],b=[Math.sin(Math.PI-v),Math.cos(Math.PI-v)];w.rotation.set(Math.PI/2,Math.PI-v,0),w.position.set(a[f][0]-b[0]*.85,We+.85,a[f][1]-b[1]*.85)}else w.rotation.set(0,x.heading,0),w.position.y=0;let S=x.goal?.task==="bike"&&x.arrived&&!x.path.length;x.kitty.animate(u,S?1.2:y,_?0:We+(S?.35:0),x.goal?.task==="work"&&x.arrived?.5+Math.sin(d*2+f)*.3:0,g),x.z.visible=_,_&&(x.z.position.set(M.x,1.9+(d*.4+f*.3)%1*.8,M.z),x.z.material.opacity=1-(d*.4+f*.3)%1)})}}}function wb(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.font="bold 40px system-ui",e.fillText("z",20,46);let t=new Vn(i),n=new Zs(new ys({map:t,transparent:!0,depthWrite:!1}));return n.scale.setScalar(.5),n}function oh(){let i=new ze,e=new ze;i.add(e);let t=new Ze;t.round(It.shell(),0,1.25,0,2.2,.55,3.4),t.box(It.indigo(),0,1.58,.3,2,.08,2.4),t.box(It.solarCell(),0,1.64,.3,1.9,.02,2.3),t.round(It.trim(),0,1.05,-1.75,2,.25,.2),t.cyl(It.frame(),.7,2.1,-1.2,.06,1.2,8),t.round(It.shell(),.7,2.8,-1.25,.5,.32,.3),t.box(It.window(),.7,2.82,-1.42,.38,.14,.04),t.cyl(It.frame(),-.7,2,1.2,.03,1,6),t.ball(It.lampCool(),-.7,2.52,1.2,.06);for(let r of[-1,1])t.box(It.frame(),r*1.2,.95,-.6,.12,.12,2,0,.35),t.box(It.frame(),r*1.2,.95,.9,.12,.12,1.4,0,-.3);t.ball(It.glass(),0,1.75,-.7,.55,.45,.55),t.build(e);let n=[];for(let r of[-1,1])for(let o of[-1.4,0,1.4]){let a=new ze;a.position.set(r*1.35,.42,o);let l=new Ze;l.cyl(It.rubber(),0,0,0,.42,.34,18,0,0,Math.PI/2),l.cyl(It.steel(),r*.05,0,0,.22,.36,12,0,0,Math.PI/2);for(let c=0;c<6;c++)l.box(It.darkSteel(),0,Math.cos(c/6*Je)*.42,Math.sin(c/6*Je)*.42,.36,.06,.1,0,c/6*Je);l.build(a),i.add(a),n.push(a)}let s=[un("#fff1d0",1.6,0),un("#fff1d0",1.6,0)];return s[0].position.set(-.7,1.15,-1.9),s[1].position.set(.7,1.15,-1.9),e.add(...s),{root:i,chassis:e,wheels:n,lights:s}}function $m(i,e,t,n,s){let r=Math.sin(n),o=Math.cos(n),a=(m,g)=>s(e+m*o+g*r,t-m*r+g*o),l=(a(-1.3,-1.4)+a(1.3,-1.4))/2,c=(a(-1.3,1.4)+a(1.3,1.4))/2,h=(a(-1.3,-1.4)+a(-1.3,1.4))/2,u=(a(1.3,-1.4)+a(1.3,1.4))/2;return{y:(l+c+h+u)/4,pitch:Math.atan2(l-c,2.8),roll:Math.atan2(h-u,2.6)}}function Ym(i,e,t){let n=oh();i.add(n.root);let s={x:0,z:0,heading:0,speed:0,driving:!1,dust:0},r=0;return{model:n,state:s,park(o,a,l){Object.assign(s,{x:o,z:a,heading:l,speed:0}),this.place(0)},place(o){let a=$m(n,s.x,s.z,s.heading,e);n.root.position.set(s.x,o?kt(n.root.position.y,a.y,12,o):a.y,s.z),n.root.rotation.set(0,s.heading,0),n.chassis.rotation.x=o?kt(n.chassis.rotation.x,-a.pitch,10,o):-a.pitch,n.chassis.rotation.z=o?kt(n.chassis.rotation.z,a.roll,10,o):a.roll},drive(o,a,l,{maxSpeed:c=7.5,night:h=0,reduced:u=!1}={}){s.speed=kt(s.speed,a*c,a?2.2:3.5,o),s.heading-=l*o*1.4*ht(Math.abs(s.speed)/3,.35,1)*Math.sign(s.speed||1);let d=s.x-Math.sin(s.heading)*s.speed*o,m=s.z-Math.cos(s.heading)*s.speed*o,g=t.resolve(d,m,1.7);Math.hypot(g.x-d,g.z-m)>.01&&(s.speed*=.6),s.x=g.x,s.z=g.z,this.place(o),r+=s.speed*o/.42;for(let x of n.wheels)x.rotation.x=-r;for(let x of n.lights)x.material.opacity=h*.9;return s.dust=u?0:ht(Math.abs(s.speed)/c,0,1),s},idle(o,a){s.speed=kt(s.speed,0,4,o);for(let l of n.lights)l.material.opacity=a*.5}}}function Zm(i,e,t){let n=oh();n.root.scale.setScalar(.75),i.add(n.root);let s=0,r=0,o=0,a=!1,l=t.map((h,u)=>Math.hypot(t[(u+1)%t.length][0]-h[0],t[(u+1)%t.length][1]-h[1])),c=l.reduce((h,u)=>h+u,0);return{model:n,get position(){return n.root.position},setStuck(h){a=h},update(h,u){a||(s=(s+h*3.2)%c);let d=s,m=0;for(;d>l[m];)d-=l[m],m++;let g=t[m],x=t[(m+1)%t.length],f=d/l[m],p=g[0]+(x[0]-g[0])*f,y=g[1]+(x[1]-g[1])*f;r=Oi(r,Math.atan2(-(x[0]-g[0]),-(x[1]-g[1])),3,h);let M=$m(n,p,y,r,e);n.root.position.set(p,M.y,y),n.root.rotation.set(0,r,0),n.chassis.rotation.x=-M.pitch,n.chassis.rotation.z=a?.25:M.roll,o+=(a?.4:3.2)*h/.42;for(let _ of n.wheels)_.rotation.x=-o;for(let _ of n.lights)_.material.opacity=u*.8}}}function sd(){let i=new ze,e=new Ze;e.round(It.shell(),0,0,0,.5,.4,.5),e.box(It.solarCell(),0,1.05,0,.7,.02,.45),e.cyl(It.frame(),0,.55,0,.04,1,8);for(let n=0;n<4;n++){let s=n/4*Je+Math.PI/4;e.box(It.frame(),Math.cos(s)*.4,-.45,Math.sin(s)*.4,.04,.8,.04,-s,0,.6)}e.box(It.window(),0,-.05,-.26,.16,.1,.02),e.build(i);let t=[];for(let[n,s]of[[.5,1],[.75,-1]]){let r=new ze;r.position.y=n;let o=new Ze;o.box(It.darkSteel(),0,0,0,2.4,.02,.16),o.build(r,{shadows:!1}),i.add(r),t.push({r,dir:s})}return{root:i,rotors:t}}function rd(i,e){let t=sd();i.add(t.root);let n={x:0,y:6,z:0,heading:0,vx:0,vz:0,vy:0,battery:1,flying:!1,controlled:!1},s=0;return{model:t,state:n,patrol(r,o,a){let l=o*.13,c=a.x+Math.sin(l)*34,h=a.z+Math.sin(l*2)*22,u=e(c,h)+11+Math.sin(o*.5)*2;n.x=kt(n.x,c,1.5,r),n.z=kt(n.z,h,1.5,r),n.y=kt(n.y,u,1.5,r),n.heading=Oi(n.heading,Math.atan2(-(c-n.x),-(h-n.z)),2,r),this.pose(r)},control(r,o,a,l,c){n.heading-=c*r*1.8;let h=Math.sin(n.heading),u=Math.cos(n.heading);n.vx=kt(n.vx,(-h*o+u*a)*9,3,r),n.vz=kt(n.vz,(-u*o-h*a)*9,3,r),n.vy=kt(n.vy,l*4,3,r),n.x=ht(n.x+n.vx*r,-160,160),n.z=ht(n.z+n.vz*r,-160,160);let d=e(n.x,n.z);n.y=ht(n.y+n.vy*r,d+.8,d+30),n.battery=Math.max(0,n.battery-r/80),this.pose(r,o,a)},pose(r,o=0,a=0){t.root.position.set(n.x,n.y,n.z),t.root.rotation.set(-o*.18,n.heading,-a*.18),s+=r*40;for(let{r:l,dir:c}of t.rotors)l.rotation.y=s*c}}}function Jm(i,e=3){let t=zi(e+9883),n=new zt,s=[],r=[];for(let l=0;l<900;l++)s.push(t()*100,t()**2*10,(t()-.5)*100),r.push(t());n.setAttribute("position",new je(s,3)),n.setAttribute("variation",new je(r,1));let o=new At({transparent:!0,depthWrite:!1,uniforms:{elapsed:{value:0},storm:{value:0},pixel:{value:1},inside:{value:0},center:{value:new U}},vertexShader:`
      attribute float variation;
      uniform float elapsed, storm, pixel;
      uniform vec3 center;
      varying float alpha;
      void main() {
        vec3 p = position;
        p.x = mod(p.x + elapsed * mix(0.8, 11.0, storm) * (0.6 + variation * 0.7) - center.x, 100.0) - 50.0 + center.x;
        p.z = mod(p.z - center.z + 50.0, 100.0) - 50.0 + center.z;
        p.y += center.y + cos(p.x * 0.12 + elapsed * 0.3 + variation * 81.0) * 0.35;
        vec4 v = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * v;
        gl_PointSize = clamp((170.0 * variation + 22.0) / max(1.0, -v.z), 1.0, 42.0) * pixel;
        alpha = smoothstep(0.7 - storm * 0.68, 1.0, variation) * mix(0.12, 0.42, storm)
          * smoothstep(1.5, 4.5, -v.z) * (1.0 - smoothstep(26.0, 60.0, -v.z));
      }`,fragmentShader:`
      uniform float storm, inside;
      varying float alpha;
      void main() {
        vec2 uv = (gl_PointCoord - 0.5) * vec2(1.0, 2.2 + storm * 5.0);
        float falloff = 1.0 - smoothstep(0.04, 0.51, length(uv));
        gl_FragColor = vec4(mix(vec3(0.83,0.59,0.44), vec3(0.9,0.6,0.37), storm), falloff * alpha * (1.0 - inside));
        #include <colorspace_fragment>
      }`}),a=new Ii(n,o);return a.frustumCulled=!1,i.add(a),o.uniforms}function Km(i,e,t=3,n=120,s=1){let r=zi(s+31),o=[],a=new cn(1.6,1).rotateX(-Math.PI/2),l=new Kt({color:"#4a2e26",transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),c=new Zn(a,l,400);c.count=0,c.frustumCulled=!1,i.add(c);let h=0,u=new Ct;for(let d=0;d<t;d++){let g=new zt,x=new Float32Array(420*3);for(let M=0;M<420;M++)x.set([r(),r(),r()],M*3);g.setAttribute("position",new je(new Float32Array(420*3),3)),g.setAttribute("seed",new je(x,3));let f=new At({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},tall:{value:14+r()*10},pixel:{value:1},fade:{value:1}},vertexShader:`
        attribute vec3 seed;
        uniform float time, tall, pixel;
        varying float a;
        void main() {
          float h = fract(seed.x + time * 0.12) * tall;
          float r = 0.35 + h * 0.16 + seed.z * 0.6;
          float ang = seed.y * 6.283 + time * (5.0 - h * 0.12);
          vec3 p = vec3(cos(ang) * r, h, sin(ang) * r);
          vec4 v = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * v;
          gl_PointSize = clamp(260.0 / max(1.0, -v.z), 1.0, 60.0) * pixel;
          a = (1.0 - h / tall) * 0.5 * smoothstep(0.0, 1.5, h);
        }`,fragmentShader:`
        uniform float fade;
        varying float a;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(0.72, 0.5, 0.38, a * fade * (1.0 - smoothstep(0.2, 0.5, d)));
          #include <colorspace_fragment>
        }`}),p=new Ii(g,f);p.frustumCulled=!1,i.add(p);let y=r()*Je;o.push({pts:p,mat:f,x:Math.cos(y)*n*.6,z:Math.sin(y)*n*.6,heading:r()*Je,life:r()*60,stamp:0})}return{devils:o,update(d,m,{avoid:g=[],reduced:x=!1,pixel:f=1}={}){for(let p of o){p.life+=d,p.heading+=Math.sin(m*.3+p.life)*d*.5;let y=3.2;p.x+=Math.cos(p.heading)*y*d,p.z+=Math.sin(p.heading)*y*d,Math.hypot(p.x,p.z)>n&&(p.heading=Math.atan2(-p.z,-p.x)+(Math.random()-.5));for(let w of g)Math.hypot(p.x-w.x,p.z-w.z)<w.r&&(p.heading=Math.atan2(p.z-w.z,p.x-w.x));let M=e(p.x,p.z);p.pts.position.set(p.x,M,p.z),p.mat.uniforms.time.value=x?0:m+p.life,p.mat.uniforms.pixel.value=f;let _=p.life%70/70;p.mat.uniforms.fade.value=ht(Math.min(_*6,(1-_)*6),0,1),p.stamp+=d,p.stamp>.35&&p.mat.uniforms.fade.value>.3&&(p.stamp=0,u.position.set(p.x,M+.04,p.z),u.rotation.y=-p.heading,u.scale.set(1,1,1),u.updateMatrix(),c.setMatrixAt(h,u.matrix),h=(h+1)%400,c.count=Math.max(c.count,h),c.instanceMatrix.needsUpdate=!0)}},nearest(d,m){let g=null;for(let x of o){let f=Math.hypot(x.x-d,x.z-m);x.mat.uniforms.fade.value>.3&&(!g||f<g.dist)&&(g={dist:f,devil:x})}return g}}}function jm(i,e=600){let t=new zt;t.setAttribute("position",new je(new Float32Array(e*3),3)),t.setAttribute("color",new je(new Float32Array(e*3),3)),t.setAttribute("alpha",new je(new Float32Array(e),1)),t.setAttribute("size",new je(new Float32Array(e),1));let n=new At({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{pixel:{value:1}},vertexShader:`
      attribute float alpha; attribute float size;
      uniform float pixel;
      varying float a; varying vec3 c;
      void main() {
        a = alpha; c = color;
        vec4 v = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * v;
        gl_PointSize = clamp(size * 300.0 / max(0.5, -v.z), 1.0, 80.0) * pixel;
      }`,fragmentShader:`
      varying float a; varying vec3 c;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(c, a * (1.0 - smoothstep(0.15, 0.5, d)));
        #include <colorspace_fragment>
      }`}),s=new Ii(t,n);s.frustumCulled=!1,i.add(s);let r=Array.from({length:e},()=>({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,size:.1,r:1,gg:1,b:1,grow:0})),o=0,a=new Ne;function l(c,h,u,{count:d=10,speed:m=2,up:g=1,gravity:x=-4,life:f=.8,size:p=.12,color:y="#ffd27a",spread:M=1,dir:_=null,grow:w=0}={}){a.set(y);for(let S=0;S<d;S++){let v=r[o];o=(o+1)%e;let b=Math.random()*Je,A=m*(.4+Math.random()*.6);v.x=c,v.y=h,v.z=u,_?(v.vx=_[0]*A+(Math.random()-.5)*M,v.vy=_[1]*A+(Math.random()-.5)*M,v.vz=_[2]*A+(Math.random()-.5)*M):(v.vx=Math.cos(b)*A*M,v.vz=Math.sin(b)*A*M,v.vy=g*A*(.5+Math.random())),v.g=x,v.life=v.max=f*(.6+Math.random()*.6),v.size=p*(.7+Math.random()*.6),v.grow=w,v.r=a.r,v.gg=a.g,v.b=a.b}}return{emit:l,update(c,h=1){n.uniforms.pixel.value=h;let u=t.attributes.position,d=t.attributes.alpha,m=t.attributes.color,g=t.attributes.size;for(let x=0;x<r.length;x++){let f=r[x];f.life>0&&(f.life-=c,f.vy+=f.g*c,f.x+=f.vx*c,f.y+=f.vy*c,f.z+=f.vz*c,f.size+=f.grow*c),u.setXYZ(x,f.x,f.y,f.z),d.setX(x,f.life>0?Math.min(1,f.life/f.max*1.5):0),m.setXYZ(x,f.r,f.gg,f.b),g.setX(x,f.size)}u.needsUpdate=d.needsUpdate=m.needsUpdate=g.needsUpdate=!0}}}function Qm(i){let e=new ze,t=new Ce(new Pt(.9,1.3,2.6,16),new tt({color:"#e9ded2",roughness:.5,metalness:.2}));t.position.y=1.5;let n=new Ce(new Di(.9,1,16),new tt({color:"#e3884c",roughness:.5}));n.position.y=3.3;let s=new Ce(new Di(.6,3.2,14,1,!0),new Kt({color:"#ffb35a",transparent:!0,opacity:.85,blending:ns,depthWrite:!1}));s.rotation.x=Math.PI,s.position.y=-1.5;let r=un("#ffb35a",7,.9);return r.position.y=-1,e.add(t,n,s,r),e.visible=!1,i.add(e),{group:e,flame:s,light:r,crate:t}}var Eb=["step-sand-1","step-sand-2","step-sand-3","step-sand-4","step-metal-1","step-metal-2","step-metal-3","step-metal-4","airlock","door","alarm","pickup","spark","thump","rocket","shutter","build","console","drill","hiss","wind-loop","hum-loop","water-loop","rover-loop","drone-loop","storm-loop","devil-loop","gust","meteor","rumble","geyser","flare","creak","sparkle","puff"],Tb=["wind","hum","water","rover","drone","storm","devil"];function e0(i=new URL("./audio/world/",import.meta.url)){let e=null,t=null,n=null,s=!0,r=new Map,o={},a=-1,l=(f,p)=>{s&&globalThis.astroSound?.play(f,p)};async function c(f){try{let p=await fetch(new URL(`${f}.wav`,i));if(!p.ok)return;r.set(f,await e.decodeAudioData(await p.arrayBuffer())),f.endsWith("-loop")&&h(f.slice(0,-5))}catch{}}function h(f){let p=o[f];!p||p.source||!r.has(`${f}-loop`)||(p.source=e.createBufferSource(),p.source.buffer=r.get(`${f}-loop`),p.source.loop=!0,p.source.connect(p.gain),p.source.start())}function u(){if(e){e.state==="suspended"&&e.resume();return}let f=window.AudioContext||window.webkitAudioContext;if(f){e=new f,t=e.createGain(),t.gain.value=s?.9:0,t.connect(e.destination),n=e.createBiquadFilter(),n.type="lowpass",n.frequency.value=2400,n.connect(t);for(let p of Tb){let y=e.createGain();y.gain.value=0,y.connect(["wind","storm","devil"].includes(p)?n:t),o[p]={gain:y,source:null}}for(let p of Eb)c(p)}}function d(f,{volume:p=1,rate:y=1,out:M=!1}={}){if(!e||!s)return;let _=r.get(f);if(!_)return;let w=e.createBufferSource(),S=e.createGain();w.buffer=_,w.playbackRate.value=y,S.gain.value=p,w.connect(S).connect(M?n:t),w.start()}let m={},g=(f,p,y)=>{let M=performance.now()/1e3;M-(m[f]??-9)<p||(m[f]=M,d(f,y))},x=(f,p,y=.4)=>{e&&o[f]&&o[f].gain.gain.setTargetAtTime(p,e.currentTime,y)};return{unlock:u,setEnabled(f){s=f,t&&(t.gain.value=f?.9:0)},get enabled(){return s},ambience(f,p,y=0,M=0){e&&(x("wind",(.35+p*.5)*(1-f*.85)),x("storm",p*.85*(1-f*.8),.8),p>.25&&Math.random()<p*.012&&g("gust",1.5,{volume:.3+p*.4,rate:.85+Math.random()*.3,out:f<.5}),x("hum",f*(.25+y*.5)),x("water",M*.5),n&&n.frequency.setTargetAtTime(f?9e3:2400,e.currentTime,.3))},vehicle(f,p){!e||!o[f]||(x(f,p>.01?.18+p*.5:0,.15),o[f].source&&o[f].source.playbackRate.setTargetAtTime(.7+p*.6,e.currentTime,.2))},devil(f){x("devil",Math.max(0,Math.min(1,f))*.7,.3)},particles(f="dust",p=1){f==="sparkle"?g("sparkle",.25,{volume:.45*p,rate:.9+Math.random()*.25}):f==="spark"?g("spark",.2,{volume:.5*p}):g("puff",.12,{volume:.45*p,rate:.8+Math.random()*.4,out:!0})},meteor(){d("meteor",{volume:.8,out:!0})},rumble(){d("rumble",{volume:.8,out:!0})},geyser(f=1){g("geyser",2,{volume:.6*f,out:!0})},flare(){d("flare",{volume:.6})},creak(){d("creak",{volume:.6})},gust(){d("gust",{volume:.6,out:!0})},tick(f=0){g("console",.22,{volume:.18,rate:.7+f*.8})},step(f="sand"){let p=1+Math.floor(Math.random()*4);p===a&&(p=p%4+1),a=p,f==="metal"?d(`step-metal-${p}`,{volume:.5,rate:.95+Math.random()*.1}):d(`step-sand-${p}`,{volume:.7,rate:.9+Math.random()*.2,out:!0})},click(){d("console",{volume:.7})},console(){d("console",{volume:.7})},success(){l("success-warm-chime")},alarm(){d("alarm",{volume:.45})},spark(){d("spark",{volume:.8})},hiss(){d("hiss",{volume:.5})},thump(){d("thump",{volume:.8,rate:.9+Math.random()*.2})},rocket(){d("rocket",{volume:.9,out:!0})},door(){d("door",{volume:.7})},airlock(){d("airlock",{volume:.6})},pickup(){d("pickup",{volume:.6}),l("pop-bubble",{volume:.6})},shutter(){d("shutter",{volume:.8})},build(){d("build",{volume:.7})},drill(){d("drill",{volume:.6,out:!0})}}}function t0(i,e){let t=new Set,n={move:[0,0],look:[0,0],act:!1,jump:!1,run:!1,zoom:0,up:0,stick:[0,0],runToggle:!1},s=new Map,r=new Set,o=null,a=performance.now(),l=[],c=f=>l.push(f);addEventListener("keydown",f=>{if(f.target.closest?.("input, textarea, select"))return;let p=f.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(p)&&f.preventDefault(),!t.has(p)){(p==="e"||p==="enter")&&c("act"),p===" "&&c("jump"),(p==="="||p==="+")&&(n.zoom-=1),p==="-"&&(n.zoom+=1);for(let[y,M]of[["m","map"],["b","build"],["p","photo"],["f","drone"],["r","rover"],["escape","menu"]])p===y&&c(M)}t.add(p)}),addEventListener("keyup",f=>t.delete(f.key.toLowerCase()));let h=()=>{t.clear(),r.clear(),g()};addEventListener("blur",h),document.addEventListener("visibilitychange",()=>{document.hidden&&h()}),i.addEventListener("pointerdown",f=>{i.setPointerCapture(f.pointerId),s.set(f.pointerId,{x:f.clientX,y:f.clientY})}),i.addEventListener("pointermove",f=>{let p=s.get(f.pointerId);if(p){if(s.size===2){let[y,M]=[...s.values()],_=Math.hypot(y.x-M.x,y.y-M.y);p.x=f.clientX,p.y=f.clientY;let w=Math.hypot(y.x-M.x,y.y-M.y);n.zoom+=(_-w)*.03;return}n.look[0]+=(f.clientX-p.x)*.006,n.look[1]+=(f.clientY-p.y)*.004,p.x=f.clientX,p.y=f.clientY}});for(let f of["pointerup","pointercancel"])i.addEventListener(f,p=>s.delete(p.pointerId));i.addEventListener("wheel",f=>{n.zoom+=Math.sign(f.deltaY),f.preventDefault()},{passive:!1});let u=e.querySelector("[data-stick]"),d=u?.querySelector("span");if(u){u.addEventListener("pointerdown",f=>{f.preventDefault(),u.setPointerCapture(f.pointerId);let p=u.getBoundingClientRect();o={id:f.pointerId,cx:p.left+p.width/2,cy:p.top+p.height/2,r:p.width/2},m(f)}),u.addEventListener("pointermove",f=>{o?.id===f.pointerId&&m(f)});for(let f of["pointerup","pointercancel","lostpointercapture"])u.addEventListener(f,g)}function m(f){let p=(f.clientX-o.cx)/o.r,y=(f.clientY-o.cy)/o.r,M=Math.hypot(p,y);if(M<.12)p=y=0;else{let _=Math.min(1,M*1.5);p=p/M*_,y=y/M*_}n.stick=[p,-y],d&&(d.style.transform=`translate(${p*30}px, ${y*30}px)`),u.classList.toggle("on",!!(p||y))}function g(){o=null,n.stick=[0,0],d&&(d.style.transform=""),u?.classList.remove("on")}e.addEventListener("pointerdown",f=>{let p=f.target.closest("[data-press], [data-hold]");if(!(!p||p.disabled)){if(f.preventDefault(),p.dataset.press){let y=p.dataset.press;y==="run"?(n.runToggle=!n.runToggle,p.setAttribute("aria-pressed",String(n.runToggle))):y==="zoomIn"?n.zoom-=2:y==="zoomOut"?n.zoom+=2:c(y),(y==="act"||y==="jump")&&r.add(y)}p.dataset.hold&&r.add(p.dataset.hold),p.classList.add("down"),p.setPointerCapture?.(f.pointerId)}});let x=f=>{let p=f.target.closest?.("[data-press], [data-hold]");p?.classList.remove("down"),p?.dataset.hold&&r.delete(p.dataset.hold),p?.dataset.press&&r.delete(p.dataset.press)};for(let f of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(f,x);return e.addEventListener("contextmenu",f=>{f.target.closest(".cx-controls")&&f.preventDefault()}),{state:n,keys:t,holds:r,take(){return l.splice(0)},poll(){let f=performance.now(),p=Math.min(.1,(f-a)/1e3);a=f;let y=A=>t.has(A),M=(y("d")||y("arrowright")?1:0)-(y("a")||y("arrowleft")?1:0),_=(y("w")||y("arrowup")?1:0)-(y("s")||y("arrowdown")?1:0);(n.stick[0]||n.stick[1])&&([M,_]=n.stick),n.run=y("shift")||n.runToggle,n.act=y("e")||y("enter")||r.has("act"),n.jump=y(" ")||r.has("jump"),n.up=(y(" ")||r.has("up")?1:0)-(y("shift")||y("c")||r.has("down")?1:0);let w=(r.has("lookRight")||y("l")?1:0)-(r.has("lookLeft")||y("j")?1:0);w&&(n.look[0]+=w*2.2*p);let S=navigator.getGamepads?.().find(A=>A);if(S){let A=T=>Math.abs(T)<.18?0:T;(A(S.axes[0])||A(S.axes[1]))&&(M=A(S.axes[0]),_=-A(S.axes[1])),n.look[0]+=A(S.axes[2]??0)*.05,n.look[1]+=A(S.axes[3]??0)*.03,S.buttons[0]?.pressed&&(n.act=!0),S.buttons[1]?.pressed&&(n.jump=!0),S.buttons[0]?.pressed&&!n.gpA&&c("act"),S.buttons[1]?.pressed&&!n.gpB&&c("jump"),S.buttons[3]?.pressed&&!n.gpY&&c("map"),S.buttons[2]?.pressed&&!n.gpX&&c("drone"),n.gpA=S.buttons[0]?.pressed,n.gpB=S.buttons[1]?.pressed,n.gpX=S.buttons[2]?.pressed,n.gpY=S.buttons[3]?.pressed}n.move=[M,_];let v=n.look.slice();n.look[0]=n.look[1]=0;let b=n.zoom;return n.zoom=0,{...n,look:v,zoom:b}}}}var Bi={en:{title:"Mars Colony",loading:"Building your Mars base\u2026",start:"Start the mission",continue:"Continue",power:"Power",water:"Water",oxygen:"Oxygen",food:"Food",metal:"Metal",ice:"Ice",science:"Science",sol:"Sol",day:"Day",night:"Night",inside:"inside",outside:"outside",build:"Build",map:"Travel",photo:"Photo",menu:"Menu",drone:"Drone",jump:"Jump",act:"Use",run:"Run",flyUp:"Up",flyDown:"Down",exitRover:"Get out",move:"Move",lookLeft:"Look left",lookRight:"Look right",zoomIn:"Zoom in",zoomOut:"Zoom out",hold:"Hold",tap:"Tap",drive:"Drive the rover",leaveRover:"Get out",close:"Close",emergency:"Low supplies! The crew is in safe mode. Fix the problem and things will recover.",keys:"Move: WASD / arrows or the move pad \xB7 Look: drag or J / L \xB7 Use: E \xB7 Jump: Space \xB7 Run: Shift \xB7 Zoom: + / \u2212 \xB7 Map: M \xB7 Build: B \xB7 Photo: P",buildTitle:"Build and upgrade",buildIntro:"Bring metal, ice and science home from expeditions to build more.",built:"Built",buy:"Build it",cost:"Cost",notEnough:"Not enough yet",mapTitle:"Where shall we go?",mapIntro:"Pick a place on Mars. A hopper rocket will fly you there.",fly:"Fly there",home:"Fly home",here:"You are here",km:"km away",visited:"Visited",difficulty:"Challenge",objectives:"Mission",allDone:"All done! Fly home from the landing spot, or keep exploring.",reward:"Reward",wardrobeTitle:"Suit locker",wardrobeIntro:"Earn science to unlock new suits.",locked:"Locked",wear:"Wear",photoHint:"Drag to move the camera \xB7 Snap to save",snap:"Snap",postcard:"Postcard",saveImage:"Save picture",exitPhoto:"Back to the game",settings:"Settings",quality:"Graphics",low:"Fast",medium:"Nice",high:"Best",motion:"Less motion",realTime:"Use the real time on Mars",sound:"Sound",language:"\u09AC\u09BE\u0982\u09B2\u09BE",hubLink:"Mission Hub",hopper:"Hopper rocket",board:"Board the hopper",landed:"Touchdown!",droneBattery:"Drone battery",droneDone:"Drone battery low. Flying home!",droneReveal:"The drone spotted something!",collected:"Collected!",objectiveDone:"Objective complete!",siteDone:"Mission complete! Shabbash!",realNow:"Real Mars right now",marsYear:"Mars Year",season:"season",dustSeason:"Dust storm season",earthDelay:"Radio to Earth takes",minutes:"min",phobosJump:"Low gravity! Real Phobos jumps would last over 20 minutes."},bn:{title:"\u09AE\u0999\u09CD\u0997\u09B2 \u0995\u09B2\u09CB\u09A8\u09BF",loading:"\u09A4\u09CB\u09AE\u09BE\u09B0 \u09AE\u0999\u09CD\u0997\u09B2 \u0998\u09BE\u0981\u099F\u09BF \u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026",start:"\u09AE\u09BF\u09B6\u09A8 \u09B6\u09C1\u09B0\u09C1 \u0995\u09B0\u09CB",continue:"\u099A\u09BE\u09B2\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u0993",power:"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE",water:"\u09AA\u09BE\u09A8\u09BF",oxygen:"\u0985\u0995\u09CD\u09B8\u09BF\u099C\u09C7\u09A8",food:"\u0996\u09BE\u09AC\u09BE\u09B0",metal:"\u09A7\u09BE\u09A4\u09C1",ice:"\u09AC\u09B0\u09AB",science:"\u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8",sol:"\u09B8\u09B2",day:"\u09A6\u09BF\u09A8",night:"\u09B0\u09BE\u09A4",inside:"\u09AD\u09C7\u09A4\u09B0\u09C7",outside:"\u09AC\u09BE\u0987\u09B0\u09C7",build:"\u09A4\u09C8\u09B0\u09BF",map:"\u09AD\u09CD\u09B0\u09AE\u09A3",photo:"\u099B\u09AC\u09BF",menu:"\u09AE\u09C7\u09A8\u09C1",drone:"\u09A1\u09CD\u09B0\u09CB\u09A8",jump:"\u09B2\u09BE\u09AB",act:"\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0",run:"\u09A6\u09CC\u09A1\u09BC",flyUp:"\u0993\u09AA\u09B0\u09C7",flyDown:"\u09A8\u09BF\u099A\u09C7",exitRover:"\u09A8\u09BE\u09AE\u09CB",move:"\u099A\u09B2\u09CB",lookLeft:"\u09AC\u09BE\u09AE\u09C7 \u09A6\u09C7\u0996\u09CB",lookRight:"\u09A1\u09BE\u09A8\u09C7 \u09A6\u09C7\u0996\u09CB",zoomIn:"\u0995\u09BE\u099B\u09C7",zoomOut:"\u09A6\u09C2\u09B0\u09C7",hold:"\u099A\u09C7\u09AA\u09C7 \u09A7\u09B0\u09CB",tap:"\u099A\u09BE\u09AA\u09CB",drive:"\u09B0\u09CB\u09AD\u09BE\u09B0 \u099A\u09BE\u09B2\u09BE\u0993",leaveRover:"\u09A8\u09C7\u09AE\u09C7 \u09AF\u09BE\u0993",close:"\u09AC\u09A8\u09CD\u09A7",emergency:"\u09B0\u09B8\u09A6 \u0995\u09AE! \u09A6\u09B2 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u09AE\u09CB\u09A1\u09C7 \u0986\u099B\u09C7\u0964 \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u09A0\u09BF\u0995 \u0995\u09B0\u09CB, \u09B8\u09AC \u0986\u09AC\u09BE\u09B0 \u09AD\u09BE\u09B2\u09CB \u09B9\u09AC\u09C7\u0964",keys:"\u099A\u09B2\u09BE: WASD / \u09A4\u09C0\u09B0 \xB7 \u09A6\u09C7\u0996\u09BE: \u099F\u09BE\u09A8\u09CB \xB7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0: E \xB7 \u09B2\u09BE\u09AB: Space \xB7 \u09A6\u09CC\u09A1\u09BC: Shift \xB7 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0: M \xB7 \u09A4\u09C8\u09B0\u09BF: B \xB7 \u099B\u09AC\u09BF: P",buildTitle:"\u09A4\u09C8\u09B0\u09BF \u0993 \u0989\u09A8\u09CD\u09A8\u09A4\u09BF",buildIntro:"\u0985\u09AD\u09BF\u09AF\u09BE\u09A8 \u09A5\u09C7\u0995\u09C7 \u09A7\u09BE\u09A4\u09C1, \u09AC\u09B0\u09AB \u0986\u09B0 \u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8 \u098F\u09A8\u09C7 \u0986\u09B0\u0993 \u0995\u09BF\u099B\u09C1 \u09AC\u09BE\u09A8\u09BE\u0993\u0964",built:"\u09A4\u09C8\u09B0\u09BF \u09B9\u09AF\u09BC\u09C7\u099B\u09C7",buy:"\u09AC\u09BE\u09A8\u09BE\u0993",cost:"\u0996\u09B0\u099A",notEnough:"\u098F\u0996\u09A8\u09CB \u09AF\u09A5\u09C7\u09B7\u09CD\u099F \u09A8\u09C7\u0987",mapTitle:"\u0995\u09CB\u09A5\u09BE\u09AF\u09BC \u09AF\u09BE\u09AC\u09C7?",mapIntro:"\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u098F\u0995\u099F\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u099B\u09C7 \u09A8\u09BE\u0993\u0964 \u098F\u0995\u099F\u09BE \u09B9\u09AA\u09BE\u09B0 \u09B0\u0995\u09C7\u099F \u09A4\u09CB\u09AE\u09BE\u0995\u09C7 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AF\u09BE\u09AC\u09C7\u0964",fly:"\u0989\u09A1\u09BC\u09C7 \u09AF\u09BE\u0993",home:"\u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09C7\u09B0\u09CB",here:"\u09A4\u09C1\u09AE\u09BF \u098F\u0996\u09BE\u09A8\u09C7",km:"\u0995\u09BF\u09AE\u09BF \u09A6\u09C2\u09B0\u09C7",visited:"\u0998\u09C1\u09B0\u09C7 \u098F\u09B8\u09C7\u099B",difficulty:"\u099A\u09CD\u09AF\u09BE\u09B2\u09C7\u099E\u09CD\u099C",objectives:"\u09AE\u09BF\u09B6\u09A8",allDone:"\u09B8\u09AC \u09B6\u09C7\u09B7! \u0985\u09AC\u09A4\u09B0\u09A3\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09A5\u09C7\u0995\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09C7\u09B0\u09CB, \u09AC\u09BE \u0986\u09B0\u0993 \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09CB\u0964",reward:"\u09AA\u09C1\u09B0\u09B8\u09CD\u0995\u09BE\u09B0",wardrobeTitle:"\u09B8\u09CD\u09AF\u09C1\u099F \u09B2\u0995\u09BE\u09B0",wardrobeIntro:"\u09A8\u09A4\u09C1\u09A8 \u09B8\u09CD\u09AF\u09C1\u099F \u0996\u09C1\u09B2\u09A4\u09C7 \u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F \u099C\u09C7\u09A4\u09CB\u0964",locked:"\u09AC\u09A8\u09CD\u09A7",wear:"\u09AA\u09B0\u09CB",photoHint:"\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE \u09B8\u09B0\u09BE\u09A4\u09C7 \u099F\u09BE\u09A8\u09CB \xB7 \u09B8\u09C7\u09AD \u0995\u09B0\u09A4\u09C7 \u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u09AA",snap:"\u09B8\u09CD\u09A8\u09CD\u09AF\u09BE\u09AA",postcard:"\u09AA\u09CB\u09B8\u09CD\u099F\u0995\u09BE\u09B0\u09CD\u09A1",saveImage:"\u099B\u09AC\u09BF \u09B8\u09C7\u09AD \u0995\u09B0\u09CB",exitPhoto:"\u0996\u09C7\u09B2\u09BE\u09AF\u09BC \u09AB\u09C7\u09B0\u09CB",settings:"\u09B8\u09C7\u099F\u09BF\u0982\u09B8",quality:"\u0997\u09CD\u09B0\u09BE\u09AB\u09BF\u0995\u09CD\u09B8",low:"\u09A6\u09CD\u09B0\u09C1\u09A4",medium:"\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0",high:"\u09B8\u09C7\u09B0\u09BE",motion:"\u0995\u09AE \u09A8\u09A1\u09BC\u09BE\u099A\u09A1\u09BC\u09BE",realTime:"\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u09B8\u09AE\u09AF\u09BC \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09CB",sound:"\u09B6\u09AC\u09CD\u09A6",language:"English",hubLink:"\u09AE\u09BF\u09B6\u09A8 \u09B9\u09BE\u09AC",hopper:"\u09B9\u09AA\u09BE\u09B0 \u09B0\u0995\u09C7\u099F",board:"\u09B9\u09AA\u09BE\u09B0\u09C7 \u0993\u09A0\u09CB",landed:"\u0985\u09AC\u09A4\u09B0\u09A3!",droneBattery:"\u09A1\u09CD\u09B0\u09CB\u09A8\u09C7\u09B0 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF",droneDone:"\u09A1\u09CD\u09B0\u09CB\u09A8\u09C7\u09B0 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF \u0995\u09AE\u0964 \u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09BF\u09B0\u099B\u09C7!",droneReveal:"\u09A1\u09CD\u09B0\u09CB\u09A8 \u0995\u09BF\u099B\u09C1 \u098F\u0995\u099F\u09BE \u09A6\u09C7\u0996\u09C7\u099B\u09C7!",collected:"\u09B8\u0982\u0997\u09CD\u09B0\u09B9 \u09B9\u09AF\u09BC\u09C7\u099B\u09C7!",objectiveDone:"\u09B2\u0995\u09CD\u09B7\u09CD\u09AF \u09AA\u09C2\u09B0\u09A3!",siteDone:"\u09AE\u09BF\u09B6\u09A8 \u09B8\u09AB\u09B2! \u09B6\u09BE\u09AC\u09BE\u09B6!",realNow:"\u098F\u0996\u09A8 \u0986\u09B8\u09B2 \u09AE\u0999\u09CD\u0997\u09B2\u09C7",marsYear:"\u09AE\u0999\u09CD\u0997\u09B2 \u09AC\u099B\u09B0",season:"\u098B\u09A4\u09C1",dustSeason:"\u09A7\u09C1\u09B2\u09BF\u099D\u09A1\u09BC\u09C7\u09B0 \u09AE\u09CC\u09B8\u09C1\u09AE",earthDelay:"\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09A4\u09C7 \u09B0\u09C7\u09A1\u09BF\u0993 \u09AF\u09C7\u09A4\u09C7 \u09B2\u09BE\u0997\u09C7",minutes:"\u09AE\u09BF\u09A8\u09BF\u099F",phobosJump:"\u0995\u09AE \u09AE\u09BE\u09A7\u09CD\u09AF\u09BE\u0995\u09B0\u09CD\u09B7\u09A3! \u09AB\u09CB\u09AC\u09CB\u09B8\u09C7 \u0986\u09B8\u09B2 \u09B2\u09BE\u09AB \u09E8\u09E6 \u09AE\u09BF\u09A8\u09BF\u099F\u09C7\u09B0 \u09AC\u09C7\u09B6\u09BF \u099A\u09B2\u09A4\u0964"}},cr={dustStorm:{icon:"\u{1F32A}\uFE0F",en:["Dust storm coming!","The sky will go dark and the solar panels will make less power. Stay safe, and brush the panels clean when it passes."],bn:["\u09A7\u09C1\u09B2\u09BF\u099D\u09A1\u09BC \u0986\u09B8\u099B\u09C7!","\u0986\u0995\u09BE\u09B6 \u0985\u09A8\u09CD\u09A7\u0995\u09BE\u09B0 \u09B9\u09AC\u09C7 \u0986\u09B0 \u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0995\u09AE \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AC\u09BE\u09A8\u09BE\u09AC\u09C7\u0964 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6\u09C7 \u09A5\u09BE\u0995\u09CB, \u099D\u09A1\u09BC \u09A5\u09BE\u09AE\u09B2\u09C7 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09AC\u09CD\u09B0\u09BE\u09B6 \u0995\u09B0\u09C7 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09CB\u0964"]},dustStormCleanup:{icon:"\u{1F9F9}",en:["Panels are dusty","The storm is over! Go out to the solar farm and brush the panels."],bn:["\u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2\u09C7 \u09A7\u09C1\u09B2\u09CB","\u099D\u09A1\u09BC \u09A5\u09C7\u09AE\u09C7\u099B\u09C7! \u09B8\u09CB\u09B2\u09BE\u09B0 \u0996\u09BE\u09AE\u09BE\u09B0\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09AC\u09CD\u09B0\u09BE\u09B6 \u0995\u09B0\u09CB\u0964"]},leak:{icon:"\u{1F4A8}",en:["Air leak!","A tiny space rock made a hole. Follow the hissing and patch it before the oxygen runs low."],bn:["\u09AC\u09BE\u09A4\u09BE\u09B8 \u09B2\u09BF\u0995!","\u098F\u0995\u099F\u09BE \u099B\u09CB\u099F\u09CD\u099F \u09AE\u09B9\u09BE\u0995\u09BE\u09B6-\u09AA\u09BE\u09A5\u09B0 \u09AB\u09C1\u099F\u09CB \u0995\u09B0\u09C7\u099B\u09C7\u0964 \u09B9\u09BF\u09B8\u09B9\u09BF\u09B8 \u09B6\u09AC\u09CD\u09A6 \u09A7\u09B0\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u0985\u0995\u09CD\u09B8\u09BF\u099C\u09C7\u09A8 \u0995\u09AE\u09BE\u09B0 \u0986\u0997\u09C7 \u099C\u09CB\u09A1\u09BC\u09BE \u09B2\u09BE\u0997\u09BE\u0993\u0964"]},mold:{icon:"\u{1F344}",en:["Mold on the plants!","It is too damp in the greenhouse. Fix the humidity at the climate panel. (This really happened to flowers on the space station!)"],bn:["\u0997\u09BE\u099B\u09C7 \u099B\u09A4\u09CD\u09B0\u09BE\u0995!","\u0997\u09CD\u09B0\u09BF\u09A8\u09B9\u09BE\u0989\u09B8\u09C7 \u09AC\u09C7\u09B6\u09BF \u09B8\u09CD\u09AF\u09BE\u0981\u09A4\u09B8\u09C7\u0981\u09A4\u09C7\u0964 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2\u09C7 \u0986\u09B0\u09CD\u09A6\u09CD\u09B0\u09A4\u09BE \u09A0\u09BF\u0995 \u0995\u09B0\u09CB\u0964 (\u09AE\u09B9\u09BE\u0995\u09BE\u09B6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09AB\u09C1\u09B2\u09C7 \u09B8\u09A4\u09CD\u09AF\u09BF\u0987 \u098F\u09AE\u09A8 \u09B9\u09AF\u09BC\u09C7\u099B\u09BF\u09B2!)"]},solarFlare:{icon:"\u2600\uFE0F",en:["Solar flare!","The Sun sent out a burst of radiation. Everyone into the storm shelter in the habitat: its water walls keep you safe."],bn:["\u09B8\u09CC\u09B0\u09B6\u09BF\u0996\u09BE!","\u09B8\u09C2\u09B0\u09CD\u09AF \u09A5\u09C7\u0995\u09C7 \u09AC\u09BF\u0995\u09BF\u09B0\u09A3 \u0986\u09B8\u099B\u09C7\u0964 \u09B8\u09AC\u09BE\u0987 \u09AC\u09BE\u09B8\u09B8\u09CD\u09A5\u09BE\u09A8\u09C7\u09B0 \u099D\u09A1\u09BC\u09C7\u09B0 \u0986\u09B6\u09CD\u09B0\u09AF\u09BC\u09C7 \u099A\u09B2\u09CB: \u098F\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2 \u09A4\u09CB\u09AE\u09BE\u0995\u09C7 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A6 \u09B0\u09BE\u0996\u09AC\u09C7\u0964"]},filterClog:{icon:"\u{1F6B0}",en:["Water filter clogged!","Mars dust got into the water plant. Tap the filters to shake them clean."],bn:["\u09AA\u09BE\u09A8\u09BF\u09B0 \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0 \u0986\u099F\u0995\u09C7 \u0997\u09C7\u099B\u09C7!","\u09AA\u09BE\u09A8\u09BF\u09B0 \u0995\u09BE\u09B0\u0996\u09BE\u09A8\u09BE\u09AF\u09BC \u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u09A7\u09C1\u09B2\u09CB \u09A2\u09C1\u0995\u09C7\u099B\u09C7\u0964 \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0\u0997\u09C1\u09B2\u09CB \u099A\u09C7\u09AA\u09C7 \u099A\u09C7\u09AA\u09C7 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09CB\u0964"]},drillJam:{icon:"\u{1F9CA}",en:["Ice drill jammed!","The drill hit a hard rock. Go outside and restart it at just the right moment."],bn:["\u09AC\u09B0\u09AB \u09A1\u09CD\u09B0\u09BF\u09B2 \u0986\u099F\u0995\u09C7 \u0997\u09C7\u099B\u09C7!","\u09A1\u09CD\u09B0\u09BF\u09B2 \u09B6\u0995\u09CD\u09A4 \u09AA\u09BE\u09A5\u09B0\u09C7 \u09B2\u09C7\u0997\u09C7\u099B\u09C7\u0964 \u09AC\u09BE\u0987\u09B0\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A0\u09BF\u0995 \u09B8\u09AE\u09AF\u09BC\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09B2\u09C1 \u0995\u09B0\u09CB\u0964"]},powerSurge:{icon:"\u26A1",en:["Power surge!","The breakers tripped. Switch them back on in the right order in the power plant."],bn:["\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u099D\u09BE\u0981\u0995\u09C1\u09A8\u09BF!","\u09AC\u09CD\u09B0\u09C7\u0995\u09BE\u09B0 \u09AA\u09A1\u09BC\u09C7 \u0997\u09C7\u099B\u09C7\u0964 \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE\u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09A0\u09BF\u0995 \u0995\u09CD\u09B0\u09AE\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09B2\u09C1 \u0995\u09B0\u09CB\u0964"]},comms:{icon:"\u{1F4E1}",en:["Lost contact with Earth!","The radio dish slipped. Turn it until the signal is strong again."],bn:["\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09B0 \u09B8\u09BE\u09A5\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u09A8\u09C7\u0987!","\u09B0\u09C7\u09A1\u09BF\u0993 \u09A1\u09BF\u09B6 \u09B8\u09B0\u09C7 \u0997\u09C7\u099B\u09C7\u0964 \u09B8\u09BF\u0997\u09A8\u09CD\u09AF\u09BE\u09B2 \u09B6\u0995\u09CD\u09A4 \u09A8\u09BE \u09B9\u0993\u09AF\u09BC\u09BE \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0998\u09CB\u09B0\u09BE\u0993\u0964"]},coldSnap:{icon:"\u{1F976}",en:["Cold snap!","Tonight is extra cold, so the heaters need more power. Keep an eye on the battery."],bn:["\u09B9\u09A0\u09BE\u09CE \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE!","\u0986\u099C \u09B0\u09BE\u09A4 \u0996\u09C1\u09AC \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE, \u09A4\u09BE\u0987 \u09B9\u09BF\u099F\u09BE\u09B0\u09C7 \u09AC\u09C7\u09B6\u09BF \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09B2\u09BE\u0997\u09AC\u09C7\u0964 \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF\u09B0 \u09A6\u09BF\u0995\u09C7 \u09A8\u099C\u09B0 \u09B0\u09BE\u0996\u09CB\u0964"]},roverStuck:{icon:"\u{1F6DE}",en:["Patrol rover stuck!","Our robot rover got stuck in soft sand. Go and give it a push."],bn:["\u099F\u09B9\u09B2 \u09B0\u09CB\u09AD\u09BE\u09B0 \u0986\u099F\u0995\u09C7 \u0997\u09C7\u099B\u09C7!","\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09B0\u09CB\u09AC\u099F \u09B0\u09CB\u09AD\u09BE\u09B0 \u09A8\u09B0\u09AE \u09AC\u09BE\u09B2\u09BF\u09A4\u09C7 \u0986\u099F\u0995\u09C7 \u0997\u09C7\u099B\u09C7\u0964 \u0997\u09BF\u09AF\u09BC\u09C7 \u098F\u0995\u099F\u09C1 \u09A7\u09BE\u0995\u09CD\u0995\u09BE \u09A6\u09BE\u0993\u0964"]},supplyDrop:{icon:"\u{1F4E6}",en:["Supplies from Earth!","A cargo rocket is landing. Go and collect the crate."],bn:["\u09AA\u09C3\u09A5\u09BF\u09AC\u09C0 \u09A5\u09C7\u0995\u09C7 \u09B0\u09B8\u09A6!","\u098F\u0995\u099F\u09BE \u09AE\u09BE\u09B2\u09AC\u09BE\u09B9\u09C0 \u09B0\u0995\u09C7\u099F \u09A8\u09BE\u09AE\u099B\u09C7\u0964 \u0997\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u0995\u09CD\u09B8\u099F\u09BE \u09A8\u09BF\u09AF\u09BC\u09C7 \u098F\u09B8\u09CB\u0964"]},dustDevilClean:{icon:"\u{1F300}",en:["Lucky gust!","A dust devil swept over the solar farm and blew the panels clean! This really helped NASA's Spirit and Opportunity rovers."],bn:["\u09AD\u09BE\u0997\u09CD\u09AF\u09AC\u09BE\u09A8 \u09A6\u09AE\u0995\u09BE \u09B9\u09BE\u0993\u09AF\u09BC\u09BE!","\u098F\u0995\u099F\u09BE \u09A7\u09C1\u09B2\u09CB\u09B0 \u0998\u09C2\u09B0\u09CD\u09A3\u09BF \u09B8\u09CB\u09B2\u09BE\u09B0 \u0996\u09BE\u09AE\u09BE\u09B0\u09C7\u09B0 \u0993\u09AA\u09B0 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0997\u09BF\u09AF\u09BC\u09C7 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C7 \u09A6\u09BF\u09AF\u09BC\u09C7\u099B\u09C7! \u09A8\u09BE\u09B8\u09BE\u09B0 \u09B8\u09CD\u09AA\u09BF\u09B0\u09BF\u099F \u0986\u09B0 \u0985\u09AA\u09B0\u099A\u09C1\u09A8\u09BF\u099F\u09BF \u09B0\u09CB\u09AD\u09BE\u09B0 \u09B8\u09A4\u09CD\u09AF\u09BF\u0987 \u098F\u09AD\u09BE\u09AC\u09C7 \u09B8\u09BE\u09B9\u09BE\u09AF\u09CD\u09AF \u09AA\u09C7\u09AF\u09BC\u09C7\u099B\u09BF\u09B2\u0964"]},meteorite:{icon:"\u2604\uFE0F",en:["Shooting star!","A meteorite landed near the base. Go and find it: it is full of useful metal."],bn:["\u0989\u09B2\u09CD\u0995\u09BE!","\u0998\u09BE\u0981\u099F\u09BF\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u0995\u099F\u09BE \u0989\u09B2\u09CD\u0995\u09BE\u09AA\u09BF\u09A3\u09CD\u09A1 \u09AA\u09A1\u09BC\u09C7\u099B\u09C7\u0964 \u0996\u09C1\u0981\u099C\u09C7 \u0986\u09A8\u09CB: \u098F\u09A4\u09C7 \u0985\u09A8\u09C7\u0995 \u0995\u09BE\u099C\u09C7\u09B0 \u09A7\u09BE\u09A4\u09C1 \u0986\u099B\u09C7\u0964"]}},n0={hold:{en:"Hold to fix",bn:"\u09A0\u09BF\u0995 \u0995\u09B0\u09A4\u09C7 \u099A\u09C7\u09AA\u09C7 \u09A7\u09B0\u09CB"},scrub:{en:"Hold to brush",bn:"\u09AC\u09CD\u09B0\u09BE\u09B6 \u0995\u09B0\u09A4\u09C7 \u099A\u09C7\u09AA\u09C7 \u09A7\u09B0\u09CB"},tap:{en:"Tap fast!",bn:"\u09A6\u09CD\u09B0\u09C1\u09A4 \u099A\u09BE\u09AA\u09CB!"},timing:{en:"Press when it is green",bn:"\u09B8\u09AC\u09C1\u099C \u09B9\u09B2\u09C7 \u099A\u09BE\u09AA\u09CB"},sequence:{en:"Switch on 1, 2, 3\u2026",bn:"\u09E7, \u09E8, \u09E9\u2026 \u0995\u09CD\u09B0\u09AE\u09C7 \u099A\u09BE\u09B2\u09C1 \u0995\u09B0\u09CB"},align:{en:"Turn the dish to the strongest signal",bn:"\u09B8\u09AC\u099A\u09C7\u09AF\u09BC\u09C7 \u09B6\u0995\u09CD\u09A4 \u09B8\u09BF\u0997\u09A8\u09CD\u09AF\u09BE\u09B2\u09C7\u09B0 \u09A6\u09BF\u0995\u09C7 \u09A1\u09BF\u09B6 \u0998\u09CB\u09B0\u09BE\u0993"},balance:{en:"Keep the humidity in the green zone",bn:"\u0986\u09B0\u09CD\u09A6\u09CD\u09B0\u09A4\u09BE \u09B8\u09AC\u09C1\u099C \u0985\u0982\u09B6\u09C7 \u09B0\u09BE\u0996\u09CB"},fetch:{en:"Pick it up",bn:"\u09A4\u09C1\u09B2\u09C7 \u09A8\u09BE\u0993"},shelter:{en:"Get into the shelter!",bn:"\u0986\u09B6\u09CD\u09B0\u09AF\u09BC\u09C7 \u09A2\u09CB\u0995\u09CB!"}},i0={med:{en:"Health check done: everyone is fine! In low gravity, bones and muscles get weaker, so astronauts on the space station exercise about two hours every day.",bn:"\u09B8\u09CD\u09AC\u09BE\u09B8\u09CD\u09A5\u09CD\u09AF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u09B6\u09C7\u09B7: \u09B8\u09AC\u09BE\u0987 \u09AD\u09BE\u09B2\u09CB \u0986\u099B\u09C7! \u0995\u09AE \u09AE\u09BE\u09A7\u09CD\u09AF\u09BE\u0995\u09B0\u09CD\u09B7\u09A3\u09C7 \u09B9\u09BE\u09A1\u09BC \u0986\u09B0 \u09AA\u09C7\u09B6\u09BF \u09A6\u09C1\u09B0\u09CD\u09AC\u09B2 \u09B9\u09AF\u09BC, \u09A4\u09BE\u0987 \u09AE\u09B9\u09BE\u0995\u09BE\u09B6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7\u09B0 \u09A8\u09AD\u09CB\u099A\u09BE\u09B0\u09C0\u09B0\u09BE \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09A6\u09C1\u0987 \u0998\u09A3\u09CD\u099F\u09BE \u09AC\u09CD\u09AF\u09BE\u09AF\u09BC\u09BE\u09AE \u0995\u09B0\u09C7\u0964",source:"https://www.nasa.gov/humans-in-space/"},filter:{en:"These filters clean used water so it can be drunk again. The space station recycles about 98 out of every 100 drops of its water.",bn:"\u098F\u0987 \u09AB\u09BF\u09B2\u09CD\u099F\u09BE\u09B0\u0997\u09C1\u09B2\u09CB \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09BE \u09AA\u09BE\u09A8\u09BF \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C7, \u09AF\u09BE\u09A4\u09C7 \u0986\u09AC\u09BE\u09B0 \u0996\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964 \u09AE\u09B9\u09BE\u0995\u09BE\u09B6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8 \u09A4\u09BE\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09E7\u09E6\u09E6 \u09AB\u09CB\u0981\u099F\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09EF\u09EE \u09AB\u09CB\u0981\u099F\u09BE \u0986\u09AC\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C7\u0964",source:"https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/"},climate:{en:"Climate control keeps the greenhouse warm and damp, just right for plants. Too damp, and mould starts to grow!",bn:"\u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE \u09A8\u09BF\u09AF\u09BC\u09A8\u09CD\u09A4\u09CD\u09B0\u09A3 \u0997\u09CD\u09B0\u09BF\u09A8\u09B9\u09BE\u0989\u09B8\u0995\u09C7 \u0989\u09B7\u09CD\u09A3 \u0986\u09B0 \u0986\u09B0\u09CD\u09A6\u09CD\u09B0 \u09B0\u09BE\u0996\u09C7, \u0997\u09BE\u099B\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0995\u09A6\u09AE \u09A0\u09BF\u0995\u0964 \u09AC\u09C7\u09B6\u09BF \u0986\u09B0\u09CD\u09A6\u09CD\u09B0 \u09B9\u09B2\u09C7 \u099B\u09A4\u09CD\u09B0\u09BE\u0995 \u099C\u09A8\u09CD\u09AE\u09BE\u09A4\u09C7 \u09B6\u09C1\u09B0\u09C1 \u0995\u09B0\u09C7!",source:"https://www.nasa.gov/content/growing-plants-in-space"},weather:{en:"Mars weather stations measure wind, temperature and air pressure. The air on Mars is about 100 times thinner than on Earth.",bn:"\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0 \u09AC\u09BE\u09A4\u09BE\u09B8, \u09A4\u09BE\u09AA\u09AE\u09BE\u09A4\u09CD\u09B0\u09BE \u0986\u09B0 \u09AC\u09BE\u09AF\u09BC\u09C1\u099A\u09BE\u09AA \u09AE\u09BE\u09AA\u09C7\u0964 \u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u09AC\u09BE\u09A4\u09BE\u09B8 \u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09B0 \u099A\u09C7\u09AF\u09BC\u09C7 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09E7\u09E6\u09E6 \u0997\u09C1\u09A3 \u09AA\u09BE\u09A4\u09B2\u09BE\u0964",source:"https://science.nasa.gov/mars/facts/"},reactor:{en:"NASA tested a small nuclear power unit called Kilopower in 2018. Power that works day and night, even in dust storms, would help a Mars base.",bn:"\u09A8\u09BE\u09B8\u09BE \u09E8\u09E6\u09E7\u09EE \u09B8\u09BE\u09B2\u09C7 \u0995\u09BF\u09B2\u09CB\u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7 \u099B\u09CB\u099F \u09AA\u09BE\u09B0\u09AE\u09BE\u09A3\u09AC\u09BF\u0995 \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u0987\u0989\u09A8\u09BF\u099F \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09C7\u099B\u09C7\u0964 \u09A6\u09BF\u09A8-\u09B0\u09BE\u09A4, \u09A7\u09C1\u09B2\u09BF\u099D\u09A1\u09BC\u09C7\u0993 \u099A\u09B2\u09BE \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AE\u0999\u09CD\u0997\u09B2 \u0998\u09BE\u0981\u099F\u09BF\u09B0 \u0995\u09BE\u099C\u09C7 \u09B2\u09BE\u0997\u09AC\u09C7\u0964",source:"https://www.nasa.gov/"},fuel:{en:"A fuel plant can make rocket fuel from Mars air and ice. Astronauts could fill up their rocket for the trip home!",bn:"\u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u0995\u09BE\u09B0\u0996\u09BE\u09A8\u09BE \u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u09AC\u09BE\u09A4\u09BE\u09B8 \u0986\u09B0 \u09AC\u09B0\u09AB \u09A5\u09C7\u0995\u09C7 \u09B0\u0995\u09C7\u099F\u09C7\u09B0 \u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09A8\u09AD\u09CB\u099A\u09BE\u09B0\u09C0\u09B0\u09BE \u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09C7\u09B0\u09BE\u09B0 \u09B0\u0995\u09C7\u099F \u09AD\u09B0\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09AA\u09BE\u09B0\u09AC\u09C7!",source:"https://www.nasa.gov/"},printerYard:{en:"Engineers are testing 3D printers that build walls from soil. On Mars, the ground itself could become a house.",bn:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0\u09BE \u09AE\u09BE\u099F\u09BF \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u09A5\u09CD\u09B0\u09BF\u09A1\u09BF \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BE\u09B0 \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u099B\u09C7\u09A8\u0964 \u09AE\u0999\u09CD\u0997\u09B2\u09C7 \u09AE\u09BE\u099F\u09BF\u0987 \u09B9\u09AF\u09BC\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7 \u0998\u09B0\u0964",source:"https://www.nasa.gov/"},moxie:{en:"This machine works like MOXIE on Perseverance: it splits carbon dioxide at about 800 \xB0C to make oxygen.",bn:"\u098F\u0987 \u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09AA\u09BE\u09B0\u09B8\u09BF\u09AD\u09BF\u09AF\u09BC\u09BE\u09B0\u09C7\u09A8\u09CD\u09B8\u09C7\u09B0 \u09AE\u0995\u09CD\u09B8\u09BF\u09B0 \u09AE\u09A4\u09CB \u0995\u09BE\u099C \u0995\u09B0\u09C7: \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09EE\u09E6\u09E6 \u09A1\u09BF\u0997\u09CD\u09B0\u09BF \u09B8\u09C7\u09B2\u09B8\u09BF\u09AF\u09BC\u09BE\u09B8\u09C7 \u0995\u09BE\u09B0\u09CD\u09AC\u09A8 \u09A1\u09BE\u0987-\u0985\u0995\u09CD\u09B8\u09BE\u0987\u09A1 \u09AD\u09C7\u0999\u09C7 \u0985\u0995\u09CD\u09B8\u09BF\u099C\u09C7\u09A8 \u09AC\u09BE\u09A8\u09BE\u09AF\u09BC\u0964",source:"https://www.nasa.gov/solar-system/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/"},microscope:{en:"Rovers carry microscopes too. Curiosity's MAHLI camera can see details smaller than a grain of sand.",bn:"\u09B0\u09CB\u09AD\u09BE\u09B0\u0993 \u0985\u09A3\u09C1\u09AC\u09C0\u0995\u09CD\u09B7\u09A3 \u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09AC\u09AF\u09BC\u09C7 \u09A8\u09C7\u09AF\u09BC\u0964 \u0995\u09BF\u0989\u09B0\u09BF\u0993\u09B8\u09BF\u099F\u09BF\u09B0 \u09AE\u09BE\u09B9\u09B2\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE \u09AC\u09BE\u09B2\u09C1\u09B0 \u0995\u09A3\u09BE\u09B0 \u099A\u09C7\u09AF\u09BC\u09C7 \u099B\u09CB\u099F \u099C\u09BF\u09A8\u09BF\u09B8 \u09A6\u09C7\u0996\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964",source:"https://science.nasa.gov/mission/msl-curiosity/science-instruments/"},telescope:{en:"From Mars, Earth looks like a bright blue evening star. Curiosity took a photo of it in 2014.",bn:"\u09AE\u0999\u09CD\u0997\u09B2 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u0995\u09C7 \u0989\u099C\u09CD\u099C\u09CD\u09AC\u09B2 \u09A8\u09C0\u09B2 \u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE\u09A4\u09BE\u09B0\u09BE\u09B0 \u09AE\u09A4\u09CB \u09A6\u09C7\u0996\u09BE\u09AF\u09BC\u0964 \u0995\u09BF\u0989\u09B0\u09BF\u0993\u09B8\u09BF\u099F\u09BF \u09E8\u09E6\u09E7\u09EA \u09B8\u09BE\u09B2\u09C7 \u098F\u09B0 \u099B\u09AC\u09BF \u09A4\u09C1\u09B2\u09C7\u099B\u09BF\u09B2\u0964",source:"https://science.nasa.gov/mars/facts/"},kitchen:{en:"Astronauts on the space station eat about three meals a day, and they love spicy food because flavours taste weaker in space!",bn:"\u09AE\u09B9\u09BE\u0995\u09BE\u09B6 \u09B8\u09CD\u099F\u09C7\u09B6\u09A8\u09C7 \u09A8\u09AD\u09CB\u099A\u09BE\u09B0\u09C0\u09B0\u09BE \u09A6\u09BF\u09A8\u09C7 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09A4\u09BF\u09A8\u09AC\u09BE\u09B0 \u0996\u09BE\u09AF\u09BC, \u0986\u09B0 \u099D\u09BE\u09B2 \u0996\u09BE\u09AC\u09BE\u09B0 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7, \u0995\u09BE\u09B0\u09A3 \u09AE\u09B9\u09BE\u0995\u09BE\u09B6\u09C7 \u09B8\u09CD\u09AC\u09BE\u09A6 \u0995\u09AE \u09B2\u09BE\u0997\u09C7!",source:"https://www.nasa.gov/"},printer:{en:"Our 3D printer makes spare parts, so a broken wheel does not have to wait months for a rocket from Earth.",bn:"\u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09A5\u09CD\u09B0\u09BF\u09A1\u09BF \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BE\u09B0 \u0996\u09C1\u099A\u09B0\u09BE \u09AF\u09A8\u09CD\u09A4\u09CD\u09B0\u09BE\u0982\u09B6 \u09AC\u09BE\u09A8\u09BE\u09AF\u09BC, \u09A4\u09BE\u0987 \u09AD\u09BE\u0999\u09BE \u099A\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u09AA\u09C3\u09A5\u09BF\u09AC\u09C0 \u09A5\u09C7\u0995\u09C7 \u09B0\u0995\u09C7\u099F\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09AF\u09BC \u09AE\u09BE\u09B8 \u09A7\u09B0\u09C7 \u09AC\u09B8\u09C7 \u09A5\u09BE\u0995\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964",source:"https://www.nasa.gov/"},powerdesk:{en:"Solar panels only work in daylight, so the base stores energy in batteries for the long cold night.",bn:"\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09B6\u09C1\u09A7\u09C1 \u09A6\u09BF\u09A8\u09C7 \u0995\u09BE\u099C \u0995\u09B0\u09C7, \u09A4\u09BE\u0987 \u09B2\u09AE\u09CD\u09AC\u09BE \u09A0\u09BE\u09A8\u09CD\u09A1\u09BE \u09B0\u09BE\u09A4\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0998\u09BE\u0981\u099F\u09BF \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF\u09A4\u09C7 \u09B6\u0995\u09CD\u09A4\u09BF \u099C\u09AE\u09BF\u09AF\u09BC\u09C7 \u09B0\u09BE\u0996\u09C7\u0964",source:"https://science.nasa.gov/resource/insights-power-generation-after-landing-and-spring-2022/"},drill:{en:"NASA's maps show ice just under the ground in the northern plains. Our drill melts it into drinking water.",bn:"\u09A8\u09BE\u09B8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u0989\u09A4\u09CD\u09A4\u09B0\u09C7\u09B0 \u09B8\u09AE\u09AD\u09C2\u09AE\u09BF\u09A4\u09C7 \u09AE\u09BE\u099F\u09BF\u09B0 \u09A0\u09BF\u0995 \u09A8\u09BF\u099A\u09C7 \u09AC\u09B0\u09AB \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964 \u0986\u09AE\u09BE\u09A6\u09C7\u09B0 \u09A1\u09CD\u09B0\u09BF\u09B2 \u09A4\u09BE \u0997\u09B2\u09BF\u09AF\u09BC\u09C7 \u0996\u09BE\u09AC\u09BE\u09B0 \u09AA\u09BE\u09A8\u09BF \u09AC\u09BE\u09A8\u09BE\u09AF\u09BC\u0964",source:"https://science.nasa.gov/resource/swim-map-shows-subsurface-water-ice-on-mars/"},dish:{en:"Radio signals travel at the speed of light, but Mars is so far away that a message takes several minutes to reach Earth.",bn:"\u09B0\u09C7\u09A1\u09BF\u0993 \u09B8\u0982\u0995\u09C7\u09A4 \u0986\u09B2\u09CB\u09B0 \u0997\u09A4\u09BF\u09A4\u09C7 \u099A\u09B2\u09C7, \u0995\u09BF\u09A8\u09CD\u09A4\u09C1 \u09AE\u0999\u09CD\u0997\u09B2 \u098F\u09A4 \u09A6\u09C2\u09B0\u09C7 \u09AF\u09C7 \u098F\u0995\u099F\u09BE \u09AC\u09BE\u09B0\u09CD\u09A4\u09BE \u09AA\u09C3\u09A5\u09BF\u09AC\u09C0\u09A4\u09C7 \u09AA\u09CC\u0981\u099B\u09BE\u09A4\u09C7 \u0995\u09AF\u09BC\u09C7\u0995 \u09AE\u09BF\u09A8\u09BF\u099F \u09B2\u09BE\u0997\u09C7\u0964",source:"https://science.nasa.gov/mars/facts/"},pad:{en:"Rockets land on a flat, hard pad so their engines do not blast rocks and dust everywhere.",bn:"\u09B0\u0995\u09C7\u099F \u09B8\u09AE\u09A4\u09B2 \u09B6\u0995\u09CD\u09A4 \u09AA\u09CD\u09AF\u09BE\u09A1\u09C7 \u09A8\u09BE\u09AE\u09C7, \u09AF\u09BE\u09A4\u09C7 \u0987\u099E\u09CD\u099C\u09BF\u09A8\u09C7\u09B0 \u09A7\u09BE\u0995\u09CD\u0995\u09BE\u09AF\u09BC \u09AA\u09BE\u09A5\u09B0 \u0986\u09B0 \u09A7\u09C1\u09B2\u09CB \u099A\u09BE\u09B0\u09A6\u09BF\u0995\u09C7 \u09A8\u09BE \u099B\u09A1\u09BC\u09BE\u09AF\u09BC\u0964",source:"https://www.nasa.gov/"}},s0={solar2:{icon:"\u2600\uFE0F",en:["More solar panels","10 more panels: more power on sunny days."],bn:["\u0986\u09B0\u0993 \u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","\u0986\u09B0\u0993 \u09E7\u09E6\u099F\u09BE \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2: \u09B0\u09CB\u09A6\u09C7\u09B2\u09BE \u09A6\u09BF\u09A8\u09C7 \u09AC\u09C7\u09B6\u09BF \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE\u0964"]},reactor:{icon:"\u269B\uFE0F",en:["Fission power unit","Steady power day and night, even in dust storms. NASA tested one called Kilopower."],bn:["\u09AA\u09BE\u09B0\u09AE\u09BE\u09A3\u09AC\u09BF\u0995 \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u0987\u0989\u09A8\u09BF\u099F","\u09A6\u09BF\u09A8-\u09B0\u09BE\u09A4, \u09A7\u09C1\u09B2\u09BF\u099D\u09A1\u09BC\u09C7\u0993 \u09B8\u09CD\u09A5\u09BF\u09B0 \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE\u0964 \u09A8\u09BE\u09B8\u09BE \u0995\u09BF\u09B2\u09CB\u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7 \u098F\u0995\u099F\u09BE \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09C7\u099B\u09C7\u0964"]},greenhouse2:{icon:"\u{1F33B}",en:["Second greenhouse","Grow more food for a bigger crew."],bn:["\u09A6\u09CD\u09AC\u09BF\u09A4\u09C0\u09AF\u09BC \u0997\u09CD\u09B0\u09BF\u09A8\u09B9\u09BE\u0989\u09B8","\u09AC\u09A1\u09BC \u09A6\u09B2\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0986\u09B0\u0993 \u0996\u09BE\u09AC\u09BE\u09B0 \u09AB\u09B2\u09BE\u0993\u0964"]},observatory:{icon:"\u{1F52D}",en:["Observatory","A telescope dome. Earns extra science every sol."],bn:["\u09AE\u09BE\u09A8\u09AE\u09A8\u09CD\u09A6\u09BF\u09B0","\u09A6\u09C2\u09B0\u09AC\u09C0\u09A8\u09C7\u09B0 \u0997\u09AE\u09CD\u09AC\u09C1\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF \u09B8\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AC\u09BF\u099C\u09CD\u099E\u09BE\u09A8 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F\u0964"]},playroom:{icon:"\u{1F9F6}",en:["Kitty playroom","Ball pit, cat tree and a low-gravity trampoline. Happy crew!"],bn:["\u09AC\u09BF\u09A1\u09BC\u09BE\u09B2\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u0998\u09B0","\u09AC\u09B2 \u09AA\u09BF\u099F, \u09AC\u09BF\u09A1\u09BC\u09BE\u09B2 \u0997\u09BE\u099B \u0986\u09B0 \u0995\u09AE \u09AE\u09BE\u09A7\u09CD\u09AF\u09BE\u0995\u09B0\u09CD\u09B7\u09A3\u09C7\u09B0 \u099F\u09CD\u09B0\u09BE\u09AE\u09CD\u09AA\u09CB\u09B2\u09BF\u09A8\u0964 \u0996\u09C1\u09B6\u09BF \u09A6\u09B2!"]},fuel:{icon:"\u{1F680}",en:["Rocket fuel plant","Makes fuel from Mars air and ice, so hopper trips home are free."],bn:["\u09B0\u0995\u09C7\u099F \u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u0995\u09BE\u09B0\u0996\u09BE\u09A8\u09BE","\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u09AC\u09BE\u09A4\u09BE\u09B8 \u0986\u09B0 \u09AC\u09B0\u09AB \u09A5\u09C7\u0995\u09C7 \u099C\u09CD\u09AC\u09BE\u09B2\u09BE\u09A8\u09BF \u09AC\u09BE\u09A8\u09BE\u09AF\u09BC\u0964"]},printer:{icon:"\u{1F9F1}",en:["Brick printer","A robot that prints walls from Mars soil. Repairs go faster."],bn:["\u0987\u099F \u09AA\u09CD\u09B0\u09BF\u09A8\u09CD\u099F\u09BE\u09B0","\u09AE\u0999\u09CD\u0997\u09B2\u09C7\u09B0 \u09AE\u09BE\u099F\u09BF \u09A6\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2 \u099B\u09BE\u09AA\u09BE\u09A8\u09CB \u09B0\u09CB\u09AC\u099F\u0964 \u09AE\u09C7\u09B0\u09BE\u09AE\u09A4 \u09A6\u09CD\u09B0\u09C1\u09A4 \u09B9\u09AF\u09BC\u0964"]},drone:{icon:"\u{1F681}",en:["Helicopter drone","Fly like Ingenuity (press F) and spot hidden treasures from the air."],bn:["\u09B9\u09C7\u09B2\u09BF\u0995\u09AA\u09CD\u099F\u09BE\u09B0 \u09A1\u09CD\u09B0\u09CB\u09A8","\u0987\u09A8\u099C\u09C7\u09A8\u09C1\u0987\u099F\u09BF\u09B0 \u09AE\u09A4\u09CB \u0993\u09A1\u09BC\u09BE\u0993 (F \u099A\u09BE\u09AA\u09CB) \u0986\u09B0 \u0986\u0995\u09BE\u09B6 \u09A5\u09C7\u0995\u09C7 \u09B2\u09C1\u0995\u09BE\u09A8\u09CB \u099C\u09BF\u09A8\u09BF\u09B8 \u0996\u09CB\u0981\u099C\u09CB\u0964"]},batteries:{icon:"\u{1F50B}",en:["Bigger batteries","Store more power for long nights and storms."],bn:["\u09AC\u09A1\u09BC \u09AC\u09CD\u09AF\u09BE\u099F\u09BE\u09B0\u09BF","\u09B2\u09AE\u09CD\u09AC\u09BE \u09B0\u09BE\u09A4 \u0986\u09B0 \u099D\u09A1\u09BC\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AC\u09C7\u09B6\u09BF \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u099C\u09AE\u09BE\u0993\u0964"]}},Ua=[{id:"classic",science:0,suit:"#e9dcd1",trim:"#e79459",en:"Classic",bn:"\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995"},{id:"ocean",science:10,suit:"#dde8f3",trim:"#4c8fd6",en:"Ocean blue",bn:"\u09B8\u09BE\u0997\u09B0 \u09A8\u09C0\u09B2"},{id:"mango",science:20,suit:"#fff1cf",trim:"#f2a93b",en:"Mango",bn:"\u0986\u09AE"},{id:"jamdani",science:35,suit:"#f3e6f1",trim:"#c2457d",en:"Jamdani pink",bn:"\u099C\u09BE\u09AE\u09A6\u09BE\u09A8\u09BF \u0997\u09CB\u09B2\u09BE\u09AA\u09BF"},{id:"forest",science:50,suit:"#e3eedd",trim:"#3f9a5a",en:"Sundarbans green",bn:"\u09B8\u09C1\u09A8\u09CD\u09A6\u09B0\u09AC\u09A8 \u09B8\u09AC\u09C1\u099C"},{id:"night",science:80,suit:"#3b3f57",trim:"#7ef4e0",en:"Midnight",bn:"\u09AE\u09BE\u099D\u09B0\u09BE\u09A4"}];var Hi={shell:"#bfc2d6",edge:"#e6dfe7",face:"#2c425b",mint:"#a9decb",ear:"#9cacc2"},r0=`<svg class="dhrubo-portrait" viewBox="-34 -45 68 80" aria-hidden="true"><path d="M0-22V-36" stroke="${Hi.shell}" stroke-width="3" stroke-linecap="round"/><circle cy="-39" r="4" fill="${Hi.mint}"/><rect x="-31" y="-1" width="7" height="18" rx="3" fill="${Hi.ear}"/><rect x="24" y="-1" width="7" height="18" rx="3" fill="${Hi.ear}"/><rect x="-23" y="-22" width="46" height="44" rx="15" fill="${Hi.shell}" stroke="${Hi.edge}" stroke-width="1.5"/><rect x="-18" y="-16" width="36" height="26" rx="9" fill="${Hi.face}"/><ellipse cx="-8" cy="-4" rx="2.5" ry="4" fill="${Hi.mint}"/><ellipse cx="8" cy="-4" rx="2.5" ry="4" fill="${Hi.mint}"/><path d="m-5 4 5 2 5-2" fill="none" stroke="${Hi.mint}" stroke-width="1.5" stroke-linecap="round"/><ellipse cy="26" rx="10" ry="3" fill="#9fdbd97d"/></svg>`;var et=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ab={en:{spring:"spring",summer:"summer",autumn:"autumn",winter:"winter"},bn:{spring:"\u09AC\u09B8\u09A8\u09CD\u09A4",summer:"\u0997\u09CD\u09B0\u09C0\u09B7\u09CD\u09AE",autumn:"\u09B6\u09B0\u09CE",winter:"\u09B6\u09C0\u09A4"}},od={power:"\u{1F50B}",water:"\u{1F4A7}",oxygen:"\u{1FAC1}",food:"\u{1F955}",metal:"\u2699\uFE0F",ice:"\u{1F9CA}",science:"\u{1F52C}"};function o0(i,e){let t=()=>e(),n=f=>Bi[t()][f]??Bi.en[f]??f;i.insertAdjacentHTML("beforeend",`
    <div class="cx-hud">
      <div class="cx-where"><strong data-site></strong><span data-clock></span></div>
      <div class="cx-tanks">${io.map(f=>`<div class="cx-tank" data-tank="${f}"><span>${od[f]}</span><div class="cx-bar"><i></i></div><b></b></div>`).join("")}
        <div class="cx-stuff">${["metal","ice","science"].map(f=>`<span data-stuff="${f}">${od[f]} <b>0</b></span>`).join("")}</div></div>
      <div class="cx-alert" hidden><span class="cx-alert-icon"></span><div><strong></strong><p></p></div></div>
      <div class="cx-objectives" hidden><strong></strong><ul></ul></div>
      <div class="cx-marker" hidden><span>\u25B2</span><em></em></div>
      <div class="cx-prompt" hidden><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15"/><circle class="cx-ring" cx="18" cy="18" r="15"/></svg><span></span></div>
      <div class="cx-toasts" aria-live="polite"></div>
      <div class="cx-dhrubo" hidden>${r0}<p></p></div>
      <div class="cx-controls">
        <div class="cx-left">
          <div class="cx-stick" data-stick role="group" data-aria="move">
            <i class="cx-arrow up" aria-hidden="true">\u25B2</i><i class="cx-arrow right" aria-hidden="true">\u25B6</i><i class="cx-arrow down" aria-hidden="true">\u25BC</i><i class="cx-arrow left" aria-hidden="true">\u25C0</i><span></span>
          </div>
          <div class="cx-look">
            <button data-hold="lookLeft" data-sound="none" data-aria="lookLeft">\u27F2</button>
            <button data-hold="lookRight" data-sound="none" data-aria="lookRight">\u27F3</button>
            <button data-press="zoomIn" data-aria="zoomIn">\uFF0B</button>
            <button data-press="zoomOut" data-aria="zoomOut">\uFF0D</button>
          </div>
        </div>
        <div class="cx-buttons">
          <div class="cx-col">
            <button data-press="jump" data-walk>\u2934<small data-label="jump"></small></button>
            <button data-press="run" data-walk aria-pressed="false">\u{1F3C3}<small data-label="run"></small></button>
            <button data-hold="up" data-fly data-sound="none" hidden>\u2B06<small data-label="flyUp"></small></button>
            <button data-hold="down" data-fly data-sound="none" hidden>\u2B07<small data-label="flyDown"></small></button>
            <button data-press="rover" data-rover hidden>\u{1F6AA}<small data-label="exitRover"></small></button>
          </div>
          <button data-press="act" class="cx-big">\u270B<small data-label="act"></small></button>
        </div>
      </div>
      <nav class="cx-menu">
        <button data-press="drone" data-drone hidden>\u{1F681} <span data-label="drone"></span></button>
        <button data-press="map">\u{1FA90} <span data-label="map"></span></button>
        <button data-press="build">\u{1F3D7}\uFE0F <span data-label="build"></span></button>
        <button data-press="photo">\u{1F4F7} <span data-label="photo"></span></button>
        <button data-press="menu">\u2699\uFE0F</button>
      </nav>
      <div class="cx-emergency" hidden></div>
      <div class="cx-drone" hidden><span data-label="droneBattery"></span><div class="cx-bar"><i></i></div></div>
    </div>
    <div class="cx-panel" hidden><div class="cx-card"></div></div>
    <div class="cx-fade"></div>`);let s=f=>i.querySelector(f),r=s(".cx-panel"),o=s(".cx-card"),a={},l=null,c=null,h=0;function u(){i.querySelectorAll("[data-label]").forEach(f=>{f.textContent=n(f.dataset.label)}),i.querySelectorAll("[data-aria]").forEach(f=>{f.setAttribute("aria-label",n(f.dataset.aria)),f.title=n(f.dataset.aria)})}u();function d(f,p=""){globalThis.astroSound?.play(p==="good"?"success-subtle-ping":"message-incoming-pop",{volume:.55});let y=document.createElement("div");y.className=`cx-toast ${p}`,y.textContent=f,s(".cx-toasts").append(y),setTimeout(()=>y.classList.add("out"),2600),setTimeout(()=>y.remove(),3200)}function m(f,p=""){return o.className=`cx-card ${p}`,o.innerHTML=`<button class="cx-close" aria-label="${et(n("close"))}">\xD7</button>${f}`,r.hidden=!1,o.querySelector(".cx-close").onclick=()=>x(),o}let g=null;function x(){r.hidden=!0,o.innerHTML="";let f=g;g=null,f?.()}return{t:n,toast:d,relabel:u,closePanel:x,get panelOpen(){return!r.hidden},setOnClose(f){g=f},update({site:f,clock:p,hours:y,base:M,colonySol:_,objectives:w,alert:S,prompt:v,marker:b,emergency:A,drone:T,showDrone:C,mode:P="walk"}){s("[data-site]").textContent=_n[f].name[t()];let N=y<6||y>18.5,D=Ab[t()][p.northernSeason];s("[data-clock]").textContent=`${N?"\u{1F319}":"\u2600\uFE0F"} ${n("sol")} ${_} \xB7 ${lm(y)} \xB7 ${n("marsYear")} ${p.marsYear} \xB7 ${D}${p.dustSeason?" \u{1F32A}\uFE0F":""}`;for(let W of io){let fe=Math.round(M.tanks[W]);if(a[W]===fe)continue;a[W]=fe;let j=i.querySelector(`[data-tank="${W}"]`);j.querySelector("i").style.width=`${fe}%`,j.querySelector("b").textContent=`${fe}%`,j.classList.toggle("low",fe<25),j.title=n(W)}for(let W of["metal","ice","science"])i.querySelector(`[data-stuff="${W}"] b`).textContent=Math.floor(M.stuff[W]);let F=s(".cx-alert");if(F.hidden=!S,S){let W=`${S.id}-${S.phase}`;if(F.dataset.key!==W){F.dataset.key=W;let fe=cr[S.id][t()];F.querySelector(".cx-alert-icon").textContent=cr[S.id].icon,F.querySelector("strong").textContent=fe[0],F.querySelector("p").textContent=fe[1],F.classList.toggle("good",!!S.good),F.classList.remove("pop"),F.offsetWidth,F.classList.add("pop")}}let G=s(".cx-objectives");if(G.hidden=!w?.length,w?.length){let W=w.map(fe=>`<li class="${fe.done?"done":""}">${fe.done?"\u2705":"\u25FB\uFE0F"} ${et(Em(fe,t()))}${fe.need>1?` <b>${fe.have}/${fe.need}</b>`:""}</li>`).join("");G.dataset.html!==W&&(G.dataset.html=W,G.querySelector("strong").textContent=n("objectives"),G.querySelector("ul").innerHTML=W)}let k=s(".cx-prompt");k.hidden=!v,v&&(k.querySelector("span").textContent=v.text,k.querySelector(".cx-ring").style.strokeDashoffset=String(94.2*(1-(v.progress??0))),k.classList.toggle("hold",v.verb==="hold"));let Q=s(".cx-marker");Q.hidden=!b,b&&(Q.style.left=`${b.x}px`,Q.style.top=`${b.y}px`,Q.querySelector("span").style.transform=`rotate(${b.angle}rad)`,Q.querySelector("em").textContent=b.label??"",Q.classList.toggle("edge",b.edge));let z=s(".cx-emergency");z.hidden=!A,A&&(z.textContent=n("emergency"));let V=s(".cx-drone");V.hidden=!T,T&&(V.querySelector("i").style.width=`${Math.round(T.battery*100)}%`),(l!==P||c!==C)&&(l=P,c=C,i.querySelector("[data-drone]").hidden=!C||P==="drive",i.querySelector("[data-rover]").hidden=P!=="drive",i.querySelectorAll("[data-walk]").forEach(W=>{W.hidden=P!=="walk"}),i.querySelectorAll("[data-fly]").forEach(W=>{W.hidden=P!=="drone"}))},say(f,p=6){let y=s(".cx-dhrubo");y.hidden=!1,y.querySelector("p").textContent=f,y.classList.remove("pop"),y.offsetWidth,y.classList.add("pop"),clearTimeout(h),h=setTimeout(()=>{y.hidden=!0},p*1e3)},fade(f){s(".cx-fade").classList.toggle("on",f)},hide(f){i.querySelector(".cx-hud").classList.toggle("hidden-ui",f)},buildMenu(f,p){let y=Ia.map(_=>{let w=s0[_.id],[S,v]=w[t()],b=f.built.includes(_.id),A=ih(f,_.cost),T=["metal","ice","science"].filter(C=>_.cost[C]).map(C=>`<span class="${(f.stuff[C]??0)>=_.cost[C]?"":"short"}">${od[C]} ${_.cost[C]}</span>`).join("");return`<article class="cx-item ${b?"owned":""}"><span class="cx-item-icon">${w.icon}</span><div><strong>${et(S)}</strong><p>${et(v)}</p><div class="cx-cost">${T}</div></div>
          <button data-buy="${_.id}" ${b||!A?"disabled":""}>${b?"\u2705 "+et(n("built")):et(n(A?"buy":"notEnough"))}</button></article>`}).join("");m(`<h2>\u{1F3D7}\uFE0F ${et(n("buildTitle"))}</h2><p class="cx-muted">${et(n("buildIntro"))}</p><div class="cx-list">${y}</div>`,"wide").querySelectorAll("[data-buy]").forEach(_=>_.onclick=()=>{x(),p(_.dataset.buy)})},mapMenu(f,p,y){let M=_n.home,_=Mm.filter(v=>!_n[v].moon).map(v=>{let b=_n[v],A=((b.lon+180)%360+360)%360/360*100,T=(90-b.lat)/180*100;return`<button class="cx-pin ${A>85?"right":A<15?"left":""} ${v===f?"here":""} ${p.includes(v)?"seen":""}" style="left:${A}%;top:${T}%" data-site="${v}" title="${et(b.name[t()])}"><i></i><span>${et(b.name[t()].split(" \xB7 ")[0])}</span></button>`}).join(""),w=m(`<h2>\u{1FA90} ${et(n("mapTitle"))}</h2><p class="cx-muted">${et(n("mapIntro"))}</p>
        <div class="cx-mars">${_}</div><button class="cx-phobos ${f==="phobos"?"here":""}" data-site="phobos">\u{1F311} ${et(_n.phobos.name[t()])}</button>
        <div class="cx-site-card" hidden></div>`,"wide"),S=w.querySelector(".cx-site-card");w.querySelectorAll("[data-site]").forEach(v=>v.onclick=()=>{let b=v.dataset.site,A=_n[b],T=Math.round(Tm(M,A));S.hidden=!1,S.innerHTML=`<h3>${et(A.name[t()])}</h3><p>${et(A.fact[t()])}</p><p class="cx-muted">${b==="home"?"":`${T.toLocaleString()} ${et(n("km"))} \xB7 `}${et(n("difficulty"))}: ${"\u2B50".repeat(Am(b))}${p.includes(b)?` \xB7 \u2705 ${et(n("visited"))}`:""}</p>
          <a href="${et(A.source)}" target="_blank" rel="noopener">NASA \u2197</a>
          ${b===f?`<p><b>\u{1F4CD} ${et(n("here"))}</b></p>`:`<button class="cx-go">${b==="home"?"\u{1F3E0} "+et(n("home")):"\u{1F680} "+et(n("fly"))}</button>`}`,S.querySelector(".cx-go")?.addEventListener("click",()=>{x(),y(b)})})},wardrobe(f,p,y){let M=Ua.map(w=>{let S=f>=w.science;return`<button class="cx-suit ${w.id===p?"on":""}" data-suit="${w.id}" ${S?"":"disabled"}><i style="background:${w.suit};border-color:${w.trim}"></i>${et(w[t()])}<small>${S?w.id===p?"\u2705":et(n("wear")):`\u{1F512} \u{1F52C}${w.science}`}</small></button>`}).join("");m(`<h2>\u{1F469}\u200D\u{1F680} ${et(n("wardrobeTitle"))}</h2><p class="cx-muted">${et(n("wardrobeIntro"))}</p><div class="cx-suits">${M}</div>`).querySelectorAll("[data-suit]").forEach(w=>w.onclick=()=>{y(w.dataset.suit),x()})},settings(f,p){m(`<h2>\u2699\uFE0F ${et(n("settings"))}</h2>
        <label class="cx-row">${et(n("quality"))}<select data-k="quality">${["low","medium","high"].map(M=>`<option value="${M}" ${f.quality===M?"selected":""}>${et(n(M))}</option>`).join("")}</select></label>
        <label class="cx-row"><input type="checkbox" data-k="reduced" ${f.reduced?"checked":""}> ${et(n("motion"))}</label>
        <label class="cx-row"><input type="checkbox" data-k="realTime" ${f.realTime?"checked":""}> ${et(n("realTime"))}</label>
        <label class="cx-row"><input type="checkbox" data-k="sound" ${f.sound?"checked":""}> ${et(n("sound"))}</label>
        <p><button data-k="language">\u{1F310} ${et(n("language"))}</button> <a class="cx-link" href="../hub.html">\u{1F680} ${et(n("hubLink"))}</a></p>
        <p class="cx-muted cx-keys">${et(n("keys"))}</p>`).querySelectorAll("[data-k]").forEach(M=>{let _=M.dataset.k,w=()=>p(_,M.type==="checkbox"?M.checked:M.value);M.tagName==="BUTTON"?M.onclick=()=>{p(_,!0),x()}:M.onchange=w})},info(f,p,y){m(`<h2>${et(f)}</h2><p>${et(p)}</p>${y?`<a href="${et(y)}" target="_blank" rel="noopener">NASA \u2197</a>`:""}`)},title(f,p){let y=m(`<div class="cx-title"><h1>\u{1F431} ${et(n("title"))}</h1><p>${et(_n.home.fact[t()])}</p>
        <button class="cx-go">${et(n(f?"continue":"start"))}</button><p class="cx-muted cx-keys">${et(n("keys"))}</p></div>`,"title");y.querySelector(".cx-close").remove(),y.querySelector(".cx-go").onclick=()=>{x(),p()}},photo(f,p,y){let M=document.createElement("div");return M.className="cx-photo",M.innerHTML=`<p>${et(n("photoHint"))}</p><button data-snap>\u{1F4F8} ${et(n("snap"))}</button><button data-card>\u{1F48C} ${et(n("postcard"))}</button><button data-exit>\u21A9 ${et(n("exitPhoto"))}</button>`,i.append(M),M.querySelector("[data-snap]").onclick=f,M.querySelector("[data-card]").onclick=p,M.querySelector("[data-exit]").onclick=()=>{M.remove(),y()},M},showPicture(f){return m(`<img class="cx-shot" src="${f}" alt=""><p><a class="cx-link" href="${f}" download="mars-photo.png">\u{1F4BE} ${et(n("saveImage"))}</a></p>`)},miniGame(f,p){let y=n0[f]?.[t()]??"";if(f==="tap"){let M=100,_=m(`<h2>\u{1F6B0} ${et(y)}</h2><div class="cx-meter"><i style="width:100%"></i></div><button class="cx-tap">\u{1F446}</button>`),w=_.querySelector(".cx-meter i");_.querySelector(".cx-tap").onclick=v=>{M-=9,v.currentTarget.classList.remove("bump"),v.currentTarget.offsetWidth,v.currentTarget.classList.add("bump"),w.style.width=`${Math.max(0,M)}%`,M<=0&&(x(),p())};let S=setInterval(()=>{if(r.hidden)return clearInterval(S);M=Math.min(100,M+2),w.style.width=`${M}%`},400)}else if(f==="timing"){let M=0,_=0,w=1,S=performance.now(),v=m(`<h2>\u{1F9CA} ${et(y)}</h2><div class="cx-timing"><b></b><i></i></div><p class="cx-hits">\u2B50\u2B50\u2B50</p><button class="cx-go">\u23EF</button>`),b=v.querySelector(".cx-timing i"),A=v.querySelector(".cx-hits"),T=.38+Math.random()*.3;v.querySelector(".cx-timing b").style.left=`${T*100}%`;let C=P=>{r.hidden||(_+=(P-S)/1e3*.9*w,S=P,(_>1||_<0)&&(w*=-1,_=Math.max(0,Math.min(1,_))),b.style.left=`${_*100}%`,requestAnimationFrame(C))};requestAnimationFrame(C),v.querySelector(".cx-go").onclick=()=>{let P=Math.abs(_-(T+.07))<.08;M=P?M+1:Math.max(0,M-1),A.textContent="\u{1F31F}".repeat(M)+"\u2B50".repeat(3-M),v.querySelector(".cx-timing").classList.toggle("miss",!P),M>=3&&(x(),p())}}else if(f==="sequence"){let M=[1,2,3,4,5,6].sort(()=>Math.random()-.5),_=1,w=m(`<h2>\u26A1 ${et(y)}</h2><div class="cx-breakers">${M.map(S=>`<button data-n="${S}">${S}</button>`).join("")}</div>`);w.querySelectorAll("[data-n]").forEach(S=>S.onclick=()=>{+S.dataset.n===_?(S.classList.add("on"),S.disabled=!0,_++,_>6&&(x(),p())):(w.querySelectorAll("[data-n]").forEach(v=>{v.classList.remove("on"),v.disabled=!1}),_=1,w.querySelector(".cx-breakers").classList.add("shake"),setTimeout(()=>w.querySelector(".cx-breakers")?.classList.remove("shake"),400))})}else if(f==="align"){let M=(Math.random()-.5)*140,_=0,w=(Math.random()-.5)*100,S=m(`<h2>\u{1F4E1} ${et(y)}</h2><div class="cx-dial"><i></i></div><div class="cx-meter signal"><i></i></div>
          <p><button data-turn="-1">\u27F2</button> <button data-turn="1">\u27F3</button></p>`),v=S.querySelector(".cx-dial i"),b=S.querySelector(".signal i"),A=0;S.querySelectorAll("[data-turn]").forEach(P=>{P.onpointerdown=()=>{A=+P.dataset.turn},P.onpointerup=P.onpointerleave=()=>{A=0}});let T=performance.now(),C=P=>{if(r.hidden)return;let N=(P-T)/1e3;T=P,M+=A*N*50;let D=Math.max(0,Math.cos((M-w)*Math.PI/180*1.5));if(v.style.transform=`rotate(${M}deg)`,b.style.width=`${D*100}%`,_=D>.96?_+N:0,_>.8){x(),p();return}requestAnimationFrame(C)};requestAnimationFrame(C)}else if(f==="balance"){let M=88,_=0,w=0,S=m(`<h2>\u{1F344} ${et(y)}</h2><div class="cx-meter balance"><b></b><i></i></div><p>\u{1F4A7} <span class="cx-val"></span>%</p>
          <p><button data-d="-6">\u{1F32C}\uFE0F \u2212</button> <button data-d="6">\u{1F4A6} +</button></p>`),v=S.querySelector(".balance i"),b=S.querySelector(".cx-val");S.querySelectorAll("[data-d]").forEach(C=>C.onclick=()=>{M+=+C.dataset.d});let A=performance.now(),T=C=>{if(r.hidden)return;let P=(C-A)/1e3;if(A=C,w+=(Math.random()-.5)*P*6,w*=.98,M=Math.max(20,Math.min(100,M+w*P*8+P*1.5)),v.style.left=`${M}%`,b.textContent=Math.round(M),_=M>50&&M<70?_+P:0,_>3){x(),p();return}requestAnimationFrame(T)};requestAnimationFrame(T)}}}}var Gi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rb=new nr(-1,1,1,-1,0,1),ad=class extends zt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},Cb=new ad,Vi=class{constructor(e){this._mesh=new Ce(Cb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var so=class extends kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=On.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fa=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ah=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new Jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new so(Gi),this.copyPass.material.blending=yn,this.timer=new ra}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fa!==void 0&&(o instanceof Fa?n=!0:o instanceof ah&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ch=class extends kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Oa={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new _t},cameraProjectionMatrixInverse:{value:new _t},cameraWorldMatrix:{value:new _t},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},za={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},hh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function a0(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Pb(e),n=t.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=t[o],l=2*Math.PI*a/n,c=new U(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new ts(s,e,e);return r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r}function Pb(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),n[s*e+r]!==0){r-=2,s++;continue}else n[s*e+r]=o++;r++,s--}return n}var ka={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ld(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ce},cameraProjectionMatrixInverse:{value:new _t},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ld(i,e,t){let n=Ib(i,e,t),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function Ib(i,e,t){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*e*s/i,o=Math.pow(s/(i-1),t);n.push(new U(Math.cos(r),Math.sin(r),o))}return n}var uh=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,m=c-u,g=e-d,x=t-m,f,p;g>x?(f=1,p=0):(f=0,p=1);let y=g-f+h,M=x-p+h,_=g-1+2*h,w=x-1+2*h,S=l&255,v=c&255,b=this.perm[S+this.perm[v]]%12,A=this.perm[S+f+this.perm[v+p]]%12,T=this.perm[S+1+this.perm[v+1]]%12,C=.5-g*g-x*x;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[b],g,x));let P=.5-y*y-M*M;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[A],y,M));let N=.5-_*_-w*w;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[T],_,w)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),m=1/6,g=(h+u+d)*m,x=h-g,f=u-g,p=d-g,y=e-x,M=t-f,_=n-p,w,S,v,b,A,T;y>=M?M>=_?(w=1,S=0,v=0,b=1,A=1,T=0):y>=_?(w=1,S=0,v=0,b=1,A=0,T=1):(w=0,S=0,v=1,b=1,A=0,T=1):M<_?(w=0,S=0,v=1,b=0,A=1,T=1):y<_?(w=0,S=1,v=0,b=0,A=1,T=1):(w=0,S=1,v=0,b=1,A=1,T=0);let C=y-w+m,P=M-S+m,N=_-v+m,D=y-b+2*m,F=M-A+2*m,G=_-T+2*m,k=y-1+3*m,Q=M-1+3*m,z=_-1+3*m,V=h&255,W=u&255,fe=d&255,j=this.perm[V+this.perm[W+this.perm[fe]]]%12,X=this.perm[V+w+this.perm[W+S+this.perm[fe+v]]]%12,oe=this.perm[V+b+this.perm[W+A+this.perm[fe+T]]]%12,_e=this.perm[V+1+this.perm[W+1+this.perm[fe+1]]]%12,Te=.6-y*y-M*M-_*_;Te<0?s=0:(Te*=Te,s=Te*Te*this._dot3(this.grad3[j],y,M,_));let ve=.6-C*C-P*P-N*N;ve<0?r=0:(ve*=ve,r=ve*ve*this._dot3(this.grad3[X],C,P,N));let ke=.6-D*D-F*F-G*G;ke<0?o=0:(ke*=ke,o=ke*ke*this._dot3(this.grad3[oe],D,F,G));let ut=.6-k*k-Q*Q-z*z;return ut<0?a=0:(ut*=ut,a=ut*ut*this._dot3(this.grad3[_e],k,Q,z)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,m,g,x=(e+t+n+s)*l,f=Math.floor(e+x),p=Math.floor(t+x),y=Math.floor(n+x),M=Math.floor(s+x),_=(f+p+y+M)*c,w=f-_,S=p-_,v=y-_,b=M-_,A=e-w,T=t-S,C=n-v,P=s-b,N=A>T?32:0,D=A>C?16:0,F=T>C?8:0,G=A>P?4:0,k=T>P?2:0,Q=C>P?1:0,z=N+D+F+G+k+Q,V=o[z][0]>=3?1:0,W=o[z][1]>=3?1:0,fe=o[z][2]>=3?1:0,j=o[z][3]>=3?1:0,X=o[z][0]>=2?1:0,oe=o[z][1]>=2?1:0,_e=o[z][2]>=2?1:0,Te=o[z][3]>=2?1:0,ve=o[z][0]>=1?1:0,ke=o[z][1]>=1?1:0,ut=o[z][2]>=1?1:0,Oe=o[z][3]>=1?1:0,ot=A-V+c,re=T-W+c,q=C-fe+c,ee=P-j+c,K=A-X+2*c,pe=T-oe+2*c,he=C-_e+2*c,He=P-Te+2*c,De=A-ve+3*c,it=T-ke+3*c,Xe=C-ut+3*c,mt=P-Oe+3*c,H=A-1+4*c,Yt=T-1+4*c,dt=C-1+4*c,Dt=P-1+4*c,we=f&255,Gt=p&255,$e=y&255,Qe=M&255,I=a[we+a[Gt+a[$e+a[Qe]]]]%32,E=a[we+V+a[Gt+W+a[$e+fe+a[Qe+j]]]]%32,$=a[we+X+a[Gt+oe+a[$e+_e+a[Qe+Te]]]]%32,me=a[we+ve+a[Gt+ke+a[$e+ut+a[Qe+Oe]]]]%32,le=a[we+1+a[Gt+1+a[$e+1+a[Qe+1]]]]%32,ye=.6-A*A-T*T-C*C-P*P;ye<0?h=0:(ye*=ye,h=ye*ye*this._dot4(r[I],A,T,C,P));let Ee=.6-ot*ot-re*re-q*q-ee*ee;Ee<0?u=0:(Ee*=Ee,u=Ee*Ee*this._dot4(r[E],ot,re,q,ee));let te=.6-K*K-pe*pe-he*he-He*He;te<0?d=0:(te*=te,d=te*te*this._dot4(r[$],K,pe,he,He));let se=.6-De*De-it*it-Xe*Xe-mt*mt;se<0?m=0:(se*=se,m=se*se*this._dot4(r[me],De,it,Xe,mt));let Me=.6-H*H-Yt*Yt-dt*dt-Dt*Dt;return Me<0?g=0:(Me*=Me,g=Me*Me*this._dot4(r[le],H,Yt,dt,Dt)),27*(h+u+d+m+g)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}};var ro=class i extends kn{constructor(e,t,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=a0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Jt(this.width,this.height,{type:sn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},Oa.defines),uniforms:On.clone(Oa.uniforms),vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,blending:yn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Qo,this.normalMaterial.blending=yn,this.pdMaterial=new At({defines:Object.assign({},ka.defines),uniforms:On.clone(ka.uniforms),vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},za.defines),uniforms:On.clone(za.uniforms),vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:yn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:On.clone(Gi.uniforms),vertexShader:Gi.vertexShader,fragmentShader:Gi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:la,blendDst:ir,blendEquation:ri,blendSrcAlpha:aa,blendDstAlpha:ir,blendEquationAlpha:ri}),this.blendMaterial=new At({uniforms:On.clone(hh.uniforms),vertexShader:hh.vertexShader,fragmentShader:hh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:jl,blendSrc:la,blendDst:ir,blendEquation:ri,blendSrcAlpha:aa,blendDstAlpha:ir,blendEquationAlpha:ri}),this._fsQuad=new Vi(null),this._originalClearColor=new Ne,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new yi;s.format=Si,s.type=ss,this.normalRenderTarget=new Jt(this.width,this.height,{minFilter:on,magFilter:on,type:sn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ld(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(o)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new uh,n=e*e*4,s=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=o,c=a;s[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new ts(s,e,e,jn,Dn);return r.wrapS=vn,r.wrapT=vn,r.needsUpdate=!0,r}};ro.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var l0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oo=class i extends kn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Jt(r,o,{type:sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Jt(r,o,{type:sn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Jt(r,o,{type:sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=l0;this.highPassUniforms=On.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=On.clone(Gi.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Gi.vertexShader,fragmentShader:Gi.fragmentShader,premultipliedAlpha:!0,blending:ns,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new Vi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new At({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};oo.BlurDirectionX=new ce(1,0);oo.BlurDirectionY=new ce(0,1);var Ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var dh=class extends kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=On.clone(Ba.uniforms),this.material=new Vr({name:Ba.name,uniforms:this.uniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader}),this._fsQuad=new Vi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ca?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Db={uniforms:{tDiffuse:{value:null},time:{value:0},grain:{value:.03},vignette:{value:.55}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float grain;
    uniform float vignette;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= 1.0 - dot(d, d) * vignette;
      float g = hash(floor(vUv * vec2(1920.0, 1080.0)) + fract(time * 7.13) * 113.0) - 0.5;
      c.rgb += g * grain * (0.2 + c.rgb);
      gl_FragColor = c;
    }`};function c0(i,e,t,{ao:n=!0}={}){let s=i.getDrawingBufferSize(new ce),r=new Jt(s.x,s.y,{type:sn,samples:4}),o=new lh(i,r);o.addPass(new ch(e,t));let a=null;n&&(a=new ro(e,t,s.x,s.y),a.output=ro.OUTPUT.Default,a.blendIntensity=.9,a.updateGtaoMaterial({radius:.7,distanceExponent:1.4,thickness:1.5,scale:1.1,samples:12}),a.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:12}),a._overrideVisibility=function(){let h=this._visibilityCache;this.scene.traverse(u=>{if(!u.visible)return;let d=u.material,m=u.isMesh&&d&&!Array.isArray(d)&&d.transparent&&d.opacity<.8;(u.isPoints||u.isLine||u.isSprite||m||u.userData.noAO)&&(u.visible=!1,h.push(u))})},o.addPass(a));let l=new oo(new ce(Math.max(1,s.x/4),Math.max(1,s.y/4)),.3,.45,.93);o.addPass(l);let c=new so(Db);return o.addPass(c),o.addPass(new dh),{composer:o,bloom:l,gtao:a,film:c,setSize(h,u){o.setSize(h,u),a?.setSize(h*i.getPixelRatio(),u*i.getPixelRatio())},render(h){c.uniforms.time.value=h,o.render()},dispose(){o.dispose(),a?.dispose?.(),r.dispose()}}}var m0="astro-kitty-colony-v1",co=document.getElementById("colony"),Fs=document.createElement("canvas");Fs.className="cx-canvas";Fs.tabIndex=0;Fs.setAttribute("aria-label","Mars Colony 3D world");co.prepend(Fs);var g0=(()=>{try{return JSON.parse(localStorage.getItem("astro-kitty-profile-v1")||"{}")}catch{return{}}})(),Et=g0.language==="bn"?"bn":"en",gd=matchMedia("(pointer: coarse)").matches;function Lb(){return{v:1,base:pm(),skill:1,history:[],hours:7.6,sols:0,site:"home",visited:["home"],suit:"classic",scienceEarned:0,trophies:[],settings:{quality:gd?"medium":"high",reduced:matchMedia("(prefers-reduced-motion: reduce)").matches||!!g0.reduceMotion,realTime:!1,sound:Kp()}}}var ue=(()=>{try{let i=JSON.parse(localStorage.getItem(m0));return i?.v===1?i:null}catch{return null}})(),Nb=!!ue;ue??=Lb();var Os=()=>{try{localStorage.setItem(m0,JSON.stringify(ue))}catch{}},pn=i=>Bi[Et][i]??Bi.en[i]??i,Hn=new Vc({canvas:Fs,antialias:!0,powerPreference:"high-performance"});Hn.toneMapping=sr;Hn.toneMappingExposure=.98;Hn.shadowMap.type=Kl;var Bn=new bn(55,1,.1,1200),Us=null;function Sd(){let i=ue.settings.quality,e=window.devicePixelRatio||1;Hn.setPixelRatio(i==="low"?Math.min(1,e)*.8:Math.min(i==="medium"?1.25:1.75,e)),Hn.shadowMap.enabled=i!=="low",ge?.sky&&(ge.sky.sun.castShadow=i!=="low",ge.sky.sun.shadow.mapSize.setScalar(i==="high"?2048:1024),ge.sky.sun.shadow.map?.dispose(),ge.sky.sun.shadow.map=null),Us?.dispose(),Us=null,i==="high"&&ge&&(Us=c0(Hn,ge.scene,Bn,{ao:Bt.enabled})),wd(!0)}var xd=0,vd=0;function wd(i=!1){let e=co.clientWidth,t=co.clientHeight;!i&&e===xd&&t===vd||(xd=e,vd=t,Hn.setSize(e,t,!1),Us?.setSize(e,t),Bn.aspect=e/t,Bn.fov=Bn.aspect<.8?68:55,Bn.updateProjectionMatrix())}var rt=o0(co,()=>Et),h0=t0(Fs,co),pt=e0();pt.setEnabled(ue.settings.sound);var yd=null;try{yd=tm()}catch{}function ui(i,e){if(rt.say(i,e),ge?.dhrubo.say(Math.min(4,i.length/18)),ue.settings.sound&&yd)try{yd.play(i)}catch{}}var mh=null;new Qs().load(new URL("./assets/mars-viking.jpg",import.meta.url).href,i=>{i.colorSpace=Wt,mh=i,ge?.marsGlobe&&(ge.marsGlobe.material.map=i,ge.marsGlobe.material.needsUpdate=!0)});var Ub=fetch("./data/donki-events.json").then(i=>i.ok?i.json():null).then(i=>{let t=(Array.isArray(i)?i:i?.events??[]).filter(n=>n.classType||n.class).sort((n,s)=>String(s.peakTime??s.peak??"").localeCompare(String(n.peakTime??n.peak??"")))[0];return t?{cls:t.classType??t.class,date:String(t.peakTime??t.peak??"").slice(0,10)}:null}).catch(()=>null),x0=null;Ub.then(i=>{x0=i});var ge=null;function Fb(){ge&&(ge.skyLight?.dispose(),ge.scene.traverse(i=>{i.geometry?.dispose?.();let e=Array.isArray(i.material)?i.material:i.material?[i.material]:[];for(let t of e)t.userData?.shared||t.dispose?.()}),ge=null)}function vh(i){Fb();let e={id:i,..._n[i]},t=new Ys,n=bm(i),s=i==="home",r=ue.base.built,o=s?um(r):[],a=new Qc,l=Rm(t,{space:e.sky==="space",thin:e.sky==="thin",polar:e.sky==="polar"}),c=Bt.enabled&&ue.settings.quality!=="low"?Wp(Hn,l.material,{size:ue.settings.quality==="high"?128:64}):null;t.fog=new Lo("#b98066",40,330);let h=s?[[[-11,11],[-40,40]],[[-36,0],[-48,8]],[[36,0],[39,0]],[[0,37],[0,50]],[[18,-30],[20,-44]],[[-36,0],[-15,-15]]]:[],u=s?fm(o,r):[{x:e.spawn.x,z:e.spawn.z,r:14},...(e.landmarks??[]).map(p=>({x:p.x,z:p.z,r:8}))],d=ue.settings.quality,m=Cm(t,Hn,e,(p,y)=>n(p,y),{clear:u,paths:h,quality:d==="high"?2:d==="medium"?1:0,seed:Ra(i)%997});for(let p of m.blockers)a.circle(p.x,p.z,p.r);let g={site:e,scene:t,sky:l,skyLight:c,ground:m,collider:a,placed:o,home:s,terrainHeight:n,regions:null,structures:null,interiors:null,outdoor:null,crew:null,patrol:null,droneBot:null,spots:[],dynamic:[],landmarks:[],collectibles:[],hazards:{}};if(ge=g,s){for(let _ of dm(o))a.segment(_.ax,_.az,_.bx,_.bz,_.tag);g.structures=Om(t,o),g.interiors=Gm(t,o,{marsTexture:mh});for(let _ of g.interiors.colliders)a.circle(_.x,_.z,_.r);for(let[_,w,S,v]of g.interiors.segs)a.segment(_,w,S,v);let p=[],y=[];g.outdoor=Wm(t,n,r,{extraSpots:p,extraColliders:y});for(let _ of y)a.circle(_.x,_.z,_.r);g.spots=[...g.interiors.spots,...p],g.crew=qm(t,o,g.interiors);let M=[[-14,30],[-36,22],[-58,-2],[-40,-30],[-10,-46],[28,-36],[32,26],[10,46]];g.patrol=Zm(t,n,M),g.droneBot=rd(t,n),g.marsGlobe=g.interiors.list.find(_=>_.id==="lab")?.group.children.find(_=>_.geometry?.type==="SphereGeometry"),g.landing=Qm(t)}else zb(g);g.groundAt=(p,y,M)=>s&&nh(o,p,y)?We:n(p,y,M),g.kitty=$c(t,v0(ue.suit)),g.headlamp=new ia("#fff1d6",0,26,.55,.6,1.2),g.headlamp.position.set(0,1.75,-.35),g.headlamp.target.position.set(0,.2,-7),g.kitty.rig.add(g.headlamp,g.headlamp.target),g.dhrubo=Xm(t),g.rover=Ym(t,n,a),g.drone=ue.base.built.includes("drone")?rd(t,n):null,g.wind=Jm(t);let x=e.sky==="space"?0:d==="low"?1:3;g.devils=Km(t,n,x,e.size*.42,Ra(i)),g.bursts=jm(t,d==="low"?300:700),e.sky==="space"&&Ob(g);let f=s?ue.player&&ue.site==="home"?ue.player:{x:-13,z:15,yaw:-.71}:{x:e.spawn.x+4,z:e.spawn.z+4,yaw:.6};if(L.x=f.x,L.z=f.z,L.yaw=f.yaw??0,L.heading=L.yaw,L.y=g.groundAt(L.x,L.z),L.vy=0,L.mode="walk",L.underground=!1,s){let p=g.interiors.anchors.roverPark;g.rover.park(p[0],p[1],-(g.interiors.anchors.roverFacing??0)+Math.PI/2)}else g.rover.park(e.spawn.x-8,e.spawn.z+2,.4);return g.dhrubo.root.position.set(L.x+1,L.y+2,L.z+1),Sd(),g}function v0(i){let e=Ua.find(n=>n.id===i)??Ua[0],t=Jc(Zc());return{...t,suit:e.suit,trim:e.id==="classic"?t.trim:e.trim}}function Ob(i){let e=new Kt({map:mh,color:mh?"#ffffff":"#c1704f",fog:!1}),t=new Ce(new Nt(110,48,32),e);t.position.set(-150,85,-235),i.sky.dome.add(t),i.marsGlobe=t}function zb(i){let{site:e,scene:t,terrainHeight:n,collider:s}=i,r=zi(Ra(e.id)+Date.now()%1e5),o=new ze,a=new Ze;a.cyl(be.shell(),0,3.2,0,1.4,3.6,18,0,0,0,.7),a.cyl(be.trim(),0,5.4,0,.8,.9,18,0,0,0,.3);for(let l=0;l<4;l++)a.box(be.frame(),Math.cos(l*Math.PI/2)*1.6,1,Math.sin(l*Math.PI/2)*1.6,.14,2.2,.14,-l*Math.PI/2,0,.45);a.build(o),o.position.set(e.spawn.x,n(e.spawn.x,e.spawn.z),e.spawn.z),t.add(o),s.circle(e.spawn.x,e.spawn.z,2.2),i.spots.push({id:"hopper",x:e.spawn.x+2.6,z:e.spawn.z+1.5,r:2.6,verb:"tap",label:{en:Bi.en.board,bn:Bi.bn.board}});for(let l of e.landmarks??[]){let c=kb(l.type);c.position.set(l.x,n(l.x,l.z),l.z),c.rotation.y=l.rot??0,t.add(c),l.type!=="tubes"&&s.circle(l.x,l.z,l.type==="heatshieldrock"?1.2:2),i.landmarks.push({...l,group:c})}i.objectives=wm(e.id,r);for(let l of i.objectives)Bb(i,l,r);e.hazards?.includes("geysers")&&(i.hazards.geysers=Array.from({length:6},(l,c)=>({x:(r()-.5)*160,z:(r()-.5)*160,phase:c*2.3}))),e.hazards?.includes("rockfall")&&(i.hazards.rockfall={timer:8,rocks:[]}),e.cave&&(i.caveLight=null)}function kb(i){let e=new ze;if(["perseverance","curiosity","opportunity","zhurong"].includes(i)){let t=oh();if(i==="opportunity"&&t.root.scale.setScalar(.7),i==="zhurong"){let n=new Ze;for(let s of[-1,1])n.box(be.solarCell(),s*1.9,1.75,0,1.6,.04,1.1,0,0,s*.5);n.build(t.chassis)}e.add(t.root)}else if(i==="ingenuity"){let t=sd();t.root.position.y=.85,e.add(t.root)}else if(i==="viking"){let t=new Ze;t.cyl(be.shellShade(),0,1.2,0,1,.5,6);for(let s=0;s<3;s++)t.box(be.frame(),Math.cos(s*Je/3)*1.1,.6,Math.sin(s*Je/3)*1.1,.1,1.3,.1,-s*Je/3,0,.4);t.cyl(be.steel(),.2,2.2,0,.05,1.6,6),t.build(e);let n=new Ce(new Nt(.6,16,8,0,Je,0,1),be.steel());n.position.set(.2,3,0),n.rotation.x=-.8,e.add(n)}else if(i==="heatshieldrock"){let t=new Ce(new si(1,1),new tt({color:"#5d5a5e",metalness:.75,roughness:.35}));t.scale.set(1,.7,.8),t.position.y=.6,e.add(t)}return e}function Bb(i,e,t){let{site:n,terrainHeight:s}=i,r=n.size*.38,o=(h,u)=>i.ground.blockers.some(d=>Math.hypot(h-d.x,u-d.z)<d.r+2.2)||(n.landmarks??[]).some(d=>Math.hypot(h-d.x,u-d.z)<4)||n.cave&&Math.hypot(h-n.cave.x,u-n.cave.z)<n.cave.r+3,a=()=>{for(let h=0;h<80;h++){let u=(t()-.5)*2*r,d=(t()-.5)*2*r;if(!(Math.hypot(u-n.spawn.x,d-n.spawn.z)<20||o(u,d)))return[u,d]}return[r*.5,r*.5]},l=(h,u,d,m)=>{let g=m();g.position.set(h,s(h,u),u),i.scene.add(g);let x=un(e.kind==="meteorite"?"#ffd27a":e.kind==="ice"?"#bdefff":"#7ef4e0",2.2,0);x.position.set(h,s(h,u)+.7,u),i.scene.add(x),i.collectibles.push({o:e,x:h,z:u,group:g,ring:x,kind:d,taken:!1,hidden:e.kind==="samples"&&t()<.4})},c=h=>()=>{let u=new Ce(new si(.35,0),new tt({color:h,flatShading:!0,roughness:.7,emissive:h,emissiveIntensity:.15}));u.position.y=.25;let d=new ze;return d.add(u),d};if(e.kind==="samples")for(let h=0;h<e.need;h++)l(...a(),"sample",c("#b8775a"));if(e.kind==="blueberries")for(let h=0;h<e.need;h++)l(...a(),"berry",()=>{let u=new ze;for(let d=0;d<6;d++){let m=new Ce(new Nt(.08,10,8),new tt({color:"#3b3d58",metalness:.4,roughness:.3}));m.position.set(Math.cos(d)*.25,.08,Math.sin(d*1.7)*.25),u.add(m)}return u});if(e.kind==="ice")for(let h=0;h<e.need;h++)l(...a(),"ice",()=>{let u=new Ce(new Li(.45,0),new tt({color:"#dff6ff",emissive:"#7fd8ff",emissiveIntensity:.4,roughness:.15,transparent:!0,opacity:.9}));u.position.y=.3;let d=new ze;return d.add(u),d});if(e.kind==="meteorite"&&l(...a(),"meteorite",()=>{let h=new Ce(new si(.55,1),new tt({color:"#4c4a50",metalness:.85,roughness:.3}));h.position.y=.4;let u=new ze;return u.add(h),u}),e.kind==="tubes"){let h=n.landmarks.find(u=>u.type==="tubes")??{x:0,z:0};for(let u=0;u<e.need;u++){let d=h.x+u%5*3.2-6.4,m=h.z+Math.floor(u/5)*4+u%2*1.2;l(d,m,"tube",()=>{let g=new Ce(new Pt(.06,.06,.6,10),be.steel());g.rotation.z=Math.PI/2,g.position.y=.08;let x=new ze;return x.add(g),x})}}if(e.kind==="beacon")for(let h=0;h<e.need;h++){let[u,d]=a();i.collectibles.push({o:e,x:u,z:d,kind:"beacon",taken:!1,ring:(()=>{let m=un("#ffb35a",3,.5);return m.position.set(u,s(u,d)+.4,d),i.scene.add(m),m})()})}if(e.kind==="visit"){let h=n.landmarks.find(u=>u.type===e.thing);h&&i.collectibles.push({o:e,x:h.x+2.5,z:h.z+2.5,kind:"visit",taken:!1})}if(e.kind==="scan")for(let h=0;h<e.need;h++){let u=null;for(let d=0;d<60;d++){let[m,g]=a(),x=Math.min(4,Math.abs(s(m+1,g)-s(m-1,g))+Math.abs(s(m,g+1)-s(m,g-1)));(!u||x>u.slope)&&(u={x:m,z:g,slope:x})}i.collectibles.push({o:e,x:u.x,z:u.z,kind:"scan",taken:!1,ring:(()=>{let d=un("#c9a7ff",2.6,.5);return d.position.set(u.x,s(u.x,u.z)+1,u.z),i.scene.add(d),d})()})}if(e.kind==="summit"){let h=null;for(let u=-r;u<=r;u+=6)for(let d=-r;d<=r;d+=6){let m=s(u,d);(!h||m>h.y)&&(h={x:u,z:d,y:m})}i.collectibles.push({o:e,x:h.x,z:h.z,kind:"summit",taken:!1,auto:5,ring:(()=>{let u=un("#ffe08a",4,.7);return u.position.set(h.x,h.y+2,h.z),i.scene.add(u),u})()})}if(e.kind==="cave"&&n.cave){let h=n.cave,u=h.x+Math.cos(h.angle)*h.length,d=h.z+Math.sin(h.angle)*h.length;i.collectibles.push({o:e,x:u,z:d,kind:"cave",taken:!1,auto:5,underground:!0})}}var L={x:0,z:0,y:0,vy:0,yaw:0,heading:0,pitch:.42,dist:7.5,mode:"walk",underground:!1,grounded:!0,lookIdle:0,stride:0},cd=new U,hi=new U,fh=new U,Ti={id:null,t:0},ei=ue.hours,tn=0,_d=performance.now(),hd=0,Wi=!1,Tn=null,ud=!1,St=null,qt=null,dd=null;function y0(){Wi=!0,pt.unlock(),Fs.focus({preventScroll:!0}),St=vm(Ra(String(Date.now()))),St.skill=ue.skill??1,St.history=ue.history??[],St.cooldown=45,ui(ge.home?Et==="bn"?"\u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE \u09AE\u0999\u09CD\u0997\u09B2 \u0998\u09BE\u0981\u099F\u09BF\u09A4\u09C7! \u099A\u09BE\u09B0\u09AA\u09BE\u09B6 \u0998\u09C1\u09B0\u09C7 \u09A6\u09C7\u0996\u09CB\u0964 \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u09B9\u09B2\u09C7 \u0986\u09AE\u09BF \u099C\u09BE\u09A8\u09BE\u09AC\u0964":"Welcome to our Mars base! Explore inside and out. I will tell you if anything goes wrong.":_n[ge.site.id].fact[Et],8)}var ho=new Map;function _0(i){let e=zn[i.id];pt[e.good?"pickup":"alarm"]();let t=cr[i.id][Et];ui(`${t[0]} ${t[1]}`,9);let n={started:tn};if(i.id==="supplyDrop"){let s=Math.random()*Je,r=6+Math.random()*18;n.target=[Ht.landingPad.x+Math.cos(s)*r,Ht.landingPad.z+Math.sin(s)*r]}if(i.id==="meteorite"){let s=Math.random()*Je,r=30+Math.random()*45;n.target=[Math.cos(s)*r,Math.sin(s)*r],n.from=[n.target[0]+160,140,n.target[1]-120]}if(i.id==="solarFlare"&&pt.flare(),i.id==="coldSnap"&&pt.creak(),(i.id==="dustStorm"||i.id==="dustDevilClean")&&pt.gust(),i.id==="roverStuck"&&ge.patrol?.setStuck(!0),i.id==="powerSurge"&&(ue.base.breakers=!1),i.id==="dustDevilClean"){let s=ge.devils.devils[0];s&&(s.x=Ht.solarFarm.x0-10,s.z=-10,s.heading=.4,s.life=15)}ho.set(i.uid,n)}function M0(i){if(!ge.home)return null;let e=zn[i.id];if(i.phase==="warning"&&!e.good)return null;let t=ho.get(i.uid)??{};switch(i.id){case"leak":{let n=ge.interiors.anchors.leak[i.module]??ge.interiors.anchors.leak.hub;return{id:"leak",x:n[0],z:n[1],r:2.2,verb:"hold",label:{en:"Patch the leak",bn:"\u09B2\u09BF\u0995 \u099C\u09CB\u09A1\u09BC\u09BE \u09B2\u09BE\u0997\u09BE\u0993"}}}case"mold":return Ls("climate");case"filterClog":return Ls("filter");case"drillJam":return Ls("drill");case"powerSurge":return Ls("breakers");case"comms":return Ls("dish");case"solarFlare":return i.phase==="active"?Ls("shelter"):null;case"dustStorm":return i.phase==="cleanup"?Hb():null;case"roverStuck":return ge.patrol?{id:"stuck",x:ge.patrol.position.x+2,z:ge.patrol.position.z+2,r:2.8,verb:"hold",label:{en:"Push the rover",bn:"\u09B0\u09CB\u09AD\u09BE\u09B0 \u09A7\u09BE\u0995\u09CD\u0995\u09BE \u09A6\u09BE\u0993"}}:null;case"supplyDrop":return t.landed?{id:"crate",x:t.target[0],z:t.target[1],r:2.4,verb:"hold",label:{en:"Open the supply crate",bn:"\u09B0\u09B8\u09A6\u09C7\u09B0 \u09AC\u09BE\u0995\u09CD\u09B8 \u0996\u09CB\u09B2\u09CB"}}:null;case"meteorite":return t.landed?{id:"meteor",x:t.target[0],z:t.target[1],r:2.4,verb:"hold",label:{en:"Pick up the meteorite",bn:"\u0989\u09B2\u09CD\u0995\u09BE\u09AA\u09BF\u09A3\u09CD\u09A1 \u09A4\u09CB\u09B2\u09CB"}}:null;default:return null}}var Ls=i=>ge.spots.find(e=>e.id===i);function Hb(){let i=null;for(let e of ge.spots)if(e.id.startsWith("panels")&&!e.cleaned){let t=Math.hypot(e.x-L.x,e.z-L.z);(!i||t<i.d)&&(i={s:e,d:t})}return i?.s??null}function ao(i,e={science:2}){let t=ho.get(i.uid);if(Yu(St,i.uid,tn-(t?.started??tn)),ho.delete(i.uid),i.id==="roverStuck"&&ge.patrol?.setStuck(!1),i.id==="powerSurge"&&(ue.base.breakers=!0),i.id==="dustStorm")for(let n of ge.spots)n.cleaned=!1;t?.mesh&&ge.scene.remove(t.mesh);for(let[n,s]of Object.entries(e))n in ue.base.stuff&&(ue.base.stuff[n]+=s),n in ue.base.tanks&&(ue.base.tanks[n]=ht(ue.base.tanks[n]+s,0,100));e.science&&(ue.scienceEarned+=e.science),ue.base.stats.fixes++,ge.kitty.cheer(),pt.success(),rt.toast(`${Et==="bn"?"\u09B6\u09BE\u09AC\u09BE\u09B6!":"Shabbash!"} ${Object.entries(e).map(([n,s])=>`+${s} ${pn(n)}`).join(" ")}`,"good"),hr(L.x,L.y+1.5,L.z,"#ffe08a",30),Os()}function hr(i,e,t,n,s=20,r={}){let o=Math.max(0,1-Math.hypot(i-L.x,t-L.z)/40);o>0&&pt.particles(["#ffe08a","#7ef4e0","#9bd36a","#f7c873"].includes(n)?"sparkle":"dust",.4+o*.6),!ue.settings.reduced&&ge.bursts.emit(i,e,t,{count:s,color:n,speed:3,life:.9,size:.12,gravity:-3,...r})}function b0(){let i=[];if(St)for(let t of St.active){let n=M0(t);n&&i.push({...n,event:t})}let e=[...ge.spots.filter(t=>!i.some(n=>n.id===t.id)),...i];if(ge.home&&L.mode==="walk"){let t=ge.rover.state;e.push({id:"rover",x:t.x,z:t.z,r:3.2,verb:"tap",label:{en:pn("drive"),bn:Bi.bn.drive}})}if(!ge.home){let t=ge.rover.state;L.mode==="walk"&&e.push({id:"rover",x:t.x,z:t.z,r:3.2,verb:"tap",label:{en:pn("drive"),bn:Bi.bn.drive}});for(let n of ge.collectibles){if(n.taken||n.auto||n.hidden&&!n.revealed)continue;let s=n.kind==="visit"?{en:"Say hello",bn:"\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB \u09AC\u09B2\u09CB"}:n.kind==="scan"?{en:"Scan",bn:"\u09B8\u09CD\u0995\u09CD\u09AF\u09BE\u09A8 \u0995\u09B0\u09CB"}:n.kind==="beacon"?{en:"Plant a beacon",bn:"\u09AC\u09C0\u0995\u09A8 \u09AC\u09B8\u09BE\u0993"}:{en:"Collect",bn:"\u09B8\u0982\u0997\u09CD\u09B0\u09B9 \u0995\u09B0\u09CB"};e.push({id:"collect",x:n.x,z:n.z,r:2.1,verb:n.kind==="visit"?"tap":"hold",label:s,collectible:n})}}return e}function yh(){if(L.mode!=="walk")return null;let i=null;for(let e of b0()){let t=Math.hypot(e.x-L.x,e.z-L.z);t<e.r&&(!i||t<i.d)&&(i={...e,d:t})}return i}function S0(i){let e=i.event;if(e)return Gb(e,i);if(i.collectible)return w0(i.collectible);pt.click();let t=i0[i.id];switch(i.id){case"planner":return rt.buildMenu(ue.base,Ed);case"wardrobe":return rt.wardrobe(ue.scienceEarned,ue.suit,Vb);case"globe":return rt.mapMenu(ge.site.id,ue.visited,gh);case"hopper":return rt.mapMenu(ge.site.id,ue.visited,gh);case"rover":return E0();case"harvest":{let n=xm(ue.base);n?(pt.success(),rt.toast(`\u{1F955} +${n}% ${pn("food")}`,"good"),ge.kitty.cheer(),hr(L.x,L.y+1,L.z,"#9bd36a",25)):ui(Et==="bn"?`\u09AB\u09B8\u09B2 \u098F\u0996\u09A8\u09CB \u09AC\u09A1\u09BC \u09B9\u099A\u09CD\u099B\u09C7: ${Math.round(ue.base.crops*100)}%\u0964 \u09AA\u09B0\u09C7 \u0986\u09AC\u09BE\u09B0 \u098F\u09B8\u09CB!`:`The crops are still growing: ${Math.round(ue.base.crops*100)}%. Come back later!`);return}case"radio":{let n=jc(new Date);ui(Et==="bn"?`\u09AC\u09BE\u09B0\u09CD\u09A4\u09BE \u09AA\u09BE\u09A0\u09BE\u09A8\u09CB \u09B9\u09B2\u09CB! \u09AA\u09C3\u09A5\u09BF\u09AC\u09C0 \u098F\u0996\u09A8 ${(n.km/1e6).toFixed(0)} \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09A8 \u0995\u09BF\u09AE\u09BF \u09A6\u09C2\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AA\u09CC\u0981\u099B\u09BE\u09A4\u09C7 ${n.lightMinutes.toFixed(1)} \u09AE\u09BF\u09A8\u09BF\u099F \u09B2\u09BE\u0997\u09AC\u09C7\u0964`:`Message sent! Earth is ${(n.km/1e6).toFixed(0)} million km away, so it takes ${n.lightMinutes.toFixed(1)} minutes to arrive.`),setTimeout(()=>rt.toast(Et==="bn"?"\u{1F30D} \u09AE\u09BF\u09B6\u09A8 \u0995\u09A8\u09CD\u099F\u09CD\u09B0\u09CB\u09B2: \u09A6\u09BE\u09B0\u09C1\u09A3 \u0995\u09BE\u099C, \u09A6\u09B2!":"\u{1F30D} Mission Control: Great work, crew!","good"),Math.min(30,n.lightMinutes*2*2)*1e3);return}case"shelter":return ui(Et==="bn"?"\u098F\u099F\u09BE \u099D\u09A1\u09BC\u09C7\u09B0 \u0986\u09B6\u09CD\u09B0\u09AF\u09BC\u0964 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2 \u09AC\u09BF\u0995\u09BF\u09B0\u09A3 \u0986\u099F\u0995\u09BE\u09AF\u09BC\u0964":"This is the storm shelter. Its water walls block radiation.");case"trampoline":ge.kitty.cheer(),L.vy=9;return;default:if(i.id.startsWith("panels"))return ue.base.dust>.12?(ue.base.dust=Math.max(0,ue.base.dust-.12),hr(i.x+2,L.y+1.5,i.z,"#d9a882",24),pt.console(),rt.toast(Et==="bn"?`\u{1F9F9} \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0! \u09A7\u09C1\u09B2\u09CB: ${Math.round(ue.base.dust*100)}%`:`\u{1F9F9} Panels brushed! Dust: ${Math.round(ue.base.dust*100)}%`,"good")):ui(Et==="bn"?`\u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0986\u099B\u09C7\u0964 \u09A7\u09C1\u09B2\u09CB: ${Math.round(ue.base.dust*100)}%`:`The panels are clean enough. Dust: ${Math.round(ue.base.dust*100)}%`);if(i.id==="breakers"){let n=ue.base.breakers!==!1;return rt.info(i.label[Et],Et==="bn"?`${n?"\u09B8\u09AC \u09EC\u099F\u09BE \u09AC\u09CD\u09B0\u09C7\u0995\u09BE\u09B0 \u099A\u09BE\u09B2\u09C1 \u0986\u099B\u09C7\u0964":"\u09AC\u09CD\u09B0\u09C7\u0995\u09BE\u09B0 \u09AC\u09A8\u09CD\u09A7!"} \u09AC\u09CD\u09B0\u09C7\u0995\u09BE\u09B0 \u09B9\u09A0\u09BE\u09CE \u09AC\u09C7\u09B6\u09BF \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u098F\u09B2\u09C7 \u09B2\u09BE\u0987\u09A8 \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C7 \u09A6\u09C7\u09AF\u09BC, \u09AF\u09BE\u09A4\u09C7 \u09AF\u09A8\u09CD\u09A4\u09CD\u09B0 \u09AA\u09C1\u09A1\u09BC\u09C7 \u09A8\u09BE \u09AF\u09BE\u09AF\u09BC\u0964`:`${n?"All 6 breakers are ON.":"The breakers are OFF!"} A breaker cuts the power if too much flows at once, so the machines don't burn out.`)}return t?rt.info(i.label[Et],t[Et],t.source):rt.info(i.label[Et],"")}}function Gb(i,e){let t=zn[i.id].fix?.how;if(["tap","timing","sequence","align","balance"].includes(t)){rt.miniGame(t,()=>ao(i,{science:3}));return}if(i.id==="supplyDrop")return ao(i,{metal:4,food:15,science:1});if(i.id==="meteorite")return ue.base.stuff.samples++,ao(i,{metal:5,science:2});if(i.id==="dustStorm"){let n=ge.spots.find(s=>s.id===e.id);n&&(n.cleaned=!0),ue.base.dust=Math.max(0,ue.base.dust-.18),hr(e.x+2,L.y+1.5,e.z,"#d9a882",30),!ge.spots.some(s=>s.id.startsWith("panels")&&!s.cleaned)||ue.base.dust<.12?ao(i,{science:3}):rt.toast(Et==="bn"?"\u{1F9F9} \u098F\u0995 \u09B8\u09BE\u09B0\u09BF \u09AA\u09B0\u09BF\u09B7\u09CD\u0995\u09BE\u09B0!":"\u{1F9F9} One row clean!");return}return ao(i,{science:2})}function w0(i){let e=i.o;if(i.taken=!0,i.group&&ge.scene.remove(i.group),i.ring&&(i.ring.visible=i.kind==="beacon"),i.kind==="beacon"){let t=new Ze;t.cyl(be.frame(),i.x,ge.terrainHeight(i.x,i.z)+1.2,i.z,.05,2.4,6),t.build(ge.scene),i.ring.position.y+=2.2}if(e.have=Math.min(e.need,e.have+1),["sample","berry","tube","meteorite"].includes(i.kind)&&ue.base.stuff.samples++,pt.pickup(),hr(i.x,ge.terrainHeight(i.x,i.z)+.6,i.z,"#7ef4e0",18),i.kind==="visit"){let t={perseverance:"Perseverance",curiosity:"Curiosity",opportunity:"Opportunity",zhurong:"Zhurong",viking:"Viking 2"}[e.thing];ui(Et==="bn"?`\u09B9\u09CD\u09AF\u09BE\u09B2\u09CB, ${t}! \u09A4\u09C1\u09AE\u09BF \u09AE\u0999\u09CD\u0997\u09B2\u09C7 \u0985\u09A8\u09C7\u0995 \u0995\u09BF\u099B\u09C1 \u0986\u09AC\u09BF\u09B7\u09CD\u0995\u09BE\u09B0 \u0995\u09B0\u09C7\u099B\u0964`:`Hello, ${t}! Thank you for exploring Mars for us.`)}if(e.have>=e.need&&!e.done){e.done=!0;for(let[t,n]of Object.entries(e.reward))ue.base.stuff[t]+=n;ue.scienceEarned+=e.reward.science??0,pt.success(),ge.kitty.cheer(),rt.toast(`${pn("objectiveDone")} ${Object.entries(e.reward).map(([t,n])=>`+${n} ${pn(t)}`).join(" ")}`,"good"),ge.objectives.every(t=>t.done)&&(ui(pn("siteDone")+" "+pn("allDone"),8),ue.trophies.includes(ge.site.id)||ue.trophies.push(ge.site.id)),Os()}else rt.toast(`${pn("collected")} ${e.have}/${e.need}`)}function Ed(i){let e=Ia.find(t=>t.id===i);!e||ue.base.built.includes(i)||!ih(ue.base,e.cost)||(gm(ue.base,e.cost),ue.base.built.push(i),ue.player={x:L.x,z:L.z,yaw:L.yaw},Os(),pt.build(),pt.success(),rt.toast(`\u{1F3D7}\uFE0F ${pn("built")}!`,"good"),rt.fade(!0),setTimeout(()=>{vh("home"),rt.fade(!1),ui(Et==="bn"?"\u09A8\u09A4\u09C1\u09A8 \u099C\u09BF\u09A8\u09BF\u09B8 \u09A4\u09C8\u09B0\u09BF \u09B9\u09AF\u09BC\u09C7\u099B\u09C7! \u0997\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09CB\u0964":"Construction complete! Go and have a look.")},450))}function Vb(i){ue.suit=i,Os();let e=v0(i);ge.kitty.materials.suit.color.set(e.suit),ge.kitty.materials.trim.color.set(e.trim),ge.kitty.cheer()}function gh(i){ud||i===ge.site.id||(ud=!0,pt.rocket(),ue.player=ge.home?{x:L.x,z:L.z,yaw:L.yaw}:ue.player,rt.fade(!0),setTimeout(()=>{ue.site=i,ue.visited.includes(i)||ue.visited.push(i),Os(),vh(i),rt.fade(!1),ud=!1,rt.toast(`\u{1F680} ${pn("landed")}`,"good");let e=i==="home"?St?.active.find(t=>!zn[t.id].good):null;e?ui(`${Et==="bn"?"\u09B8\u09CD\u09AC\u09BE\u0997\u09A4\u09AE! \u098F\u0995\u099F\u09BE \u09B8\u09AE\u09B8\u09CD\u09AF\u09BE \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u099B\u09C7:":"Welcome back! A problem is waiting for us:"} ${cr[e.id][Et][0]}`,8):ui(_n[i].fact[Et],9),hr(L.x,L.y+.3,L.z,"#c48a64",40,{speed:6,gravity:-1,size:.3,life:1.6})},900))}function E0(){L.mode="drive",pt.door(),ge.kitty.rig.visible=!1}function u0(){let i=ge.rover.state;L.mode="walk";let e=ge.collider.resolve(i.x+Math.cos(i.heading)*2.6,i.z-Math.sin(i.heading)*2.6,.45);L.x=e.x,L.z=e.z,ge.kitty.rig.visible=!0}var lo=new U,d0=new Ne,Ns=new U,Md=new U,f0=new Ne,fd=0,T0=.05,ph=1/60,pd=0,xh=!1,us=null,md=0,bd=jc(new Date);function A0(i){if(requestAnimationFrame(A0),!ge)return;let e=Math.min(T0,(i-_d)/1e3);if(_d=i,document.hidden)return;wd();let t=ue.settings.reduced;tn+=e,Is.time.value=tn;let n=ge,s=n.site;md-=e,(!us||md<=0)&&(us=am(new Date,s.lon),md=5,bd=jc(new Date)),ue.settings.realTime?ei=us.lmst:Wi&&!rt.panelOpen&&(ei+=e*24/360,ei>=24&&(ei-=24,ue.sols=(ue.sols??0)+1,ue.base.stats.sols++));let r=Xu(ei,s.moon?0:s.lat,us.ls);Ns.set(...qu(r.azimuth,r.elevation));let o=bd.elongation*Math.PI/180;Md.set(...qu(r.azimuth+(ei>12?-1:1)*o*.8,Math.max(.05,r.elevation+.1)));let a=ht(1-(Ns.y+.05)/.17,0,1),l=!Wi||rt.panelOpen;if(St&&!l){let v={dustSeason:us.dustSeason,night:a>.5,site:s.id,dust:ue.base.dust,built:["greenhouse",...ue.base.built],realFlare:x0,paused:l,leakModules:n.home?n.placed.map(N=>N.id).filter(N=>n.interiors.anchors.leak[N]):["hub"],available:()=>n.home},{started:b,finished:A}=ym(St,e,v);b&&_0(b);for(let N of A)ho.delete(N.uid);let T=St.active.find(N=>N.id==="dustStorm"&&N.phase==="cleanup");T&&!T.announced&&(T.announced=!0,ue.base.dust=Math.max(ue.base.dust,.65),ui(cr.dustStormCleanup[Et].join(" "))),T&&!n.home&&Yu(St,T.uid,60);let C=St.active.find(N=>N.id==="dustDevilClean");C&&C.age>6&&!C.cleaned&&(C.cleaned=!0,ue.base.dust=Math.max(0,ue.base.dust-.5),rt.toast("\u{1F300} \u2600\uFE0F","good"));let P=St.active.find(N=>N.id==="solarFlare"&&N.phase==="active");if(P&&n.home){let N=Ls("shelter");N&&Math.hypot(L.x-N.x,L.z-N.z)<2.6&&!P.safe&&(P.safe=!0,ao(P,{science:4}))}}let c=St?_m(St):0;if(!l){let v=(ei+(_n.home.lon-s.lon)/15+48)%24,b=Xu(v,_n.home.lat,us.ls),A=St&&n.home?Zu(St):{},T=mm(ue.base,{sunElevation:b.elevation,night:b.elevation<0,storm:n.home?c:0,problems:A},e*24/360);n.rates=T,ue.base.built.includes("observatory")&&Math.random()<e/60&&(ue.base.stuff.science+=1)}Is.growth.value=ue.base.crops,Is.mold.value=kt(Is.mold.value,St?.active.some(v=>v.id==="mold"&&v.phase==="active")?1:0,1,e),Hm(e,{water:ue.base.tanks.water>2?1:0,power:Math.max(.1,(n.rates?.solar??0)/20),oxygen:1});let h=h0.poll();for(let v of h0.take())C0(v);Tn?nS(e,h):l||Xb(e,h,t),dd=qt,qt=n.home&&L.mode==="walk"?nh(n.placed,L.x,L.z):null,(qt?.kind??null)!==(dd?.kind??null)&&Wi&&(n.kitty.setHelmet(!qt),!!qt!=!!dd&&pt.door()),n.kitty.setHelmet(!qt);let u=lo.set(L.x,L.y,L.z),d=n.sky.update({sunDir:Ns,earthDir:Md,hours:ei,storm:c,focus:u,indoors:qt?1:0,time:tn,shadowSize:qt?30:60});if(n.sky.dome.position.copy(Bn.position),n.skyLight){let v=`${Math.round(Ns.x*30)},${Math.round(Ns.y*30)},${Math.round(Ns.z*30)},${Math.round(c*8)}`;d0.set(s.palette[1]).multiplyScalar(.06+.42*d.day*(1-c*.5)),n.skyLight.update(n.scene,d0,v,tn,ue.settings.quality==="high"?1.5:4),n.scene.environmentIntensity=qt?.6:1,n.sky.hemi.intensity*=at(.42,.12,d.day)}Bt.dustAmount.value=1+c*.6,n.sky.fogColor(f0,c),n.scene.fog.color.copy(f0);let m=s.sky==="space"?0:1;n.scene.fog.near=at(Bt.enabled?22:60,4,c)*m+(1-m)*300,n.scene.fog.far=at(Bt.enabled?290:340,45,c)*m+(1-m)*900,St?.active.find(v=>v.id==="solarFlare"&&v.phase==="active")&&n.sky.hemi.color.offsetHSL(0,0,Math.sin(tn*6)*.02),n.wind.elapsed.value=t?0:tn,n.wind.storm.value=c,n.wind.inside.value=qt||s.sky==="space"?1:0,n.wind.center.value.set(L.x,n.terrainHeight(L.x,L.z),L.z);let x=Hn.getPixelRatio();n.wind.pixel.value=x,n.devils.update(e,tn,{avoid:n.home?n.placed.map(v=>({x:v.x,z:v.z,r:(v.r??10)+6})):[],reduced:t,pixel:x});let f=0;for(let v of n.devils.devils)v.pts.visible=c<.4&&!L.underground,v.pts.visible&&(f=Math.max(f,1-Math.hypot(v.x-L.x,v.z-L.z)/35));pt.devil(qt?f*.2:f),n.bursts.update(e,x),n.home?Yb(e,a,c,t):Zb(e,t),Kb(e,t),Jb(),n.headlamp.intensity=!qt&&L.mode==="walk"?a*38+(L.underground?45:0):0,be.window().emissive.setRGB(at(.11,1,a),at(.18,.78,a),at(.3,.42,a)),be.window().emissiveIntensity=at(.35,1.4,a);let p=jb(),y=L.heading+Math.PI/2,M=lo.set(L.x+Math.sin(y)*1.1+Math.sin(L.heading)*.8,L.y+(L.mode==="drive"?3.4:2.1),L.z+Math.cos(y)*1.1+Math.cos(L.heading)*.8);n.dhrubo.update(e,tn,M,p?new U(p.x,L.y+1,p.z):Bn.position,t),n.dhrubo.setMood(St?.active.some(v=>!zn[v.id].good&&v.phase!=="warning")?"worried":"happy"),n.dhrubo.root.visible=L.mode!=="drone"&&!Tn,eS(e,h,t),pt.ambience(qt?1:L.underground?.7:0,c,qt?.module==="power"?1:qt?.module==="life"?.6:0,/greenhouse/.test(qt?.module??"")?1:0),pt.vehicle("rover",L.mode==="drive"?.15+Math.min(1,Math.abs(n.rover.state.speed)/6):0),pt.vehicle("drone",L.mode==="drone"?.6:0);let _=Wi&&!Tn?yh():null,w=null;if(_){let v=_.verb==="hold"?pn("hold"):pn("tap");w={text:`${gd?"\u270B":"E"} \xB7 ${v}: ${_.label[Et]??_.label.en}`,verb:_.verb,progress:Ti.id===R0(_)?Ti.t/1.1:0}}L.mode==="drive"&&(w={text:`${gd?"\u{1F6DE}":"E / R"} \xB7 ${pn("leaveRover")}`,verb:"tap"});let S=n.home?St?.active.find(v=>!(v.id==="dustStorm"&&v.phase==="active"&&v.age>20))??null:null;rt.update({site:s.id,clock:us,hours:ei,base:ue.base,colonySol:(ue.sols??0)+1,objectives:n.objectives,alert:S?{id:S.phase==="cleanup"?"dustStormCleanup":S.id,phase:S.phase,good:zn[S.id].good}:null,prompt:w,marker:Wi&&!Tn?Qb(p):null,emergency:ue.base.emergency,drone:L.mode==="drone"?n.drone.state:null,showDrone:!!n.drone,mode:L.mode}),Us?Us.render(performance.now()/1e3):Hn.render(n.scene,Bn),ph=at(ph,e,.05),pd+=e,pd>5&&ph>1/26&&!xh&&ue.settings.quality!=="low"&&(ue.settings.quality=ue.settings.quality==="high"?"medium":"low",fd=(fd??0)+1,(fd>=2||ue.settings.quality==="low")&&(xh=!0),pd=0,ph=1/40,Sd(),Os()),hd+=e,hd>5&&Wi&&(hd=0,Td())}function Td(){!Wi||!ge||(ue.hours=ei,ue.skill=St?.skill??1,ue.history=St?.history??[],ge.home&&L.mode==="walk"&&(ue.player={x:L.x,z:L.z,yaw:L.yaw}),Os())}addEventListener("pagehide",Td);document.addEventListener("visibilitychange",()=>{document.hidden&&Td()});var R0=i=>`${i.id}-${i.event?.uid??""}-${i.collectible?ge.collectibles.indexOf(i.collectible):""}`;function C0(i){if(Wi&&!(rt.panelOpen&&i!=="menu")&&!Tn)switch(i){case"act":{if(L.mode==="drive")return u0();if(L.mode==="drone")return Ad();let e=yh();e&&e.verb!=="hold"&&S0(e);return}case"rover":L.mode==="drive"?u0():Math.hypot(ge.rover.state.x-L.x,ge.rover.state.z-L.z)<4&&E0();return;case"jump":L.mode==="walk"&&L.grounded&&(L.vy=ge.site.moon?5.2:4.4,L.grounded=!1,ge.site.moon&&rt.toast(pn("phobosJump")));return;case"map":return rt.mapMenu(ge.site.id,ue.visited,gh);case"build":return ge.home?rt.buildMenu(ue.base,Ed):rt.toast(Et==="bn"?"\u09AC\u09BE\u09A1\u09BC\u09BF \u09AB\u09BF\u09B0\u09C7 \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09CB\u0964":"Build things back at home base.");case"photo":return tS();case"drone":return $b();case"menu":return rt.panelOpen?rt.closePanel():rt.settings(ue.settings,Wb)}}function Wb(i,e){if(i==="language"){Et=Et==="bn"?"en":"bn";try{let t=JSON.parse(localStorage.getItem("astro-kitty-profile-v1")||"{}");localStorage.setItem("astro-kitty-profile-v1",JSON.stringify({...t,language:Et}))}catch{}rt.relabel();return}if(ue.settings[i]=e,i==="sound"&&(pt.setEnabled(e),jp(e)),i==="quality"){xh=!0,ge.home&&L.mode==="walk"&&(ue.player={x:L.x,z:L.z,yaw:L.yaw});let t=ge.home?null:{x:L.x,z:L.z,yaw:L.yaw};rt.fade(!0),Vu(Hn,{quality:e}).finally(()=>{vh(ge.site.id),t&&(L.x=t.x,L.z=t.z,L.yaw=t.yaw,L.y=ge.groundAt(t.x,t.z)),rt.fade(!1)})}Os()}function Xb(i,e,t){let n=ge,[s,r]=e.move;if(L.yaw-=e.look[0],L.pitch=ht(L.pitch+e.look[1],-.15,1.2),L.dist=ht(L.dist+e.zoom*.8,3.5,34),e.look[0]||e.look[1]?L.lookIdle=0:L.lookIdle+=i,L.mode==="drive"){let b=n.rover.drive(i,r,s,{night:p0(),reduced:t});L.x=b.x,L.z=b.z,L.y=n.rover.model.root.position.y+1.2,L.heading=b.heading,Math.abs(b.speed)>1&&L.lookIdle>1&&(L.yaw=Oi(L.yaw,b.heading,2,i)),b.dust>.2&&Math.random()<b.dust*.6&&n.bursts.emit(b.x+Math.sin(b.heading)*1.8,n.terrainHeight(b.x,b.z)+.3,b.z+Math.cos(b.heading)*1.8,{count:2,color:"#c48a64",speed:1.2,up:.6,gravity:-.4,life:1.6,size:.35,grow:.5});return}if(L.mode==="drone"){n.drone.control(i,r,s,e.up,0),n.drone.state.battery<=0&&(Ad(),rt.toast(pn("droneDone"))),qb(n.drone.state.x,n.drone.state.z,26);return}n.rover.idle(i,p0());let o=!!nh(n.placed??[],L.x,L.z),a=(e.run?6.4:o?3.2:3.8)*Math.min(1,Math.hypot(s,r)),l=-Math.sin(L.yaw),c=-Math.cos(L.yaw),h=Math.cos(L.yaw),u=-Math.sin(L.yaw),d=l*r+h*s,m=c*r+u*s,g=Math.hypot(d,m);g>.001&&(d=d/g*a,m=m/g*a),L.vx=kt(L.vx??0,d,10,i),L.vz=kt(L.vz??0,m,10,i);let x=L.x+L.vx*i,f=L.z+L.vz*i,p=n.site.size/2-3,y=n.collider.resolve(ht(x,-p,p),ht(f,-p,p),.42);L.underground&&!Ju(n.site.cave,y.x,y.z)&&(y={x:L.x,z:L.z});let M=Math.hypot(y.x-L.x,y.z-L.z);if(L.x=y.x,L.z=y.z,M>.002&&(L.heading=Oi(L.heading,Math.atan2(-L.vx,-L.vz),10,i)),M>.01&&L.lookIdle>1.5&&!qt&&r>.3&&Math.abs(s)<r*1.2&&(L.yaw=Oi(L.yaw,L.heading,1.2,i)),n.site.cave){let b=n.site.cave,A=Math.hypot(L.x-b.x,L.z-b.z)<b.r;A&&L.y<-b.depth+4&&(L.underground=!0),A&&L.y>-b.depth+6&&(L.underground=!1)}let _=n.groundAt(L.x,L.z,L.underground),w=n.site.gravity;L.vy-=w*i*(n.site.moon?.7:1.6),L.y+=L.vy*i,L.y<=_?(!L.grounded&&L.vy<-3&&(pt.thump(),qt||pt.particles("dust"),qt||hr(L.x,_+.1,L.z,"#c48a64",10,{speed:1.5,gravity:-1,size:.2,life:.8})),L.y=L.grounded?kt(L.y,_,18,i):_,L.vy=0,L.grounded=!0):L.y-_>.3&&(L.grounded=!1),L.grounded&&(L.y=Math.max(_,kt(L.y,_,14,i)));let S=M/i;n.kitty.rig.position.set(L.x,0,L.z),n.kitty.rig.rotation.y=L.heading,n.kitty.animate(i,S,L.y,Ti.id?ht(Ti.t/1.1,0,1):0,t),L.stride+=M,L.stride>.8&&L.grounded&&(L.stride=0,pt.step(qt?"metal":"sand"),!qt&&!t&&n.bursts.emit(L.x,L.y+.05,L.z,{count:2,color:"#b98067",speed:.4,up:.4,gravity:-.3,life:.9,size:.12,grow:.15}));let v=yh();if(v&&v.verb==="hold"&&e.act){let b=R0(v);Ti.id!==b&&(Ti={id:b,t:0}),Ti.t+=i*(ue.base.built.includes("printer")?1.4:1),pt.tick(Math.min(1,Ti.t/1.1)),!t&&Math.random()<.3&&n.bursts.emit(v.x,L.y+1,v.z,{count:1,color:v.id==="leak"?"#ffd27a":"#fff1d0",speed:2,life:.4,size:.06}),Ti.t>=1.1&&(Ti={id:null,t:0},S0(v))}else Ti={id:null,t:0}}function qb(i,e,t){if(!ge.home)for(let n of ge.collectibles)n.hidden&&!n.revealed&&Math.hypot(n.x-i,n.z-e)<t&&(n.revealed=!0,rt.toast(`\u{1F681} ${pn("droneReveal")}`,"good"))}function $b(){let i=ge;if(!i.drone)return rt.toast(Et==="bn"?"\u0986\u0997\u09C7 \u09A1\u09CD\u09B0\u09CB\u09A8 \u09A4\u09C8\u09B0\u09BF \u0995\u09B0\u09CB (\u09A4\u09C8\u09B0\u09BF \u09AE\u09C7\u09A8\u09C1)\u0964":"Build the drone first (Build menu).");if(L.mode==="drone")return Ad();L.mode==="walk"&&(L.mode="drone",Object.assign(i.drone.state,{x:L.x+1,z:L.z+1,y:L.y+2,battery:1,heading:L.yaw}),pt.console())}function Ad(){L.mode="walk",pt.thump()}function p0(){return ht(1-(Ns.y+.05)/.17,0,1)}function Yb(i,e,t,n){let s=ge,r=St?Zu(St):{};s.structures.update(i,qt,[L,...s.crew.members.map(d=>d.kitty.rig.position)],n);let o=[{x:L.x,z:L.z},{x:s.rover.state.x,z:s.rover.state.z}];for(let d of s.structures.airlocks){let m=o.some(x=>Math.hypot(x.x-d.a.outer[0],x.z-d.a.outer[1])<(d.a.wide?6:3.4)),g=s.structures.driveAirlock(d,m,i,n);s.collider.setEnabled(d.a.id,g<.7),m&&!d.wasNear&&(pt.airlock(),n||s.bursts.emit(d.a.outer[0],We+1.5,d.a.outer[1],{count:14,color:"#e6f3ff",speed:1.4,life:.8,size:.2,grow:.4,gravity:.2})),d.wasNear=m}Vm(s.interiors.list,qt?.module);let a=St?.active.find(d=>d.id==="leak"&&d.phase==="active");for(let d of s.interiors.list){let m=Math.hypot(L.x-d.m.x,L.z-d.m.z)<40;d.animate(tn,i,{near:m,tanks:ue.base.tanks,crops:ue.base.crops,mold:r.mold,filterClog:r.filterClog,surge:r.surge,breakers:ue.base.breakers,rates:s.rates??{solar:0,reactor:0},charging:(s.rates?.power??0)>0,samples:ue.base.stuff.samples,clock:us,earth:bd});let g=a&&a.module===d.id||r.mold&&d.id==="greenhouse"||r.surge&&d.id==="power"||r.filterClog&&d.id==="life";for(let x of d.lights)g?x.color.setRGB(1,.25+Math.abs(Math.sin(tn*4))*.3,.2):x.color.set(x.userData.base??="#"+x.color.getHexString())}if(a){let d=s.interiors.anchors.leak[a.module];d&&!n&&s.bursts.emit(d[0],We+2.2,d[1],{count:2,color:"#f2f8ff",speed:3,life:.7,size:.18,grow:.6,gravity:.5,dir:[-d[0]/Math.hypot(...d)*.4,.2,-d[1]/Math.hypot(...d)*.4],spread:.6}),d&&Math.random()<i*1.2&&Math.hypot(L.x-d[0],L.z-d[1])<18&&pt.hiss()}if(r.surge&&Math.random()<i*3){let d=Ls("breakers");d&&(s.bursts.emit(d.x-1,We+1.8,d.z,{count:8,color:"#9fe3ff",speed:4,life:.4,size:.06}),Math.hypot(L.x-d.x,L.z-d.z)<15&&pt.spark())}r.drillJam&&Math.random()<i*4&&s.bursts.emit(Ht.iceDrill.x,s.terrainHeight(Ht.iceDrill.x,Ht.iceDrill.z)+6.8,Ht.iceDrill.z,{count:1,color:"#4a4040",speed:.6,up:1,gravity:.6,life:2.5,size:.5,grow:.9}),s.outdoor.update(tn,i,{sunDir:Ns,earthDir:Md,dust:ue.base.dust,storm:t,night:e,drillJam:r.drillJam,comms:r.comms});let l=St?.active.some(d=>d.id==="solarFlare"&&d.phase==="active"),c=St?.active.find(d=>d.phase==="active"&&["leak","mold","filterClog","powerSurge"].includes(d.id)),h=c?c.module??{mold:"greenhouse",filterClog:"life",powerSurge:"power"}[c.id]:null,u=l||ue.base.emergency?"shelter":h?`help:${h}`:ei>21||ei<5.5?"sleep":"normal";s.crew.update(i,tn,u,n),s.patrol.update(i,e),L.mode!=="drone"&&s.droneBot.patrol(i,tn,{x:0,z:0}),L.mode==="drone"&&s.drone&&s.droneBot.patrol(i,tn,{x:0,z:0})}function Zb(i,e){let t=ge;for(let n of t.collectibles){if(n.taken&&n.kind!=="beacon")continue;let s=Math.hypot(L.x-n.x,L.z-n.z);n.hidden&&!n.revealed&&s<9&&(n.revealed=!0);let r=!n.hidden||n.revealed;n.group&&(n.group.visible=r,n.group.rotation.y+=i*.6),n.ring&&n.kind!=="beacon"&&(n.ring.material.opacity=r?.35+Math.sin(tn*3+n.x)*.25:0),n.kind==="beacon"&&n.taken&&(n.ring.material.opacity=tn%1.2<.4?1:.2),n.auto&&!n.taken&&s<n.auto&&(!n.underground||L.underground)&&w0(n)}if(t.hazards.geysers)for(let n of t.hazards.geysers){let s=(tn+n.phase)%14,r=s<3,o=Math.hypot(L.x-n.x,L.z-n.z);s<.2&&o<45&&pt.geyser(1-o/45),r&&!e&&t.bursts.emit(n.x,t.terrainHeight(n.x,n.z),n.z,{count:4,color:"#3a3030",speed:9,up:1.4,gravity:-3,life:2.2,size:.4,grow:.6,spread:.15});let a=Math.hypot(L.x-n.x,L.z-n.z);r&&a<4&&L.mode==="walk"&&(L.vy=5,L.x+=(L.x-n.x)/(a||1)*.3,L.z+=(L.z-n.z)/(a||1)*.3,L.grounded=!1)}if(t.hazards.rockfall){let n=t.hazards.rockfall;if(n.timer-=i,n.timer<=0){n.timer=10+Math.random()*10;let s=L.x+(Math.random()-.5)*40,r=Math.random()<.5?-1:1,o=r*60,a=new Ce(new si(1+Math.random(),0),new tt({color:"#7a5a4e",flatShading:!0}));a.position.set(s,t.terrainHeight(s,o)+2,o),t.scene.add(a),n.rocks.push({mesh:a,vz:-r*6,life:10}),rt.toast(Et==="bn"?"\u26A0\uFE0F \u09AA\u09BE\u09A5\u09B0 \u0997\u09A1\u09BC\u09BF\u09AF\u09BC\u09C7 \u09AA\u09A1\u09BC\u099B\u09C7!":"\u26A0\uFE0F Rockfall!"),pt.rumble()}for(let s of n.rocks){s.life-=i;let r=s.mesh.position;r.z+=s.vz*i;let o=t.terrainHeight(r.x,r.z)+1;r.y=kt(r.y,o,6,i),s.mesh.rotation.x+=s.vz*i*.5,!e&&Math.random()<.3&&t.bursts.emit(r.x,o-.8,r.z,{count:1,color:"#b08068",speed:1,life:1.2,size:.4,grow:.5,gravity:-.2}),Math.hypot(L.x-r.x,L.z-r.z)<1.8&&(L.vy=4,L.grounded=!1,L.z+=Math.sign(s.vz)*.6),Math.abs(s.vz)>0&&Math.abs(r.z)<25&&(s.vz*=.97)}n.rocks=n.rocks.filter(s=>s.life>0?!0:(t.scene.remove(s.mesh),!1))}L.mode!=="drone"&&t.drone&&t.drone.pose(i)}function Jb(){ge.drone&&(ge.drone.model.root.visible=L.mode==="drone")}function Kb(i,e){let t=ge;if(!(!St||!t.home)){for(let n of St.active){let s=ho.get(n.uid);if(s){if(n.id==="supplyDrop"&&s.target){let r=t.landing,o=tn-s.started,[a,l]=s.target,c=t.terrainHeight(a,l);if(!s.landed){let h=ht(o/10,0,1);r.group.visible=!0,r.group.position.set(a,c+(1-h)**2*140,l),r.flame.visible=!0,r.flame.scale.y=.8+Math.random()*.4,r.light.visible=!0,h>.85&&!e&&t.bursts.emit(a,c+.3,l,{count:6,color:"#c48a64",speed:7,up:.15,gravity:-.5,life:1.6,size:.6,grow:.8}),h>=1&&(s.landed=!0,r.flame.visible=!1,r.light.visible=!1,pt.thump(),rt.toast("\u{1F4E6} "+(Et==="bn"?"\u09B0\u09B8\u09A6 \u09A8\u09C7\u09AE\u09C7\u099B\u09C7!":"Supplies landed!"))),o<.1&&pt.rocket()}}if(n.id==="meteorite"&&s.target&&!s.landed){let r=ht((tn-s.started)/3,0,1);r>.27&&!s.whoosh&&(s.whoosh=!0,pt.meteor()),s.mesh??=(()=>{let c=un("#ffd27a",6,1);return t.scene.add(c),c})();let[o,a]=s.target,l=t.terrainHeight(o,a);s.mesh.position.set(at(s.from[0],o,r),at(s.from[1],l+.5,r),at(s.from[2],a,r)),e||t.bursts.emit(s.mesh.position.x,s.mesh.position.y,s.mesh.position.z,{count:3,color:"#ffb35a",speed:.5,life:1,size:.5,gravity:0}),r>=1&&(s.landed=!0,s.mesh.scale.setScalar(1.6),pt.thump(),t.bursts.emit(o,l+.2,a,{count:50,color:"#c48a64",speed:8,up:.5,gravity:-2,life:1.8,size:.5,grow:.6}))}n.id==="meteorite"&&s.landed&&s.mesh&&(s.mesh.material.opacity=.5+Math.sin(tn*4)*.3)}}St.active.some(n=>n.id==="supplyDrop")||(t.landing.group.visible=!1)}}function jb(){if(!St)return null;let i=ge;for(let e of St.active){let t=M0(e);if(t)return t}if(!i.home){let e=null;for(let t of i.collectibles){if(t.taken||t.hidden&&!t.revealed)continue;let n=Math.hypot(t.x-L.x,t.z-L.z);(!e||n<e.d)&&(e={x:t.x,z:t.z,d:n})}if(e)return e;if(i.objectives?.every(t=>t.done))return{x:i.site.spawn.x,z:i.site.spawn.z}}return null}function Qb(i){if(!i)return null;let e=ge.groundAt(i.x,i.z,L.underground)+1.6;lo.set(i.x,e,i.z).project(Bn);let t=xd,n=vd,s=lo.z>1,r=(lo.x*.5+.5)*t,o=(-lo.y*.5+.5)*n;s&&(r=t-r,o=n-60);let a=46,l=175,c=s||r<a||r>t-a-30||o<l||o>n-a-110;r=ht(r,a,t-a-30),o=ht(o,l,n-a-110);let h=c?Math.atan2(o-n/2,r-t/2)+Math.PI/2:Math.PI,u=Math.round(Math.hypot(i.x-L.x,i.z-L.z));return{x:r,y:o,angle:h,edge:c,label:u>3?`${u} m`:""}}function eS(i,e,t){let n=ge,s,r=L.dist,o=L.pitch,a=L.yaw;if(L.mode==="drive")s=cd.set(L.x,L.y+.8,L.z),r=Math.max(r,10),o=Math.max(o,.35);else if(L.mode==="drone"){let u=n.drone.state;s=cd.set(u.x,u.y,u.z),a=u.heading,r=7,o=.5}else s=cd.set(L.x,L.y+1.4,L.z);qt&&(r=Math.min(r,7.5),o=Math.max(o,.85)),L.underground&&(r=Math.min(r,4.2),o=ht(o,.1,.4));let l=Math.cos(o);if(hi.set(s.x+Math.sin(a)*l*r,s.y+Math.sin(o)*r,s.z+Math.cos(a)*l*r),!qt&&!L.underground&&n.collider){let u=n.collider.raycast(s.x,s.z,hi.x,hi.z);if(u<1){let d=Math.max(.06,u-.08);hi.lerpVectors(s,hi,d),hi.y+=(1-d)*Math.max(3,r*.7)}}let c=n.terrainHeight(hi.x,hi.z)+.6;L.underground||(hi.y=Math.max(hi.y,c));let h=t?1:1-Math.exp(-i*10);Bn.position.lengthSq()===0&&Bn.position.copy(hi),Bn.position.lerp(hi,h),fh.lerp(s,h),fh.lengthSq()===0&&fh.copy(s),Bn.lookAt(fh)}function tS(){Tn||(Tn={yaw:L.yaw,pitch:.3,dist:6,bar:null},rt.hide(!0),Tn.bar=rt.photo(iS,sS,()=>{Tn=null,rt.hide(!1)}))}function nS(i,e){Tn.yaw-=e.look[0],Tn.pitch=ht(Tn.pitch+e.look[1],-.2,1.3),Tn.dist=ht(Tn.dist+e.zoom*.6,2.5,25),L.yaw=Tn.yaw,L.pitch=Tn.pitch,L.dist=Tn.dist,ge.kitty.animate(i,0,L.y,0,!1)}function P0(){return Us?Us.render(performance.now()/1e3):Hn.render(ge.scene,Bn),Hn.domElement.toDataURL("image/png")}function iS(){pt.shutter(),rt.showPicture(P0())}function sS(){let i=new Image;i.onload=()=>{let e=document.createElement("canvas");e.width=i.width+60,e.height=i.height+160;let t=e.getContext("2d");t.fillStyle="#fff6e8",t.fillRect(0,0,e.width,e.height),t.drawImage(i,30,30),t.fillStyle="#14233c",t.font=`bold ${Math.round(e.width/28)}px system-ui`;let n=(()=>{try{return JSON.parse(localStorage.getItem("astro-kitty-online-v1")||"{}").player?.kitty_name}catch{return null}})();t.fillText(`${Et==="bn"?"\u09B6\u09C1\u09AD\u09C7\u099A\u09CD\u099B\u09BE":"Greetings from"} ${_n[ge.site.id].name[Et]}!`,40,i.height+85),t.font=`${Math.round(e.width/44)}px system-ui`,t.fillStyle="#6b5f73",t.fillText(`${n?n+" \xB7 ":""}${pn("sol")} ${(ue.sols??0)+1} \xB7 ${pn("marsYear")} ${us.marsYear} \xB7 Astro Kitty \u{1F431}\u{1F680}`,40,i.height+130),rt.showPicture(e.toDataURL("image/png"))},i.src=P0()}await Vu(Hn,{quality:ue.settings.quality});vh(ue.site);co.querySelector(".cx-loading")?.remove();Bn.position.set(L.x+6,L.y+5,L.z+8);rt.title(Nb,y0);addEventListener("resize",()=>wd());requestAnimationFrame(i=>{_d=i,A0(i)});Fs.addEventListener("pointerdown",()=>pt.unlock(),{once:!0});"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js?v=10").catch(()=>{});window.__colony={get world(){return ge},player:L,audio:pt,get save(){return ue},get director(){return St},start:y0,travel:gh,buy:Ed,setHours(i){ei=i},setQuality(i){ue.settings.quality=i,xh=!0,Sd()},trigger(i){let e=$u(St,i,Math.random,{leakModules:["greenhouse"]});return e.phase="active",_0(e),e},teleport(i,e){L.x=i,L.z=e,L.y=ge.groundAt(i,e)},spots:()=>b0(),nearest:()=>yh(),press:i=>C0(i),hud:rt,get started(){return Wi},get region(){return qt},set maxDt(i){T0=i}};
