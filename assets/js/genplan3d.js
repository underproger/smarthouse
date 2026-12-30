/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var rp=Object.defineProperty;var sp=(i,t)=>{for(var e in t)rp(i,e,{get:t[e],enumerable:!0})};var gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uf=0,uh=1,ff=2;var Fr=1,df=2,Is=3,vr=0,Bn=1,be=2,Or=0,Ps=1,fh=2,dh=3,ph=4,pf=5;var Br=100,mf=101,gf=102,_f=103,vf=104,xf=200,yf=201,Mf=202,bf=203,mh=204,gh=205,Sf=206,Ef=207,wf=208,Tf=209,Af=210,Rf=211,Cf=212,If=213,Pf=214,Fo=0,Oo=1,Bo=2,ps=3,zo=4,ko=5,Go=6,Vo=7,_l=0,Lf=1,Df=2,Ui=0,_h=1,vh=2,xh=3,za=4,yh=5,Mh=6,bh=7;var Sh=300,zr=301,Ls=302,vl=303,xl=304,ms=1e3,pi=1001,Ho=1002,Rn=1003,Nf=1004;var ka=1005;var Xn=1006,yl=1007;var Qi=1008;var $n=1009,Eh=1010,wh=1011,Ds=1012,Ml=1013,Ti=1014,_i=1015,Ai=1016,bl=1017,Sl=1018,kr=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,Ri=1023,Zi=1026,tr=1027,El=1028,wl=1029,xr=1030,Tl=1031;var Al=1033,Ga=33776,Va=33777,Ha=33778,Wa=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Xa=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Gl=37811,Vl=37812,Hl=37813,Wl=37814,Xl=37815,Yl=37816,Zl=37817,Jl=37818,Kl=37819,$l=37820,ql=37821,jl=36492,Ql=36494,tc=36495,ec=36283,nc=36284,Ya=36285,ic=36286;var ca=2300,Wo=2301,No=2302,jc=2303,Qc=2400,th=2401,eh=2402;var Uf=3200;var Za=0,Ff=1,er="",Fn="srgb",ha="srgb-linear",ua="linear",Ke="srgb";var Uo=7680;var Of=519,Bf=512,zf=513,kf=514,Ih=515,Gf=516,Vf=517,Ph=518,Lh=519,Hf=35044;var Dh="300 es",mi=2e3,gs=2001;function ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=fa("canvas");return i.style.display="block",i}var Iu={},_s=null;function Nh(...i){let t="THREE."+i.shift();_s?_s("log",t,...i):console.log(t,...i)}function Xf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=Xf(i);let t="THREE."+i.shift();if(_s)_s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function we(...i){i=Xf(i);let t="THREE."+i.shift();if(_s)_s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ra(...i){let t=i.join(" ");t in Iu||(Iu[t]=!0,Ee(...i))}function Yf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Zf={[Fo]:Fo,[Bo]:Go,[zo]:zo,[ps]:ko,[Oo]:Oo,[Go]:Bo,[Vo]:Vo,[ko]:ps},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,sa=Math.PI/180,vs=180/Math.PI;function Gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Uh(i,t){return(i%t+t)%t}function lp(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function aa(i,t,e){return(1-e)*i+e*t}function hp(i,t,e,n){return aa(i,t,1-Math.exp(-e*n))}function up(i,t=1){return t-Math.abs(Uh(i,t*2)-t)}function fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mp(i,t){return i+Math.random()*(t-i)}function gp(i){return i*(.5-Math.random())}function _p(i){i!==void 0&&(Pu=i);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vp(i){return i*sa}function xp(i){return i*vs}function yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bp(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),p=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*d,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kf(i,t){if(t.constructor===Float32Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pn={DEG2RAD:sa,RAD2DEG:vs,generateUUID:Gr,clamp:Ne,euclideanModulo:Uh,mapLinear:lp,inverseLerp:cp,lerp:aa,damp:hp,pingpong:up,smoothstep:fp,smootherstep:dp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:_p,degToRad:vp,radToDeg:xp,isPowerOfTwo:yp,ceilPowerOfTwo:Mp,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:bp,normalize:Kf,denormalize:Jf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],m=s[a+0],u=s[a+1],p=s[a+2],S=s[a+3];if(d!==S||l!==m||c!==u||h!==p){let f=l*m+c*u+h*p+d*S;f<0&&(m=-m,u=-u,p=-p,S=-S,f=-f);let g=1-o;if(f<.9995){let b=Math.acos(f),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+S*o}else{l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+S*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],m=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*m,t[e+1]=l*p+h*m+c*d-o*u,t[e+2]=c*p+h*u+o*m-l*d,t[e+3]=h*p-o*d-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),m=l(n/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"YXZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"ZXY":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"ZYX":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"YZX":this._x=m*h*d+c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d-m*u*p;break;case"XZY":this._x=m*h*d-c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d+m*u*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],m=n+o+d;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new nt,Lu=new ri,Ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],u=n[5],p=n[8],S=r[0],f=r[3],g=r[6],b=r[1],M=r[4],v=r[7],E=r[2],y=r[5],_=r[8];return s[0]=a*S+o*b+l*E,s[3]=a*f+o*M+l*y,s[6]=a*g+o*v+l*_,s[1]=c*S+h*b+d*E,s[4]=c*f+h*M+d*y,s[7]=c*g+h*v+d*_,s[2]=m*S+u*b+p*E,s[5]=m*f+u*M+p*y,s[8]=m*g+u*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,m=o*l-h*s,u=c*s-a*l,p=e*d+n*m+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=d*S,t[1]=(r*c-h*n)*S,t[2]=(o*n-r*a)*S,t[3]=m*S,t[4]=(h*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Ce,Du=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){let i={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ke&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?ua:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ha]:{primaries:t,whitePoint:n,transfer:ua,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:Ke,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Ge=Sp();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qr===void 0&&(Qr=fa("canvas")),Qr.width=t.width,Qr.height=t.height;let r=Qr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Qr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pc(r[a].image)):s.push(Pc(r[a]))}else s=Pc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var wp=0,Lc=new nt,Yn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,r=pi,s=Xn,a=Qi,o=Ri,l=$n,c=i.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Gr(),this.name="",this.source=new xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Sh;Yn.DEFAULT_ANISOTROPY=1;var hn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],u=l[5],p=l[9],S=l[2],f=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(d-S)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+S)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,E=(g+1)/2,y=(h+m)/4,_=(d+S)/4,x=(p+f)/4;return M>v&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=y/n,s=_/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=y/r,s=x/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=x/s),this.set(n,r,s,e),this}let b=Math.sqrt((f-p)*(f-p)+(d-S)*(d-S)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(f-p)/b,this.y=(d-S)/b,this.z=(m-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Yn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new xs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},da=class extends Yn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Yn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f)}set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,S,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=m,g[3]=u,g[7]=p,g[11]=S,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ts.setFromMatrixColumn(t,0).length(),s=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*d,p=o*h,S=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=m-S*c,e[9]=-o*l,e[2]=S-m*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*d,p=c*h,S=c*d;e[0]=m+S*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=S+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*d,p=c*h,S=c*d;e[0]=m-S*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=S-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*d,p=o*h,S=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=m*c+S,e[1]=l*d,e[5]=S*c+m,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,p=o*l,S=o*c;e[0]=l*h,e[4]=S-m*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=m-S*d}else if(t.order==="XZY"){let m=a*l,u=a*c,p=o*l,S=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=m*d+S,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=S*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Ap)}lookAt(t,e,n){let r=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),rr.crossVectors(n,ei),rr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),rr.crossVectors(n,ei)),rr.normalize(),ho.crossVectors(ei,rr),r[0]=rr.x,r[4]=ho.x,r[8]=ei.x,r[1]=rr.y,r[5]=ho.y,r[9]=ei.y,r[2]=rr.z,r[6]=ho.z,r[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],u=n[13],p=n[2],S=n[6],f=n[10],g=n[14],b=n[3],M=n[7],v=n[11],E=n[15],y=r[0],_=r[4],x=r[8],C=r[12],A=r[1],R=r[5],N=r[9],q=r[13],F=r[2],D=r[6],H=r[10],z=r[14],L=r[3],B=r[7],et=r[11],X=r[15];return s[0]=a*y+o*A+l*F+c*L,s[4]=a*_+o*R+l*D+c*B,s[8]=a*x+o*N+l*H+c*et,s[12]=a*C+o*q+l*z+c*X,s[1]=h*y+d*A+m*F+u*L,s[5]=h*_+d*R+m*D+u*B,s[9]=h*x+d*N+m*H+u*et,s[13]=h*C+d*q+m*z+u*X,s[2]=p*y+S*A+f*F+g*L,s[6]=p*_+S*R+f*D+g*B,s[10]=p*x+S*N+f*H+g*et,s[14]=p*C+S*q+f*z+g*X,s[3]=b*y+M*A+v*F+E*L,s[7]=b*_+M*R+v*D+E*B,s[11]=b*x+M*N+v*H+E*et,s[15]=b*C+M*q+v*z+E*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],m=t[10],u=t[14],p=t[3],S=t[7],f=t[11],g=t[15],b=l*u-c*m,M=o*u-c*d,v=o*m-l*d,E=a*u-c*h,y=a*m-l*h,_=a*d-o*h;return e*(S*b-f*M+g*v)-n*(p*b-f*E+g*y)+r*(p*M-S*E+g*_)-s*(p*v-S*y+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],m=t[10],u=t[11],p=t[12],S=t[13],f=t[14],g=t[15],b=e*o-n*a,M=e*l-r*a,v=e*c-s*a,E=n*l-r*o,y=n*c-s*o,_=r*c-s*l,x=h*S-d*p,C=h*f-m*p,A=h*g-u*p,R=d*f-m*S,N=d*g-u*S,q=m*g-u*f,F=b*q-M*N+v*R+E*A-y*C+_*x;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/F;return t[0]=(o*q-l*N+c*R)*D,t[1]=(r*N-n*q-s*R)*D,t[2]=(S*_-f*y+g*E)*D,t[3]=(m*y-d*_-u*E)*D,t[4]=(l*A-a*q-c*C)*D,t[5]=(e*q-r*A+s*C)*D,t[6]=(f*v-p*_-g*M)*D,t[7]=(h*_-m*v+u*M)*D,t[8]=(a*N-o*A+c*x)*D,t[9]=(n*A-e*N-s*x)*D,t[10]=(p*y-S*v+g*b)*D,t[11]=(d*v-h*y-u*b)*D,t[12]=(o*C-a*R-l*x)*D,t[13]=(e*R-n*C+r*x)*D,t[14]=(S*M-p*E-f*b)*D,t[15]=(h*E-d*M+m*b)*D,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,m=s*c,u=s*h,p=s*d,S=a*h,f=a*d,g=o*d,b=l*c,M=l*h,v=l*d,E=n.x,y=n.y,_=n.z;return r[0]=(1-(S+g))*E,r[1]=(u+v)*E,r[2]=(p-M)*E,r[3]=0,r[4]=(u-v)*y,r[5]=(1-(m+g))*y,r[6]=(f+b)*y,r[7]=0,r[8]=(p+M)*_,r[9]=(f-b)*_,r[10]=(1-(m+S))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=ts.set(r[0],r[1],r[2]).length(),o=ts.set(r[4],r[5],r[6]).length(),l=ts.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,e.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=mi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),p,S;if(l)p=s/(a-s),S=a*s/(a-s);else if(o===mi)p=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===gs)p=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=mi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),p,S;if(l)p=1/(a-s),S=a/(a-s);else if(o===mi)p=-2/(a-s),S=-(a+s)/(a-s);else if(o===gs)p=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new nt,Mi=new je,Tp=new nt(0,0,0),Ap=new nt(1,1,1),rr=new nt,ho=new nt,ei=new nt,Uu=new je,Fu=new ri,Di=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,Ou=new nt,es=new ri,Gi=new je,uo=new nt,qs=new nt,Cp=new nt,Ip=new ri,Bu=new nt(1,0,0),zu=new nt(0,1,0),ku=new nt(0,0,1),Gu={type:"added"},Pp={type:"removed"},ns={type:"childadded",child:null},Dc={type:"childremoved",child:null},en=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Di,n=new ri,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Ce}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(qs,uo,this.up):Gi.lookAt(uo,qs,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),es.setFromRotationMatrix(Gi),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ns.child=t,this.dispatchEvent(ns),ns.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),m=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new nt(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Lr=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),g=this._getHandJoint(c,S);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&m>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Lr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ge.workingColorSpace){if(t=Uh(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Nc(a,s,t+1/3),this.g=Nc(a,s,t),this.b=Nc(a,s,t-1/3)}return Ge.colorSpaceToWorking(this,r),this}setStyle(t,e=Fn){function n(s){s!==void 0&&parseFloat(s)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ee("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Ge.workingToColorSpace(Vn.copy(this),t),Math.round(Ne(Vn.r*255,0,255))*65536+Math.round(Ne(Vn.g*255,0,255))*256+Math.round(Ne(Vn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,r=Vn.g,s=Vn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Fn){Ge.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,r=Vn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(fo);let n=aa(sr.h,fo.h,e),r=aa(sr.s,fo.s,e),s=aa(sr.l,fo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new me;me.NAMES=$f;var pa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new nt,Vi=new nt,Uc=new nt,Hi=new nt,is=new nt,rs=new nt,Vu=new nt,Fc=new nt,Oc=new nt,Bc=new nt,zc=new hn,kc=new hn,Gc=new hn,cr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),bi.subVectors(t,e),r.cross(bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){bi.subVectors(r,e),Vi.subVectors(n,e),Uc.subVectors(t,e);let a=bi.dot(bi),o=bi.dot(Vi),l=bi.dot(Uc),c=Vi.dot(Vi),h=Vi.dot(Uc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,u=(c*l-o*h)*m,p=(a*h-o*l)*m;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return zc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),zc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Gc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(zc,s.x),a.addScaledVector(kc,s.y),a.addScaledVector(Gc,s.z),a}static isFrontFacing(t,e,n,r){return bi.subVectors(n,e),Vi.subVectors(t,e),bi.cross(Vi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),bi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;is.subVectors(r,n),rs.subVectors(s,n),Fc.subVectors(t,n);let l=is.dot(Fc),c=rs.dot(Fc);if(l<=0&&c<=0)return e.copy(n);Oc.subVectors(t,r);let h=is.dot(Oc),d=rs.dot(Oc);if(h>=0&&d<=h)return e.copy(r);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(is,a);Bc.subVectors(t,s);let u=is.dot(Bc),p=rs.dot(Bc);if(p>=0&&u<=p)return e.copy(s);let S=u*c-l*p;if(S<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(rs,o);let f=h*p-u*d;if(f<=0&&d-h>=0&&u-p>=0)return Vu.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(Vu,o);let g=1/(f+S+m);return a=S*g,o=m*g,e.copy(n).addScaledVector(is,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),mo.subVectors(this.max,js),ss.subVectors(t.a,js),as.subVectors(t.b,js),os.subVectors(t.c,js),ar.subVectors(as,ss),or.subVectors(os,as),Rr.subVectors(ss,os);let e=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Rr.z,Rr.y,ar.z,0,-ar.x,or.z,0,-or.x,Rr.z,0,-Rr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Rr.y,Rr.x,0];return!Vc(e,ss,as,os,mo)||(e=[1,0,0,0,1,0,0,0,1],!Vc(e,ss,as,os,mo))?!1:(go.crossVectors(ar,or),e=[go.x,go.y,go.z],Vc(e,ss,as,os,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Si=new nt,po=new ai,ss=new nt,as=new nt,os=new nt,ar=new nt,or=new nt,Rr=new nt,js=new nt,mo=new nt,go=new nt,Cr=new nt;function Vc(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Cr.fromArray(i,s);let o=r.x*Math.abs(Cr.x)+r.y*Math.abs(Cr.y)+r.z*Math.abs(Cr.z),l=t.dot(Cr),c=e.dot(Cr),h=n.dot(Cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new nt,_o=new Pt,Dp=0,ii=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.array)}};var ma=class extends ii{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ga=class extends ii{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends ii{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=new ai,Qs=new nt,Hc=new nt,hr=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Qs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Hc)),this.expandByPoint(Qs.copy(t.center).sub(Hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,di=new je,Wc=new en,ls=new nt,ni=new ai,ta=new ai,An=new nt,$e=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ni.min,ta.min),ni.expandByPoint(An),An.addVectors(ni.max,ta.max),ni.expandByPoint(An)):(ni.expandByPoint(ta.min),ni.expandByPoint(ta.max))}ni.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)An.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(An));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)An.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),An.add(ls)),r=Math.max(r,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new nt,l[C]=new nt;let h=new nt,d=new nt,m=new nt,u=new Pt,p=new Pt,S=new Pt,f=new nt,g=new nt;function b(C,A,R){c[C]=c[A]=c[R]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,A),m.fromBufferAttribute(n,R),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),S.fromBufferAttribute(s,R),d.sub(h),m.sub(h),p.sub(u),S.sub(u);let N=1/(p.x*S.y-S.x*p.y);isFinite(N)&&(f.copy(d).multiplyScalar(S.y).addScaledVector(m,-p.y).multiplyScalar(N),g.copy(m).multiplyScalar(p.x).addScaledVector(d,-S.x).multiplyScalar(N),o[C].add(f),o[A].add(f),o[R].add(f),l[C].add(g),l[A].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,A=M.length;C<A;++C){let R=M[C],N=R.start,q=R.count;for(let F=N,D=N+q;F<D;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new nt,E=new nt,y=new nt,_=new nt;function x(C){y.fromBufferAttribute(r,C),_.copy(y);let A=o[C];v.copy(A),v.sub(y.multiplyScalar(y.dot(A))).normalize(),E.crossVectors(_,A);let N=E.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new nt,s=new nt,a=new nt,o=new nt,l=new nt,c=new nt,h=new nt,d=new nt;if(t)for(let m=0,u=t.count;m<u;m+=3){let p=t.getX(m+0),S=t.getX(m+1),f=t.getX(m+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,m=new c.constructor(l.length*h),u=0,p=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let g=0;g<h;g++)m[p++]=c[u++]}return new ii(m,h,d)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let m=0,u=d.length;m<u;m++)h.push(d[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xc=new nt,Fp=new nt,Op=new Ce,Wn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Xc.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Xc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),r=this.coplanarPoint(Xc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,Ji=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Ps,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ee(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new nt,Yc=new nt,vo=new nt,xo=new nt,Ki=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Yc.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(Yc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=xo.dot(this.direction),l=-xo.dot(vo),c=xo.lengthSq(),h=Math.abs(1-a*a),d,m,u,p;if(h>0)if(d=a*l-o,m=a*o-l,p=s*h,d>=0)if(m>=-p)if(m<=p){let S=1/h;d*=S,m*=S,u=d*(d+a*m+2*o)+m*(a*d+m+2*l)+c}else m=s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m=-s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m<=-p?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c):m<=p?(d=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Yc).addScaledVector(vo,m),u}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),r=Xi.dot(Xi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(o=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,m=t.y-a.y,u=t.z-a.z,p=e.x-a.x,S=e.y-a.y,f=e.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,v=Math.abs(l),E=Math.abs(c),y=Math.abs(h),_,x,C,A,R,N,q,F,D,H,z,L;if(v>=E&&v>=y?(C=l,N=d,D=p,L=g,l>=0?(_=c,x=h,A=m,R=u,q=S,F=f,H=b,z=M):(_=h,x=c,A=u,R=m,q=f,F=S,H=M,z=b)):E>=y?(C=c,N=m,D=S,L=b,c>=0?(_=h,x=l,A=u,R=d,q=f,F=p,H=M,z=g):(_=l,x=h,A=d,R=u,q=p,F=f,H=g,z=M)):(C=h,N=u,D=f,L=M,h>=0?(_=l,x=c,A=d,R=m,q=p,F=S,H=g,z=b):(_=c,x=l,A=m,R=d,q=S,F=p,H=b,z=g)),C===0)return null;let B=_/C,et=x/C,X=1/C,rt=A-B*N,lt=R-et*N,V=q-B*D,P=F-et*D,W=H-B*L,Q=z-et*L,st=W*P-Q*V,ot=rt*Q-lt*W,Mt=V*lt-P*rt;if(r){if(st<0||ot<0||Mt<0)return null}else if((st<0||ot<0||Mt<0)&&(st>0||ot>0||Mt>0))return null;let ct=st+ot+Mt;if(ct===0)return null;let It=X*(st*N+ot*D+Mt*L);return(ct>0?It<0:It>0)?null:this.at(It/ct,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jo=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new je,Ir=new Ki,yo=new hr,Wu=new nt,Mo=new nt,bo=new nt,So=new nt,Zc=new nt,Eo=new nt,Xu=new nt,wo=new nt,Re=class extends en{constructor(t=new $e,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Eo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Zc.fromBufferAttribute(d,t),a?Eo.addScaledVector(Zc,h):Eo.addScaledVector(Zc.sub(e),h))}e.add(Eo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),Ir.copy(t.ray).recast(t.near),!(yo.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(yo,Wu)===null||Ir.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Hu.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ir)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,S=m.length;p<S;p++){let f=m[p],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);r=To(this,g,t,n,c,h,d,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let f=p,g=S;f<g;f+=3){let b=o.getX(f),M=o.getX(f+1),v=o.getX(f+2);r=To(this,a,t,n,c,h,d,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,S=m.length;p<S;p++){let f=m[p],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=v,_=v+1,x=v+2;r=To(this,g,t,n,c,h,d,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let f=p,g=S;f<g;f+=3){let b=f,M=f+1,v=f+2;r=To(this,a,t,n,c,h,d,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function zp(i,t,e,n,r,s,a,o){let l;if(t.side===Bn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===vr,o),l===null)return null;wo.copy(o),wo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:i}}function To(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Mo),i.getVertexPosition(l,bo),i.getVertexPosition(c,So);let h=zp(i,t,e,n,Mo,bo,So,Xu);if(h){let d=new nt;cr.getBarycoord(Xu,Mo,bo,So,d),r&&(h.uv=cr.getInterpolatedAttribute(r,o,l,c,d,new Pt)),s&&(h.uv1=cr.getInterpolatedAttribute(s,o,l,c,d,new Pt)),a&&(h.normal=cr.getInterpolatedAttribute(a,o,l,c,d,new nt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new nt,materialIndex:0};cr.getNormal(Mo,bo,So,m.normal),h.face=m,h.barycoord=d}return h}var _a=class extends Yn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=Rn,h=Rn,d,m){super(null,a,o,l,c,h,r,s,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends ii{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new je,Yu=new je,Ao=[],Zu=new ai,kp=new je,ea=new Re,na=new hr,_n=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Zu.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),na.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),t.ray.intersectsSphere(na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cs),Yu.multiplyMatrices(n,cs),ea.matrixWorld=Yu,ea.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=s,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(r*this.count),r,this.count,El,_i));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new hr,Gp=new Pt(.5,.5),Ro=new nt,ur=class{constructor(t=new Wn,e=new Wn,n=new Wn,r=new Wn,s=new Wn,a=new Wn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],m=s[6],u=s[7],p=s[8],S=s[9],f=s[10],g=s[11],b=s[12],M=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,u-h,g-p,E-b).normalize(),r[1].setComponents(c+a,u+h,g+p,E+b).normalize(),r[2].setComponents(c+o,u+d,g+S,E+M).normalize(),r[3].setComponents(c-o,u-d,g-S,E-M).normalize(),n)r[4].setComponents(l,m,f,v).normalize(),r[5].setComponents(c-l,u-m,g-f,E-v).normalize();else if(r[4].setComponents(c-l,u-m,g-f,E-v).normalize(),e===mi)r[5].setComponents(c+l,u+m,g+f,E+v).normalize();else if(e===gs)r[5].setComponents(l,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=Gp.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ro.x=r.normal.x>0?t.max.x:t.min.x,Ro.y=r.normal.y>0?t.max.y:t.min.y,Ro.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new je,Ko=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Ju.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ur),n[r].setFromProjectionMatrix(Ju,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ur),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var va=class extends Yn{constructor(t=[],e=zr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xa=class extends Yn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Yn{constructor(t,e,n=Ti,r,s,a,o=Rn,l=Rn,c,h=Zi,d=1){if(h!==Zi&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ya=class extends $i{constructor(t,e=Ti,n=zr,r,s,a=Rn,o=Rn,l,c=Zi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends $e{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],m=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,r,a,2),p("x","z","y",1,-1,t,n,-e,r,a,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function p(S,f,g,b,M,v,E,y,_,x,C){let A=v/_,R=E/x,N=v/2,q=E/2,F=y/2,D=_+1,H=x+1,z=0,L=0,B=new nt;for(let et=0;et<H;et++){let X=et*R-q;for(let rt=0;rt<D;rt++){let lt=rt*A-N;B[S]=lt*b,B[f]=X*M,B[g]=F,c.push(B.x,B.y,B.z),B[S]=0,B[f]=0,B[g]=y>0?1:-1,h.push(B.x,B.y,B.z),d.push(rt/_),d.push(1-et/x),z+=1}}for(let et=0;et<x;et++)for(let X=0;X<_;X++){let rt=m+X+D*et,lt=m+X+D*(et+1),V=m+(X+1)+D*(et+1),P=m+(X+1)+D*et;l.push(rt,lt,P),l.push(lt,V,P),L+=6}o.addGroup(u,L,C),u+=L,m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qi=class i extends $e{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],m=[],u=[],p=0,S=[],f=n/2,g=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(u,2));function b(){let v=new nt,E=new nt,y=0,_=(e-t)/n;for(let x=0;x<=s;x++){let C=[],A=x/s,R=A*(e-t)+t;for(let N=0;N<=r;N++){let q=N/r,F=q*l+o,D=Math.sin(F),H=Math.cos(F);E.x=R*D,E.y=-A*n+f,E.z=R*H,d.push(E.x,E.y,E.z),v.set(D,_,H).normalize(),m.push(v.x,v.y,v.z),u.push(q,1-A),C.push(p++)}S.push(C)}for(let x=0;x<r;x++)for(let C=0;C<s;C++){let A=S[C][x],R=S[C+1][x],N=S[C+1][x+1],q=S[C][x+1];(t>0||C!==0)&&(h.push(A,R,q),y+=3),(e>0||C!==s-1)&&(h.push(R,N,q),y+=3)}c.addGroup(g,y,0),g+=y}function M(v){let E=p,y=new Pt,_=new nt,x=0,C=v===!0?t:e,A=v===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,f*A,0),m.push(0,A,0),u.push(.5,.5),p++;let R=p;for(let N=0;N<=r;N++){let F=N/r*l+o,D=Math.cos(F),H=Math.sin(F);_.x=C*H,_.y=f*A,_.z=C*D,d.push(_.x,_.y,_.z),m.push(0,A,0),y.x=D*.5+.5,y.y=H*.5*A+.5,u.push(y.x,y.y),p++}for(let N=0;N<r;N++){let q=E+N,F=R+N;v===!0?h.push(F,F+1,q):h.push(F+1,F,q),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fr=class i extends qi{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$o=class i extends $e{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new nt,v=new nt,E=new nt;for(let y=0;y<e.length;y+=3)u(e[y+0],M),u(e[y+1],v),u(e[y+2],E),l(M,v,E,b)}function l(b,M,v,E){let y=E+1,_=[];for(let x=0;x<=y;x++){_[x]=[];let C=b.clone().lerp(v,x/y),A=M.clone().lerp(v,x/y),R=y-x;for(let N=0;N<=R;N++)N===0&&x===y?_[x][N]=C:_[x][N]=C.clone().lerp(A,N/R)}for(let x=0;x<y;x++)for(let C=0;C<2*(y-x)-1;C++){let A=Math.floor(C/2);C%2===0?(m(_[x][A+1]),m(_[x+1][A]),m(_[x][A])):(m(_[x][A+1]),m(_[x+1][A+1]),m(_[x+1][A]))}}function c(b){let M=new nt;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(b),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let b=new nt;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];let v=f(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(v,1-E)}p(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],v=a[b+2],E=a[b+4],y=Math.max(M,v,E),_=Math.min(M,v,E);y>.9&&_<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function m(b){s.push(b.x,b.y,b.z)}function u(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let b=new nt,M=new nt,v=new nt,E=new nt,y=new Pt,_=new Pt,x=new Pt;for(let C=0,A=0;C<s.length;C+=9,A+=6){b.set(s[C+0],s[C+1],s[C+2]),M.set(s[C+3],s[C+4],s[C+5]),v.set(s[C+6],s[C+7],s[C+8]),y.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),E.copy(b).add(M).add(v).divideScalar(3);let R=f(E);S(y,A+0,b,R),S(_,A+2,M,R),S(x,A+4,v,R)}}function S(b,M,v,E){E<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Pt:new nt);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,r=[],s=[],a=[],o=new nt,l=new je;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new nt)}s[0]=new nt,a[0]=new nt;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ne(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Ne(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ss=class extends oi{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Pt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*d+this.aX,c=m*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qo=class extends Ss{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var Ku=new nt,$u=new nt,Jc=new Bh,Kc=new Bh,$c=new Bh,jo=class extends oi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new nt){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:($u.subVectors(r[0],r[1]).add(r[0]),c=$u);let d=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(Ku.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),S=Math.pow(d.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(h),u);S<1e-4&&(S=1),p<1e-4&&(p=S),f<1e-4&&(f=S),Jc.initNonuniformCatmullRom(c.x,d.x,m.x,h.x,p,S,f),Kc.initNonuniformCatmullRom(c.y,d.y,m.y,h.y,p,S,f),$c.initNonuniformCatmullRom(c.z,d.z,m.z,h.z,p,S,f)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,d.x,m.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,m.y,h.y,this.tension),$c.initCatmullRom(c.z,d.z,m.z,h.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),$c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new nt().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qu(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function Vp(i,t){let e=1-i;return e*e*t}function Hp(i,t){return 2*(1-i)*i*t}function Wp(i,t){return i*i*t}function oa(i,t,e,n){return Vp(i,t)+Hp(i,e)+Wp(i,n)}function Xp(i,t){let e=1-i;return e*e*e*t}function Yp(i,t){let e=1-i;return 3*e*e*i*t}function Zp(i,t){return 3*(1-i)*i*i*t}function Jp(i,t){return i*i*i*t}function la(i,t,e,n,r){return Xp(i,t)+Yp(i,e)+Zp(i,n)+Jp(i,r)}var ba=class extends oi{constructor(t=new Pt,e=new Pt,n=new Pt,r=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Pt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(la(t,r.x,s.x,a.x,o.x),la(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qo=class extends oi{constructor(t=new nt,e=new nt,n=new nt,r=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(la(t,r.x,s.x,a.x,o.x),la(t,r.y,s.y,a.y,o.y),la(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends oi{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends oi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends oi{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(oa(t,r.x,s.x,a.x),oa(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends oi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(oa(t,r.x,s.x,a.x),oa(t,r.y,s.y,a.y),oa(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(qu(o,l.x,c.x,h.x,d.x),qu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Pt().fromArray(r))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:jo,CubicBezierCurve:ba,CubicBezierCurve3:Qo,EllipseCurve:Ss,LineCurve:Sa,LineCurve3:tl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:el,SplineCurve:wa}),nl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new nh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ji=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sa(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Ea(this.currentPoint.clone(),new Pt(t,e),new Pt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ba(this.currentPoint.clone(),new Pt(t,e),new Pt(n,r),new Pt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new Ss(t,e,n,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class extends ji{constructor(t){super(t),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ji().fromJSON(r))}return this}};function Kp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=qf(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=tm(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let m=e;m<r;m+=e){let u=i[m],p=i[m+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ta(s,a,e,o,l,c,0),a}function qf(i,t,e,n,r){let s;if(r===um(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=ju(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=ju(a/n|0,i[a],i[a+1],s);return s&&Es(s,s.next)&&(Ra(s),s=s.next),s}function Nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||fn(e.prev,e,e.next)===0)){if(Ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ta(i,t,e,n,r,s,a){if(!i)return;!a&&s&&sm(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?qp(i,n,r,s):$p(i)){t.push(l.i,i.i,c.i),Ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jp(Nr(i),t),Ta(i,t,e,n,r,s,2)):a===2&&Qp(i,t,e,n,r,s):Ta(Nr(i),t,e,n,r,s,1);break}}}function $p(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=u&&ia(r,o,s,l,a,c,p.x,p.y)&&fn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(fn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,m=a.y,u=Math.min(o,l,c),p=Math.min(h,d,m),S=Math.max(o,l,c),f=Math.max(h,d,m),g=ih(u,p,t,e,n),b=ih(S,f,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=b;){if(M.x>=u&&M.x<=S&&M.y>=p&&M.y<=f&&M!==r&&M!==a&&ia(o,h,l,d,c,m,M.x,M.y)&&fn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=S&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&ia(o,h,l,d,c,m,v.x,v.y)&&fn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=S&&M.y>=p&&M.y<=f&&M!==r&&M!==a&&ia(o,h,l,d,c,m,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=S&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&ia(o,h,l,d,c,m,v.x,v.y)&&fn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Es(n,r)&&Qf(n,e,e.next,r)&&Aa(n,r)&&Aa(r,n)&&(t.push(n.i,e.i,r.i),Ra(e),Ra(e.next),e=i=r),e=e.next}while(e!==i);return Nr(e)}function Qp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lm(a,o)){let l=td(a,o);a=Nr(a,a.next),l=Nr(l,l.next),Ta(a,t,e,n,r,s,0),Ta(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function tm(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=qf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(om(c))}r.sort(em);for(let s=0;s<r.length;s++)e=nm(r[s],e);return e}function em(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function nm(i,t){let e=im(i,t);if(!e)return t;let n=td(e,i);return Nr(n,n.next),Nr(e,e.next)}function im(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Es(i,e))return e;do{if(Es(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jf(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);Aa(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&rm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function rm(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function sm(i,t,e,n){let r=i;do r.z===0&&(r.z=ih(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,am(r)}function am(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function ih(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jf(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function ia(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&jf(i,t,e,n,r,s,a,o)}function lm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cm(i,t)&&(Aa(i,t)&&Aa(t,i)&&hm(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||Es(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Es(i,t){return i.x===t.x&&i.y===t.y}function Qf(i,t,e,n){let r=Io(fn(i,t,e)),s=Io(fn(i,t,n)),a=Io(fn(e,n,i)),o=Io(fn(e,n,t));return!!(r!==s&&a!==o||r===0&&Co(i,e,t)||s===0&&Co(i,n,t)||a===0&&Co(e,i,n)||o===0&&Co(e,t,n))}function Co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Io(i){return i>0?1:i<0?-1:0}function cm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Aa(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function hm(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function td(i,t){let e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ju(i,t,e,n){let r=rh(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function um(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var sh=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},Li=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Qu(t),tf(n,t);let a=t.length;e.forEach(Qu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,tf(n,e[l]);let o=sh.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Qu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ws=class i extends $e{constructor(t=new li([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(r,3)),this.setAttribute("uv",new ue(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:fm,M,v=!1,E,y,_,x;if(g){M=g.getSpacedPoints(h),v=!0,m=!1;let I=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,I),y=new nt,_=new nt,x=new nt}m||(f=0,u=0,p=0,S=0);let C=o.extractPoints(c),A=C.shape,R=C.holes;if(!Li.isClockWise(A)){A=A.reverse();for(let I=0,G=R.length;I<G;I++){let w=R[I];Li.isClockWise(w)&&(R[I]=w.reverse())}}function q(I){let w=10000000000000001e-36,k=I[0];for(let tt=1;tt<=I.length;tt++){let ut=tt%I.length,mt=I[ut],bt=mt.x-k.x,Lt=mt.y-k.y,Dt=bt*bt+Lt*Lt,j=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(k.x),Math.abs(k.y)),fe=w*j*j;if(Dt<=fe){I.splice(ut,1),tt--;continue}k=mt}}q(A),R.forEach(q);let F=R.length,D=A;for(let I=0;I<F;I++){let G=R[I];A=A.concat(G)}function H(I,G,w){return G||we("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(G,w)}let z=A.length;function L(I,G,w){let k,tt,ut,mt=I.x-G.x,bt=I.y-G.y,Lt=w.x-I.x,Dt=w.y-I.y,j=mt*mt+bt*bt,fe=mt*Dt-bt*Lt;if(Math.abs(fe)>Number.EPSILON){let Nt=Math.sqrt(j),de=Math.sqrt(Lt*Lt+Dt*Dt),Vt=G.x-bt/Nt,Ye=G.y+mt/Nt,ne=w.x-Dt/de,ve=w.y+Lt/de,Z=((ne-Vt)*Dt-(ve-Ye)*Lt)/(mt*Dt-bt*Lt);k=Vt+mt*Z-I.x,tt=Ye+bt*Z-I.y;let U=k*k+tt*tt;if(U<=2)return new Pt(k,tt);ut=Math.sqrt(U/2)}else{let Nt=!1;mt>Number.EPSILON?Lt>Number.EPSILON&&(Nt=!0):mt<-Number.EPSILON?Lt<-Number.EPSILON&&(Nt=!0):Math.sign(bt)===Math.sign(Dt)&&(Nt=!0),Nt?(k=-bt,tt=mt,ut=Math.sqrt(j)):(k=mt,tt=bt,ut=Math.sqrt(j/2))}return new Pt(k/ut,tt/ut)}let B=[];for(let I=0,G=D.length,w=G-1,k=I+1;I<G;I++,w++,k++)w===G&&(w=0),k===G&&(k=0),B[I]=L(D[I],D[w],D[k]);let et=[],X,rt=B.concat();for(let I=0,G=F;I<G;I++){let w=R[I];X=[];for(let k=0,tt=w.length,ut=tt-1,mt=k+1;k<tt;k++,ut++,mt++)ut===tt&&(ut=0),mt===tt&&(mt=0),X[k]=L(w[k],w[ut],w[mt]);et.push(X),rt=rt.concat(X)}let lt;if(f===0)lt=Li.triangulateShape(D,R);else{let I=[],G=[];for(let w=0;w<f;w++){let k=w/f,tt=u*Math.cos(k*Math.PI/2),ut=p*Math.sin(k*Math.PI/2)+S;for(let mt=0,bt=D.length;mt<bt;mt++){let Lt=H(D[mt],B[mt],ut);ot(Lt.x,Lt.y,-tt),k===0&&I.push(Lt)}for(let mt=0,bt=F;mt<bt;mt++){let Lt=R[mt];X=et[mt];let Dt=[];for(let j=0,fe=Lt.length;j<fe;j++){let Nt=H(Lt[j],X[j],ut);ot(Nt.x,Nt.y,-tt),k===0&&Dt.push(Nt)}k===0&&G.push(Dt)}}lt=Li.triangulateShape(I,G)}let V=lt.length,P=p+S;for(let I=0;I<z;I++){let G=m?H(A[I],rt[I],P):A[I];v?(_.copy(E.normals[0]).multiplyScalar(G.x),y.copy(E.binormals[0]).multiplyScalar(G.y),x.copy(M[0]).add(_).add(y),ot(x.x,x.y,x.z)):ot(G.x,G.y,0)}for(let I=1;I<=h;I++)for(let G=0;G<z;G++){let w=m?H(A[G],rt[G],P):A[G];v?(_.copy(E.normals[I]).multiplyScalar(w.x),y.copy(E.binormals[I]).multiplyScalar(w.y),x.copy(M[I]).add(_).add(y),ot(x.x,x.y,x.z)):ot(w.x,w.y,d/h*I)}for(let I=f-1;I>=0;I--){let G=I/f,w=u*Math.cos(G*Math.PI/2),k=p*Math.sin(G*Math.PI/2)+S;for(let tt=0,ut=D.length;tt<ut;tt++){let mt=H(D[tt],B[tt],k);ot(mt.x,mt.y,d+w)}for(let tt=0,ut=R.length;tt<ut;tt++){let mt=R[tt];X=et[tt];for(let bt=0,Lt=mt.length;bt<Lt;bt++){let Dt=H(mt[bt],X[bt],k);v?ot(Dt.x,Dt.y+M[h-1].y,M[h-1].x+w):ot(Dt.x,Dt.y,d+w)}}}W(),Q();function W(){let I=r.length/3;if(m){let G=0,w=z*G;for(let k=0;k<V;k++){let tt=lt[k];Mt(tt[2]+w,tt[1]+w,tt[0]+w)}G=h+f*2,w=z*G;for(let k=0;k<V;k++){let tt=lt[k];Mt(tt[0]+w,tt[1]+w,tt[2]+w)}}else{for(let G=0;G<V;G++){let w=lt[G];Mt(w[2],w[1],w[0])}for(let G=0;G<V;G++){let w=lt[G];Mt(w[0]+z*h,w[1]+z*h,w[2]+z*h)}}n.addGroup(I,r.length/3-I,0)}function Q(){let I=r.length/3,G=0;st(D,G),G+=D.length;for(let w=0,k=R.length;w<k;w++){let tt=R[w];st(tt,G),G+=tt.length}n.addGroup(I,r.length/3-I,1)}function st(I,G){let w=I.length;for(;--w>=0;){let k=w,tt=w-1;tt<0&&(tt=I.length-1);for(let ut=0,mt=h+f*2;ut<mt;ut++){let bt=z*ut,Lt=z*(ut+1),Dt=G+k+bt,j=G+tt+bt,fe=G+tt+Lt,Nt=G+k+Lt;ct(Dt,j,fe,Nt)}}}function ot(I,G,w){l.push(I),l.push(G),l.push(w)}function Mt(I,G,w){It(I),It(G),It(w);let k=r.length/3,tt=b.generateTopUV(n,r,k-3,k-2,k-1);K(tt[0]),K(tt[1]),K(tt[2])}function ct(I,G,w,k){It(I),It(G),It(k),It(G),It(w),It(k);let tt=r.length/3,ut=b.generateSideWallUV(n,r,tt-6,tt-3,tt-2,tt-1);K(ut[0]),K(ut[1]),K(ut[3]),K(ut[1]),K(ut[2]),K(ut[3])}function It(I){r.push(l[I*3+0]),r.push(l[I*3+1]),r.push(l[I*3+2])}function K(I){s.push(I.x),s.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dm(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new nh[r.type]().fromJSON(r)),new i(n,t.options)}},fm={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Pt(s,a),new Pt(o,l),new Pt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],m=t[r*3],u=t[r*3+1],p=t[r*3+2],S=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pt(a,1-l),new Pt(c,1-d),new Pt(m,1-p),new Pt(S,1-g)]:[new Pt(o,1-l),new Pt(h,1-d),new Pt(u,1-p),new Pt(f,1-g)]}};function dm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ca=class i extends $o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ia=class i extends $e{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ne(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new nt,m=new Pt,u=new nt,p=new nt,S=new nt,f=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,p.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(p)}for(let b=0;b<=e;b++){let M=n+b*h*r,v=Math.sin(M),E=Math.cos(M);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*v,d.y=t[y].y,d.z=t[y].x*E,a.push(d.x,d.y,d.z),m.x=b/e,m.y=y/(t.length-1),o.push(m.x,m.y);let _=l[3*y+0]*v,x=l[3*y+1],C=l[3*y+0]*E;c.push(_,x,C)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let v=M+b*t.length,E=v,y=v+t.length,_=v+t.length+1,x=v+1;s.push(E,y,x),s.push(_,x,y)}this.setIndex(s),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class i extends $e{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=t/o,m=e/l,u=[],p=[],S=[],f=[];for(let g=0;g<h;g++){let b=g*m-a;for(let M=0;M<c;M++){let v=M*d-s;p.push(v,-b,0),S.push(0,0,1),f.push(M/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let M=b+c*g,v=b+c*(g+1),E=b+1+c*(g+1),y=b+1+c*g;u.push(M,v,y),u.push(v,E,y)}this.setIndex(u),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(S,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var dr=class i extends $e{constructor(t=new li([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(s,3)),this.setAttribute("uv",new ue(a,2));function c(h){let d=r.length/3,m=h.extractPoints(e),u=m.shape,p=m.holes;Li.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,g=p.length;f<g;f++){let b=p[f];Li.isClockWise(b)===!0&&(p[f]=b.reverse())}let S=Li.triangulateShape(u,p);for(let f=0,g=p.length;f<g;f++){let b=p[f];u=u.concat(b)}for(let f=0,g=u.length;f<g;f++){let b=u[f];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let f=0,g=S.length;f<g;f++){let b=S[f],M=b[0]+d,v=b[1]+d,E=b[2]+d;n.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pm(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function pm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function Vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(ef(r))r.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(ef(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Vr(i[e]);for(let r in n)t[r]=n[r]}return t}function ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var ed={clone:Vr,merge:Hn},gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new hn().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ce().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pr=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Pa=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Po(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends mr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:s=t,o=2*e-n;break;case eh:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=t,l=2*n-e;break;case eh:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,u=this._weightNext,p=(n-e)/(r-e),S=p*p,f=S*p,g=-m*f+2*m*S-m*p,b=(1+m)*f+(-1.5-2*m)*S+(-.5+m)*p+1,M=(-1-u)*f+(1.5+u)*S+.5*p,v=u*f-u*S;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+b*a[c+E]+M*a[l+E]+v*a[d+E];return s}},ol=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),d=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*d+a[l+m]*h;return s}},ll=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends mr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(r-e),S=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*S+a[l+f]*p;return s}let m=o*2,u=t-1;for(let p=0;p!==o;++p){let S=a[c+p],f=a[l+p],g=u*m+p*2,b=d[g],M=d[g+1],v=t*m+p*2,E=h[v],y=h[v+1],_=xm(n,e,b,E,r);s[p]=nd(_,S,M,y,f)}return s}};function nd(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function vm(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function xm(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=nd(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=vm(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ci=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Po(t.settings)&&(n.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Po(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Po(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){we("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){we("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&op(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){we("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===No,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*n,m=d-n,u=d+n;for(let p=0;p!==n;++p){let S=e[d+p];if(S!==e[m+p]||S!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Po(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Wo;var gr=class extends ci{constructor(t,e,n){super(t,e,n)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ca;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};hl.prototype.ValueTypeName="color";var ul=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};ul.prototype.ValueTypeName="number";var fl=class extends mr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(s,0,a,c-o,a,c,l);return s}},La=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends ci{constructor(t,e,n){super(t,e,n)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=ca;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Da=class extends Ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qc=new je,sf=new nt,af=new nt,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lo=new nt,Do=new ri,Pi=new nt,Ua=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,Do,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Lo,Do,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,Do,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},lr=new nt,of=new Pt,lf=new Pt,On=class extends Ua{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(lr.x,lr.y).multiplyScalar(-t/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lr.x,lr.y).multiplyScalar(-t/lr.z)}getViewSize(t,e){return this.getViewBounds(t,of,lf),e.subVectors(lf,of)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sa*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ah=class extends Na{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Fa=class extends Ts{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Oa=class extends Ua{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends Na{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var us=-90,fs=1,Rs=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(us,fs,t,e);r.layers=this.layers,this.add(r);let s=new On(us,fs,t,e);s.layers=this.layers,this.add(s);let a=new On(us,fs,t,e);a.layers=this.layers,this.add(a);let o=new On(us,fs,t,e);o.layers=this.layers,this.add(o);let l=new On(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new On(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,m,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kh="\\[\\]\\.:\\/",ym=new RegExp("["+kh+"]","g"),Gh="[^"+kh+"]",Mm="[^"+kh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Sm=/(WCOD+)?/.source.replace("WCOD",Mm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Tm=new RegExp("^"+bm+Sm+Em+wm+"$"),Am=["material","materials","bones","map"],lh=class{constructor(t,e,n){let r=n||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ln=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(t){let e=Tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Am.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;we("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=lh;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var cf=new je,Ur=class{constructor(t,e,n=0,r=1/0){this.ray=new Ki(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(t,e=!0,n=[]){return ch(t,this,n,e),n.sort(hf),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ch(t[r],this,n,e);return n.sort(hf),n}};function hf(i,t){return i.distance-t.distance}function ch(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)ch(s[a],t,e,!0)}}var Cs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var Ba=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Vh(i,t,e,n){let r=Rm(n);switch(e){case Rh:return i*t;case El:return i*t/r.components*r.byteLength;case wl:return i*t/r.components*r.byteLength;case xr:return i*t*2/r.components*r.byteLength;case Tl:return i*t*2/r.components*r.byteLength;case Ch:return i*t*3/r.components*r.byteLength;case Ri:return i*t*4/r.components*r.byteLength;case Al:return i*t*4/r.components*r.byteLength;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Xa:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jl:case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rm(i){switch(i){case $n:case Eh:return{byteLength:1,components:1};case Ds:case wh:case Ai:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case Ti:case Ml:case _i:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wd(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Um(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let m=0;for(let u=1;u<d.length;u++){let p=d[m],S=d[u];S.start<=p.start+p.count+1?p.count=Math.max(p.count,S.start+S.count-p.start):(++m,d[m]=S)}d.length=m+1;for(let u=0,p=d.length;u<p;u++){let S=d[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Fm,alphahash_pars_fragment:Om,alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:km,alphatest_pars_fragment:Gm,aomap_fragment:Vm,aomap_pars_fragment:Hm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:Ym,beginnormal_vertex:Zm,bsdfs:Jm,iridescence_fragment:Km,bumpmap_pars_fragment:$m,clipping_planes_fragment:qm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:r0,common:s0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:S0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:w0,lights_pars_begin:T0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:H0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:$0,morphtarget_pars_vertex:q0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:vg,shadowmap_vertex:xg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:Eg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ng,background_vert:Ug,background_frag:Fg,backgroundCube_vert:Og,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:kg,depth_vert:Gg,depth_frag:Vg,distance_vert:Hg,distance_frag:Wg,equirect_vert:Xg,equirect_frag:Yg,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:Kg,meshbasic_frag:$g,meshlambert_vert:qg,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:r1,meshphysical_vert:s1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},te={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},Oi={basic:{uniforms:Hn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Hn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Hn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Hn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Hn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new me(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Hn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Hn([te.points,te.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Hn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Hn([te.common,te.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Hn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Hn([te.sprite,te.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Hn([te.common,te.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Hn([te.lights,te.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Oi.physical={uniforms:Hn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var rc={r:0,b:0,g:0},m1=new je,Td=new Ce;Td.set(-1,0,0,0,1,0,0,0,1);function g1(i,t,e,n,r,s){let a=new me(0),o=r===!0?0:1,l,c,h=null,d=0,m=null;function u(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(b){let M=!1,v=u(b);v===null?f(a,o):v&&v.isColor&&(f(v,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new Re(new Cn(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Vr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Ke,(h!==v||d!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Re(new In(2,2),new Ni({name:"BackgroundMaterial",uniforms:Vr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,M){b.getRGB(rc,zh(i)),e.buffers.color.setClear(rc.r,rc.g,rc.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:p,addToRenderList:S,dispose:g}}function _1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(R,N,q,F,D){let H=!1,z=d(R,F,q,N);s!==z&&(s=z,c(s.object)),H=u(R,F,q,D),H&&p(R,F,q,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(R,N,q,F),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function d(R,N,q,F){let D=F.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let z=R.isInstancedMesh===!0?R.id:0,L=H[z];L===void 0&&(L={},H[z]=L);let B=L[q.id];B===void 0&&(B={},L[q.id]=B);let et=B[D];return et===void 0&&(et=m(l()),B[D]=et),et}function m(R){let N=[],q=[],F=[];for(let D=0;D<e;D++)N[D]=0,q[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:F,object:R,attributes:{},index:null}}function u(R,N,q,F){let D=s.attributes,H=N.attributes,z=0,L=q.getAttributes();for(let B in L)if(L[B].location>=0){let X=D[B],rt=H[B];if(rt===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),X===void 0||X.attribute!==rt||rt&&X.data!==rt.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function p(R,N,q,F){let D={},H=N.attributes,z=0,L=q.getAttributes();for(let B in L)if(L[B].location>=0){let X=H[B];X===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(X=R.instanceColor));let rt={};rt.attribute=X,X&&X.data&&(rt.data=X.data),D[B]=rt,z++}s.attributes=D,s.attributesNum=z,s.index=F}function S(){let R=s.newAttributes;for(let N=0,q=R.length;N<q;N++)R[N]=0}function f(R){g(R,0)}function g(R,N){let q=s.newAttributes,F=s.enabledAttributes,D=s.attributeDivisors;q[R]=1,F[R]===0&&(i.enableVertexAttribArray(R),F[R]=1),D[R]!==N&&(i.vertexAttribDivisor(R,N),D[R]=N)}function b(){let R=s.newAttributes,N=s.enabledAttributes;for(let q=0,F=N.length;q<F;q++)N[q]!==R[q]&&(i.disableVertexAttribArray(q),N[q]=0)}function M(R,N,q,F,D,H,z){z===!0?i.vertexAttribIPointer(R,N,q,D,H):i.vertexAttribPointer(R,N,q,F,D,H)}function v(R,N,q,F){S();let D=F.attributes,H=q.getAttributes(),z=N.defaultAttributeValues;for(let L in H){let B=H[L];if(B.location>=0){let et=D[L];if(et===void 0&&(L==="instanceMatrix"&&R.instanceMatrix&&(et=R.instanceMatrix),L==="instanceColor"&&R.instanceColor&&(et=R.instanceColor)),et!==void 0){let X=et.normalized,rt=et.itemSize,lt=t.get(et);if(lt===void 0)continue;let V=lt.buffer,P=lt.type,W=lt.bytesPerElement,Q=P===i.INT||P===i.UNSIGNED_INT||et.gpuType===Ml;if(et.isInterleavedBufferAttribute){let st=et.data,ot=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Mt=et.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)g(B.location+ct,st.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ct=0;ct<B.locationSize;ct++)f(B.location+ct);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ct=0;ct<B.locationSize;ct++)M(B.location+ct,rt/B.locationSize,P,X,ot*W,(Mt+rt/B.locationSize*ct)*W,Q)}else{if(et.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)g(B.location+st,et.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let st=0;st<B.locationSize;st++)f(B.location+st);i.bindBuffer(i.ARRAY_BUFFER,V);for(let st=0;st<B.locationSize;st++)M(B.location+st,rt/B.locationSize,P,X,rt*W,rt/B.locationSize*st*W,Q)}}else if(z!==void 0){let X=z[L];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(B.location,X);break;case 3:i.vertexAttrib3fv(B.location,X);break;case 4:i.vertexAttrib4fv(B.location,X);break;default:i.vertexAttrib1fv(B.location,X)}}}}b()}function E(){C();for(let R in n){let N=n[R];for(let q in N){let F=N[q];for(let D in F){let H=F[D];for(let z in H)h(H[z].object),delete H[z];delete F[D]}}delete n[R]}}function y(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let q in N){let F=N[q];for(let D in F){let H=F[D];for(let z in H)h(H[z].object),delete H[z];delete F[D]}}delete n[R.id]}function _(R){for(let N in n){let q=n[N];for(let F in q){let D=q[F];if(D[R.id]===void 0)continue;let H=D[R.id];for(let z in H)h(H[z].object),delete H[z];delete D[R.id]}}}function x(R){for(let N in n){let q=n[N],F=R.isInstancedMesh===!0?R.id:0,D=q[F];if(D!==void 0){for(let H in D){let z=D[H];for(let L in z)h(z[L].object),delete z[L];delete D[H]}delete q[F],Object.keys(q).length===0&&delete n[N]}}}function C(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:f,disableUnusedAttributes:b}}function v1(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function x1(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$n&&_!==_i&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:y}}function y1(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Wn,o=new Ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let u=d.length!==0||m||n!==0||r;return r=m,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){e=h(d,m,0)},this.setState=function(d,m,u){let p=d.clippingPlanes,S=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!f)s?h(null):c();else{let b=s?0:n,M=b*4,v=g.clippingState||null;l.value=v,v=h(p,m,M,u);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,m,u,p){let S=d!==null?d.length:0,f=null;if(S!==0){if(f=l.value,p!==!0||f===null){let g=u+S*4,b=m.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,v=u;M!==S;++M,v+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var $a=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new va(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cn(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:Or});s.uniforms.tEquirect.value=e;let a=new Re(r,s),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Xn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},rd=256,M1=3,b1=20,Ad=256,Rd=16,S1=3,E1=new nt,w1=new me,Us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new Re(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=E1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(w1));let f=new Rs(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,Fh(t))}_fromTexture(t,e){t.mapping===zr||t.mapping===Ls?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sd(t,!1,!1),n=Math.log2(t)-M1;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===zr||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T1(),this._integrationMaterial=A1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S1)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ad*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function sd(i,t,e){return new $a(i,{minFilter:Qi,generateMipmaps:t,type:Ai,colorSpace:ha,depthBuffer:e})}function qa(i,t,e){return new Ni({name:i,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:Bn,blending:Or,depthTest:!1,depthWrite:!1})}function T1(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function A1(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rd}},`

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
	`)}function R1(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b1}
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
	`)}function ad(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C1(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===vl||u===xl)if(t.has(m)){let p=t.get(m).texture;return o(p,m.mapping)}else{let p=m.image;if(p&&p.height>0){let S=new $a(p.height);return S.fromEquirectangularTexture(i,m),t.set(m,S),m.addEventListener("dispose",c),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,p=u===vl||u===xl,S=u===zr||u===Ls;if(p||S){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Us(i)),f=p?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let b=m.image;return p&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new Us(i)),f=p?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function o(m,u){return u===vl?m.mapping=zr:u===xl&&(m.mapping=Ls),m}function l(m){let u=0,p=6;for(let S=0;S<p;S++)m[S]!==void 0&&u++;return u===p}function c(m){let u=m.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function I1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ra("WebGLRenderer: "+n+" extension not supported."),r}}}function P1(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let S=s.get(p);S&&(t.remove(S),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function d(p){let S=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let b=S!==null?S.array.length:f.array.length/3-1,M=f.count>=65535?ga:ma,v=new M(Math.ceil(b/3)*6,1),E=v.array;if(S!==null){let _=S.array;g=S.version;for(let x=0,C=0;x<b;x+=3){let A=_[x+0],R=_[x+1],N=_[x+2];E[C++]=A,E[C++]=R,E[C++]=R,E[C++]=N,E[C++]=N,E[C++]=A}}else{g=f.version;for(let _=0,x=0;_<b;_+=3){let C=_+0,A=_+1,R=_+2;E[x++]=C,E[x++]=A,E[x++]=A,E[x++]=R,E[x++]=R,E[x++]=C}}v.version=g;let y=s.get(p);y&&t.remove(y),s.set(p,v)}function m(p){let S=s.get(p);if(S){let f=p.index;f!==null&&S.version<f.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let S=r[p].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function L1(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),e.update(m,n,1)}function c(d,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,d*a,u),e.update(m,n,u))}function h(d,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,u);let S=0;for(let f=0;f<u;f++)S+=m[f];e.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:we("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function N1(i,t,e){let n=new WeakMap,r=new hn;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==d){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),S===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*E*4*d),_=new da(y,v,E,d);_.type=_i,_.needsUpdate=!0;let x=M*4;for(let A=0;A<d;A++){let R=f[A],N=g[A],q=b[A],F=v*E*4*A;for(let D=0;D<R.count;D++){let H=D*x;u===!0&&(r.fromBufferAttribute(R,D),y[F+H+0]=r.x,y[F+H+1]=r.y,y[F+H+2]=r.z,y[F+H+3]=0),p===!0&&(r.fromBufferAttribute(N,D),y[F+H+4]=r.x,y[F+H+5]=r.y,y[F+H+6]=r.z,y[F+H+7]=0),S===!0&&(r.fromBufferAttribute(q,D),y[F+H+8]=r.x,y[F+H+9]=r.y,y[F+H+10]=r.z,y[F+H+11]=q.itemSize===4?r.w:1)}}m={count:d,texture:_,size:new Pt(v,E)},n.set(o,m),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function U1(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,m=t.get(c,d);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var F1={[_h]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[za]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function O1(i,t,e,n,r,s){let a=new si(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Re(h,d),u=new Oa(-1,1,1,-1,0,1),p=null,S=null,f=!1,g,b=null,M=[],v=!1;this.setSize=function(E,y){a.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let _=0;_<M.length;_++){let x=M[_];x.setSize&&x.setSize(E,y)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let y=a.width,_=a.height;M.length>0&&o===null&&(o=new si(y,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new si(y,_,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let x=r===!0&&M.some(C=>C.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new $i(y,_),s===!0&&(c.format=tr,c.type=kr)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let C=0;C<M.length;C++){let A=M[C];A.setSize&&A.setSize(y,_),x&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,y){if(f||E.toneMapping===Ui&&M.length===0)return!1;if(b=y,y!==null){let _=y.width,x=y.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return v===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(E,y){E.toneMapping=g,f=!0;let _=a,x=o;for(let C=0;C<M.length;C++){let A=M[C];A.enabled!==!1&&(A.render(E,x,_,y),A.needsSwap!==!1&&(_=x,x=x===o?l:o))}if(p!==E.outputColorSpace||S!==E.toneMapping){p=E.outputColorSpace,S=E.toneMapping,d.defines={},Ge.getTransfer(p)===Ke&&(d.defines.SRGB_TRANSFER="");let C=F1[S];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(m,u),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Cd=new Yn,Id=new $i(1,1),Pd=new ya(1),Ld=new da,Dd=new Zo,Nd=new va,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=ld[r];if(s===void 0&&(s=new Float32Array(r),ld[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function En(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function V1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(En(e,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),wn(e,n)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(En(e,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),wn(e,n)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(En(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(En(e,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),wn(e,n)}}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function K1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function Q1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=lc(Id):s=Cd,e.setTexture2D(t||s,r)}function t_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Dd,r)}function e_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=lc(Pd):s=Nd,e.setTextureCube(t||s,r)}function n_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Ld,r)}function i_(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return k1;case 35666:return G1;case 35674:return V1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return $1;case 36295:return q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function r_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function a_(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c_(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function p_(i,t){i.uniform4iv(this.addr,t)}function m_(i,t){i.uniform1uiv(this.addr,t)}function g_(i,t){i.uniform2uiv(this.addr,t)}function __(i,t){i.uniform3uiv(this.addr,t)}function v_(i,t){i.uniform4uiv(this.addr,t)}function x_(i,t,e){let n=this.cache,r=t.length,s=oc(e,r);En(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(Id):a=Cd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function y_(i,t,e){let n=this.cache,r=t.length,s=oc(e,r);En(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Dd,s[a])}function M_(i,t,e){let n=this.cache,r=t.length,s=oc(e,r);En(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(Pd):a=Nd;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function b_(i,t,e){let n=this.cache,r=t.length,s=oc(e,r);En(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Ld,s[a])}function S_(i){switch(i){case 5126:return r_;case 35664:return s_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var Xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function dd(i,t){i.seq.push(t),i.map[t.id]=t}function E_(i,t,e){let n=i.name,r=n.length;for(Hh.lastIndex=0;;){let s=Hh.exec(n),a=Hh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){dd(e,c===void 0?new Xh(o,i,t):new Yh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Zh(o),dd(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);E_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w_=37297,T_=0;function A_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var md=new Ce;function R_(i){Ge._getMatrix(md,Ge.workingColorSpace,i);let t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case ua:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+A_(i.getShaderSource(t),o)}else return s}function C_(i,t){let e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[_h]:"Linear",[vh]:"Reinhard",[xh]:"Cineon",[za]:"ACESFilmic",[Mh]:"AgX",[bh]:"Neutral",[yh]:"Custom"};function P_(i,t){let e=I_[t];return e===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new nt;function L_(){Ge.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function N_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ka(i){return i!==""}function _d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(F_,O_)}function O_(i,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(B_,z_)}function z_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var k_={[Fr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function G_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V_={[Ls]:"ENVMAP_MODE_REFRACTION"};function H_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[_l]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function X_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function Y_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=G_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),d=X_(e),m=D_(e),u=N_(s),p=r.createProgram(),S,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ka).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ka).join(`
`),f.length>0&&(f+=`
`)):(S=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),f=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Jh(a),a=_d(a,e),a=vd(a,e),o=Jh(o),o=_d(o,e),o=vd(o,e),a=xd(a),o=xd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=g+S+a,M=g+f+o,v=pd(r,r.VERTEX_SHADER,b),E=pd(r,r.FRAGMENT_SHADER,M);r.attachShader(p,v),r.attachShader(p,E),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(p)||"",N=r.getShaderInfoLog(v)||"",q=r.getShaderInfoLog(E)||"",F=R.trim(),D=N.trim(),H=q.trim(),z=!0,L=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,v,E);else{let B=gd(r,v,"vertex"),et=gd(r,E,"fragment");we("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+B+`
`+et)}else F!==""?Ee("WebGLProgram: Program Info Log:",F):(D===""||H==="")&&(L=!1);L&&(A.diagnostics={runnable:z,programLog:F,vertexShader:{log:D,prefix:S},fragmentShader:{log:H,prefix:f}})}r.deleteShader(v),r.deleteShader(E),_=new Ns(r,p),x=U_(r,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,w_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var Z_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $h(t),e.set(t,n)),n}},$h=class{constructor(t){this.id=Z_++,this.code=t,this.usedTimes=0}};function J_(i){return i===xr||i===Xa||i===Ya}function K_(i,t,e,n,r,s){let a=new ys,o=new Kh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,C,A,R,N){let q=A.fog,F=R.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||D,H),L=m[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Ee("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=et!==void 0?et.length:0,rt=0;F.morphAttributes.position!==void 0&&(rt=1),F.morphAttributes.normal!==void 0&&(rt=2),F.morphAttributes.color!==void 0&&(rt=3);let lt,V,P,W;if(L){let qt=Oi[L];lt=qt.vertexShader,V=qt.fragmentShader}else{lt=_.vertexShader,V=_.fragmentShader;let qt=o.getVertexShaderStage(_),We=o.getFragmentShaderStage(_);o.update(_,qt,We),P=qt.id,W=We.id}let Q=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,Mt=R.isBatchedMesh===!0,ct=!!_.map,It=!!_.matcap,K=!!z,I=K&&z.isPMREMTexture===!0,G=!!_.aoMap,w=!!_.lightMap,k=!!_.bumpMap&&_.wireframe===!1,tt=!!_.normalMap,ut=!!_.displacementMap,mt=!!_.emissiveMap,bt=!!_.metalnessMap,Lt=!!_.roughnessMap,Dt=_.anisotropy>0,j=_.clearcoat>0,fe=_.diffuseRoughness>0,Nt=_.dispersion>0,de=_.retroreflectivity>0,Vt=_.iridescence>0,Ye=_.sheen>0,ne=_.transmission>0,ve=Dt&&!!_.anisotropyMap,Z=j&&!!_.clearcoatMap,U=j&&!!_.clearcoatNormalMap,dt=j&&!!_.clearcoatRoughnessMap,Ft=fe&&!!_.diffuseRoughnessMap,Ct=Vt&&!!_.iridescenceMap,Wt=Vt&&!!_.iridescenceThicknessMap,Jt=Ye&&!!_.sheenColorMap,wt=Ye&&!!_.sheenRoughnessMap,Tt=!!_.specularMap,Ot=!!_.specularColorMap,it=!!_.specularIntensityMap,St=ne&&!!_.transmissionMap,yt=ne&&!!_.thicknessMap,Xt=!!_.gradientMap,zt=!!_.alphaMap,Ht=_.alphaTest>0,ge=!!_.alphaHash,Pe=!!_.extensions,Bt=Ui;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let xe=I?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Te={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:V,defines:_.defines,customVertexShaderID:P,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:Mt,batchingColor:Mt&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ct,matcap:It,envMap:K,envMapMode:K&&z.mapping,envMapPMREM:I,envMapMaxLod:I?xe.length-1:null,envMapSize:I?xe[0].width:null,aoMap:G,lightMap:w,bumpMap:k,normalMap:tt,displacementMap:ut,emissiveMap:mt,normalMapObjectSpace:tt&&_.normalMapType===Ff,normalMapTangentSpace:tt&&_.normalMapType===Za,packedNormalMap:tt&&_.normalMapType===Za&&J_(_.normalMap.format),metalnessMap:bt,roughnessMap:Lt,anisotropy:Dt,anisotropyMap:ve,clearcoat:j,clearcoatMap:Z,clearcoatNormalMap:U,clearcoatRoughnessMap:dt,diffuseRoughness:fe,diffuseRoughnessMap:Ft,dispersion:Nt,retroreflection:de,iridescence:Vt,iridescenceMap:Ct,iridescenceThicknessMap:Wt,sheen:Ye,sheenColorMap:Jt,sheenRoughnessMap:wt,specularMap:Tt,specularColorMap:Ot,specularIntensityMap:it,transmission:ne,transmissionMap:St,thicknessMap:yt,gradientMap:Xt,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:zt,alphaTest:Ht,alphaHash:ge,combine:_.combine,mapUv:ct&&u(_.map.channel),aoMapUv:G&&u(_.aoMap.channel),lightMapUv:w&&u(_.lightMap.channel),bumpMapUv:k&&u(_.bumpMap.channel),normalMapUv:tt&&u(_.normalMap.channel),displacementMapUv:ut&&u(_.displacementMap.channel),emissiveMapUv:mt&&u(_.emissiveMap.channel),metalnessMapUv:bt&&u(_.metalnessMap.channel),roughnessMapUv:Lt&&u(_.roughnessMap.channel),anisotropyMapUv:ve&&u(_.anisotropyMap.channel),clearcoatMapUv:Z&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:U&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ft&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Ct&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:wt&&u(_.sheenRoughnessMap.channel),specularMapUv:Tt&&u(_.specularMap.channel),specularColorMapUv:Ot&&u(_.specularColorMap.channel),specularIntensityMapUv:it&&u(_.specularIntensityMap.channel),transmissionMapUv:St&&u(_.transmissionMap.channel),thicknessMapUv:yt&&u(_.thicknessMap.channel),alphaMapUv:zt&&u(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||Dt),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(ct||zt),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&tt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:st,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:rt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:N.filter(qt=>qt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:ct&&_.map.isVideoTexture===!0&&Ge.getTransfer(_.map.colorSpace)===Ke,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(_.emissiveMap.colorSpace)===Ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===be,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function S(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)x.push(C),x.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(f(x,_),g(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function f(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function g(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let x=m[_.type],C;if(x){let A=Oi[x];C=ed.clone(A.uniforms)}else C=_.uniforms;return C}function M(_,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new Y_(i,x,_,r),c.push(C),h.set(x,C)),C}function v(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function $_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function q_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bd(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,p,S,f,g){let b=i[t];return b===void 0?(b={id:m.id,object:m,geometry:u,material:p,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:f,group:g},i[t]=b):(b.id=m.id,b.object=m,b.geometry=u,b.material=p,b.materialVariant=a(m),b.groupOrder=S,b.renderOrder=m.renderOrder,b.z=f,b.group=g),t++,b}function l(m,u,p,S,f,g,b){b.reversedDepth===!0&&(f=-f);let M=o(m,u,p,S,f,g);p.transmission>0?n.push(M):p.transparent===!0?r.push(M):e.push(M)}function c(m,u,p,S,f,g){let b=o(m,u,p,S,f,g);p.transmission>0?n.unshift(b):p.transparent===!0?r.unshift(b):e.unshift(b)}function h(m,u){e.length>1&&e.sort(m||q_),n.length>1&&n.sort(u||Md),r.length>1&&r.sort(u||Md)}function d(){for(let m=t,u=i.length;m<u;m++){let p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function j_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new bd,i.set(n,[a])):r>=s.length?(a=new bd,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new me};break;case"SpotLight":e={position:new nt,direction:new nt,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ev=0;function nv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iv(i){let t=new Q_,e=tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new nt);let r=new nt,s=new je,a=new je;function o(c){let h=0,d=0,m=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,p=0,S=0,f=0,g=0,b=0,M=0,v=0,E=0,y=0,_=0,x=0,C=0,A=0;c.sort(nv);for(let N=0,q=c.length;N<q;N++){let F=c[N],D=F.color,H=F.intensity,z=F.distance,L=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===xr?L=F.shadow.map.texture:L=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=D.r*H,d+=D.g*H,m+=D.b*H;else if(F.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(F.sh.coefficients[B],H);A++}else if(F.isSunLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let et=F.shadow,X=e.get(F);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=L;let rt=et.getViewportCount();for(let lt=0;lt<rt;lt++)n.sunShadowMatrix[S+lt]=et.getMatrix(lt),n.sunShadowCascade[S+lt]=et._cascadeData[lt];S+=rt,p++}n.sun[u]=B,u++}else if(F.isDirectionalLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let et=F.shadow,X=e.get(F);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=F.shadow.matrix,E++}n.directional[f]=B,f++}else if(F.isSpotLight){let B=t.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(D).multiplyScalar(H),B.distance=z,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,n.spot[b]=B;let et=F.shadow;if(F.map&&(n.spotLightMap[x]=F.map,x++,et.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[b]=et.matrix,F.castShadow){let X=e.get(F);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,n.spotShadow[b]=X,n.spotShadowMap[b]=L,_++}b++}else if(F.isRectAreaLight){let B=t.get(F);B.color.copy(D).multiplyScalar(H),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=B,M++}else if(F.isPointLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){let et=F.shadow,X=e.get(F);X.shadowIntensity=et.intensity,X.shadowBias=et.bias,X.shadowNormalBias=et.normalBias,X.shadowRadius=et.radius,X.shadowMapSize=et.mapSize,X.shadowCameraNear=et.camera.near,X.shadowCameraFar=et.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=F.shadow.matrix,y++}n.point[g]=B,g++}else if(F.isHemisphereLight){let B=t.get(F);B.skyColor.copy(F.color).multiplyScalar(H),B.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[v]=B,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=m;let R=n.hash;(R.sunLength!==u||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==M||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==x||R.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=f,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,R.sunLength=u,R.directionalLength=f,R.pointLength=g,R.spotLength=b,R.rectAreaLength=M,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=x,R.numLightProbes=A,n.version=ev++)}function l(c,h){let d=0,m=0,u=0,p=0,S=0,f=0,g=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let v=c[b];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function Sd(i){let t=new iv(i),e=[],n=[],r=[];function s(d){h.camera=d,e.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),r.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rv(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Sd(i),t.set(r,[o])):s>=a.length?(o=new Sd(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`,ov=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],lv=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Ed=new je,Ja=new nt,Wh=new nt;function cv(i,t,e){let n=new ur,r=new Pt,s=new Pt,a=new hn,o=new rl,l=new sl,c={},h=e.maxTextureSize,d={[vr]:Bn,[Bn]:vr,[be]:be},m=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:sv,fragmentShader:av}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Re(p,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let g=this.type;this.render=function(y,_,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===df&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Or),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let q=g!==this.type;q&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(D=>D.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,D=y.length;F<D;F++){let H=y[F],z=H.shadow;if(z===void 0){Ee("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let L=z.getFrameExtents();r.multiply(L),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/L.x),r.x=s.x*L.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/L.y),r.y=s.y*L.y,z.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||q===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Is){if(H.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new si(r.x,r.y,{format:xr,type:Ai,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new $i(r.x,r.y,_i),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=Zi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Rn,z.map.depthTexture.magFilter=Rn}else H.isPointLight?(z.map=new $a(r.x),z.map.depthTexture=new ya(r.x,Ti)):(z.map=new si(r.x,r.y),z.map.depthTexture=new $i(r.x,r.y,Ti)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=Zi,this.type===Fr?(z.map.depthTexture.compareFunction=B?Ph:Ih,z.map.depthTexture.minFilter=Xn,z.map.depthTexture.magFilter=Xn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Rn,z.map.depthTexture.magFilter=Rn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,x);let X=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:x.layers;for(let rt=0;rt<et;rt++){let lt=z.getCamera(rt);if(H.isPointLight){let V=z.camera,P=z.matrix,W=H.distance||V.far;W!==V.far&&(V.far=W,V.updateProjectionMatrix()),Ja.setFromMatrixPosition(H.matrixWorld),V.position.copy(Ja),Wh.copy(V.position),Wh.add(ov[rt]),V.up.copy(lv[rt]),V.lookAt(Wh),V.updateMatrixWorld(),P.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Ed.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ed,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(z.map),i.clear());let V=z.getViewport(rt);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),N.viewport(a)}n=z.getFrustum(rt),v(_,x,lt,H,X,this.type)}z.isPointLightShadow!==!0&&this.type===Is&&b(z,x),z.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,A,R)};function b(y,_){let x=t.update(S);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new si(r.x,r.y,{format:xr,type:Ai}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,x,m,S,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,x,u,S,null)}function M(y,_,x,C){let A=null,R=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)A=R;else if(A=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,q=_.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let D=F[q];D===void 0&&(D=A.clone(),F[q]=D,_.addEventListener("dispose",E)),A=D}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Is?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=x}return A}function v(y,_,x,C,A,R){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===Is)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let F=t.update(y),D=y.material;if(Array.isArray(D)){let H=F.groups;for(let z=0,L=H.length;z<L;z++){let B=H[z],et=D[B.materialIndex];if(et&&et.visible){let X=M(y,et,C,R);y.onBeforeShadow(i,y,_,x,F,X,B),i.renderBufferDirect(x,null,F,X,y,B),y.onAfterShadow(i,y,_,x,F,X,B)}}}else if(D.visible){let H=M(y,D,C,R);y.onBeforeShadow(i,y,_,x,F,H,null),i.renderBufferDirect(x,null,F,H,y,null),y.onAfterShadow(i,y,_,x,F,H,null)}}let q=y.children;for(let F=0,D=q.length;F<D;F++)v(q[F],_,x,C,A,R)}function E(y){y.target.removeEventListener("dispose",E);for(let x in c){let C=c[x],A=y.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function hv(i,t){function e(){let it=!1,St=new hn,yt=null,Xt=new hn(0,0,0,0);return{setMask:function(zt){yt!==zt&&!it&&(i.colorMask(zt,zt,zt,zt),yt=zt)},setLocked:function(zt){it=zt},setClear:function(zt,Ht,ge,Pe,Bt){Bt===!0&&(zt*=Pe,Ht*=Pe,ge*=Pe),St.set(zt,Ht,ge,Pe),Xt.equals(St)===!1&&(i.clearColor(zt,Ht,ge,Pe),Xt.copy(St))},reset:function(){it=!1,yt=null,Xt.set(-1,0,0,0)}}}function n(){let it=!1,St=!1,yt=null,Xt=null,zt=null;return{setReversed:function(Ht){if(St!==Ht){let ge=t.get("EXT_clip_control");Ht?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),St=Ht;let Pe=zt;zt=null,this.setClear(Pe)}},getReversed:function(){return St},setTest:function(Ht){Ht?st(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ht){yt!==Ht&&!it&&(i.depthMask(Ht),yt=Ht)},setFunc:function(Ht){if(St&&(Ht=Zf[Ht]),Xt!==Ht){switch(Ht){case Fo:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=Ht}},setLocked:function(Ht){it=Ht},setClear:function(Ht){zt!==Ht&&(zt=Ht,St&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){it=!1,yt=null,Xt=null,zt=null,St=!1}}}function r(){let it=!1,St=null,yt=null,Xt=null,zt=null,Ht=null,ge=null,Pe=null,Bt=null;return{setTest:function(xe){it||(xe?st(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(xe){St!==xe&&!it&&(i.stencilMask(xe),St=xe)},setFunc:function(xe,Te,qt){(yt!==xe||Xt!==Te||zt!==qt)&&(i.stencilFunc(xe,Te,qt),yt=xe,Xt=Te,zt=qt)},setOp:function(xe,Te,qt){(Ht!==xe||ge!==Te||Pe!==qt)&&(i.stencilOp(xe,Te,qt),Ht=xe,ge=Te,Pe=qt)},setLocked:function(xe){it=xe},setClear:function(xe){Bt!==xe&&(i.clearStencil(xe),Bt=xe)},reset:function(){it=!1,St=null,yt=null,Xt=null,zt=null,Ht=null,ge=null,Pe=null,Bt=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},d={},m={},u=new WeakMap,p=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new me(0,0,0),C=0,A=!1,R=null,N=null,q=null,F=null,D=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,L=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=L>=1):B.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=L>=2);let et=null,X={},rt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),V=new hn().fromArray(rt),P=new hn().fromArray(lt);function W(it,St,yt,Xt){let zt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(it,Ht),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<yt;ge++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(St+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ht}let Q={};Q[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(ps),k(!1),tt(uh),st(i.CULL_FACE),G(Or);function st(it){h[it]!==!0&&(i.enable(it),h[it]=!0)}function ot(it){h[it]!==!1&&(i.disable(it),h[it]=!1)}function Mt(it,St){return m[it]!==St?(i.bindFramebuffer(it,St),m[it]=St,it===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=St),it===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=St),!0):!1}function ct(it,St){let yt=p,Xt=!1;if(it){yt=u.get(St),yt===void 0&&(yt=[],u.set(St,yt));let zt=it.textures;if(yt.length!==zt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,ge=zt.length;Ht<ge;Ht++)yt[Ht]=i.COLOR_ATTACHMENT0+Ht;yt.length=zt.length,Xt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(yt)}function It(it){return S!==it?(i.useProgram(it),S=it,!0):!1}let K={[Br]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};K[_f]=i.MIN,K[vf]=i.MAX;let I={[xf]:i.ZERO,[yf]:i.ONE,[Mf]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Tf]:i.ONE_MINUS_DST_COLOR,[Ef]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function G(it,St,yt,Xt,zt,Ht,ge,Pe,Bt,xe){if(it===Or){f===!0&&(ot(i.BLEND),f=!1);return}if(f===!1&&(st(i.BLEND),f=!0),it!==pf){if(it!==g||xe!==A){if((b!==Br||E!==Br)&&(i.blendEquation(i.FUNC_ADD),b=Br,E=Br),xe)switch(it){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:we("WebGLState: Invalid blending: ",it);break}else switch(it){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",it);break}M=null,v=null,y=null,_=null,x.set(0,0,0),C=0,g=it,A=xe}return}zt=zt||St,Ht=Ht||yt,ge=ge||Xt,(St!==b||zt!==E)&&(i.blendEquationSeparate(K[St],K[zt]),b=St,E=zt),(yt!==M||Xt!==v||Ht!==y||ge!==_)&&(i.blendFuncSeparate(I[yt],I[Xt],I[Ht],I[ge]),M=yt,v=Xt,y=Ht,_=ge),(Pe.equals(x)===!1||Bt!==C)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Bt),x.copy(Pe),C=Bt),g=it,A=!1}function w(it,St){it.side===be?ot(i.CULL_FACE):st(i.CULL_FACE);let yt=it.side===Bn;St&&(yt=!yt),k(yt),it.blending===Ps&&it.transparent===!1?G(Or):G(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),a.setFunc(it.depthFunc),a.setTest(it.depthTest),a.setMask(it.depthWrite),s.setMask(it.colorWrite);let Xt=it.stencilWrite;o.setTest(Xt),Xt&&(o.setMask(it.stencilWriteMask),o.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),o.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),mt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(it){R!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),R=it)}function tt(it){it!==uf?(st(i.CULL_FACE),it!==N&&(it===uh?i.cullFace(i.BACK):it===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),N=it}function ut(it){it!==q&&(z&&i.lineWidth(it),q=it)}function mt(it,St,yt){it?(st(i.POLYGON_OFFSET_FILL),(F!==St||D!==yt)&&(F=St,D=yt,a.getReversed()&&(St=-St,yt=-yt),i.polygonOffset(St,yt))):ot(i.POLYGON_OFFSET_FILL)}function bt(it){it?st(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Lt(it){it===void 0&&(it=i.TEXTURE0+H-1),et!==it&&(i.activeTexture(it),et=it)}function Dt(it,St,yt){yt===void 0&&(et===null?yt=i.TEXTURE0+H-1:yt=et);let Xt=X[yt];Xt===void 0&&(Xt={type:void 0,texture:void 0},X[yt]=Xt),(Xt.type!==it||Xt.texture!==St)&&(et!==yt&&(i.activeTexture(yt),et=yt),i.bindTexture(it,St||Q[it]),Xt.type=it,Xt.texture=St)}function j(){let it=X[et];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(it){we("WebGLState:",it)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(it){we("WebGLState:",it)}}function de(){try{i.texSubImage2D(...arguments)}catch(it){we("WebGLState:",it)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(it){we("WebGLState:",it)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(it){we("WebGLState:",it)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(it){we("WebGLState:",it)}}function ve(){try{i.texStorage2D(...arguments)}catch(it){we("WebGLState:",it)}}function Z(){try{i.texStorage3D(...arguments)}catch(it){we("WebGLState:",it)}}function U(){try{i.texImage2D(...arguments)}catch(it){we("WebGLState:",it)}}function dt(){try{i.texImage3D(...arguments)}catch(it){we("WebGLState:",it)}}function Ft(it){return d[it]!==void 0?d[it]:i.getParameter(it)}function Ct(it,St){d[it]!==St&&(i.pixelStorei(it,St),d[it]=St)}function Wt(it){V.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),V.copy(it))}function Jt(it){P.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),P.copy(it))}function wt(it,St){let yt=c.get(St);yt===void 0&&(yt=new WeakMap,c.set(St,yt));let Xt=yt.get(it);Xt===void 0&&(Xt=i.getUniformBlockIndex(St,it.name),i.uniformBlockBinding(St,Xt,Xt),yt.set(it,Xt))}function Tt(it,St,yt){let zt=c.get(St).get(it);l[zt]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,yt),l[zt]=yt)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},et=null,X={},m={},l={},u=new WeakMap,p=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new me(0,0,0),C=0,A=!1,R=null,N=null,q=null,F=null,D=null,V.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:st,disable:ot,bindFramebuffer:Mt,drawBuffers:ct,useProgram:It,setBlending:G,setMaterial:w,setFlipSided:k,setCullFace:tt,setLineWidth:ut,setPolygonOffset:mt,setScissorTest:bt,activeTexture:Lt,bindTexture:Dt,unbindTexture:j,compressedTexImage2D:fe,compressedTexImage3D:Nt,texImage2D:U,texImage3D:dt,pixelStorei:Ct,getParameter:Ft,updateUBOMapping:wt,uniformBlockBinding:Tt,texStorage2D:ve,texStorage3D:Z,texSubImage2D:de,texSubImage3D:Vt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ne,scissor:Wt,viewport:Jt,reset:Ot}}function uv(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,d=new Set,m,u=new WeakMap,p=new Set,S=new FinalizationRegistry(Z=>p.delete(Z)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Z,U){return f?new OffscreenCanvas(Z,U):fa("canvas")}function b(Z,U,dt){let Ft=1,Ct=ve(Z);if((Ct.width>dt||Ct.height>dt)&&(Ft=dt/Math.max(Ct.width,Ct.height)),Ft<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Wt=Math.floor(Ft*Ct.width),Jt=Math.floor(Ft*Ct.height);m===void 0&&(m=g(Wt,Jt));let wt=U?g(Wt,Jt):m;return wt.width=Wt,wt.height=Jt,wt.getContext("2d").drawImage(Z,0,0,Wt,Jt),Ee("WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+Wt+"x"+Jt+")."),wt}else return"data"in Z&&Ee("WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),Z;return Z}function M(Z){return Z.generateMipmaps}function v(Z){i.generateMipmap(Z)}function E(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Z,U,dt,Ft,Ct,Wt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Jt;Ft&&(Jt=t.get("EXT_texture_norm16"),Jt||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let wt=U;if(U===i.RED&&(dt===i.FLOAT&&(wt=i.R32F),dt===i.HALF_FLOAT&&(wt=i.R16F),dt===i.UNSIGNED_BYTE&&(wt=i.R8),dt===i.UNSIGNED_SHORT&&Jt&&(wt=Jt.R16_EXT),dt===i.SHORT&&Jt&&(wt=Jt.R16_SNORM_EXT)),U===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(wt=i.R8UI),dt===i.UNSIGNED_SHORT&&(wt=i.R16UI),dt===i.UNSIGNED_INT&&(wt=i.R32UI),dt===i.BYTE&&(wt=i.R8I),dt===i.SHORT&&(wt=i.R16I),dt===i.INT&&(wt=i.R32I)),U===i.RG&&(dt===i.FLOAT&&(wt=i.RG32F),dt===i.HALF_FLOAT&&(wt=i.RG16F),dt===i.UNSIGNED_BYTE&&(wt=i.RG8),dt===i.UNSIGNED_SHORT&&Jt&&(wt=Jt.RG16_EXT),dt===i.SHORT&&Jt&&(wt=Jt.RG16_SNORM_EXT)),U===i.RG_INTEGER&&(dt===i.UNSIGNED_BYTE&&(wt=i.RG8UI),dt===i.UNSIGNED_SHORT&&(wt=i.RG16UI),dt===i.UNSIGNED_INT&&(wt=i.RG32UI),dt===i.BYTE&&(wt=i.RG8I),dt===i.SHORT&&(wt=i.RG16I),dt===i.INT&&(wt=i.RG32I)),U===i.RGB_INTEGER&&(dt===i.UNSIGNED_BYTE&&(wt=i.RGB8UI),dt===i.UNSIGNED_SHORT&&(wt=i.RGB16UI),dt===i.UNSIGNED_INT&&(wt=i.RGB32UI),dt===i.BYTE&&(wt=i.RGB8I),dt===i.SHORT&&(wt=i.RGB16I),dt===i.INT&&(wt=i.RGB32I)),U===i.RGBA_INTEGER&&(dt===i.UNSIGNED_BYTE&&(wt=i.RGBA8UI),dt===i.UNSIGNED_SHORT&&(wt=i.RGBA16UI),dt===i.UNSIGNED_INT&&(wt=i.RGBA32UI),dt===i.BYTE&&(wt=i.RGBA8I),dt===i.SHORT&&(wt=i.RGBA16I),dt===i.INT&&(wt=i.RGBA32I)),U===i.RGB&&(dt===i.UNSIGNED_SHORT&&Jt&&(wt=Jt.RGB16_EXT),dt===i.SHORT&&Jt&&(wt=Jt.RGB16_SNORM_EXT),dt===i.UNSIGNED_INT_5_9_9_9_REV&&(wt=i.RGB9_E5),dt===i.UNSIGNED_INT_10F_11F_11F_REV&&(wt=i.R11F_G11F_B10F)),U===i.RGBA){let Tt=Wt?ua:Ge.getTransfer(Ct);dt===i.FLOAT&&(wt=i.RGBA32F),dt===i.HALF_FLOAT&&(wt=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(wt=Tt===Ke?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT&&Jt&&(wt=Jt.RGBA16_EXT),dt===i.SHORT&&Jt&&(wt=Jt.RGBA16_SNORM_EXT),dt===i.UNSIGNED_SHORT_4_4_4_4&&(wt=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(wt=i.RGB5_A1)}return(wt===i.R16F||wt===i.R32F||wt===i.RG16F||wt===i.RG32F||wt===i.RGBA16F||wt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function _(Z,U){let dt;return Z?U===null||U===Ti||U===kr?dt=i.DEPTH24_STENCIL8:U===_i?dt=i.DEPTH32F_STENCIL8:U===Ds&&(dt=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===Ti||U===kr?dt=i.DEPTH_COMPONENT24:U===_i?dt=i.DEPTH_COMPONENT32F:U===Ds&&(dt=i.DEPTH_COMPONENT16),dt}function x(Z,U){return M(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Rn&&Z.minFilter!==Xn?Math.log2(Math.max(U.width,U.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?U.mipmaps.length:1}function C(Z){let U=new WeakRef(Z);n.get(Z).__ref=U,p.add(U),S.register(Z,U,U)}function A(Z){let U=n.get(Z).__ref;U!==void 0&&(p.delete(U),S.unregister(U))}function R(Z){q(Z.target)}function N(Z){F(Z.target)}function q(Z){Z.removeEventListener("dispose",R),A(Z),H(Z),Z.isVideoTexture&&h.delete(Z),Z.isHTMLTexture&&d.delete(Z)}function F(Z){Z.removeEventListener("dispose",N),A(Z),L(Z)}function D(){for(let Z of p){let U=Z.deref();U!==void 0&&(U.isRenderTarget===!0?F(U):q(U))}p.clear(),d.clear()}function H(Z){let U=n.get(Z);if(U.__webglInit===void 0)return;let dt=Z.source,Ft=u.get(dt);if(Ft){let Ct=Ft[U.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&z(Z),Object.keys(Ft).length===0&&u.delete(dt)}n.remove(Z)}function z(Z){let U=n.get(Z);i.deleteTexture(U.__webglTexture);let dt=Z.source,Ft=u.get(dt);delete Ft[U.__cacheKey],a.memory.textures--}function L(Z){let U=n.get(Z);U.__depthDisposeCallback&&U.__depthDisposeCallback();let dt=Z.depthTexture;if(dt&&dt.renderTarget===Z&&q(dt),Z.isWebGLCubeRenderTarget)for(let Ct=0;Ct<6;Ct++){if(Array.isArray(U.__webglFramebuffer[Ct]))for(let Wt=0;Wt<U.__webglFramebuffer[Ct].length;Wt++)i.deleteFramebuffer(U.__webglFramebuffer[Ct][Wt]);else i.deleteFramebuffer(U.__webglFramebuffer[Ct]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[Ct])}else{if(Array.isArray(U.__webglFramebuffer))for(let Ct=0;Ct<U.__webglFramebuffer.length;Ct++)i.deleteFramebuffer(U.__webglFramebuffer[Ct]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let Ct=0;Ct<U.__webglColorRenderbuffer.length;Ct++)U.__webglColorRenderbuffer[Ct]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[Ct]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let Ft=Z.textures;for(let Ct=0,Wt=Ft.length;Ct<Wt;Ct++){let Jt=n.get(Ft[Ct]);Jt.__webglTexture&&(i.deleteTexture(Jt.__webglTexture),a.memory.textures--),n.remove(Ft[Ct])}n.remove(Z)}let B=0;function et(){B=0}function X(){return B}function rt(Z){B=Z}function lt(){let Z=B;return Z>=r.maxTextures&&Ee("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,Z}function V(Z){let U=[];return U.push(Z.wrapS),U.push(Z.wrapT),U.push(Z.wrapR||0),U.push(Z.magFilter),U.push(Z.minFilter),U.push(Z.anisotropy),U.push(Z.internalFormat),U.push(Z.format),U.push(Z.type),U.push(Z.generateMipmaps),U.push(Z.mipmapsAutoUpdate),U.push(Z.premultiplyAlpha),U.push(Z.flipY),U.push(Z.unpackAlignment),U.push(Z.colorSpace),U.join()}function P(Z,U){let dt=n.get(Z);if(Z.isVideoTexture&&Ye(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&dt.__version!==Z.version){let Ft=Z.image;if(Ft===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Ft.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{w(dt,Z,U);return}}else Z.isExternalTexture&&(dt.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+U)}function W(Z,U){let dt=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&dt.__version!==Z.version){w(dt,Z,U);return}else Z.isExternalTexture&&(dt.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+U)}function Q(Z,U){let dt=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&dt.__version!==Z.version){w(dt,Z,U);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+U)}function st(Z,U){let dt=n.get(Z);if(Z.version>0&&dt.__version!==Z.version){k(dt,Z,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+U)}let ot={[ms]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},Mt={[Rn]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[ka]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},ct={[Bf]:i.NEVER,[Lh]:i.ALWAYS,[zf]:i.LESS,[Ih]:i.LEQUAL,[kf]:i.EQUAL,[Ph]:i.GEQUAL,[Gf]:i.GREATER,[Vf]:i.NOTEQUAL};function It(Z,U){if(U.type===_i&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===Xn||U.magFilter===yl||U.magFilter===ka||U.magFilter===Qi||U.minFilter===Xn||U.minFilter===yl||U.minFilter===ka||U.minFilter===Qi)&&Ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,ot[U.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,ot[U.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,ot[U.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,Mt[U.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,Mt[U.minFilter]),U.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,ct[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Rn||U.minFilter!==ka&&U.minFilter!==Qi||U.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function K(Z,U){let dt=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,U.addEventListener("dispose",R),C(U));let Ft=U.source,Ct=u.get(Ft);Ct===void 0&&(Ct={},u.set(Ft,Ct));let Wt=V(U);if(Wt!==Z.__cacheKey){Ct[Wt]===void 0&&(Ct[Wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,dt=!0),Ct[Wt].usedTimes++;let Jt=Ct[Z.__cacheKey];Jt!==void 0&&(Ct[Z.__cacheKey].usedTimes--,Jt.usedTimes===0&&z(U)),Z.__cacheKey=Wt,Z.__webglTexture=Ct[Wt].texture}return dt}function I(Z,U,dt){return Math.floor(Math.floor(Z/dt)/U)}function G(Z,U,dt,Ft){let Wt=Z.updateRanges;if(Wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,dt,Ft,U.data);else{Wt.sort((it,St)=>it.start-St.start);let Jt=0;for(let it=1;it<Wt.length;it++){let St=Wt[Jt],yt=Wt[it],Xt=St.start+St.count,zt=I(yt.start,U.width,4),Ht=I(St.start,U.width,4);yt.start<=Xt+1&&zt===Ht&&I(yt.start+yt.count-1,U.width,4)===zt?St.count=Math.max(St.count,yt.start+yt.count-St.start):(++Jt,Wt[Jt]=yt)}Wt.length=Jt+1;let wt=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let it=0,St=Wt.length;it<St;it++){let yt=Wt[it],Xt=Math.floor(yt.start/4),zt=Math.ceil(yt.count/4),Ht=Xt%U.width,ge=Math.floor(Xt/U.width),Pe=zt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ge),e.texSubImage2D(i.TEXTURE_2D,0,Ht,ge,Pe,Bt,dt,Ft,U.data)}Z.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,wt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function w(Z,U,dt){let Ft=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(Ft=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(Ft=i.TEXTURE_3D);let Ct=K(Z,U),Wt=U.source;e.bindTexture(Ft,Z.__webglTexture,i.TEXTURE0+dt);let Jt=n.get(Wt);if(Wt.version!==Jt.__version||Ct===!0){if(e.activeTexture(i.TEXTURE0+dt),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let Bt=Ge.getPrimaries(Ge.workingColorSpace),xe=U.colorSpace===er?null:Ge.getPrimaries(U.colorSpace),Te=U.colorSpace===er||Bt===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment);let Tt=b(U.image,!1,r.maxTextureSize);Tt=ne(U,Tt);let Ot=s.convert(U.format,U.colorSpace),it=s.convert(U.type),St=y(U.internalFormat,Ot,it,U.normalized,U.colorSpace,U.isVideoTexture);It(Ft,U);let yt,Xt=U.mipmaps,zt=U.isVideoTexture!==!0,Ht=Jt.__version===void 0||Ct===!0,ge=Wt.dataReady,Pe=x(U,Tt);if(U.isDepthTexture)St=_(U.format===tr,U.type),Ht&&(zt?e.texStorage2D(i.TEXTURE_2D,1,St,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,St,Tt.width,Tt.height,0,Ot,it,null));else if(U.isDataTexture)if(Xt.length>0){zt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Pe,St,Xt[0].width,Xt[0].height);for(let Bt=0,xe=Xt.length;Bt<xe;Bt++)yt=Xt[Bt],zt?ge&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,Ot,it,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,St,yt.width,yt.height,0,Ot,it,yt.data);U.generateMipmaps=!1}else zt?(Ht&&e.texStorage2D(i.TEXTURE_2D,Pe,St,Tt.width,Tt.height),ge&&G(U,Tt,Ot,it)):e.texImage2D(i.TEXTURE_2D,0,St,Tt.width,Tt.height,0,Ot,it,Tt.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){zt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,St,Xt[0].width,Xt[0].height,Tt.depth);for(let Bt=0,xe=Xt.length;Bt<xe;Bt++)if(yt=Xt[Bt],U.format!==Ri)if(Ot!==null)if(zt){if(ge)if(U.layerUpdates.size>0){let Te=Vh(yt.width,yt.height,U.format,U.type);for(let qt of U.layerUpdates){let We=yt.data.subarray(qt*Te/yt.data.BYTES_PER_ELEMENT,(qt+1)*Te/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,qt,yt.width,yt.height,1,Ot,We)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,Tt.depth,Ot,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,St,yt.width,yt.height,Tt.depth,0,yt.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?ge&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,yt.width,yt.height,Tt.depth,Ot,it,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,St,yt.width,yt.height,Tt.depth,0,Ot,it,yt.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{zt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Pe,St,Xt[0].width,Xt[0].height);for(let Bt=0,xe=Xt.length;Bt<xe;Bt++)yt=Xt[Bt],U.format!==Ri?Ot!==null?zt?ge&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,Ot,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,St,yt.width,yt.height,0,yt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?ge&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,yt.width,yt.height,Ot,it,yt.data):e.texImage2D(i.TEXTURE_2D,Bt,St,yt.width,yt.height,0,Ot,it,yt.data)}else if(U.isDataArrayTexture)if(zt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,St,Tt.width,Tt.height,Tt.depth),ge)if(U.layerUpdates.size>0){let Bt=Vh(Tt.width,Tt.height,U.format,U.type);for(let xe of U.layerUpdates){let Te=Tt.data.subarray(xe*Bt/Tt.data.BYTES_PER_ELEMENT,(xe+1)*Bt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,Tt.width,Tt.height,1,Ot,it,Te)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,it,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,Tt.width,Tt.height,Tt.depth,0,Ot,it,Tt.data);else if(U.isData3DTexture)zt?(Ht&&e.texStorage3D(i.TEXTURE_3D,Pe,St,Tt.width,Tt.height,Tt.depth),ge&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Ot,it,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,St,Tt.width,Tt.height,Tt.depth,0,Ot,it,Tt.data);else if(U.isFramebufferTexture){if(Ht)if(zt)e.texStorage2D(i.TEXTURE_2D,Pe,St,Tt.width,Tt.height);else{let Bt=Tt.width,xe=Tt.height;for(let Te=0;Te<Pe;Te++)e.texImage2D(i.TEXTURE_2D,Te,St,Bt,xe,0,Ot,it,null),Bt>>=1,xe>>=1}}else if(U.isHTMLTexture){if("texElementImage2D"in i){let Bt=i.canvas;if(Bt.hasAttribute("layoutsubtree")||Bt.setAttribute("layoutsubtree","true"),Tt.parentNode!==Bt){Bt.appendChild(Tt),d.add(U),Bt.onpaint=xe=>{let Te=xe.changedElements;for(let qt of d)Te.includes(qt.image)&&(qt.needsUpdate=!0)},Bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Tt);else{let Te=i.RGBA,qt=i.RGBA,We=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,qt,We,Tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(zt&&Ht){let Bt=ve(Xt[0]);e.texStorage2D(i.TEXTURE_2D,Pe,St,Bt.width,Bt.height)}for(let Bt=0,xe=Xt.length;Bt<xe;Bt++)yt=Xt[Bt],zt?ge&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Ot,it,yt):e.texImage2D(i.TEXTURE_2D,Bt,St,Ot,it,yt);U.generateMipmaps=!1}else if(zt){if(Ht){let Bt=ve(Tt);e.texStorage2D(i.TEXTURE_2D,Pe,St,Bt.width,Bt.height)}ge&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,it,Tt)}else e.texImage2D(i.TEXTURE_2D,0,St,Ot,it,Tt);M(U)&&U.mipmapsAutoUpdate===!0&&v(Ft),Jt.__version=Wt.version,U.onUpdate&&U.onUpdate(U)}Z.__version=U.version}function k(Z,U,dt){if(U.image.length!==6)return;let Ft=K(Z,U),Ct=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+dt);let Wt=n.get(Ct);if(Ct.version!==Wt.__version||Ft===!0){e.activeTexture(i.TEXTURE0+dt);let Jt=Ge.getPrimaries(Ge.workingColorSpace),wt=U.colorSpace===er?null:Ge.getPrimaries(U.colorSpace),Tt=U.colorSpace===er||Jt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Ot=U.isCompressedTexture||U.image[0].isCompressedTexture,it=U.image[0]&&U.image[0].isDataTexture,St=[];for(let qt=0;qt<6;qt++)!Ot&&!it?St[qt]=b(U.image[qt],!0,r.maxCubemapSize):St[qt]=it?U.image[qt].image:U.image[qt],St[qt]=ne(U,St[qt]);let yt=St[0],Xt=s.convert(U.format,U.colorSpace),zt=s.convert(U.type),Ht=y(U.internalFormat,Xt,zt,U.normalized,U.colorSpace),ge=U.isVideoTexture!==!0,Pe=Wt.__version===void 0||Ft===!0,Bt=Ct.dataReady,xe=x(U,yt);It(i.TEXTURE_CUBE_MAP,U);let Te;if(U.isDepthTexture){if(Ht=_(U.format===tr,U.type),Pe)if(ge)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,yt.width,yt.height);else for(let qt=0;qt<6;qt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,yt.width,yt.height,0,Xt,zt,null)}else if(Ot){ge&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ht,yt.width,yt.height);for(let qt=0;qt<6;qt++){Te=St[qt].mipmaps;for(let We=0;We<Te.length;We++){let an=Te[We];U.format!==Ri?Xt!==null?ge?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We,0,0,an.width,an.height,Xt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We,Ht,an.width,an.height,0,an.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We,0,0,an.width,an.height,Xt,zt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We,Ht,an.width,an.height,0,Xt,zt,an.data)}}}else{if(Te=U.mipmaps,ge&&Pe){Te.length>0&&xe++;let qt=ve(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Ht,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(it){ge?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,St[qt].width,St[qt].height,Xt,zt,St[qt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,St[qt].width,St[qt].height,0,Xt,zt,St[qt].data);for(let We=0;We<Te.length;We++){let vi=Te[We].image[qt].image;ge?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We+1,0,0,vi.width,vi.height,Xt,zt,vi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We+1,Ht,vi.width,vi.height,0,Xt,zt,vi.data)}}else{ge?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,Xt,zt,St[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,Xt,zt,St[qt]);for(let We=0;We<Te.length;We++){let an=Te[We];ge?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We+1,0,0,Xt,zt,an.image[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,We+1,Ht,Xt,zt,an.image[qt])}}}M(U)&&U.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Wt.__version=Ct.version,U.onUpdate&&U.onUpdate(U)}Z.__version=U.version}function tt(Z,U,dt,Ft,Ct,Wt){let Jt=s.convert(dt.format,dt.colorSpace),wt=s.convert(dt.type),Tt=y(dt.internalFormat,Jt,wt,dt.normalized,dt.colorSpace),Ot=n.get(U),it=n.get(dt);if(it.__renderTarget=U,!Ot.__hasExternalTextures){let St=Math.max(1,U.width>>Wt),yt=Math.max(1,U.height>>Wt);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,Wt,Tt,St,yt,U.depth,0,Jt,wt,null):e.texImage2D(Ct,Wt,Tt,St,yt,0,Jt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),Vt(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,Ct,it.__webglTexture,0,de(U)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ft,Ct,it.__webglTexture,Wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(Z,U,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),U.depthBuffer){let Ft=U.depthTexture,Ct=Ft&&Ft.isDepthTexture?Ft.type:null,Wt=_(U.stencilBuffer,Ct),Jt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Vt(U)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(U),Wt,U.width,U.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(U),Wt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Jt,i.RENDERBUFFER,Z)}else{let Ft=U.textures;for(let Ct=0;Ct<Ft.length;Ct++){let Wt=Ft[Ct],Jt=s.convert(Wt.format,Wt.colorSpace),wt=s.convert(Wt.type),Tt=y(Wt.internalFormat,Jt,wt,Wt.normalized,Wt.colorSpace);Vt(U)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(U),Tt,U.width,U.height):dt?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(U),Tt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(Z,U,dt){let Ft=U.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ct=n.get(U.depthTexture);Ct.__renderTarget=U;let Wt=Ft?U.depthTexture.image[0]:U.depthTexture.image;(!Ct.__webglTexture||Wt.width!==U.width||Wt.height!==U.height)&&(Wt.width=U.width,Wt.height=U.height,U.depthTexture.needsUpdate=!0),Ft?st(U.depthTexture,0):P(U.depthTexture,0);let Jt=Ct.__webglTexture,wt=de(U),Tt=Ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+dt:i.TEXTURE_2D,Ot=U.depthTexture.format===tr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(U.depthTexture.format===Zi)Vt(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,Tt,Jt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,Tt,Jt,0);else if(U.depthTexture.format===tr)Vt(U)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,Tt,Jt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,Tt,Jt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(Z){let U=n.get(Z),dt=Z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==Z.depthTexture){let Ft=Z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),Ft){let Ct=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,Ft.removeEventListener("dispose",Ct)};Ft.addEventListener("dispose",Ct),U.__depthDisposeCallback=Ct}U.__boundDepthTexture=Ft}if(Z.depthTexture&&!U.__autoAllocateDepthBuffer)if(dt)for(let Ft=0;Ft<6;Ft++)mt(U.__webglFramebuffer[Ft],Z,Ft);else Z.texture.mipmaps.length>0?mt(U.__webglFramebuffer[0],Z,0):mt(U.__webglFramebuffer,Z,0);else if(dt){U.__webglDepthbuffer=[];for(let Ft=0;Ft<6;Ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[Ft]),U.__webglDepthbuffer[Ft]===void 0)U.__webglDepthbuffer[Ft]=i.createRenderbuffer(),ut(U.__webglDepthbuffer[Ft],Z,!1);else{let Ct=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=U.__webglDepthbuffer[Ft];i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Wt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),ut(U.__webglDepthbuffer,Z,!1);else{let Ct=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,Wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(Z,U,dt){let Ft=n.get(Z);U!==void 0&&tt(Ft.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&bt(Z)}function Dt(Z){let U=Z.texture,dt=n.get(Z),Ft=n.get(U);Z.addEventListener("dispose",N),C(Z);let Ct=Z.textures,Wt=Z.isWebGLCubeRenderTarget===!0,Jt=Ct.length>1;if(Jt||(Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture()),Ft.__version=U.version,a.memory.textures++),Wt){dt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(U.mipmaps.length>0){dt.__webglFramebuffer[wt]=[];for(let Tt=0;Tt<U.mipmaps.length;Tt++)dt.__webglFramebuffer[wt][Tt]=i.createFramebuffer()}else dt.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(U.mipmaps.length>0){dt.__webglFramebuffer=[];for(let wt=0;wt<U.mipmaps.length;wt++)dt.__webglFramebuffer[wt]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(Jt)for(let wt=0,Tt=Ct.length;wt<Tt;wt++){let Ot=n.get(Ct[wt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(Z.samples>0&&Vt(Z)===!1){dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let wt=0;wt<Ct.length;wt++){let Tt=Ct[wt];dt.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[wt]);let Ot=s.convert(Tt.format,Tt.colorSpace),it=s.convert(Tt.type),St=y(Tt.internalFormat,Ot,it,Tt.normalized,Tt.colorSpace,Z.isXRRenderTarget===!0),yt=de(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,St,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(dt.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Wt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ft.__webglTexture),It(i.TEXTURE_CUBE_MAP,U);for(let wt=0;wt<6;wt++)if(U.mipmaps.length>0)for(let Tt=0;Tt<U.mipmaps.length;Tt++)tt(dt.__webglFramebuffer[wt][Tt],Z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Tt);else tt(dt.__webglFramebuffer[wt],Z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);M(U)?v(i.TEXTURE_CUBE_MAP):U.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}else if(Jt){for(let wt=0,Tt=Ct.length;wt<Tt;wt++){let Ot=Ct[wt],it=n.get(Ot),St=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(St=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,it.__webglTexture),It(St,Ot),tt(dt.__webglFramebuffer,Z,Ot,i.COLOR_ATTACHMENT0+wt,St,0),M(Ot)&&v(St)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(wt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,Ft.__webglTexture),It(wt,U),U.mipmaps.length>0)for(let Tt=0;Tt<U.mipmaps.length;Tt++)tt(dt.__webglFramebuffer[Tt],Z,U,i.COLOR_ATTACHMENT0,wt,Tt);else tt(dt.__webglFramebuffer,Z,U,i.COLOR_ATTACHMENT0,wt,0);M(U)?v(wt):U.mipmaps.length>0&&i.texParameteri(wt,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&bt(Z)}function j(Z){let U=Z.textures;for(let dt=0,Ft=U.length;dt<Ft;dt++){let Ct=U[dt];if(M(Ct)&&Ct.mipmapsAutoUpdate===!0){let Wt=E(Z),Jt=n.get(Ct).__webglTexture;e.bindTexture(Wt,Jt),v(Wt),e.unbindTexture()}}}let fe=[];function Nt(Z){if(Z.samples>0){if(Vt(Z)===!1){let U=Z.textures,dt=Z.width,Ft=Z.height,Ct=i.COLOR_BUFFER_BIT,Wt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(Z),wt=U.length>1;if(wt)for(let Ot=0;Ot<U.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Ot=0;Ot<U.length;Ot++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Ot]);let it=n.get(U[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,dt,Ft,0,0,dt,Ft,Ct,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ot),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&fe.push(Wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Ot=0;Ot<U.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Ot]);let it=n.get(U[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let U=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function de(Z){return Math.min(r.maxSamples,Z.samples)}function Vt(Z){let U=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Ye(Z){let U=a.render.frame;h.get(Z)!==U&&(h.set(Z,U),Z.update())}function ne(Z,U){let dt=Z.colorSpace,Ft=Z.format,Ct=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||dt!==ha&&dt!==er&&(Ge.getTransfer(dt)===Ke?(Ft!==Ri||Ct!==$n)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",dt)),U}function ve(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=et,this.getTextureUnits=X,this.setTextureUnits=rt,this.setTexture2D=P,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=st,this.rebindTextures=Lt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Vt,this.dispose=D}function fv(i,t){function e(n,r=er){let s,a=Ge.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Ri)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Ga||n===Va||n===Ha||n===Wa)if(a===Ke)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Il||n===Pl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Xa||n===Ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ll||n===Dl)return a===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return s.COMPRESSED_R11_EAC;if(n===Fl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return s.COMPRESSED_RG11_EAC;if(n===Ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===ql)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===jl)return a===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Ya||n===ic)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ni({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Ei{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,m=null,u=null,p=null,S=typeof XRWebGLBinding<"u",f=new qh,g={},b=e.getContextAttributes(),M=null,v=null,E=[],y=[],_=new Pt,x=null,C=null,A=new On;A.viewport=new hn;let R=new On;R.viewport=new hn;let N=[A,R],q=new gl,F=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let P=E[V];return P===void 0&&(P=new Ms,E[V]=P),P.getTargetRaySpace()},this.getControllerGrip=function(V){let P=E[V];return P===void 0&&(P=new Ms,E[V]=P),P.getGripSpace()},this.getHand=function(V){let P=E[V];return P===void 0&&(P=new Ms,E[V]=P),P.getHandSpace()};function H(V){let P=y.indexOf(V.inputSource);if(P===-1)return;let W=E[P];W!==void 0&&(W.update(V.inputSource,V.frame,c||a),W.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",L);for(let V=0;V<E.length;V++){let P=y[V];P!==null&&(y[V]=null,E[V].disconnect(P))}F=null,D=null,f.reset();for(let V in g)delete g[V];if(t.setRenderTarget(M),u=null,m=null,d=null,r=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",z),r.addEventListener("inputsourceschange",L),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,Q=null,st=null;b.depth&&(st=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=b.stencil?tr:Zi,Q=b.stencil?kr:Ti);let ot={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};d=this.getBinding(),m=d.createProjectionLayer(ot),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new si(m.textureWidth,m.textureHeight,{format:Ri,type:$n,depthTexture:new $i(m.textureWidth,m.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let W={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,W),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new si(u.framebufferWidth,u.framebufferHeight,{format:Ri,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(V){for(let P=0;P<V.removed.length;P++){let W=V.removed[P],Q=y.indexOf(W);Q>=0&&(y[Q]=null,E[Q].disconnect(W))}for(let P=0;P<V.added.length;P++){let W=V.added[P],Q=y.indexOf(W);if(Q===-1){for(let ot=0;ot<E.length;ot++)if(ot>=y.length){y.push(W),Q=ot;break}else if(y[ot]===null){y[ot]=W,Q=ot;break}if(Q===-1)break}let st=E[Q];st&&st.connect(W)}}function B(V,P){P===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(P.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let P=V.near,W=V.far;f.texture!==null&&(f.depthNear>0&&(P=f.depthNear),f.depthFar>0&&(W=f.depthFar)),q.near=R.near=A.near=P,q.far=R.far=A.far=W,(F!==q.near||D!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),F=q.near,D=q.far),q.layers.mask=V.layers.mask|6,A.layers.mask=q.layers.mask&-5,R.layers.mask=q.layers.mask&-3;let Q=V.parent,st=q.cameras;B(q,Q);for(let ot=0;ot<st.length;ot++)B(st[ot],Q);q.projectionMatrix.copy(A.projectionMatrix),q.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),et(V,q,Q)};function et(V,P,W){W===null?V.matrix.copy(P.matrixWorld):(V.matrix.copy(W.matrixWorld),V.matrix.invert(),V.matrix.multiply(P.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=vs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(V){l=V,m!==null&&(m.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(q)},this.getCameraTexture=function(V){return g[V]};let X=null;function rt(V,P){if(h=P.getViewerPose(c||a),p=P,h!==null){let W=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Q=!1;W.length!==q.cameras.length&&(q.cameras.length=0,Q=!0);for(let ct=0;ct<W.length;ct++){let It=W[ct],K=null;if(u!==null)K=u.getViewport(It);else{let G=d.getViewSubImage(m,It);K=G.viewport,ct===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let I=N[ct];I===void 0&&(I=new On,I.layers.enable(ct),I.viewport=new hn,N[ct]=I),I.matrix.fromArray(It.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(It.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(K.x,K.y,K.width,K.height),ct===0&&(q.matrix.copy(I.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Q===!0&&q.cameras.push(I)}let st=r.enabledFeatures;if(st&&st.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let ct=d.getDepthInformation(W[0]);ct&&ct.isValid&&ct.texture&&f.init(ct,r.renderState)}if(st&&st.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let ct=0;ct<W.length;ct++){let It=W[ct].camera;if(It){let K=g[It];K||(K=new Ma,g[It]=K);let I=d.getCameraImage(It);K.sourceTexture=I}}}}for(let W=0;W<E.length;W++){let Q=y[W],st=E[W];Q!==null&&st!==void 0&&st.update(Q,P,c||a)}X&&X(V,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),p=null}let lt=new wd;lt.setAnimationLoop(rt),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}},mv=new je,Ud=new Ce;Ud.set(-1,0,0,0,1,0,0,0,1);function gv(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,zh(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,b,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),d(f,g)):g.isMeshPhongMaterial?(s(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),m(f,g),g.isMeshPhysicalMaterial&&u(f,g,v)):g.isMeshMatcapMaterial?(s(f,g),p(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),S(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,b,M):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Bn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Bn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let b=t.get(g),M=b.envMap,v=b.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ud),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,b,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*b,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function u(f,g,b){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function S(f,g){let b=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _v(i,t,e,n){let r={},s={};function a(b,M){let v=M.program;n.uniformBlockBinding(b,v,r[b.id])}function o(b,M){let v=r[b.id];v===void 0&&(p(b),v=l(b),r[b.id]=v,b.addEventListener("dispose",f));let E=M.program;n.updateUBOMapping(b,E);let y=t.render.frame;s[b.id]!==y&&(c(b),s[b.id]=y)}function l(b){let M=i.createBuffer(),v=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=r[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=v.length;y<_;y++){let x=v[y];if(Array.isArray(x))for(let C=0,A=x.length;C<A;C++)h(x[C],y,C,E);else h(x,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,v,E){if(m(b,M,v,E)===!0){let y=b.__offset,_=b.value;if(Array.isArray(_)){let x=0;for(let C=0;C<_.length;C++){let A=_[C],R=S(A,!0);d(A,b.__data,x),x+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function d(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function m(b,M,v,E){let y=b.value,_=M+"_"+v;if(Array.isArray(y)){E[_]===void 0&&(E[_]=[]);let x=E[_],C=!1;for(let A=0;A<y.length;A++)u(y[A],x,A)===!0&&(C=!0);return C}return u(y,E,_)}function u(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let E=M[v];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let M=b.uniforms,v=0,E=16;for(let _=0,x=M.length;_<x;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,R=C.length;A<R;A++){let N=C[A],q=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(M[_])||Array.isArray(N.value),D=v;for(let z=0,L=q.length;z<L;z++){let B=q[z],et=S(B,F),X=v%E,rt=X%et.boundary,lt=X+rt;v+=rt,lt!==0&&E-lt<et.storage&&(v+=E-lt),z===0&&(D=v),v+=et.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((v-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}let y=v%E;return y>0&&(v+=E-y),b.__size=v,b.__cache={},this}function S(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let M=b.target;M.removeEventListener("dispose",f),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function xv(){return Fi===null&&(Fi=new _a(vv,16,16,xr,Ai),Fi.name="DFG_LUT",Fi.minFilter=Xn,Fi.magFilter=Xn,Fi.wrapS=pi,Fi.wrapT=pi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var ac=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:u=$n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let S=u,f=new Set([Al,Tl,wl]),g=new Set([$n,Ti,Ds,kr,bl,Sl]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,y=null,_=[],x=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,N=null,q=null,F=null,D=null;this._outputColorSpace=Fn;let H=0,z=0,L=null,B=-1,et=null,X=new hn,rt=new hn,lt=null,V=new me(0),P=0,W=e.width,Q=e.height,st=1,ot=null,Mt=null,ct=new hn(0,0,W,Q),It=new hn(0,0,W,Q),K=!1,I=new ur,G=new Ko,w=!1,k=!1,tt=new je,ut=new nt,mt=new hn,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Dt(){return L===null?st:1}let j=n;function fe(O,at){return e.getContext(O,at)}let Nt,de,Vt,Ye,ne,ve,Z,U,dt,Ft,Ct,Wt,Jt,wt,Tt,Ot,it,St,yt,Xt,zt,Ht,ge;try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Te,!1),e.addEventListener("webglcontextcreationerror",qt,!1),j===null){let at="webgl2";if(j=fe(at,O),j===null)throw fe(at)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(O){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),we("WebGLRenderer: "+O.message),O}function Pe(){Nt=new I1(j),Nt.init(),zt=new fv(j,Nt),de=new x1(j,Nt,t,zt),Vt=new hv(j,Nt),de.reversedDepthBuffer&&m&&Vt.buffers.depth.setReversed(!0),q=j.createFramebuffer(),F=j.createFramebuffer(),D=j.createFramebuffer(),Ye=new D1(j),ne=new $_,ve=new uv(j,Nt,Vt,ne,de,zt,Ye),Z=new C1(A),U=new Um(j),Ht=new _1(j,U),dt=new P1(j,U,Ye,Ht),Ft=new U1(j,dt,U,Ht,Ye),St=new N1(j,de,ve),Tt=new y1(ne),Ct=new K_(A,Z,Nt,de,Ht,Tt),Wt=new gv(A,ne),Jt=new j_,wt=new rv(Nt),it=new g1(A,Z,Vt,Ft,p,l),Ot=new cv(A,Ft,de),ge=new _v(j,Ye,de,Vt),yt=new v1(j,Nt,Ye),Xt=new L1(j,Nt,Ye),Ye.programs=Ct.programs,A.capabilities=de,A.extensions=Nt,A.properties=ne,A.renderLists=Jt,A.shadowMap=Ot,A.state=Vt,A.info=Ye}S!==$n&&(C=new O1(S,e.width,e.height,o,r,s));let Bt=new jh(A,j);this.xr=Bt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let O=Nt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Nt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(O){O!==void 0&&(st=O,this.setSize(W,Q,!1))},this.getSize=function(O){return O.set(W,Q)},this.setSize=function(O,at,vt=!0){if(Bt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}W=O,Q=at,e.width=Math.floor(O*st),e.height=Math.floor(at*st),vt===!0&&(e.style.width=O+"px",e.style.height=at+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,O,at)},this.getDrawingBufferSize=function(O){return O.set(W*st,Q*st).floor()},this.setDrawingBufferSize=function(O,at,vt){W=O,Q=at,st=vt,e.width=Math.floor(O*vt),e.height=Math.floor(at*vt),this.setViewport(0,0,O,at)},this.setEffects=function(O){if(S===$n){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let at=0;at<O.length;at++)if(O[at].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(X)},this.getViewport=function(O){return O.copy(ct)},this.setViewport=function(O,at,vt,ft){O.isVector4?ct.set(O.x,O.y,O.z,O.w):ct.set(O,at,vt,ft),Vt.viewport(X.copy(ct).multiplyScalar(Dt()).round())},this.getScissor=function(O){return O.copy(It)},this.setScissor=function(O,at,vt,ft){O.isVector4?It.set(O.x,O.y,O.z,O.w):It.set(O,at,vt,ft),Vt.scissor(rt.copy(It).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(O){Vt.setScissorTest(K=O)},this.setOpaqueSort=function(O){ot=O},this.setTransparentSort=function(O){Mt=O},this.getClearColor=function(O){return O.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(O=!0,at=!0,vt=!0){let ft=0;if(O){let pt=!1;if(L!==null){let Zt=L.texture.format;pt=f.has(Zt)}if(pt){let Zt=L.texture.type,re=g.has(Zt),Yt=it.getClearColor(),jt=it.getClearAlpha(),ce=Yt.r,ee=Yt.g,Be=Yt.b;re?(b[0]=ce,b[1]=ee,b[2]=Be,b[3]=jt,j.clearBufferuiv(j.COLOR,0,b)):(M[0]=ce,M[1]=ee,M[2]=Be,M[3]=jt,j.clearBufferiv(j.COLOR,0,M))}else ft|=j.COLOR_BUFFER_BIT}at&&(ft|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ft|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&j.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),N=O},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Te,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),it.dispose(),Jt.dispose(),wt.dispose(),ve.dispose(),ne.dispose(),Z.dispose(),Ft.dispose(),dt.dispose(),Ht.dispose(),ge.dispose(),Ct.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",ja),Bt.removeEventListener("sessionend",Vs),fi.stop()};function xe(O){O.preventDefault(),Nh("WebGLRenderer: Context Lost."),R=!0}function Te(){Nh("WebGLRenderer: Context Restored."),R=!1;let O=Ye.autoReset,at=Ot.enabled,vt=Ot.autoUpdate,ft=Ot.needsUpdate,pt=Ot.type;Pe(),Ye.autoReset=O,Ot.enabled=at,Ot.autoUpdate=vt,Ot.needsUpdate=ft,Ot.type=pt}function qt(O){we("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function We(O){let at=O.target;at.removeEventListener("dispose",We),an(at)}function an(O){vi(O),ne.remove(O)}function vi(O){let at=ne.get(O).programs;at!==void 0&&(at.forEach(function(vt){Ct.releaseProgram(vt)}),O.isShaderMaterial&&Ct.releaseShaderCache(O))}this.renderBufferDirect=function(O,at,vt,ft,pt,Zt){at===null&&(at=bt);let re=pt.isMesh&&pt.matrixWorld.determinantAffine()<0,Yt=xi(O,at,vt,ft,pt);Vt.setMaterial(ft,re);let jt=vt.index,ce=1;if(ft.wireframe===!0){if(jt=dt.getWireframeAttribute(vt),jt===void 0)return;ce=2}let ee=vt.drawRange,Be=vt.attributes.position,se=ee.start*ce,Fe=(ee.start+ee.count)*ce;Zt!==null&&(se=Math.max(se,Zt.start*ce),Fe=Math.min(Fe,(Zt.start+Zt.count)*ce)),jt!==null?(se=Math.max(se,0),Fe=Math.min(Fe,jt.count)):Be!=null&&(se=Math.max(se,0),Fe=Math.min(Fe,Be.count));let un=Fe-se;if(un<0||un===1/0)return;Ht.setup(pt,ft,Yt,vt,jt);let Xe,Je=yt;if(jt!==null&&(Xe=U.get(jt),Je=Xt,Je.setIndex(Xe)),pt.isMesh)ft.wireframe===!0?(Vt.setLineWidth(ft.wireframeLinewidth*Dt()),Je.setMode(j.LINES)):Je.setMode(j.TRIANGLES);else if(pt.isLine){let xn=ft.linewidth;xn===void 0&&(xn=1),Vt.setLineWidth(xn*Dt()),pt.isLineSegments?Je.setMode(j.LINES):pt.isLineLoop?Je.setMode(j.LINE_LOOP):Je.setMode(j.LINE_STRIP)}else pt.isPoints?Je.setMode(j.POINTS):pt.isSprite&&Je.setMode(j.TRIANGLES);if(pt.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Je.renderMultiDraw(pt._multiDrawStarts,pt._multiDrawCounts,pt._multiDrawCount);else{let xn=pt._multiDrawStarts,oe=pt._multiDrawCounts,Ln=pt._multiDrawCount,Ve=jt?U.get(jt).bytesPerElement:1,Zn=ne.get(ft).currentProgram.getUniforms();for(let bn=0;bn<Ln;bn++)Zn.setValue(j,"_gl_DrawID",bn),Je.render(xn[bn]/Ve,oe[bn])}else if(pt.isInstancedMesh)Je.renderInstances(se,un,pt.count);else if(vt.isInstancedBufferGeometry){let xn=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,oe=Math.min(vt.instanceCount,xn);Je.renderInstances(se,un,oe)}else Je.render(se,un)};function Gs(O,at,vt,ft){N!==null&&O.isNodeMaterial&&N.setObject(ft,O),w===!0&&Tt.setState(O,vt,!1),O.transparent===!0&&O.side===be&&O.forceSinglePass===!1?(O.side=Bn,O.needsUpdate=!0,nr(O,at,ft),O.side=vr,O.needsUpdate=!0,nr(O,at,ft),O.side=be):nr(O,at,ft)}this.compile=function(O,at,vt=null){vt===null&&(vt=O),N!==null&&N.renderStart(O,at,vt),y=wt.get(vt),y.init(at),x.push(y),vt.traverseVisible(function(pt){pt.isLight&&pt.layers.test(at.layers)&&(y.pushLight(pt),pt.castShadow&&y.pushShadow(pt))}),O!==vt&&O.traverseVisible(function(pt){pt.isLight&&pt.layers.test(at.layers)&&(y.pushLight(pt),pt.castShadow&&y.pushShadow(pt))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),k=this.localClippingEnabled,w=Tt.init(this.clippingPlanes,k),w===!0&&Tt.setGlobalState(this.clippingPlanes,at),N!==null&&Ot.render(y.state.shadowsArray,vt,at);let ft=new Set;return O.traverse(function(pt){if(!(pt.isMesh||pt.isPoints||pt.isLine||pt.isSprite))return;let Zt=pt.material;if(Zt)if(Array.isArray(Zt))for(let re=0;re<Zt.length;re++){let Yt=Zt[re];Gs(Yt,vt,at,pt),ft.add(Yt)}else Gs(Zt,vt,at,pt),ft.add(Zt)}),y=x.pop(),N!==null&&N.renderEnd(),ft},this.compileAsync=function(O,at,vt=null){let ft=this.compile(O,at,vt);return new Promise(pt=>{function Zt(){if(ft.forEach(function(re){let jt=ne.get(re).currentProgram;(jt===void 0||jt.isReady())&&ft.delete(re)}),ft.size===0){pt(O);return}setTimeout(Zt,10)}Nt.get("KHR_parallel_shader_compile")!==null?Zt():setTimeout(Zt,10)})};let br=null;function vc(O){br&&br(O)}function ja(){fi.stop()}function Vs(){fi.start()}let fi=new wd;fi.setAnimationLoop(vc),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(O){br=O,Bt.setAnimationLoop(O),O===null?fi.stop():fi.start()},Bt.addEventListener("sessionstart",ja),Bt.addEventListener("sessionend",Vs),this.render=function(O,at){if(at!==void 0&&at.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(O,at);let vt=Bt.enabled===!0&&Bt.isPresenting===!0,ft=C!==null&&(L===null||vt)&&C.begin(A,L);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(at),at=Bt.getCamera()),O.isScene===!0&&O.onBeforeRender(A,O,at,L),y=wt.get(O,x.length),y.init(at),y.state.textureUnits=ve.getTextureUnits(),x.push(y),tt.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),at.isArrayCamera?G.setFromArrayCamera(at):I.setFromProjectionMatrix(tt,mi,at.reversedDepth),k=this.localClippingEnabled,w=Tt.init(this.clippingPlanes,k),E=Jt.get(O,_.length),E.init(),_.push(E),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let re=A.xr.getDepthSensingMesh();re!==null&&Zr(re,at,-1/0,A.sortObjects)}Zr(O,at,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(y.state.lightsArray),A.sortObjects===!0&&E.sort(ot,Mt),Lt=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Lt&&it.addToRenderList(E,O),this.info.autoReset===!0&&this.info.reset(),w===!0&&Tt.beginShadows();let pt=y.state.shadowsArray;if(Ot.render(pt,O,at),w===!0&&Tt.endShadows(),(ft&&C.hasRenderPass())===!1){let re=E.opaque,Yt=E.transmissive;if(y.setupLights(),at.isArrayCamera){let jt=at.cameras;if(Yt.length>0)for(let ce=0,ee=jt.length;ce<ee;ce++){let Be=jt[ce];Ws(re,Yt,O,Be)}Lt&&it.render(O);for(let ce=0,ee=jt.length;ce<ee;ce++){let Be=jt[ce];Hs(E,O,Be,Be.viewport)}}else Yt.length>0&&Ws(re,Yt,O,at),Lt&&it.render(O),Hs(E,O,at)}L!==null&&z===0&&(ve.updateMultisampleRenderTarget(L),ve.updateRenderTargetMipmap(L)),ft&&C.end(A),O.isScene===!0&&O.onAfterRender(A,O,at),Ht.resetDefaultState(),B=-1,et=null,x.pop(),x.length>0?(y=x[x.length-1],ve.setTextureUnits(y.state.textureUnits),w===!0&&Tt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Zr(O,at,vt,ft){if(O.visible===!1)return;if(O.layers.test(at.layers)){if(O.isGroup)vt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(at);else if(O.isLight)y.pushLight(O),O.castShadow&&y.pushShadow(O);else if(O.isSprite){let re=at.isArrayCamera?G:I;if(!O.frustumCulled||O.intersectsFrustum(re)){ft&&mt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(tt);let Yt=Ft.update(O),jt=O.material;jt.visible&&E.push(O,Yt,jt,vt,mt.z,null,at)}}else if(O.isMesh||O.isLine||O.isPoints){let re=at.isArrayCamera?G:I;if(!O.frustumCulled||O.intersectsFrustum(re)){let Yt=Ft.update(O),jt=O.material;if(ft&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),mt.copy(O.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),mt.copy(Yt.boundingSphere.center)),mt.applyMatrix4(O.matrixWorld).applyMatrix4(tt)),Array.isArray(jt)){let ce=Yt.groups;for(let ee=0,Be=ce.length;ee<Be;ee++){let se=ce[ee],Fe=jt[se.materialIndex];Fe&&Fe.visible&&E.push(O,Yt,Fe,vt,mt.z,se,at)}}else jt.visible&&E.push(O,Yt,jt,vt,mt.z,null,at)}}}let Zt=O.children;for(let re=0,Yt=Zt.length;re<Yt;re++)Zr(Zt[re],at,vt,ft)}function Hs(O,at,vt,ft){let{opaque:pt,transmissive:Zt,transparent:re}=O;y.setupLightsView(vt),w===!0&&Tt.setGlobalState(A.clippingPlanes,vt),ft&&Vt.viewport(X.copy(ft)),pt.length>0&&Sr(pt,at,vt),Zt.length>0&&Sr(Zt,at,vt),re.length>0&&Sr(re,at,vt),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function Ws(O,at,vt,ft){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ft.id]===void 0){let se=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ft.id]=new si(1,1,{generateMipmaps:!0,type:se?Ai:$n,minFilter:Qi,samples:Math.max(4,de.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let Zt=y.state.transmissionRenderTarget[ft.id],re=ft.viewport||X;Zt.setSize(re.z*A.transmissionResolutionScale,re.w*A.transmissionResolutionScale);let Yt=A.getRenderTarget(),jt=A.getActiveCubeFace(),ce=A.getActiveMipmapLevel();A.setRenderTarget(Zt),A.getClearColor(V),P=A.getClearAlpha(),P<1&&A.setClearColor(16777215,.5),A.clear(),Lt&&it.render(vt);let ee=A.toneMapping;A.toneMapping=Ui;let Be=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),w===!0&&Tt.setGlobalState(A.clippingPlanes,ft),Sr(O,vt,ft),ve.updateMultisampleRenderTarget(Zt),ve.updateRenderTargetMipmap(Zt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Fe=0,un=at.length;Fe<un;Fe++){let Xe=at[Fe],{object:Je,geometry:xn,material:oe,group:Ln}=Xe;if(oe.side===be&&Je.layers.test(ft.layers)){let Ve=oe.side;oe.side=Bn,oe.needsUpdate=!0,Er(Je,vt,ft,xn,oe,Ln),oe.side=Ve,oe.needsUpdate=!0,se=!0}}se===!0&&(ve.updateMultisampleRenderTarget(Zt),ve.updateRenderTargetMipmap(Zt))}A.setRenderTarget(Yt,jt,ce),A.setClearColor(V,P),Be!==void 0&&(ft.viewport=Be),A.toneMapping=ee}function Sr(O,at,vt){let ft=at.isScene===!0?at.overrideMaterial:null;for(let pt=0,Zt=O.length;pt<Zt;pt++){let re=O[pt],{object:Yt,geometry:jt,group:ce}=re,ee=re.material;ee.allowOverride===!0&&ft!==null&&(ee=ft),Yt.layers.test(vt.layers)&&Er(Yt,at,vt,jt,ee,ce)}}function Er(O,at,vt,ft,pt,Zt){N!==null&&pt.isNodeMaterial&&N.setObject(O,pt),O.onBeforeRender(A,at,vt,ft,pt,Zt),O.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),pt.onBeforeRender(A,at,vt,ft,O,Zt),pt.transparent===!0&&pt.side===be&&pt.forceSinglePass===!1?(pt.side=Bn,pt.needsUpdate=!0,A.renderBufferDirect(vt,at,ft,pt,O,Zt),pt.side=vr,pt.needsUpdate=!0,A.renderBufferDirect(vt,at,ft,pt,O,Zt),pt.side=be):A.renderBufferDirect(vt,at,ft,pt,O,Zt),O.onAfterRender(A,at,vt,ft,pt,Zt)}function Jr(O){let at=0;for(let vt of O)vt.texture!==null&&at++;return at}function nr(O,at,vt){at.isScene!==!0&&(at=bt);let ft=ne.get(O),pt=y.state.lights,Zt=y.state.shadowsArray,re=pt.state.version,Yt=Ct.getParameters(O,pt.state,Zt,at,vt,y.state.lightProbeGridArray),jt=Ct.getProgramCacheKey(Yt),ce=ft.programs;ft.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,ft.fog=at.fog;let ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ft.envMap=Z.get(O.envMap||ft.environment,ee),ft.envMapRotation=ft.environment!==null&&O.envMap===null?at.environmentRotation:O.envMapRotation,ce===void 0&&(O.addEventListener("dispose",We),ce=new Map,ft.programs=ce,ft.programVariants=new Map);let Be=ce.get(jt);if(Be!==void 0){if(ft.currentProgram===Be&&ft.lightsStateVersion===re)return qe(O,Yt),Be}else Yt.uniforms=Ct.getUniforms(O),N!==null&&O.isNodeMaterial&&N.build(O,vt,Yt),O.onBeforeCompile(Yt,A),Be=Ct.acquireProgram(Yt,jt),ce.set(jt,Be),ft.uniforms=Yt.uniforms;let se=ft.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(se.clippingPlanes=Tt.uniform),qe(O,Yt),ft.needsLights=yc(O),ft.lightsStateVersion=re,ft.needsLights&&(se.ambientLightColor.value=pt.state.ambient,se.lightProbe.value=pt.state.probe,se.sunLights.value=pt.state.sun,se.sunLightShadows.value=pt.state.sunShadow,se.directionalLights.value=pt.state.directional,se.directionalLightShadows.value=pt.state.directionalShadow,se.spotLights.value=pt.state.spot,se.spotLightShadows.value=pt.state.spotShadow,se.rectAreaLights.value=pt.state.rectArea,se.ltc_1.value=pt.state.rectAreaLTC1,se.ltc_2.value=pt.state.rectAreaLTC2,se.pointLights.value=pt.state.point,se.pointLightShadows.value=pt.state.pointShadow,se.hemisphereLights.value=pt.state.hemi,se.sunShadowMatrix.value=pt.state.sunShadowMatrix,se.sunShadowCascade.value=pt.state.sunShadowCascade,se.directionalShadowMatrix.value=pt.state.directionalShadowMatrix,se.spotLightMatrix.value=pt.state.spotLightMatrix,se.spotLightMap.value=pt.state.spotLightMap,se.pointShadowMatrix.value=pt.state.pointShadowMatrix),ft.numLightProbeGrids=Jr(y.state.lightProbeGridArray),ft.currentProgram=Be,ft.uniformsList=null,Be}function Qa(O,at,vt,ft,pt){let Zt=ne.get(O),re=Zt.currentProgram.id+","+ft+","+pt,Yt=Zt.programVariants.get(re);return Yt===void 0?(Yt=nr(O,at,vt),Zt.programVariants.set(re,Yt)):(Zt.currentProgram=Yt,Zt.uniformsList=null,Zt.outputColorSpace=ft,Zt.toneMapping=pt),Yt}function Xs(O){if(O.uniformsList===null){let at=O.currentProgram.getUniforms();O.uniformsList=Ns.seqWithValue(at.seq,O.uniforms)}return O.uniformsList}function qe(O,at){let vt=ne.get(O);vt.outputColorSpace=at.outputColorSpace,vt.batching=at.batching,vt.batchingColor=at.batchingColor,vt.instancing=at.instancing,vt.instancingColor=at.instancingColor,vt.instancingMorph=at.instancingMorph,vt.skinning=at.skinning,vt.morphTargets=at.morphTargets,vt.morphNormals=at.morphNormals,vt.morphColors=at.morphColors,vt.morphTargetsCount=at.morphTargetsCount,vt.numClippingPlanes=at.numClippingPlanes,vt.numIntersection=at.numClipIntersection,vt.vertexAlphas=at.vertexAlphas,vt.vertexTangents=at.vertexTangents,vt.toneMapping=at.toneMapping}function xi(O,at,vt,ft,pt){at.isScene!==!0&&(at=bt),ve.resetTextureUnits();let Zt=at.fog,re=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?at.environment:null,Yt=L===null?A.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ge.workingColorSpace,jt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ce=Z.get(ft.envMap||re,jt),ee=ft.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Be=!!vt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),se=!!vt.morphAttributes.position,Fe=!!vt.morphAttributes.normal,un=!!vt.morphAttributes.color,Xe=Ui;ft.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xe=A.toneMapping);let Je=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,xn=Je!==void 0?Je.length:0,oe=ne.get(ft),Ln=y.state.lights;if(w===!0&&(k===!0||O!==et)){let Qe=O===et&&ft.id===B;Tt.setState(ft,O,Qe)}let Ve=!1,Zn=!1;ft.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==Ln.state.version||pt.isBatchedMesh&&oe.batching===!1||!pt.isBatchedMesh&&oe.batching===!0||pt.isBatchedMesh&&oe.batchingColor===!0&&pt._colorsTexture===null||pt.isBatchedMesh&&oe.batchingColor===!1&&pt._colorsTexture!==null||pt.isInstancedMesh&&oe.instancing===!1||!pt.isInstancedMesh&&oe.instancing===!0||pt.isSkinnedMesh&&oe.skinning===!1||!pt.isSkinnedMesh&&oe.skinning===!0||pt.isInstancedMesh&&oe.instancingColor===!0&&pt.instanceColor===null||pt.isInstancedMesh&&oe.instancingColor===!1&&pt.instanceColor!==null||pt.isInstancedMesh&&oe.instancingMorph===!0&&pt.morphTexture===null||pt.isInstancedMesh&&oe.instancingMorph===!1&&pt.morphTexture!==null||oe.envMap!==ce||ft.fog===!0&&oe.fog!==Zt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Tt.numPlanes||oe.numIntersection!==Tt.numIntersection)||oe.vertexAlphas!==ee||oe.vertexTangents!==Be||oe.morphTargets!==se||oe.morphNormals!==Fe||oe.morphColors!==un||oe.morphTargetsCount!==xn||oe.numLightProbeGrids!==Jr(y.state.lightProbeGridArray)?Ve=!0:(oe.outputColorSpace!==Yt||oe.toneMapping!==Xe)&&(Zn=!0):(Ve=!0,oe.__version=ft.version);let bn=oe.currentProgram;(Ve===!0||Zn===!0)&&(bn=Zn===!0?Qa(ft,at,pt,Yt,Xe):nr(ft,at,pt),N&&ft.isNodeMaterial&&N.onUpdateProgram(ft,bn,oe));let wr=!1,yi=!1,zi=!1,He=bn.getUniforms(),nn=oe.uniforms;if(Vt.useProgram(bn.program)&&(wr=!0,yi=!0,zi=!0),ft.id!==B&&(B=ft.id,yi=!0),wr||et!==O){Vt.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),He.setValue(j,"projectionMatrix",O.projectionMatrix),He.setValue(j,"viewMatrix",O.matrixWorldInverse);let rn=He.map.cameraPosition;rn!==void 0&&rn.setValue(j,ut.setFromMatrixPosition(O.matrixWorld)),de.logarithmicDepthBuffer&&He.setValue(j,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&He.setValue(j,"isOrthographic",O.isOrthographicCamera===!0),et!==O&&(et=O,yi=!0,zi=!0)}if(oe.needsLights&&(Ln.state.sunShadowMap.length>0&&He.setValue(j,"sunShadowMap",Ln.state.sunShadowMap,ve),Ln.state.directionalShadowMap.length>0&&He.setValue(j,"directionalShadowMap",Ln.state.directionalShadowMap,ve),Ln.state.spotShadowMap.length>0&&He.setValue(j,"spotShadowMap",Ln.state.spotShadowMap,ve),Ln.state.pointShadowMap.length>0&&He.setValue(j,"pointShadowMap",Ln.state.pointShadowMap,ve)),pt.isSkinnedMesh){He.setOptional(j,pt,"bindMatrix"),He.setOptional(j,pt,"bindMatrixInverse");let Qe=pt.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),He.setValue(j,"boneTexture",Qe.boneTexture,ve))}pt.isBatchedMesh&&(He.setOptional(j,pt,"batchingTexture"),He.setValue(j,"batchingTexture",pt._matricesTexture,ve),He.setOptional(j,pt,"batchingIdTexture"),He.setValue(j,"batchingIdTexture",pt._indirectTexture,ve),He.setOptional(j,pt,"batchingColorTexture"),pt._colorsTexture!==null&&He.setValue(j,"batchingColorTexture",pt._colorsTexture,ve));let Jn=vt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&St.update(pt,vt,bn),(yi||oe.receiveShadow!==pt.receiveShadow)&&(oe.receiveShadow=pt.receiveShadow,He.setValue(j,"receiveShadow",pt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&at.environment!==null&&(nn.envMapIntensity.value=at.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=xv()),yi){if(He.setValue(j,"toneMappingExposure",A.toneMappingExposure),oe.needsLights&&xc(nn,zi),Zt&&ft.fog===!0&&Wt.refreshFogUniforms(nn,Zt),Wt.refreshMaterialUniforms(nn,ft,st,Q,y.state.transmissionRenderTarget[O.id]),oe.needsLights&&oe.numLightProbeGrids>0){let Qe=v,rn=0;for(let zn of y.state.lightProbeGridArray)zn.texture!==null&&(Qe.textures[rn]=zn.texture,Qe.min[rn]=zn.boundingBox.min,Qe.max[rn]=zn.boundingBox.max,Qe.resolution[rn]=zn.resolution,rn++);for(let zn in Qe)Qe[zn].length=rn;nn.probesSH.value=Qe.textures,nn.probesMin.value=Qe.min,nn.probesMax.value=Qe.max,nn.probesResolution.value=Qe.resolution}Ns.upload(j,Xs(oe),nn,ve)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Ns.upload(j,Xs(oe),nn,ve),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&He.setValue(j,"center",pt.center),He.setValue(j,"modelViewMatrix",pt.modelViewMatrix),He.setValue(j,"normalMatrix",pt.normalMatrix),He.setValue(j,"modelMatrix",pt.matrixWorld),ft.uniformsGroups!==void 0){let Qe=ft.uniformsGroups;for(let rn=0,zn=Qe.length;rn<zn;rn++){let Ci=Qe[rn];ge.update(Ci,bn),ge.bind(Ci,bn)}}return bn}function xc(O,at){O.ambientLightColor.needsUpdate=at,O.lightProbe.needsUpdate=at,O.sunLights.needsUpdate=at,O.sunLightShadows.needsUpdate=at,O.directionalLights.needsUpdate=at,O.directionalLightShadows.needsUpdate=at,O.pointLights.needsUpdate=at,O.pointLightShadows.needsUpdate=at,O.spotLights.needsUpdate=at,O.spotLightShadows.needsUpdate=at,O.rectAreaLights.needsUpdate=at,O.hemisphereLights.needsUpdate=at}function yc(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,at,vt){let ft=ne.get(O);ft.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),ne.get(O.texture).__webglTexture=at,ne.get(O.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:vt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,at){let vt=ne.get(O);vt.__webglFramebuffer=at,vt.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(O,at=0,vt=0){L=O,H=at,z=vt;let ft=null,pt=!1,Zt=!1;if(O){let Yt=ne.get(O);if(Yt.__useDefaultFramebuffer!==void 0){Vt.bindFramebuffer(j.FRAMEBUFFER,Yt.__webglFramebuffer),X.copy(O.viewport),rt.copy(O.scissor),lt=O.scissorTest,Vt.viewport(X),Vt.scissor(rt),Vt.setScissorTest(lt),B=-1;return}else if(Yt.__webglFramebuffer===void 0)ve.setupRenderTarget(O);else if(Yt.__hasExternalTextures)ve.rebindTextures(O,ne.get(O.texture).__webglTexture,ne.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ee=O.depthTexture;if(Yt.__boundDepthTexture!==ee){if(ee!==null&&ne.has(ee)&&(O.width!==ee.image.width||O.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(O)}}let jt=O.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Zt=!0);let ce=ne.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ce[at])?ft=ce[at][vt]:ft=ce[at],pt=!0):O.samples>0&&ve.useMultisampledRTT(O)===!1?ft=ne.get(O).__webglMultisampledFramebuffer:Array.isArray(ce)?ft=ce[vt]:ft=ce,X.copy(O.viewport),rt.copy(O.scissor),lt=O.scissorTest}else X.copy(ct).multiplyScalar(st).floor(),rt.copy(It).multiplyScalar(st).floor(),lt=K;if(vt!==0&&(ft=q),Vt.bindFramebuffer(j.FRAMEBUFFER,ft)&&Vt.drawBuffers(O,ft),Vt.viewport(X),Vt.scissor(rt),Vt.setScissorTest(lt),pt){let Yt=ne.get(O.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+at,Yt.__webglTexture,vt)}else if(Zt){let Yt=at;for(let jt=0;jt<O.textures.length;jt++){let ce=ne.get(O.textures[jt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+jt,ce.__webglTexture,vt,Yt)}}else if(O!==null&&vt!==0){let Yt=ne.get(O.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Yt.__webglTexture,vt)}B=-1};function to(O){let at=ne.get(O);return(at.__readFormat!==O.format||at.__readType!==O.type)&&(at.__readFormat=O.format,at.__readType=O.type,at.__formatReadable=de.textureFormatReadable(O.format),at.__typeReadable=de.textureTypeReadable(O.type)),at}this.readRenderTargetPixels=function(O,at,vt,ft,pt,Zt,re,Yt=0){if(!(O&&O.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=ne.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&re!==void 0&&(jt=jt[re],Array.isArray(jt)&&(jt=jt[0])),jt){Vt.bindFramebuffer(j.FRAMEBUFFER,jt);try{let ce=O.textures[Yt],ee=ce.format,Be=ce.type;O.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Yt);let se=to(ce);if(se.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=O.width-ft&&vt>=0&&vt<=O.height-pt&&j.readPixels(at,vt,ft,pt,zt.convert(ee),zt.convert(Be),Zt)}finally{let ce=L!==null?ne.get(L).__webglFramebuffer:null;Vt.bindFramebuffer(j.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(O,at,vt,ft,pt,Zt,re,Yt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=ne.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&re!==void 0&&(jt=jt[re],Array.isArray(jt)&&(jt=jt[0])),jt)if(at>=0&&at<=O.width-ft&&vt>=0&&vt<=O.height-pt){Vt.bindFramebuffer(j.FRAMEBUFFER,jt);let ce=O.textures[Yt],ee=ce.format,Be=ce.type;O.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Yt);let se=to(ce);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Fe),j.bufferData(j.PIXEL_PACK_BUFFER,Zt.byteLength,j.STREAM_READ),j.readPixels(at,vt,ft,pt,zt.convert(ee),zt.convert(Be),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let un=L!==null?ne.get(L).__webglFramebuffer:null;Vt.bindFramebuffer(j.FRAMEBUFFER,un);let Xe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Yf(j,Xe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Fe),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Zt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Fe),j.deleteSync(Xe),Zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,at=null,vt=0){let ft=Math.pow(2,-vt),pt=Math.floor(O.image.width*ft),Zt=Math.floor(O.image.height*ft),re=at!==null?at.x:0,Yt=at!==null?at.y:0;ve.setTexture2D(O,0),j.copyTexSubImage2D(j.TEXTURE_2D,vt,0,0,re,Yt,pt,Zt),Vt.unbindTexture()},this.copyTextureToTexture=function(O,at,vt=null,ft=null,pt=0,Zt=0){let re,Yt,jt,ce,ee,Be,se,Fe,un,Xe=O.isCompressedTexture?O.mipmaps[Zt]:O.image;if(vt!==null)re=vt.max.x-vt.min.x,Yt=vt.max.y-vt.min.y,jt=vt.isBox3?vt.max.z-vt.min.z:1,ce=vt.min.x,ee=vt.min.y,Be=vt.isBox3?vt.min.z:0;else{let He=Math.pow(2,-pt);re=Math.floor(Xe.width*He),Yt=Math.floor(Xe.height*He),O.isDataArrayTexture?jt=Xe.depth:O.isData3DTexture?jt=Math.floor(Xe.depth*He):jt=1,ce=0,ee=0,Be=0}ft!==null?(se=ft.x,Fe=ft.y,un=ft.z):(se=0,Fe=0,un=0);let Je=zt.convert(at.format),xn=zt.convert(at.type),oe;at.isData3DTexture?(ve.setTexture3D(at,0),oe=j.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(ve.setTexture2DArray(at,0),oe=j.TEXTURE_2D_ARRAY):(ve.setTexture2D(at,0),oe=j.TEXTURE_2D),Vt.activeTexture(j.TEXTURE0),Vt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,at.flipY),Vt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),Vt.pixelStorei(j.UNPACK_ALIGNMENT,at.unpackAlignment);let Ln=Vt.getParameter(j.UNPACK_ROW_LENGTH),Ve=Vt.getParameter(j.UNPACK_IMAGE_HEIGHT),Zn=Vt.getParameter(j.UNPACK_SKIP_PIXELS),bn=Vt.getParameter(j.UNPACK_SKIP_ROWS),wr=Vt.getParameter(j.UNPACK_SKIP_IMAGES);Vt.pixelStorei(j.UNPACK_ROW_LENGTH,Xe.width),Vt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Xe.height),Vt.pixelStorei(j.UNPACK_SKIP_PIXELS,ce),Vt.pixelStorei(j.UNPACK_SKIP_ROWS,ee),Vt.pixelStorei(j.UNPACK_SKIP_IMAGES,Be);let yi=O.isDataArrayTexture||O.isData3DTexture,zi=at.isDataArrayTexture||at.isData3DTexture;if(O.isDepthTexture){let He=ne.get(O),nn=ne.get(at),Jn=ne.get(He.__renderTarget),Qe=ne.get(nn.__renderTarget);Vt.bindFramebuffer(j.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let rn=0;rn<jt;rn++)yi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ne.get(O).__webglTexture,pt,Be+rn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ne.get(at).__webglTexture,Zt,un+rn)),j.blitFramebuffer(ce,ee,ce+re,ee+Yt,se,Fe,se+re,Fe+Yt,j.DEPTH_BUFFER_BIT,j.NEAREST);Vt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(pt!==0||O.isRenderTargetTexture||ne.has(O)){let He=ne.get(O),nn=ne.get(at);Vt.bindFramebuffer(j.READ_FRAMEBUFFER,F),Vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,D);for(let Jn=0;Jn<jt;Jn++)yi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,He.__webglTexture,pt,Be+Jn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,He.__webglTexture,pt),zi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,nn.__webglTexture,Zt,un+Jn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,nn.__webglTexture,Zt),pt!==0?j.blitFramebuffer(ce,ee,ce+re,ee+Yt,se,Fe,se+re,Fe+Yt,j.COLOR_BUFFER_BIT,j.NEAREST):zi?j.copyTexSubImage3D(oe,Zt,se,Fe,un+Jn,ce,ee,re,Yt):j.copyTexSubImage2D(oe,Zt,se,Fe,ce,ee,re,Yt);Vt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else zi?O.isDataTexture||O.isData3DTexture?j.texSubImage3D(oe,Zt,se,Fe,un,re,Yt,jt,Je,xn,Xe.data):at.isCompressedArrayTexture?j.compressedTexSubImage3D(oe,Zt,se,Fe,un,re,Yt,jt,Je,Xe.data):j.texSubImage3D(oe,Zt,se,Fe,un,re,Yt,jt,Je,xn,Xe):O.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Zt,se,Fe,re,Yt,Je,xn,Xe.data):O.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Zt,se,Fe,Xe.width,Xe.height,Je,Xe.data):j.texSubImage2D(j.TEXTURE_2D,Zt,se,Fe,re,Yt,Je,xn,Xe);Vt.pixelStorei(j.UNPACK_ROW_LENGTH,Ln),Vt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ve),Vt.pixelStorei(j.UNPACK_SKIP_PIXELS,Zn),Vt.pixelStorei(j.UNPACK_SKIP_ROWS,bn),Vt.pixelStorei(j.UNPACK_SKIP_IMAGES,wr),Zt===0&&at.generateMipmaps===!0&&at.mipmapsAutoUpdate===!0&&j.generateMipmap(oe),Vt.unbindTexture()},this.initRenderTarget=function(O){ne.get(O).__webglFramebuffer===void 0&&ve.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ve.setTextureCube(O,0):O.isData3DTexture?ve.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ve.setTexture2DArray(O,0):ve.setTexture2D(O,0),Vt.unbindTexture()},this.resetState=function(){H=0,z=0,L=null,Vt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var Fd={type:"change"},tu={type:"start"},Bd={type:"end"},cc=new Ki,Od=new Wn,yv=Math.cos(70*Pn.DEG2RAD),Tn=new nt,qn=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,hc=class extends Ba{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new nt,this.cursor=new nt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:wi.ROTATE,TWO:wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new nt,this._lastQuaternion=new ri,this._lastTargetPosition=new nt,this._quat=new ri().setFromUnitVectors(t.up,new nt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cs,this._sphericalDelta=new Cs,this._scale=1,this._panOffset=new nt,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new nt,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Iv.bind(this),this._onMouseWheel=Tv.bind(this),this._onKeyDown=Av.bind(this),this._onTouchStart=Rv.bind(this),this._onTouchMove=Cv.bind(this),this._onMouseDown=Ev.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Pv.bind(this),this._interceptControlUp=Lv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fd),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Tn.copy(e).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),r<-Math.PI?r+=qn:r>Math.PI&&(r-=qn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Tn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new nt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new nt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(cc.origin.copy(this.object.position),cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cc.direction))<yv?this.object.lookAt(this.target):(Od.setFromNormalAndCoplanarPoint(this.object.up,this.target),cc.intersectPlane(Od,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(Fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Tn.setFromMatrixColumn(e,0),Tn.multiplyScalar(-t),this._panOffset.add(Tn)}_panUp(t,e){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(e,1):(Tn.setFromMatrixColumn(e,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(t),this._panOffset.add(Tn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Tn.copy(r).sub(this.target);let s=Tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Mv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function bv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Sv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bd),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ev(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ze.DOLLY;break;case gi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}break;case gi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(tu)}function wv(i){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Tv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(i.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bd))}function Av(i){this.enabled!==!1&&this._handleKeyDown(i)}function Rv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wi.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(i),this.state=Ze.TOUCH_ROTATE;break;case wi.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(i),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ze.TOUCH_DOLLY_PAN;break;case wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(tu)}function Cv(i){switch(this._trackPointer(i),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ze.NONE}}function Iv(i){this.enabled!==!1&&i.preventDefault()}function Pv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var eu=new Wn,uc=new Ur,Os=new Pt,nu=new nt,fc=class extends hc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:gi.PAN,MIDDLE:gi.DOLLY,RIGHT:gi.ROTATE},this.touches={ONE:wi.PAN,TWO:wi.DOLLY_ROTATE},this._panWorldStart=new nt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;eu.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Os.x=(t.clientX-n.left)/n.width*2-1,Os.y=-((t.clientY-n.top)/n.height)*2+1,uc.setFromCamera(Os,this.object),uc.ray.intersectPlane(eu,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Os.x=(t.clientX-n.left)/n.width*2-1,Os.y=-((t.clientY-n.top)/n.height)*2+1,uc.setFromCamera(Os,this.object),uc.ray.intersectPlane(eu,nu)&&(nu.sub(this._panWorldStart),this._panOffset.copy(nu).negate(),this.update())}};var dc=class extends Dr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Cn;t.deleteAttribute("uv");let e=new pr({side:Bn}),n=new pr,r=new Fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Re(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new _n(t,n,6),o=new en;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Re(t,Bs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Re(t,Bs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Re(t,Bs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Re(t,Bs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let m=new Re(t,Bs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Re(t,Bs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Bs(i){return new Pa({color:0,emissive:16777215,emissiveIntensity:i})}function yr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new $e;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],m=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[m].attributes.position.count}l.setIndex(d)}for(let h in s){let d=zd(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<d;++m){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][m]);let p=zd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function zd(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ii(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let m=0,u=h.count;m<u;m++)for(let p=0;p<e;p++){let S=h.getComponent(m,p);o.setComponent(m+d,p,S)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function Gd(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),S=m*p;for(let g=0;g<s;g++){let b=n?n.getX(g):g,M="";for(let v=0,E=o.length;v<E;v++){let y=o[v],_=i.getAttribute(y),x=_.itemSize;for(let C=0;C<x;C++)M+=`${Math.trunc(_[d[C]](b)*p+S)},`}M in e?h.push(e[M]):(l.push(b),e[M]=a,h.push(a),a++)}let f=i.clone();for(let g in i.attributes)f.setAttribute(g,kd(i.attributes[g],l,c));for(let g in i.morphAttributes)f.morphAttributes[g]=i.morphAttributes[g].map(b=>kd(b,l,c));return f.setIndex(h),f}function kd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var au={aniso:8,scene:null};function jn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function _e(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new xa(a);return o.colorSpace=Fn,o.anisotropy=au.aniso,o.wrapS=o.wrapT=s?pi:ms,o.repeat.set(n||1,r||1),o}function ie(i,t){var e=new pr(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function su(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function Wd(i,t,e){var n=su(t,i),r=su(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var pc=new me;function ke(){this.p=[],this.n=[],this.c=[]}ke.prototype={tri:function(i,t,e,n){var r=Wd(i,t,e);pc.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(pc.r,pc.g,pc.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],d=[i,e,s],m=[i,n,r],u=[t,n,r],p=[t,n,s],S=[i,n,s];return this.quad(d,h,p,S,a),this.quad(c,l,m,u,a),this.quad(h,c,u,p,a),this.quad(l,d,S,m,a),this.quad(S,p,u,m,o||a),this.quad(l,c,h,d,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=su(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],d=function(m,u,p){return[m[0]+l[0]*u+h[0]*p,m[1]+l[1]*u+h[1]*p,m[2]+l[2]*u+h[2]*p]};return this.quad(d(i,-1,-1),d(i,1,-1),d(t,1,-1),d(t,-1,-1),n),this.quad(d(i,1,-1),d(i,1,1),d(t,1,1),d(t,1,-1),n),this.quad(d(i,1,1),d(i,-1,1),d(t,-1,1),d(t,1,1),n),this.quad(d(i,-1,1),d(i,-1,-1),d(t,-1,-1),d(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new $e;t.setAttribute("position",new ue(this.p,3)),t.setAttribute("normal",new ue(this.n,3)),t.setAttribute("color",new ue(this.c,3));var e=new Re(t,ie("#ffffff",Object.assign({vertexColors:!0,side:be,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Ue(){this.p=[],this.n=[],this.u=[]}Ue.prototype={tri:function(i,t,e,n,r,s){var a=Wd(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new $e;e.setAttribute("position",new ue(this.p,3)),e.setAttribute("normal",new ue(this.n,3)),e.setAttribute("uv",new ue(this.u,2));var n=new Re(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var iu=null,Vd={};function zs(i){return iu=iu||_e(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),Vd[i]=Vd[i]||ie(i,{map:iu,transparent:!0,depthWrite:!1,side:be,roughness:.6})}var ru=null,Hd={};function ou(i){return ru=ru||_e(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),Hd[i]=Hd[i]||ie(i,{map:ru,transparent:!0,alphaTest:.35,side:be,roughness:.8})}function sn(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var At=13,dn="#f1efea";var Hr="#38342f",ui="#c4680f",gc="#c4232a";function Qn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Bi(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Bi.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function d(D,H,z,L){Qn(s,h.x(D),h.y(L),(H-D)*r,(L-z)*r,n.dark)}function m(D,H,z,L,B){h.rect(D,H,z,L,B)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;d(t-o/2,t-o/2+u-.2,l+2.6,l+8),d(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),d(t-o/2+u+.1,t+o/2,l+.1,l+8),d(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var p=o*.38,S=n.flip?t+o/2-p:t-o/2,f=n.flip?t-o/2:t-o/2+p+.45;d(S,S+p,l+2.7,l+7.7),d(S,S+p,l+8.15,l+c),d(S,S+p,l+.2,l+2.3),d(f,f+o-p-.45,l+.2,l+2.3),d(f,f+o-p-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var g=0;g<3;g++){var b=t-o/2+g*o/3+(g?.22:0),M=t-o/2+(g+1)*o/3-(g<2?.22:0);d(b,M,l+.2,l+2.3),d(b,M,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var v=o*.36,E=t-v/2-.35,y=t+v/2+.35;d(t-o/2,E,l+.2,l+3.1),d(t-o/2,E,l+3.6,l+c),d(y,t+o/2,l+.2,l+3.1),d(y,t+o/2,l+3.6,l+c),d(t-v/2+.3,t+v/2-.3,l+.4,l+3.1),d(t-v/2+.3,t+v/2-.3,l+3.6,l+8.2),d(t-v/2+.3,t+v/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,x=n.flip?t+o/2-_:t-o/2,C=n.flip?t-o/2:t-o/2+_+.4,A=o-_-.4;d(x+.35,x+_-.35,l+.4,l+3.1),d(x+.35,x+_-.35,l+3.6,l+8.2),d(x+.35,x+_-.35,l+8.8,l+c-.2),d(C,C+A,l+.2,l+3.1),d(C,C+A,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var R=n.md;R?(d(t-o/2,t+o/2,R+.2,n.y1),n.two?(d(t-o/2,t-.18,n.y0,R-.2),d(t+.18,t+o/2,n.y0,R-.2)):d(t-o/2,t+o/2,n.y0,R-.2)):(d(t-o/2,t-.18,n.y0,n.y1),d(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),d(t-o/2,t-.2,e+4,e+10.2),d(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var N=0;N<3;N++){var q=t-o/2+N*o/3+.18,F=q+o/3-.36;d(q,F,e+1,e+3.6),d(q,F,e+3.95,e+9),d(q,F,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),d(t-o/2,t-.15,e+1.8,e+8),d(t+.15,t+o/2,e+1.8,e+8),d(t-o/2,t-.15,e+8.35,e+10.8),d(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;Qn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Qn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),Qn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=jn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return _e(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};var Wr="#332b2c";function Mr(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*At,l=new ke,c={},h=new en,d=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),d.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new Ue},m.sideU=function(u,p){return(u>0?p-.5:.5-p)*s},m.side=function(u,p,S,f){var g=new Bi(s,o,f||0,r);S(g);var b=null,M=new Ue,v=o+(f||0),E={P:g,T:M,uv:function(y,_){return[y/s,_/v]},q:function(y,_,x,C,A){var R=function(q){return u>0?q-s/2:s/2-q},N=p+(u>0?A||0:-(A||0));M.quad([R(y),x,N],[R(_),x,N],[R(_),C,N],[R(y),C,N],E.uv(y,x),E.uv(_,x),E.uv(_,C),E.uv(y,C))},t:function(y,_,x,C){var A=function(N){return u>0?N-s/2:s/2-N},R=p+(u>0?C:-C);M.tri([A(y[0]),y[1],R],[A(_[0]),_[1],R],[A(x[0]),x[1],R],E.uv(y[0],y[1]),E.uv(_[0],_[1]),E.uv(x[0],x[1]))},done:function(y){m.add(M.mesh(ie("#ffffff",Object.assign({map:g.tex(),side:be,roughness:.7},y||{}))))}};return E},m.balcony=function(u,p,S,f,g,b,M,v){v=v||{};var E=u>0?p-s/2:s/2-p,y=u*a/2,_=u*(a/2+g),x=m.rail(M||n.rail||"#2f3133");l.box(E-f/2,E+f/2,S-1.3,S,Math.min(y,_),Math.max(y,_),b),sn(x,[E-f/2,S,_-u*.2],[E+f/2,S,_-u*.2],4.7),v.open||(sn(x,[E-f/2,S,y],[E-f/2,S,_],4.7),sn(x,[E+f/2,S,y],[E+f/2,S,_],4.7))},m.fin=function(u,p,S,f,g,b,M){var v=u>0?p-s/2:s/2-p,E=u*a/2,y=u*(a/2+g);M=M||.9,l.box(v-M/2,v+M/2,S,f,Math.min(E,y),Math.max(E,y),b)},m.entrance=function(u,p,S,f){f=f||{};var g=u>0?p-s/2:s/2-p,b=u*a/2,M=f.d||7,v=f.w||12,E=function(_){return b+u*_},y=function(_,x,C,A,R,N,q,F){l.box(_,x,C,A,Math.min(E(R),E(N)),Math.max(E(R),E(N)),q,F)};y(g-v/2,g+v/2,S+11.2,S+12.1,0,M,f.canopy||"#2f3235"),f.posts&&(y(g-v/2,g-v/2+.7,S,S+11.2,M-.8,M,f.posts),y(g+v/2-.7,g+v/2,S,S+11.2,M-.8,M,f.posts)),y(g-v/2-1,g+v/2+1,S,S+1.1,0,M+.6,"#c9c5bc","#d9d5cc"),y(g-v/2-1,g+v/2+1,S,S+.55,M+.6,M+2.2,"#bdb9b0","#cfcbc2"),f.side&&(y(g-v/2-.2,g-v/2+.8,S,S+12,0,1.6,f.side),y(g+v/2-.8,g+v/2+.2,S,S+12,0,1.6,f.side))},m.roof=function(u){var p=u.x0===void 0?-s/2:u.x0,S=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,g=u.E||o,b=u.rh,M=1.1,v=new Ue,E=a/2,y=b/E,_=g-f*y+.9,x=g+b+.9,C=p-(u.end0||0),A=S+(u.end1||0);function R(N,q,F,D,H,z){var L=Math.hypot(q[0]-N[0],q[1]-N[1],q[2]-N[2]),B=Math.hypot(D[0]-N[0],D[1]-N[1],D[2]-N[2]);z=z||[[0,0],[L/10,0],[L/10,B/10],[0,B/10]],v.quad(N,q,F,D,z[0],z[1],z[2],z[3]),l.skirt(N,q,F,D,M,H||u.edge||"#5b5550")}[1,-1].forEach(function(N){var q=(u.gables||[]).filter(function(L){return L.sd===N}).sort(function(L,B){return L.x-B.x}),F=[C];q.forEach(function(L){L.kn!==void 0&&F.push(L.x-L.hw-.2,L.x+L.hw+.2)}),F.push(A);for(var D=0;D+1<F.length;D++){var H=D%2?E-.6:E+f,z=D%2?g+.6*y+.9:_;F[D+1]-F[D]>.3&&R([F[D],z,N*H],[F[D+1],z,N*H],[F[D+1],x,0],[F[D],x,0]),!(D%2)&&u.gutter&&l.box(F[D],F[D+1],_-1.5,_-.4,Math.min(N*(E+f),N*(E+f+.8)),Math.max(N*(E+f),N*(E+f+.8)),u.gutter)}q.forEach(function(L){var B=L.kn||0,et=L.h,X=L.dy||0,rt=L.eo||3.2,lt=N*(E+5),V=et/L.hw,P=Math.min(x,g+X+B+et+1.5),W=g+X+B,Q=P-V*(L.hw+rt),st=function(Mt){return N*Math.max(0,(x-Mt)/y-.5)},ot=Math.hypot(L.hw+rt,P-Q)/10;W>g&&[-1,1].forEach(function(Mt){var ct=L.x+Mt*L.hw,It=Math.max(0,E-(W-g)/y);l.tri([ct,g,N*E],[ct,W,N*E],[ct,W,N*It],L.col||"#46474a")}),[-1,1].forEach(function(Mt){var ct=st(Q),It=st(P),K=L.x+Mt*(L.hw+rt);R([K,Q,lt],[L.x,P,lt],[L.x,P,It],[K,Q,ct],L.edge,[[0,0],[0,ot],[Math.abs(lt-It)/10,ot],[Math.abs(lt-ct)/10,0]])})})}),m.add(v.mesh(ie(u.color,{map:i.roofTex(u.tex||"tile"),side:be,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,p){var S=u*s/2,f=p.E||o,g=p.rh||0,b=p.y0===void 0?-e.z:p.y0,M=a/2,v=g/M,E=p.par?2:0;if(l.quad([S,b,M],[S,b,-M],[S,f+E,-M],[S,f+E,M],p.col),g&&l.tri([S,f+E,-M],[S,f+g+E,0],[S,f+E,M],p.col),p.plinth){var y=S+u*.15;l.quad([y,b,M],[y,b,-M],[y,p.ph||8,-M],[y,p.ph||8,M],p.plinth)}p.num&&m.num(p.num,S+u*.5,f-(p.ny||6),p.nz===void 0?M-9:p.nz,u,p.ns),p.par&&[-1,1].forEach(function(_){var x=M+(p.pe===void 0?1.4:p.pe),C=f+E-(x-M)*v;l.slab([S-u*1.5,C,_*x],[S+u*.02,C,_*x],[S+u*.02,f+g+E,0],[S-u*1.5,f+g+E,0],3.4,p.col),l.slab([S-u*1.8,C+.75,_*(x+.2)],[S+u*.5,C+.75,_*(x+.2)],[S+u*.5,f+g+E+.75,0],[S-u*1.8,f+g+E+.75,0],.75,p.par)})},m.num=function(u,p,S,f,g,b){b=b||1;var M=new Re(new In(11.6*b,8.7*b),ie("#ffffff",{map:i.numTex(u),transparent:!0,side:be}));M.position.set(p,S,f),M.rotation.y=g*Math.PI/2,M.castShadow=!1,M.userData.keep=1,m.add(M)},m.chimney=function(u,p,S,f,g,b,M){var v=(n.rh||14)/(a/2),E=o+(n.rh||14)-Math.abs(p)*v;if(l.box(u-S/2,u+S/2,E-6,E+g,p-f/2,p+f/2,b),l.box(u-S/2-.5,u+S/2+.5,E+g,E+g+.9,p-f/2-.5,p+f/2+.5,M||"#3a3634"),i.brick&&b==="#8a5a48")for(var y=-S/2+.8;y<S/2;y+=1.6)l.box(u+y-.2,u+y+.2,E-5,E+g,p-f/2-.12,p+f/2+.12,"#5d3b30")},m.terraces=function(u,p,S,f){f=f||{};var g=f.y||0,b=u*a/2,M=function(v,E,y,_,x,C,A,R){var N=b+u*x,q=b+u*C;l.box(Math.min(v,E),Math.max(v,E),y,_,Math.min(N,q),Math.max(N,q),A,R)};p.forEach(function(v){var E=m.sideU(u,v[0]),y=m.sideU(u,v[1]),_=Math.max(1,Math.round(Math.abs(y-E)/(f.step||16)));M(E,y,g,g+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&M(E,y,g,g+.85,f.deck||5,S,"#6d9a4a","#79a854");for(var x=0;x<=_;x++){var C=E+(y-E)*x/_;M(C-.35,C+.35,g,g+(f.ph||5),0,f.pd||S,f.part||"#e9e7e2")}f.hedge&&M(E,y,g,g+f.hedge,S-2.8,S,"#47702f","#5a8a3a"),f.front&&sn(m.rail(f.front),[E,g+.8,b+u*S],[y,g+.8,b+u*S],f.fh||4.6)})},m.cage=function(u,p,S,f){var g=u*s/2,b="#34373a",M=function(_){return g+u*_},v=function(_,x,C,A,R,N){l.box(Math.min(M(_),M(x)),Math.max(M(_),M(x)),C,A,R,N,b)};[-1.1,1.1].forEach(function(_){v(1,1.35,S,f,p+_-.16,p+_+.16)});for(var E=S+1;E<f;E+=1.5)v(1.05,1.25,E,E+.22,p-1.1,p+1.1);for(var y=S+8;y<=f;y+=3.4)v(1,4,y,y+.3,p-1.7,p-1.45),v(1,4,y,y+.3,p+1.45,p+1.7),v(3.8,4.05,y,y+.3,p-1.7,p+1.7);[-1.6,0,1.6].forEach(function(_){v(3.8,4.05,S+8,f,p+_-.12,p+_+.12)})},m.fire=function(u,p,S,f,g){var b=u*s/2,M="#2b2e32",v=function(F){return b+u*F},E=6.4,y=3.1,_=function(F,D,H,z,L,B){l.box(Math.min(v(F),v(D)),Math.max(v(F),v(D)),H,z,Math.min(L,B),Math.max(L,B),M)},x=function(F,D,H,z,L,B,et){l.bar([v(F),D,H],[v(z),L,B],et,M)};function C(F,D,H,z,L,B){B=B===void 0?L:B,[2.4,4.6].forEach(function(W){x(F,L+W,D,H,B+W,z,.3)});for(var et=0,X=Math.max(1,Math.round(Math.hypot(H-F,z-D)/5));et<=X;et++){var rt=et/X,lt=F+(H-F)*rt,V=D+(z-D)*rt,P=L+(B-L)*rt;x(lt,P,V,lt,P+4.7,V,.32)}}function A(F,D){x(.2,D-6,F,E-.5,D-.4,F,.5)}if(f.length<2){_(.2,E,f[0]-.5,f[0],p,S),C(E,p,E,S,f[0]),C(.3,p,E,p,f[0]),C(.3,S,E,S,f[0]),A(p+1,f[0]),A(S-1,f[0]);return}var R=g>0?p:S,N=g>0?S:p,q=N>R?1:-1;f.forEach(function(F,D){if(!D){_(.2,E,F-.5,F,R-q*1,R+q*8.5),C(E,R-q,E,R+q*4.5,F),C(.3,R-q,E,R-q,F),C(.3,R+q*8.5,y,R+q*8.5,F),A(R,F),A(R+q*7.5,F);return}_(.2,y,F-.5,F,R,N),_(y,E,F-.5,F,N-q*9,N),C(E,N-q*9,E,N,F),C(.3,N,E,N,F),C(y,R+q*6,y,N-q*9,F),A(N-q,F),A(N-q*8,F),D<f.length-1?(_(y,E,F-.5,F,R,R+q*5.5),C(E,R,E,R+q*5,F),C(.3,R,E,R,F),A(R+q,F)):C(.3,R,y,R,F);for(var H=f[D-1],z=R+q*5.2,L=N-q*9,B=9,et=0;et<B;et++){var X=(et+.5)/B,rt=z+(L-z)*X,lt=H+(F-H)*X;_(y+.3,E-.2,lt,lt+.3,rt-.8,rt+.8)}[y+.25,E-.15].forEach(function(V){x(V,H,z,V,F,L,.5)}),C(E-.15,z,E-.15,L,H,F)})},m.pit=function(u,p,S,f,g){var b=u*s/2,M=function(x){return b+u*x},v=f-S,E=new Ue,y=_e(Math.round(v*7),Math.round(p*7),function(x,C,A){x.fillStyle="#2f3132",x.fillRect(0,0,C,A),g.forEach(function(R){for(var N=Math.max(4,Math.round(Math.abs(R[1]-R[0])/1.7)),q=R[1]>R[0]?1:-1,F=Math.abs(R[1]-R[0])/N,D=0;D<N;D++){var H=1-D/N,z=Math.round(62+118*H),L=R[0]-S+q*D*F;x.fillStyle="rgb("+z+","+Math.round(z*.97)+","+Math.round(z*.92)+")",x.fillRect(Math.min(L,L+q*F)*7,0,F*7+1,A),x.fillStyle="rgba(0,0,0,.35)",x.fillRect((q>0?L+F-.3:L-F)*7,0,2,A)}})},1,1,!0);E.quad([M(.1),.66,S],[M(.1),.66,f],[M(p),.66,f],[M(p),.66,S],[0,0],[1,0],[1,1],[0,1]),m.add(E.mesh(ie("#ffffff",{map:y,side:be}),!1)),l.box(Math.min(M(p),M(p+.8)),Math.max(M(p),M(p+.8)),0,1.3,S,f,"#a7a299","#b9b4aa");var _=m.rail("#2b2e32");sn(_,[M(p+.4),1.2,S],[M(p+.4),1.2,f],4.4),[S,f].forEach(function(x){g.some(function(C){return Math.abs(C[0]-x)<4})||(l.box(Math.min(M(0),M(p)),Math.max(M(0),M(p)),0,1.3,x-.4,x+.4,"#a7a299"),sn(_,[M(.2),1.2,x],[M(p+.4),1.2,x],4.4))})},m.stack=function(u,p,S,f,g,b,M,v){var E=a/2,y=n.rh,_=p*(S-g/2),x=p*(S+g/2),C=o+y*(1-(S+g/2)/E)-1,A=o+y+b;if(l.box(u-f/2,u+f/2,C,A,Math.min(_,x),Math.max(_,x),M),l.box(u-f/2-.5,u+f/2+.5,A,A+.8,Math.min(_,x)-.5,Math.max(_,x)+.5,v||"#26262a"),n.plank)for(var R=_;Math.abs(R-_)<g;R+=p*1.5)[-1,1].forEach(function(q){l.box(u+q*f/2-.12,u+q*f/2+.12,C,A,Math.min(R,R+p*.5),Math.max(R,R+p*.5),n.plank)});if(n.plank)for(var N=-f/2+.4;N<f/2;N+=1.3)[_,x].forEach(function(q){l.box(u+N,u+N+.5,C,A,q-.12,q+.12,n.plank)})},m.party=function(u,p,S){var f=a/2,g=n.rh,b=2.4,M=g/f;[-1,1].forEach(function(v){l.slab([u-p/2,o-b*M+1.9,v*(f+b)],[u+p/2,o-b*M+1.9,v*(f+b)],[u+p/2,o+g+2.1,0],[u-p/2,o+g+2.1,0],1.6,S)})},m.strip=function(u,p,S,f,g,b,M){var v=(p+S)/2,E=u>0?p-s/2:s/2-p,y=u>0?S-s/2:s/2-S,_=u*a/2,x=u*(a/2+g);l.box(Math.min(E,y),Math.max(E,y),f-1.3,f,Math.min(_,x),Math.max(_,x),b);var C=m.rail(M||n.rail||"#2f3133");sn(C,[E,f,x-u*.2],[y,f,x-u*.2],4.7),[E,y].forEach(function(A){sn(C,[A,f,_],[A,f,x],4.7)})},m.boards=function(u,p,S,f,g,b){var M=m.sideU(u,p),v=m.sideU(u,S),E=u*(a/2+f);if(M>v){var y=M;M=v,v=y}l.box(M,v,g,g+1.4,E-.5,E+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(A){l.box(M,v,g+A,g+A+.75,E-.2,E+.2,b)});for(var _=0,x=Math.max(1,Math.round((v-M)/9));_<=x;_++){var C=M+(v-M)*_/x;l.box(C-.3,C+.3,g,g+6.2,E-.4,E+.4,b)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var p=c[u].mesh(zs(u),!1);p.receiveShadow=!1,p.userData.keep=1,m.add(p)}),{group:h,meshes:d,top:o+(n.rh||14)}},m}function Xr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var d=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(d-t),r+17),p=Math.min(c(m-t),r+17),S=r+(h[2]?.7:1.4);function f(M){n.beginPath(),n.moveTo(i.x(d+M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(p-M)),n.lineTo(i.x(d+M),i.y(u-M)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),Qn(n,i.x(d),i.y(Math.max(u,p)),h[1]*i.S,(Math.max(u,p)-S)*i.S,e.dark),n.restore();var g=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),b=Math.min(u,p)-1.6;i.rect(g-.22,g+.22,S,h[2]?Math.min(b,r+9.6):b+1.4,l),b>r+8&&i.rect(d,m,Math.min(b,r+9.4),Math.min(b,r+9.4)+.45,l),i.rect(d,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Yr(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function ks(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||Hr,acc:t||ui,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function Dv(i,t,e){var n=Mr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,Hr);var p=a.map(function(S,f){return[f?(a[f-1]+S)/2:0,f<13?(S+a[f+1])/2:1]});a.forEach(function(S,f){o[f]||u.rect(p[f][0]*r,p[f][1]*r,At,At*4,dn),(f===6||f===7)&&u.rect(p[f][0]*r,p[f][1]*r,At*2,At*3,ui)}),a.forEach(function(S,f){for(var g=0;g<5;g++)(g||f>2)&&u.opening("d",S*r,g*At,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,p){for(var S=1;S<5;S++)S===1&&p<3||n.balcony(1,u*r,S*At+.6,12.6,o[p]?4:5.4,o[p]?"#4b4744":p===3||p===10?ui:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(p){n.fin(1,a[u]*r+p*6.8,u===1?At:0,s,2.6,"#38342f",1.4)})}),lu(n,i,-r/2-4,mc(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),sn(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[mc(r),12.6,n.zs+8.6],4.7),sn(n.rail("#2f3133"),[mc(r),12.6,n.zs],[mc(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],d=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,Hr),u.rect(0,r,At,At*4,dn),c.forEach(function(p,S){for(var f=S===3||S===10,g=0;g<5;g++)f?g&&u.opening("t",p*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:g*At+1,y1:g*At+11,md:g*At+4.6,two:1}):u.opening("d",p*r,g*At,{frame:"#f4f4f2",dark:2});f&&u.door(p*r,0,{portal:"#ffffff"})}),h.forEach(function(p){Xr(u,p*r,ks(s))})},18);d.q(0,r,0,s,0),h.forEach(function(u){Yr(d,u*r,ks(s),.2),n.balcony(-1,u*r,s+.4,23,6,ui),n.fin(-1,u*r,s,s+11,5.8,ui,1.4)}),d.done(),c.forEach(function(u,p){if(p===3||p===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var S=1;S<5;S++)n.balcony(-1,u*r,S*At+.6,12.6,5.4,p===2||p===4?ui:p>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:Wr,edge:"#2c2527",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Hr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),Jd(n,1,-4,26);var m=r/2+2;return n.sol.box(m,m+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(m+.85,m+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(m+1.05,m+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(m-2,m,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,p){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#453430","#2d211e"),p%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#453430","#2d211e"),n.stack(u[0]*r+1.5,-1,9,2.8,p%2?9:6,3.8,"#453430","#2d211e")}),n.done()}function mc(i){return-i/2+.212*i}function lu(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,d=i.S,m=o>a?1:-1,u=function(g){return _e(Math.max(64,Math.round(g*d)),Math.round(h*d),function(b,M,v){b.fillStyle=l.fascia,b.fillRect(0,0,M,v);var E=l.fh*d;Qn(b,0,E,M,v-E-.7*d,l.glass||!0),b.fillStyle=l.frame||"#26282b";for(var y=0;y<=g;y+=l.mull)b.fillRect(y*d-d*.25,E,d*.5,v);b.fillRect(0,E+(v-E)*.24,M,d*.35),b.fillRect(0,v-.8*d,M,d),l.draw&&g>40&&l.draw(b,d,g,h)},1,1,!0)},p=new Ue;p.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(p.mesh(ie("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:be})));var S=new Ue,f=Math.abs(o-a);[e,n].forEach(function(g){S.quad([g,r,a],[g,r,o],[g,s,o],[g,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(S.mesh(ie("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:be}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function Nv(i,t,e){var n=Mr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,Hr),f.rect(0,r,At,At*4,dn),a.forEach(function(g,b){for(var M=0;M<5;M++)o[b]?M&&f.opening("t",g*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:M*At+1,y1:M*At+11,md:M*At+4.6,two:1}):f.opening("d",g*r,M*At,{frame:"#f4f4f2",dark:2,w:7});o[b]&&f.door(g*r,0,{portal:"#ffffff"})}),c.forEach(function(g){Xr(f,g*r,ks(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Yr(h,f*r,ks(s),.2),n.balcony(1,f*r,s+.4,23,6,ui),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,g){if(o[g]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var b=1;b<5;b++)n.balcony(1,f*r,b*At+.6,12.4,5.4,l[g]?ui:b===4&&g<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var d="t d p d t d p d t d p d t".split(" "),m=[];d.forEach(function(f){for(var g=f==="t"?3:f==="p"?2:1,b=0;b<g;b++)m.push([f,b])});var u=m.length,p=r/u,S=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,Hr),m.forEach(function(g,b){g[0]!=="d"&&f.rect(b*p,(b+1)*p,At,At*4,dn),g[0]==="p"&&f.rect(b*p,(b+1)*p,At*2,At*3,ui)}),m.forEach(function(g,b){for(var M=0;M<5;M++)f.opening("d",(b+.5)*p,M*At,{frame:"#f4f4f2",dark:2,w:7})})});return S.q(0,r,0,s,0),S.done(),m.forEach(function(f,g){for(var b=1;b<5;b++)n.balcony(-1,(g+.5)*p,b*At+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?ui:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(M){n.fin(-1,(g+M)*p,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:p,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:Wr,edge:"#2c2527",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Hr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:At,num:"45",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),Hv(n,f),Jd(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,g){var b=g%3?15:9;n.stack(f*r,-1,b/2+4,2.8,b,3.8,"#453430","#2d211e"),g%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#453430","#2d211e"),[1,5,9].includes(g)||n.stack(f*r+2,1,7,2.8,7,3.8,"#453430","#2d211e")}),n.done()}function Uv(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=Mr(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var d=c.H,m=d-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var p="#e6e3de",S="#77716b",f="#b9652a",g=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function b(L,B,et){var X=B[1];L.opening(X==="v"?"v":"a",B[0]*h,et*At,{frame:p,dark:2,flip:X==="b"})}var M=c.side(1,c.zs,function(L){L.rect(0,h,0,d,dn),L.rect(.7144*h,.779*h,At,At*3,f),g.forEach(function(B){for(var et=0;et<4;et++)b(L,B,et)})});M.q(0,h,0,d,0),M.done();function v(L,B,et){for(var X=0;X<4;X++){for(var rt=X*At+.6,lt=0;lt+1<B.length;lt++)c.balcony(L,(B[lt]+B[lt+1])/2*h,rt,(B[lt+1]-B[lt])*h,5.4,X&&et[lt]?ui:"#f1efea",S,{open:1});[B[0],B[B.length-1]].forEach(function(P,W){var Q=P*h+(W?-.15:.15),st=L>0?Q-h/2:h/2-Q;sn(c.rail(S),[st,rt,L*n/2],[st,rt,L*(n/2+5.4)],4.7)})}for(var V=1;V+1<B.length;V++)c.fin(L,B[V]*h,0,d,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,At,At*3+.6,5.6,f,1.3),c.fin(1,.7144*h,At,At*3,5.2,f,.8),c.fin(1,.779*h,At,At*3,5.2,f,.8);var E=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],y=[.292,.72],_=c.side(-1,c.zy,function(L){L.rect(0,h,0,d,dn),[[.2423,.295],[.7207,.772]].forEach(function(B){L.rect(B[0]*h,B[1]*h,0,d,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(B){L.stripes(B[0]*h,B[1]*h,0,d,u,"#443829",1.4)}),E.forEach(function(B){for(var et=0;et<4;et++)if(B[1]==="s"){var X=B[0]*h,rt=et*At+1.6;L.rect(X-2.9,X+2.9,rt,rt+7.6,p),Qn(L.g,L.x(X-2.5),L.y(rt+7.2),2.3*L.S,6.8*L.S,2),Qn(L.g,L.x(X+.2),L.y(rt+7.2),2.3*L.S,6.8*L.S,2)}else b(L,B,et)}),y.forEach(function(B){Xr(L,B*h,ks(m,ui,dn,p))})},18);_.q(0,h,0,d,0),y.forEach(function(L){Yr(_,L*h,ks(m),.2),c.balcony(-1,L*h,m+.4,31,6.4,"#f1efea",S),c.fin(-1,L*h,m,m+13,6,ui,1.4)}),_.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,At*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:Wr,edge:"#2c2527",end0:.5,end1:.5,gables:y.map(function(L){return{sd:-1,x:c.sideU(-1,L),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#3a2826",col:dn}})}),[-1,1].forEach(function(L){c.end(L,{col:"#eceae6",rh:15.4,num:"41",par:"#352b2b",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(L){for(var B=0;B<L[1];B++)c.chimney(L[0]*h+(B-1)*1.2,11-B*6.4,3.3,3.5,5.4-(B===1?1.4:0),"#453430","#2d211e");L[1]>1&&c.chimney(L[0]*h+5,5,3.3,3.5,5,"#453430","#2d211e")});var x=_e(Math.round(h*c.S),Math.round(l*c.S),function(L,B,et){var X={S:c.S,H:l,top:0,g:L,x:Bi.prototype.x,y:Bi.prototype.y,rect:Bi.prototype.rect,door:Bi.prototype.door};X.rect(0,h,0,l,"#857c74");function rt(V,P){X.rect(V*h-P/2-.4,V*h+P/2+.4,5.6,13.4,p),Qn(L,X.x(V*h-P/2),X.y(13),P*c.S,7*c.S,2),X.rect(V*h-.2,V*h+.2,5.6,13.4,p)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(V){X.rect(V[0]*h,V[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(V){X.rect(V[0]*h,V[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(V){rt(V,6)}),X.rect(.15*h,.192*h,0,15.2,"#6b523c");for(var lt=1;lt<15;lt+=1.1)X.rect(.15*h,.192*h,lt,lt+.16,"#523d2c");X.rect(.192*h,.199*h,0,15.2,"#7c3a2c"),X.rect(.199*h,.238*h,0,15.2,"#e6a22e"),X.rect(.715*h,.775*h,0,15.2,"#e6a22e"),X.door(.171*h,0,{portal:"#d9d6d1",h:10.4,w:5}),X.door(.219*h,0,{portal:"#d9d6d1",h:11,w:5.6}),X.door(.25*h,0,{portal:"#857c74",h:10,w:4}),X.door(.665*h,0,{portal:"#857c74",h:10,w:4}),X.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),C=new Ue;C.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(C.mesh(ie("#ffffff",{map:x,side:be}))),[[.206,23],[.712,35]].forEach(function(L){var B=h/2-L[0]*h,et=B-L[1]/2,X=B+L[1]/2,rt=c.zy,lt=rt-10.4,V=-l+15.2,P="#f4f2ee",W=function(st,ot,Mt,ct,It,K,I,G){c.sol.box(st,ot,Mt,ct,Math.min(It,K),Math.max(It,K),I,G)};W(et,X,V,V+1.3,lt,lt+1,P),W(et,X,V,V+1.3,rt-.8,rt,P),W(et,et+1,V,V+1.3,rt,lt,P),W(X-1,X,V,V+1.3,rt,lt,P);for(var Q=et+1.4;Q<X-1.4;Q+=1.5)W(Q,Q+.7,V+.3,V+.9,rt-.8,lt+1,"#4a4440");W(et,et+1.1,-l,V,lt,lt+1.1,P),W(et-1,X+1,-l,-l+.7,rt,lt-.6,"#c9c5bc","#d9d5cc")});var A=c.zs+e.wid-n,R=-l,N=24,q=_e(2048,Math.round(N*2048/h),function(L,B,et){var X=B/h,rt=function(W){return et-W*X};L.fillStyle="#62564b",L.fillRect(0,0,B,et),L.fillStyle="#4b423a";for(var lt=0;lt<B;lt+=15*X)L.fillRect(lt,0,2,et);L.fillRect(0,rt(18.6),B,2),Qn(L,0,rt(13.4),B,12.6*X,3),L.fillStyle="#3f3833";for(var V=0;V<=26;V++)L.fillRect(V*B/26-2,rt(13.4),V%4?4:16,13.4*X);L.fillRect(0,rt(13.6),B,5),L.fillRect(0,rt(10.6),B,3);function P(W,Q){L.fillStyle="#93693f",L.fillRect(W*B,rt(13.4),(Q-W)*B,13.4*X),L.fillStyle="rgba(50,30,15,.35)";for(var st=0;st<13;st+=1)L.fillRect(W*B,rt(st),(Q-W)*B,2)}L.fillStyle="#4b423a",L.fillRect(0,rt(2.2),.81*B,2.2*X),P(.283,.362),[.2,.445].forEach(function(W){P(W-.021,W+.021),L.fillStyle="#2d2824",L.fillRect((W-.021)*B,rt(13.4),.042*B,3*X),L.fillRect((W-.012)*B,rt(10.4),.024*B,10.4*X),Qn(L,(W-.0095)*B,rt(9.6),.019*B,9.2*X,3),L.fillStyle="#d7dadb",L.fillRect((W-.008)*B,rt(6.2),3,3*X),L.font="700 "+2*X+"px Arial, sans-serif",L.textAlign="center",L.textBaseline="middle",L.fillText("\u21166",W*B,rt(12))}),L.strokeStyle="#cfd3d4",L.lineWidth=3,L.strokeRect(.862*B,rt(10),.093*B,10*X),L.fillStyle="#cfd3d4",[.893,.924].forEach(function(W){L.fillRect(W*B-1,rt(13),3,13*X)}),L.fillStyle="#f4f4f2",L.font="700 "+4.6*X+"px Arial, sans-serif",L.textAlign="right",L.textBaseline="middle",L.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",B*.985,rt(18.8))},1,1,!0),F=new Ue,D=_e(1024,192,function(L,B,et){var X=et/N;L.fillStyle="#62564b",L.fillRect(0,0,B,et),Qn(L,0,et-13.4*X,B,12.6*X,3),L.fillStyle="#3f3833";for(var rt=0;rt<=8;rt++)L.fillRect(rt*B/8-4,et-13.4*X,8,et);L.fillRect(0,et-13.6*X,B,5)},1,1,!0);F.quad([-h/2,R,A],[h/2,R,A],[h/2,R+N,A],[-h/2,R+N,A],[0,0],[1,0],[1,1],[0,1]),c.add(F.mesh(ie("#ffffff",{map:q,roughness:.4,metalness:.1,side:be})));var H=new Ue;[-1,1].forEach(function(L){H.quad([L*h/2,R,c.zs-1],[L*h/2,R,A],[L*h/2,R+N,A],[L*h/2,R+N,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(H.mesh(ie("#ffffff",{map:D,roughness:.4,metalness:.1,side:be}))),c.sol.quad([-h/2,R+N-4,c.zs],[h/2,R+N-4,c.zs],[h/2,R+N-4,A],[-h/2,R+N-4,A],"#5d534b"),c.sol.box(-h/2,h/2,R+N-4,R+N,A-1.4,A-.1,"#6b5f54"),[-1,1].forEach(function(L){c.sol.box(L*h/2-.7,L*h/2+.7,R+N-4,R+N,c.zs,A-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,R+N-1,R+N+8,A-14,A-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(L){c.sol.box(L[0],L[0]+14,R+N-4,R+N+1.5,c.zs+L[1],c.zs+L[1]+8,"#a7abad")});var z=new Re(new In(37,14.4),ie("#ffffff",{map:_e(740,288,function(L,B,et){L.clearRect(0,0,B,et),L.font="italic 900 262px Arial, sans-serif",L.textAlign="center",L.textBaseline="middle",L.lineJoin="miter",L.lineWidth=14,L.fillStyle=L.strokeStyle="#8f1109";for(var X=18;X>0;X-=2)L.fillText("\u0410\u0422\u0411",B/2+X,et*.53+X*.5),L.strokeText("\u0410\u0422\u0411",B/2+X,et*.53+X*.5);L.fillStyle=L.strokeStyle="#ee2418",L.fillText("\u0410\u0422\u0411",B/2-4,et*.53),L.strokeText("\u0410\u0422\u0411",B/2-4,et*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return z.position.set(h/2-20,R+N+5,A+.5),z.userData.keep=1,c.add(z),[.2-.5,.445-.5].forEach(function(L){c.sol.box(L*h-5.4,L*h+5.4,R,R+.7,A,A+4.4,"#cbc6bc","#d8d3c9"),c.sol.box(L*h-7,L*h+7,R+13.5,R+14.2,A,A+6,"#9a7046","#4b423a")}),c.sol.box(.36*h,.456*h,R,R+.6,A,A+5,"#cbc6bc","#d8d3c9"),c.sol.box(h/2,h/2+5,R+13.5,R+14.2,A-34,A-21,"#9a7046","#4b423a"),c.sol.box(h/2+.02,h/2+.3,R,R+13.4,A-32,A-23,"#93693f"),c.sol.box(h/2+.2,h/2+.45,R,R+10,A-30,A-25,"#2d2824"),c.done()}var Fv={frame:"#f7f7f5",dark:4};function vn(i){return Object.assign({},Fv,i)}function Ov(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,d=a+l[1]*n,m=e+r*.3,u=c===1||c===2;[[e,m-.22],u?[m+.22,e+r*.84]:[m+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(p){p&&Qn(o,i.x(h+(u?.3:0)),i.y(p[1]),(d-h-(u?.6:0))*i.S,(p[1]-p[0])*i.S,4)})})}function Bv(i,t,e){var n=16.4,r=Mr(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d=17.4,m=30.4,u=3.8,p=a+16.4,S="#f1efea",f=-s/2,g=13.2,b=16.5,M=21,v="#434b55",E=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function y(P,W){for(var Q=0;Q<4;Q++)P.opening("e",W*s,Q*At+.3,vn({w:8.8,hh:10.6}))}function _(P,W){P.rect(W-(m-d)/2,W+(m-d)/2,0,p,dn);for(var Q=0;Q<5;Q++)P.opening("e",W,Q*At+(Q===4?1.4:.3),vn({w:7.6,hh:10.6}));P.rect(W+5.2,W+5.7,0,p-2,"#dcdad5")}var x=r.side(1,r.zs,function(P){P.rect(0,s,0,a,dn),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(Q){P.rect(Q[0]*s,Q[1]*s,At*3,a,h),P.rect(Q[0]*s,Q[1]*s,0,At-1,h)}),E.forEach(function(Q){var st=Q[1]*s;if(Q[0]==="r")for(var ot=1;ot<4;ot++)P.rect(st-6.6,st+6.6,ot*At,ot*At+12.2,gc)}),P.rect(.7705*s,.7785*s,At*2,a,"#e8c420"),E.forEach(function(Q){if(Q[0]==="c")return y(P,Q[1]);for(var st=0;st<4;st++)P.opening(Q[0]==="h"&&st?"h":"e",Q[1]*s,st*At,vn({w:Q[0]==="h"&&st?7.4:9.2}))});for(var W=0;W<4;W++)P.opening("h",d-4.4,W*At,vn({w:6.8,flip:1}));_(P,(d+m)/2)},17);x.q(m-.1,s,0,a,0),x.q(7,d+.1,0,a,0),x.q(d,m,0,p,u),E.forEach(function(P){var W=P[1]*s;P[0]==="c"&&(x.q(W-7,W+7,0,a-1.2,2.6),r.sol.box(W-s/2-7,W-s/2+7,0,a-1.25,r.zs,r.zs+2.55,dn))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(P){for(var W=1;W<4;W++)r.strip(1,P[0]*s,P[1]*s,W*At+.5,5.2,S)}),x.done();var C=-s/2+.373*s,A=-s/2+.562*s;lu(r,i,f-g,C,-13,-.05,r.zs-1,r.zs+b,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(P,W,Q){[[.27,5],[.58,5],[.83,5]].forEach(function(st){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(ot,Mt){P.fillStyle=ot,P.fillRect((st[0]*Q+Mt*4)*W,1.1*W,3.6*W,.7*W)})}),P.fillStyle="#e02a2e",P.font="900 "+2.7*W+"px Arial",P.textBaseline="middle",P.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*W,1.5*W),P.fillStyle="#e9ecee",[30,33.6].forEach(function(st){P.fillRect(st*W,4*W,.3*W,9*W)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(st){P.fillStyle=st[1],P.fillRect(st[0]*W,6*W,3*W,4*W)})}}),r.sol.quad([f-g,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-g,-.02,r.zs],"#bcb7ad"),r.sol.box(f-g+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-g+.4,r.zy+.4],[f-g+.4,r.zs+b-.4]],[[f-g+.4,r.zs+b-.4],[C,r.zs+b-.4]],[[f-g+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(P){sn(r.rail("#2f3133"),[P[0][0],0,P[0][1]],[P[1][0],0,P[1][1]],4.7)});var R=f-g-.08,N=_e(Math.round((l+b)*r.S),Math.round(13*r.S),function(P,W,Q){var st={S:r.S,g:P,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(ct){return(13-ct)*this.S}},ot=l/2;st.rect(0,l+b,0,13,"#43474d"),st.rect(0,l+b,12,13,"#2c2f34"),st.rect(ot-33,ot-17,0,10.6,"#30343a"),st.rect(ot-32,ot-17.8,0,10,"#1b1d20"),st.rect(ot-32,ot-17.8,7,10,"#3c4148");for(var Mt=7.4;Mt<10;Mt+=.7)st.rect(ot-32,ot-17.8,Mt,Mt+.15,"#2c3036");[[ot-7,8,11.6,6.6],[ot-7,.8,7.6,6.6],[ot+19,7.4,11.6,5.4],[ot+33,7.4,11.4,5]].forEach(function(ct){st.rect(ct[0],ct[0]+ct[3],ct[1],ct[2],"#d9dcdc"),P.fillStyle="#5d6368",P.beginPath(),P.arc(st.x(ct[0]+ct[3]*.4),st.y((ct[1]+ct[2])/2),Math.min(ct[2]-ct[1],ct[3])*.36*st.S,0,7),P.fill()})},1,1,!0),q=new Ue;q.quad([R,-13,r.zy],[R,-13,r.zs+b],[R,0,r.zs+b],[R,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(q.mesh(ie("#ffffff",{map:N,side:be}))),lu(r,i,C,A,-13,4.2,r.zs-1,r.zs+b+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(P,W,Q){P.strokeStyle="rgba(120,95,50,.35)",P.lineWidth=Math.max(1,.1*W);for(var st=0;st<Q;st+=4.4)P.beginPath(),P.moveTo(st*W,0),P.lineTo(st*W,6.4*W),P.stroke();P.beginPath(),P.moveTo(0,3.2*W),P.lineTo(Q*W,3.2*W),P.stroke(),P.fillStyle="#1b1d20",P.fillRect(6*W,1.6*W,15*W,3*W),P.fillRect(27*W,1.6*W,12.6*W,3*W),P.fillStyle="#fff",P.font="900 "+2.2*W+"px Arial",P.textAlign="center",P.textBaseline="middle",P.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*W,3.2*W),P.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*W,3.2*W,11.6*W),P.fillStyle="#e8d9b0";for(var ot=7;ot<10;ot+=.9)P.fillRect(1.2*W,ot*W,(Q-14)*W,.42*W);P.fillStyle="#efb51e",P.fillRect((Q-6.6)*W,7*W,5.4*W,9.6*W),P.fillStyle="#f7f3e6",P.fillRect((Q-6.2)*W,7.4*W,4.6*W,1.7*W)}});var F=r.zs+b,D=C-27;r.sol.slab([D,-2.6,F],[C,-2.6,F],[C,-4.2,F+9],[D,-4.2,F+9],.5,"#eadfc8");for(var H=D;H<C-.1;H+=1.8)r.sol.box(H,H+1.5,-5.4,-4.2,F+8.8,F+9,H%3.6<1.8?"#f3ead7":"#dccfb2");[D+.4,(D+C)/2,C-.6].forEach(function(P){r.sol.box(P-.3,P+.3,-13,-4.4,F+8.2,F+8.8,"#8a7a5e"),r.sol.box(P-1.3,P+1.3,-11,-5,F+8,F+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var z=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],L=[.232,.735],B={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},et=r.side(-1,r.zy,function(P){P.rect(0,s,0,a,dn),[[.424,.4975],[.5025,.572]].forEach(function(Q){P.rect(Q[0]*s,Q[1]*s,At*3,a,h),P.rect(Q[0]*s,Q[1]*s,0,At-1,h)}),L.forEach(function(Q){var st=Q*s;P.rect(st-25,st+25,At*3,a,h),P.rect(st-6,st+6,At*.95,a,gc),P.rect(st-8.6,st+8.6,0,At*.95,"#fbfbfa"),Xr(P,st,B)}),z.forEach(function(Q){var st=Q[1]*s;if(Q[0]==="c")return y(P,Q[1]);if(Q[0]==="t")Zd(P,st,4),P.door(st,0,{portal:"#ffffff",w:6.4});else for(var ot=0;ot<4;ot++)P.opening(Q[0],st,ot*At,vn({w:Q[0]==="h"?7.4:9.6,flip:Q[2]}))});for(var W=0;W<4;W++)P.opening("h",s-d+4.4,W*At,vn({w:6.8}));_(P,s-(d+m)/2)},19);et.q(0,s-m+.1,0,a,0),et.q(s-d-.1,s-7,0,a,0),et.q(s-m,s-d,0,p,u),L.forEach(function(P){Yr(et,P*s,B,.2),r.strip(-1,P*s-11.3,P*s+11.3,o+.4,5.6,S),r.entrance(-1,P*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),z.forEach(function(P){var W=P[1]*s,Q=s/2-W;P[0]==="c"&&(et.q(W-7,W+7,0,a-1.2,2.6),r.sol.box(Q-7,Q+7,0,a-1.25,r.zy-2.55,r.zy,dn))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(P){for(var W=1;W<4;W++)r.strip(-1,P[0]*s,P[1]*s,W*At+.5,5.2,S)}),et.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var X=_e(Math.round(M*2*12),Math.round((a+4)*12),function(P,W,Q){var st={S:12,g:P,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(ot){return(a+4-ot)*this.S}};st.rect(0,M*2,0,a+4,dn),[-1,1].forEach(function(ot){for(var Mt=0;Mt<4;Mt++)Ov(st,M+ot*11.4,Mt*At+.7,14,11.2,c)})},1,1,!0),rt=new Ue;rt.quad([f-.05,0,-M],[f-.05,0,M],[f-.05,a+4,M],[f-.05,a+4,-M],[0,0],[1,0],[1,1],[0,1]),r.add(rt.mesh(ie("#ffffff",{map:X,side:be}))),r.sol.box(f,f+d,0,a+4,-M,M,dn,"#8d9092"),r.sol.box(f+d,f+m,0,p,r.zy-u+.05,r.zs+u-.05,dn,"#8d9092"),r.sol.box(f+d-.3,f+m+.3,p,p+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(P){var W=function(ut,mt){return[Math.min(P*ut,P*mt),Math.max(P*ut,P*mt)]},Q=W(M-.2,l/2-.05),st=W(M,l/2+4.6);r.sol.box(f+7,f+d+.2,0,a-1.4,Q[0],Q[1],dn);for(var ot=1;ot<4;ot++)r.sol.box(f-2.2,f+d,ot*At-1.2,ot*At,st[0],st[1],"#f4f3f0"),sn(r.rail("#2f3133"),[f-2,ot*At,P*M],[f-2,ot*At,P*(l/2+4.4)],4.7),sn(r.rail("#2f3133"),[f-2,ot*At,P*(l/2+4.4)],[f+d,ot*At,P*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+d,a-1.6,a+4.8,st[0],st[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+d,a+4.8,a+5.2,st[0]-.2,st[1]+.2,"#5b5f64");var Mt=3.1,ct=18.3,It=At*3-1.4,K=a+15.3,I=f-3,G=function(ut,mt,bt,Lt,Dt,j,fe){var Nt=W(Dt,j);r.sol.box(ut,mt,bt,Lt,Nt[0],Nt[1],fe)};G(I,f,It,a+4,Mt,Mt+1.5,v),G(I,f,It,a+4,ct-1.5,ct,v),G(I,f,It,It+1.5,Mt,ct,v),G(I,f+4,a+4,K,Mt,Mt+1.5,v),G(I,f+4,a+4,K,ct-1.5,ct,v),G(I,f+4,K-1.4,K,Mt,ct,v),G(f-1.1,f-.1,a-.8,a+5,Mt+1.4,ct-1.4,"#3d444d"),G(f-2.4,f-1.6,a+.2,K-1.4,(Mt+ct)/2-.35,(Mt+ct)/2+.35,v);for(var w=a-.4;w<K-1.8;w+=1.18)G(f-2.3,f-1.4,w,w+.42,Mt+1.4,ct-1.4,"#4a525c");r.sol.bar([f-1.8,K-1.6,P*(P>0,ct-2)],[f+3.4,a+4.4,P*(ct-5)],.7,v),G(f+4,f+d,K-1.4,K,Mt,Mt+1.2,v),G(f+4,f+d,K-1.4,K,ct-1.2,ct,v);for(var k=f+1.2;k<f+d-.6;k+=1.5)G(k,k+.55,K-1,K-.35,Mt+1,ct-1,"#4a525c");for(var tt=a+5;tt<K-1.6;tt+=1.3)G(f+d-5.4,f+d,tt,tt+.45,ct-.9,ct-.5,"#4a525c")}),r.sol.box(f-1.1,f+2,At+.3,At*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,At*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+m,rh:n,ov:3.6,color:Wr,edge:"#2c2527",gutter:"#e9e9e6",end1:0,tex:"tile",gables:L.map(function(P){return{sd:-1,x:r.sideU(-1,P),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,At*1.2,a+16),r.fire(1,-18,-8,[At*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var lt=n/(l/2),V=function(P,W,Q,st,ot){for(var Mt=Math.round((W-P)/6.4),ct=0;ct<Mt;ct++){var It=P+(W-P)*ct/Mt+.12,K=P+(W-P)*(ct+1)/Mt-.12,I=[It,a+n-ot*lt+1.9,Q*ot],G=[K,a+n-ot*lt+1.9,Q*ot],w=[K,a+n-st*lt+1.9,Q*st],k=[It,a+n-st*lt+1.9,Q*st];Q>0?r.sol.slab(I,G,w,k,.5,ct%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(k,w,G,I,.5,ct%2?"#2a3a56":"#263450","#c9ced2")}};return V(f+m+22,f+m+66,1,24,38),V(f+m+72,f+m+104,1,24,38),V(-s/2+.53*s,-s/2+.64*s,1,24,38),V(-s/2+.66*s,s/2-8,1,24,38),V(s*.024,s*.108,-1,15,33),V(-s*.104,-s*.026,-1,15,33),V(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#4a3833"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(P){r.stack(P[0]*s,1,P[1],2.8,P[2],P[4],"#46322d","#2d211e"),P[3]&&r.stack(P[0]*s+4.4,1,P[1]-2,2.8,P[2]*.7,P[4]+.5,"#46322d","#2d211e"),r.stack(P[0]*s+2,-1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function Zd(i,t,e){for(var n=e-1;n>0;n--){var r=n*At;n===e-1?i.opening("t",t,0,vn({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,vn({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,vn({y0:r+1.2,y1:r+7}))}}function zv(i,t,e){var n=15,r=Mr(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d="#f1efea",m;function u(v,E){for(var y=0;y<3;y++)v.opening("e",E*s,y*At+.3,vn({w:8.8,hh:10.6}))}var p=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],S=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},g=r.side(1,r.zs,function(v){v.rect(0,s,0,a,dn),[[.437,.4975],[.5025,.563]].forEach(function(E){v.rect(E[0]*s,E[1]*s,At*2,a,h),v.rect(E[0]*s,E[1]*s,0,At-1,h)}),S.forEach(function(E){var y=E*s;v.rect(y-25,y+25,At*2,a,h),v.rect(y-6,y+6,At*.95,a,gc),v.rect(y-8.6,y+8.6,0,At*.95,"#fbfbfa"),Xr(v,y,f)}),p.forEach(function(E){var y=E[1]*s;if(E[0]==="c")return u(v,E[1]);if(E[0]==="t")Zd(v,y,3),v.door(y,0,{portal:"#ffffff",w:6.4});else for(var _=0;_<3;_++)v.opening(E[0],y,_*At,vn({w:E[0]==="h"?7.4:9.6,flip:E[2]}))})},18);g.q(0,s,0,a,0),S.forEach(function(v){Yr(g,v*s,f,.2),r.strip(1,v*s-11.3,v*s+11.3,o+.4,5.6,d),r.entrance(1,v*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),p.forEach(function(v){var E=v[1]*s;v[0]==="c"&&(g.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(E-s/2-7,E-s/2+7,0,a-1.25,r.zs,r.zs+2.55,dn))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(1,v[0]*s,v[1]*s,E*At+.5,5.2,d)}),g.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var b=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],M=r.side(-1,r.zy,function(v){v.rect(0,s,0,a,dn),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(E){v.rect(E[0]*s,E[1]*s,At*2,a,h),v.rect(E[0]*s,E[1]*s,0,At-1,h)}),b.forEach(function(E){var y=E[1]*s;if(E[0]==="r")for(var _=1;_<3;_++)v.rect(y-6.6,y+6.6,_*At,_*At+12.2,gc)}),b.forEach(function(E){if(E[0]==="c")return u(v,E[1]);for(var y=0;y<3;y++)v.opening(E[0]==="h"&&y?"h":"e",E[1]*s,y*At,vn({w:E[0]==="h"&&y?7.4:9.2}))})});return M.q(0,s,0,a,0),b.forEach(function(v){var E=v[1]*s,y=s/2-E;v[0]==="c"&&(M.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(y-7,y+7,0,a-1.25,r.zy-2.55,r.zy,dn))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(-1,v[0]*s,v[1]*s,E*At+.5,5.2,d)}),M.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"}),r.roof({rh:n,ov:3.6,color:Wr,edge:"#2c2527",gutter:"#e9e9e6",tex:"tile",gables:S.map(function(v){return{sd:1,x:r.sideU(1,v),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#4a3833"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(v){r.stack(v[0]*s,-1,v[1],3,v[2],7,"#46322d","#2d211e"),v[3]&&r.stack(v[0]*s+4.4,-1,v[1]-3,3,v[2]*.6,8,"#46322d","#2d211e"),Math.abs(Math.abs(v[0])-.245)>.1&&r.stack(v[0]*s+2,1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function kv(i,t,e){var n=Mr(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",d="#cb2418",m=14,u=r/m;function p(y,_){_.forEach(function(x){for(var C=1;C<3;C++)n.strip(y,x[0]*u+.3,x[1]*u-.3,C*At+.5,5.4,h);for(var A=Math.ceil(x[0]+.5);A<x[1];A++)n.fin(y,A*u,0,At*2+5.2,5.2,h,.8)})}var S={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(R){y.rect(R*u,(R+1)*u,At*2,s,l),y.rect(R*u,(R+1)*u,0,At-.8,l)}),[3,10].forEach(function(R){y.rect((R+.06)*u,(R+.94)*u,At,At*2-.9,d),y.rect((R+.06)*u,(R+.94)*u,At*2,s,d)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var _=0;_<m;_++)for(var x=0;x<3;x++){var C=S[_]||(_===3||_===10)&&x;y.opening(C?"h":"e",(_+.5)*u,x*At,vn({w:C?7.4:9.6,flip:_>6}))}y.rect(11.5*u-5.2,11.5*u+5.2,.5,11.4,"#f3f4f2");for(var A=1.2;A<11;A+=.9)y.rect(11.5*u-4.9,11.5*u+4.9,A,A+.14,"#cfd2d2")});f.q(0,r,0,s,0),f.done(),[1,2,5,6,8,12,13].forEach(function(y){var _=y*u-r/2,x=n.zs+5.1;n.sol.bar([_,At*2+5,x],[_,s-1.1,x],.34,"#26282c"),n.sol.bar([_,s-1.3,x],[_,s-1.3,n.zs],.34,"#26282c")});var g=new Ue;sn(g,[6*u-r/2+.6,.9,n.zs+8],[7*u-r/2-.9,.9,n.zs+8],4.6),sn(g,[7*u-r/2+.9,.9,n.zs+8],[8*u-r/2-.6,.9,n.zs+8],4.6);var b=g.mesh(ou("#ffffff"),!0);b.userData.keep=1,n.add(b),p(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var M=[3.5/14,10.5/14],v={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},E=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(A){y.rect(A*u,(A+1)*u,At*2,s,l)}),[6,7].forEach(function(A){y.rect(A*u,(A+1)*u,0,At-.8,l)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),M.forEach(function(A){var R=A*r;y.rect(R-24,R+24,At*2,s,l),Xr(y,R,v),y.rect(R-7.3,R+7.3,0,a,d),y.rect(R-2.9,R+2.9,At,a,c),y.opening("t",R,0,vn({w:4.4,y0:At*2-1.4,y1:At*2+9.6,md:At*2+2.6,two:1})),y.opening("t",R,0,vn({w:4.8,y0:At+.8,y1:At+7})),y.door(R,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<m;_++)if(!(_===3||_===10))for(var x={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],C=0;C<3;C++)y.opening(x?"h":"e",(_+.5)*u,C*At,vn({w:x?7.4:9.6,flip:_%2}))},19);return E.q(0,r,0,s,0),M.forEach(function(y){Yr(E,y*r,v,.2),n.strip(-1,y*r-11,y*r+11,a+.4,6,h),n.entrance(-1,y*r,0,{canopy:"#26292c",w:13,d:7})}),E.done(),p(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:Wr,edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:M.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(y){n.end(y,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(y,-3.5,At*1.25,s+16),n.fire(y,-9,-1,[At*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#3b3031"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(y){n.stack(y[0]*r,1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#3b3031","#292122"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(y){n.stack(y[0]*r,-1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.done()}function Gv(i,t,e){var n=Mr(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",d="#3f302b",m="#3b3e42",u="#2b2d30",p=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function S(y,_,x,C){y.stripes(_,x,C*At+.2,(C+1)*At-(C===2?0:.8),d,"#2f231f",1)}var f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,dn),[.206,.69].forEach(function(_){y.rect(_*r-6.4,_*r+6.4,0,At*2,l),y.rect(_*r-6.4,_*r+6.4,At*2,s,h)}),y.rect(.362*r,.513*r,0,At,"#5a5a5e"),y.rect(.362*r,.513*r,At,At*2,h),y.rect(.362*r,.513*r,At*2,s,l),y.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(_,x){y.rect(_*r-1.9,_*r+1.9,At,At*2,h),(x===1||x===2)&&y.rect(_*r-1.9,_*r+1.9,At*2,s,l)}),S(y,.031*r-6.4,.031*r-3.9,2),S(y,.4*r+3.9,.4*r+6.6,2),S(y,.475*r-6.6,.475*r-3.9,2),S(y,.93*r+3.9,.93*r+7.6,2),S(y,.93*r-7.4,.93*r-3.9,1),p.forEach(function(_,x){for(var C=0;C<3;C++)y.opening(_[0]==="e"||!C?"e":"h",_[1]*r,C*At,vn({w:_[0]==="e"?9.8:C?7.2:8.6,flip:x>6&&x%2}))})});f.q(0,r,0,s,0),f.done(),p.forEach(function(y){for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(1,y[1]*r-_,y[1]*r+_,x*At+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var g=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],b=[.26,.765],M={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,dn),y.rect(.442*r,.597*r,0,At-.6,d),y.rect(.505*r,.535*r,At*2,s,c),y.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),b.forEach(function(_){y.rect(_*r-22,_*r+22,0,s,c),Xr(y,_*r,M)}),g.forEach(function(_){if(_[0]==="n"){var x=_[1]*r,C=_[1]<.23||_[1]>.6&&_[1]<.74?-1:1;y.rect(x-6,x+6,At,At*2-.4,h),y.stripes(x-6,x+6,0,At-.8,d,"#2f231f",1)}_[0]==="e"&&y.rect(_[1]*r-5.2,_[1]*r+5.2,At*2-2,At*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(_){var x=g[_[0]][1]*r,C=_[1]>0;S(y,C?x-6.4:x+3.9,C?x-3.9:x+6.4,2),S(y,C?x+3.9:x-6.4,C?x+6.4:x-3.9,1)}),g.forEach(function(_,x){var C=_[1]*r;if(_[0]==="t")y.opening("t",C,0,vn({w:5.4,y0:25.6,y1:33.6,md:31})),y.opening("t",C,0,vn({w:5.4,y0:20.2,y1:23.8})),y.opening("t",C,0,vn({w:5.4,y0:13.4,y1:18.8})),y.door(C,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var A=0;A<3;A++)y.opening(_[0]==="e"||!A?"e":"h",C,A*At,vn({w:_[0]==="e"?9.8:A?7.2:8.6,flip:x%2}))})},19);v.q(0,r,0,s,0),b.forEach(function(y){Yr(v,y*r,M,.2),[-6.4,6.4].forEach(function(_){n.strip(-1,y*r+_-4,y*r+_+4,a+.4,3,m,u)}),n.entrance(-1,y*r,0,{canopy:"#26282b",w:9.5})}),g.forEach(function(y){if(y[0]!=="t")for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(-1,y[1]*r-_,y[1]*r+_,x*At+.4,3,m,u)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(y){n.boards(-1,y[0],y[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:Wr,edge:"#2c2527",end0:.5,end1:.5,gables:b.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(y){n.end(y,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:y<0?27:-14,pe:3.2}),n.fire(y,-13,17,[7,17.5,29.5],y<0?1:-1),n.cage(y,y<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var E=new Re(new In(8.4,6),ie("#ffffff",{map:_e(224,160,function(y,_,x){y.fillStyle="#2b2e32",y.fillRect(0,0,_,x),y.fillStyle="#f7f7f5",y.fillRect(6,6,_-12,x-12),y.strokeStyle="#a02034",y.lineWidth=5,y.beginPath(),y.moveTo(24,62),y.lineTo(78,26),y.lineTo(200,26),y.lineTo(200,108),y.stroke(),y.fillStyle="#a02034",y.font="700 46px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("Smart",106,62),y.font="700 24px Arial, sans-serif",y.fillText("HOUSE",108,94),y.fillStyle="#26282b",y.font="700 25px Arial, sans-serif",y.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",_/2,132)},1,1,!0),side:be}));return E.position.set(-r/2-.7,12,32),E.rotation.y=-Math.PI/2,E.userData.keep=1,n.add(E),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#3b3031"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(y){n.stack(y[0]*r,1,y[1],y[4],y[2],y[3],"#3b3031","#292122")}),[-.35,-.128,-.017,.099,.326].forEach(function(y){n.stack(y*r,-1,11,3.2,12,1.8,"#3b3031","#292122")}),n.done()}var Xd={br:["#93705c","#573a2b"],rd:["#c0563e","#46342d"],cr:["#e2d2b4","#574232"],or:["#cf6433","#42302a"]},Yd=[{t:"open",pil:"br",up:"br",rec:"br"},{t:"half",pil:"br",up:"br",rec:"br"},{t:"glass",pil:"br",up:"br",rec:"rd",wall:"#dfd0b8",gar:"#4c3428",side:"#dfd0b8",low:"#dfd0b8"},{t:"siding",pil:"rd",up:"",rec:"rd",wall:"#ece3d3",side:"#ece3d3",low:"#e0603f"},{t:"glass",pil:"cr",up:"cr",rec:"or",side:"#d8703a",low:"#d8733c",sash:1},{t:"open",pil:"br",up:"br",rec:"rd"},{t:"half",pil:"br",up:"br",rec:"br"}];function hi(i,t,e,n,r,s,a,o){o=o||{};var l=o.fr||"#f7f7f5",c=(e-t)/s,h=o.ws,d=t;i.rect(t-.4,e+.4,n-.4,r+.4,l);for(var m=0;m<s;m++){for(var u=h?(e-t)*h[m]:c,p=d+.2,S=d+u-.2,f=[n].concat(o.lo?[o.lo]:[],a?[a]:[],[r]),g=0;g+1<f.length;g++)Qn(i.g,i.x(p),i.y(f[g+1]-(g+2<f.length?.2:0)),(S-p)*i.S,(f[g+1]-f[g]-(g?.2:0)-(g+2<f.length?.2:0))*i.S,o.dark);d+=u}}function Vv(i,t,e){var n=Mr(i,t,e,{floors:30/At,rh:10}),r=n.L,s=7,a=r/s,o=n.sol,l=14.5,c=31,h=37,d="#f2efe8",m="#573628",u="#4c3025",p=n.zy,S=p+6.65,f=p-1.6,g=function(I){return r/2-I};function b(I,G,w,k,tt,ut){ut&&I.stripes(G,w,k,tt,Xd[ut][0],Xd[ut][1],1.74)}function M(I,G,w,k,tt,ut,mt,bt){o.box(Math.min(g(I),g(G)),Math.max(g(I),g(G)),w,k,Math.min(tt,ut),Math.max(tt,ut),mt,bt)}var v=n.side(1,n.zs,function(I){I.rect(0,r,0,h,d);for(var G=0;G<s;G++){var w=(G+.5)*a;b(I,w-11.8,w+11.8,l,h,"br"),hi(I,w-9.5,w-.55,l+.6,l+11.6,2,l+8.9),hi(I,w+.55,w+9.5,l+.6,l+11.6,2,l+8.9),I.rect(w-.55,w+.55,l+.2,l+12,"#f7f7f5"),hi(I,w-9.5,w+9.5,.9,12,4,9.1),I.rect(G*a+1,G*a+1.55,0,c,"#d9d5ca")}},7);v.q(0,r,0,c+.6,0);for(var E=0;E<s;E++){var y=(E+.5)*a;v.t([y-11.8,c+.4],[y+11.8,c+.4],[y,36.3],.06)}var _=n.side(-1,p,function(I){I.rect(0,r,0,h,d),Yd.forEach(function(G,w){var k=w*a,tt=G.t==="open"||G.t==="half",ut=tt?19:26.4,mt=k+27.6,bt=Math.min(k+32.5,r),Lt=G.wall||d,Dt;for(b(I,mt,bt,1.4,c+2,G.rec),hi(I,mt+.6,bt-.6,6,12.6,1,10.3),hi(I,mt+.6,bt-.6,21,27.8,1,25.3),I.rect(k+ut,bt,0,1.4,"#4b362c"),I.rect(k+2.6,k+ut,0,l,Lt),I.rect(k+2.6,k+ut,0,1.4,"#4b362c"),b(I,k+2.6,k+5.9,1.4,l,G.pil),(G.t!=="glass"||!G.sash)&&b(I,k+17,k+19,1.4,l,G.pil),I.rect(k+5.7,k+17.2,0,13.4,"#f6f6f4"),I.rect(k+6,k+17,13.1,l,"#e2dfd7"),G.gar&&I.rect(k+7.6,k+16.2,0,11.6,G.gar),Dt=.7;Dt<12.6;Dt+=.74)I.rect(k+(G.gar?7.6:6.2),k+(G.gar?16.2:16.7),Dt,Dt+.13,G.gar?"#3a2620":"#c9cdce");if(tt?(I.rect(k+21.9,k+26.3,.9,11.4,"#f2efe8"),I.rect(k+22.3,k+25.9,.9,11,"#4a2d22"),I.rect(k+23,k+25.2,6.6,10.2,"#5f3d2e")):hi(I,k+20.9,k+24.9,6,12.6,1,10.3),G.up&&b(I,k+2.6,k+5.6,l,c,G.up),G.t==="open")b(I,k+5.6,k+8.6,l,c,"br"),hi(I,k+9.2,k+17,l+.8,28.2,3,25.2),b(I,k+17.6,k+21.6,l,c,"br"),hi(I,k+22.6,k+25,l+2,28.2,1,25.2);else if(G.t==="half")hi(I,k+7.6,k+16.2,16.4,28.2,2,25),b(I,k+18.6,k+22.8,l,c,"br"),hi(I,k+23.4,k+25.4,l+.8,27,1,24.4);else if(I.rect(k+5.6,k+25.6,l,c,Lt),G.sash?hi(I,k+6.5,k+16.6,18.8,29.4,3,26.3,{ws:[.29,.42,.29]}):hi(I,k+6.5,k+16.2,15.6,29.4,3,26.3,{lo:19.6}),I.rect(k+17.6,k+25.6,l,19.9,G.low),G.t==="siding")for(I.rect(k+17.6,k+25.6,19.9,c,u),Dt=20.8;Dt<c;Dt+=.95)I.rect(k+17.6,k+25.6,Dt,Dt+.12,"#38221a");else G.sash&&I.rect(k+17,k+18.7,19.9,c,u),hi(I,k+19,k+24.9,20.3,29.4,2,26.3)})},7);function x(I,G,w,k,tt,ut,mt){_.T.quad([g(I),k,G],[g(I),k,w],[g(I),tt,w],[g(I),tt,G],_.uv(ut,k),_.uv(mt,k),_.uv(mt,tt),_.uv(ut,tt))}_.q(0,r,0,33.6,p-S);var C=new Ue,A="#3d3c3c",R="#f3f0ea";function N(I,G,w,k,tt,ut,mt){[-1,1].forEach(function(bt){var Lt=[I+bt*G,tt,w],Dt=[I,k,w],j=[I,k,ut],fe=[I+bt*G,tt,mt],Nt=Math.hypot(G,k-tt)/10;C.quad(Lt,Dt,j,fe,[0,0],[0,Nt],[Math.abs(w-ut)/10,Nt],[Math.abs(w-mt)/10,0]),o.skirt(Lt,Dt,j,fe,1.55,R),o.bar([Lt[0],Lt[1]+.02,w],[Dt[0],Dt[1]+.02,w],.55,A)})}Yd.forEach(function(I,G){var w=G*a,k=I.t==="open"||I.t==="half",tt=k?19:26.4,ut=I.t==="open"?0:I.t==="half"?18.6:25.6,mt=I.wall||d;if(_.q(w+2.6,w+tt,0,l,0),_.q(w+2.6,w+5.6,l,c+.6,0),x(w+2.6,S,p,0,c+.6,w+2.7,w+5.4),k?x(w+tt,S,p,0,l,w+17.2,w+18.8):(o.quad([g(w+tt),0,S],[g(w+tt),0,p],[g(w+tt),l,p],[g(w+tt),l,S],I.side),M(w+tt-.1,w+tt+.22,.9,11.2,S+-1.2,p+1.2,"#24262b")),M(w+5.6,w+25.6,l-.7,l,f,S,"#e6e2d9"),ut&&(_.q(w+5.6,w+ut,l,c+.4,1.6),o.quad([g(w+5.6),l,p],[g(w+5.6),l,f],[g(w+5.6),c,f],[g(w+5.6),c,p],mt),I.t==="half"?o.quad([g(w+ut),l,S],[g(w+ut),l,f],[g(w+ut),c,f],[g(w+ut),c,S],d):x(w+ut,S,f,l,c+.4,w+(I.t==="siding"?17.8:18.9),w+25.4)),k){var bt=I.t==="open"?15.4:18.6;M(w+bt,w+25.6,l,19.8,f,f+.8,d),M(w+24.8,w+25.6,l,19.8,f,S,d),I.t==="open"&&(M(w+5.6,w+bt,l,l+1.1,f,f+.8,d),[16.4,17.4,18.4,19.4].forEach(function(j){M(w+5.6,w+bt,j,j+.5,f+.1,f+.4,"#3d2a22"),M(w+5.6,w+5.9,j,j+.5,f,S,"#3d2a22")}),[5.7,9,12.2,15].forEach(function(j){M(w+j,w+j+.4,l+1,19.9,f,f+.5,"#3d2a22")}))}M(w+4.7,w+26.5,30.1,31.2,f-1,f,m),M(w+25.6,w+26.5,30.1,31.2,f,S,m),k&&M(w+5.6,w+25.6,30.4,31,f,S,"#4a3125"),[4.7,25.6].forEach(function(j){M(w+j,w+j+.9,13.3,31.2,f-1,f-.1,m)}),M(w+25.6,w+26.5,13.3,14.2,f-1,f+4.6,m);var Lt=g(w+12),Dt=f-3.1;N(Lt,11.6,Dt,37,32,-18.8,-29),o.tri([Lt-11,31,f+.5],[Lt+11,31,f+.5],[Lt,36,f+.5],"#efebe1"),[-1,1].forEach(function(j){o.box(Math.min(Lt+j*11.6,Lt+j*7.4),Math.max(Lt+j*11.6,Lt+j*7.4),31,31.9,Dt,f+.5,R)}),M(w+tt,Math.min(w+33,r),0,.55,S,p,"#bcb6aa","#cbc5b9"),I.sash&&M(w+26.4,w+32.9,13.5,14.2,p-.5,p+.3,m),k?M(w+19.4,w+27.2,0,.9,S,S-4.4,"#b7b3aa","#c6c2b8"):(M(w+26.4,w+31.4,0,.9,S,p+.4,"#8d8a84","#bdb9b0"),M(w+26.4,w+30,0,.45,p+.4,p-1.4,"#8d8a84","#bdb9b0"),[1.8,3.2,4.6].forEach(function(j){o.bar([g(w+31.2),j+.9,S-1],[g(w+31.2),j+.9,p+.6],.3,"#2c2c2e")}))}),_.done(),v.done();for(var q=0;q<s;q++)(function(I){var G=n.zs,w=G+6,k="#38302b",tt,ut;for(o.box(I-11.8,I+11.8,l-1.7,l,G,w,"#f4f1ea"),o.box(I-12,I+12,l-2.6,l-1.7,w-.7,w+.2,m),tt=-1;tt<2;tt+=2)o.box(I+tt*11.6-.4,I+tt*11.6+.4,l-2.6,l-1.7,G,w,m),o.box(I+tt*11.6-.5,I+tt*11.6+.5,l-2.6,c+.9,w-.7,w+.3,m),o.box(I+tt*11.6-.35,I+tt*11.6+.35,29,30,G,w,m),o.box(I+tt*11.6-.35,I+tt*11.6+.35,l+4.3,l+5,G,w,"#6b4433");o.box(I-11.6,I+11.6,29,30.1,w-.6,w+.2,m),o.box(I-11.6,I+11.6,l+4.3,l+5,w-.5,w+.1,"#6b4433"),[.8,1.5,2.2,2.9,3.6].forEach(function(mt){o.bar([I-11.6,l+mt,w-.2],[I+11.6,l+mt,w-.2],.16,k),[-1,1].forEach(function(bt){o.bar([I+bt*11.6,l+mt,G],[I+bt*11.6,l+mt,w],.16,k)})}),[-7,-2.4,2.4,7].forEach(function(mt){o.box(I+mt-.18,I+mt+.18,l,l+4.4,w-.4,w,k)}),N(I,13.1,w+1.6,37,31.7,4.6,31.4)})(-r/2+(q+.5)*a);var F=-r/2-2.2,D=r/2+2.2,H=40.4,z=-12,L=8.2/16.4,B=9.1/45.6;function et(I,G,w,k,tt){var ut=H-Math.abs(w-z)*(k>0?B:L),mt=[I,ut,w],bt=[G,ut,w],Lt=[G,H,z],Dt=[I,H,z],j=Math.hypot(H-ut,z-w)/10;C.quad(mt,bt,Lt,Dt,[I/10,0],[G/10,0],[G/10,j],[I/10,j]),tt&&(o.skirt(mt,bt,Lt,Dt,1.2,R),o.box(I,G,ut-1.4,ut-.3,Math.min(w,w+k*.8),Math.max(w,w+k*.8),"#eceae4"))}et(F,D,-28.4,-1,1),o.box(-r/2,r/2,31,31.4,-28.4,S,"#f3f0ea");for(var X=0;X<=s;X++){var rt=X?-r/2+(X-.5)*a+13:F,lt=X<s?-r/2+(X+.5)*a-13:D;et(rt,lt,33.6,1,1),o.box(rt,lt,30.6,31,n.zs,33.6,"#f3f0ea"),X<s&&et(lt,lt+26,n.zs-.3,1)}n.add(C.mesh(ie("#4a4a4e",{map:i.roofTex("tile"),side:be}))),[-1,1].forEach(function(I){for(var G=I*r/2,w=[[0,S],[0,n.zs],[31,n.zs],[H-1,z],[33.4,S]],k=1;k<4;k++)o.tri([G,w[0][0],w[0][1]],[G,w[k][0],w[k][1]],[G,w[k+1][0],w[k+1][1]],"#f1eee7")});function V(I,G,w,k,tt,ut,mt){mt=mt||1.4,o.box(I-mt,I+mt,k,tt,G,w,"#f1eee6"),o.box(I-mt-.45,I+mt+.45,tt,tt+.5,G-.45,w+.45,"#4b4441");for(var bt=0;bt<ut;bt++){var Lt=G+(w-G)*(bt+.5)/ut,Dt=Math.min(.5,(w-G)/ut*.32);[-1,1].forEach(function(j){o.quad([I+j*(mt+.05),tt-2.3,Lt-Dt],[I+j*(mt+.05),tt-2.3,Lt+Dt],[I+j*(mt+.05),tt-.6,Lt+Dt],[I+j*(mt+.05),tt-.6,Lt-Dt],"#3b3735")})}}for(var P=0;P<s;P++){var W=-r/2+P*a+(P?.3:1.9);V(W,-11.8,2.2,34,51,7),V(W,6.6,11,32,50.6,3),V(W,21.6,25.2,30,43.4,1),V(-r/2+(P+1)*a-17.6,-9.6,-6.2,34,51.2,1)}V(r/2-1.9,21.6,25.2,30,43.4,1);for(var Q=0;Q<s;Q++){var st=Q*a+25.2;[[0,2.4],[3.4,2.4]].forEach(function(I){var G=L,w=-21,k=-17.4,tt=function(ut){return 32.2+(ut+28.4)*G+.35};o.quad([g(st+I[0]),tt(w),w],[g(st+I[0]+I[1]),tt(w),w],[g(st+I[0]+I[1]),tt(k),k],[g(st+I[0]),tt(k),k],"#a9bcc6")})}for(var ot=n.zs+31,Mt=new Ue,ct=0;ct<=s;ct++)sn(Mt,[-r/2+ct*a,0,n.zs+5],[-r/2+ct*a,0,ot],4.8);sn(Mt,[-r/2,0,ot],[r/2,0,ot],4.8);var It=Mt.mesh(ou("#ffffff"),!0);It.userData.keep=1,n.add(It),o.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8");function K(I,G){o.box(I-.2,I+.2,.6,10.6,G-.2,G+.2,"#8a8780");for(var w=4.6,k=[[I-w,9,G-w],[I+w,9,G-w],[I+w,9,G+w],[I-w,9,G+w]],tt=0;tt<4;tt++)o.tri(k[tt],k[(tt+1)%4],[I,11.4,G],"#f8f6f1");o.box(I-1.8,I+1.8,3,3.3,G-1.8,G+1.8,"#b98f62")}return K(-r/2+5.5*a-3,n.zs+20),K(-r/2+3.5*a+4,n.zs+21),o.box(-r/2+2.12*a,-r/2+2.88*a,0,1,n.zs+12,n.zs+27,"#a97f55","#bd9266"),K(-r/2+2.5*a,n.zs+20),n.done()}function Hv(i,t){var e=i.L,n=i.W,r=_e(96,128,function(d,m,u){var p=jn(17);d.fillStyle="#77726c",d.fillRect(0,0,m,u);for(var S=0;S<150;S++)d.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][S%5],d.beginPath(),d.ellipse(p()*m,p()*u,5+p()*6,3.5+p()*4,p()*3,0,7),d.fill()},1,1),s=new Ue,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(d){s.quad([d[0][0],0,d[0][1]],[d[1][0],0,d[1][1]],[d[1][0],h,d[1][1]],[d[0][0],h,d[0][1]],[0,0],[d[2],0],[d[2],1],[0,1])}),i.add(s.mesh(ie("#ffffff",{map:r,side:be}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function Jd(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function Kd(i,t,e){var n={b31:Bv,b33:kv,b35:Gv,b37:zv,b21:Vv,b41:Uv,b43:Dv,b45:Nv};Object.keys(n).forEach(function(r){if(!(e&&r!==e)){i.obj=r;var s=n[r](i,r,Object.assign({},t[r])),a=s.group;i.anchor(r,a.position.x,a.position.y+s.top+6,a.position.z)}}),i.obj=null}var _c={};sp(_c,{buses:()=>tx,city:()=>lx,fades:()=>Yv,fences:()=>Zv,furniture:()=>jv,hedges:()=>Jv,layers:()=>Wv,makeGround:()=>hu,mall:()=>ax,marks:()=>Xv,passages:()=>$v,port:()=>ox,site43:()=>nx,stairs:()=>qv,stops:()=>Qv,thujas:()=>Kv,yard:()=>ex});function hu(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),d=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=d;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],d=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(d){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/d,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/d;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function Wv(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(d){var m=new li;d.o.forEach(function(E,y){y?m.lineTo(E[0],E[1]):m.moveTo(E[0],E[1])}),d.h.forEach(function(E){var y=new ji;E.forEach(function(_,x){x?y.lineTo(_[0],_[1]):y.moveTo(_[0],_[1])}),m.holes.push(y)});var u=null;d.z&&(u={},d.o.forEach(function(E,y){u[Math.round(E[0]*10)+","+Math.round(E[1]*10)]=d.z[y]}),(d.zh||[]).forEach(function(E,y){E.forEach(function(_,x){u[Math.round(d.h[y][x][0]*10)+","+Math.round(d.h[y][x][1]*10)]=_})}));for(var p=new dr(m),S=p.attributes.position,f=p.index.array,g=0;g<f.length;g++){var b=g-g%3+2-g%3,M=S.getX(f[b]),v=S.getY(f[b]);r.push(i.vx(M),(u&&u[Math.round(M*10)+","+Math.round(v*10)]||0)+n.dy,i.vz(v)),e[n.m][0]==="meadow"?s.push((M-i.cx)*a,-(v-i.cy)*a):s.push(M*a,v*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new $e;c.setAttribute("position",new ue(r,3)),c.setAttribute("normal",new ue(o,3)),c.setAttribute("uv",new ue(s,2));var h=new Re(c,ie("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new me("#ffffff")},i.register(n.id,h))}})}function Xv(i,t){(t.lines.dis||[]).forEach(function(s){var a=new $e,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.58,i.vz(c[1])]});a.setAttribute("position",new ue([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ue([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Re(a,ie("#74bcae",{side:be}));l.receiveShadow=!0,i.scene.add(l)}),(t.lines.ev||[]).forEach(function(s){var a=new $e,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.72,i.vz(c[1])]});a.setAttribute("position",new ue([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ue([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Re(a,ie("#46b7ab",{side:be}));l.receiveShadow=!0,i.scene.add(l)});var e=null;(t.lines.evic||[]).forEach(function(s){e=e||ie("#ffffff",{map:_e(256,192,function(o){o.clearRect(0,0,256,192),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=13,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(40,112),o.lineTo(40,82),o.quadraticCurveTo(42,70,58,66),o.lineTo(82,34),o.quadraticCurveTo(88,26,100,26),o.lineTo(156,26),o.quadraticCurveTo(166,26,172,34),o.lineTo(196,66),o.quadraticCurveTo(216,70,216,86),o.lineTo(216,112),o.closePath(),o.stroke(),[78,178].forEach(function(l){o.beginPath(),o.arc(l,114,17,0,7),o.fill()}),o.beginPath(),o.moveTo(138,40),o.lineTo(108,76),o.lineTo(126,76),o.lineTo(118,102),o.lineTo(150,64),o.lineTo(131,64),o.closePath(),o.fill(),o.lineWidth=9,o.beginPath(),o.moveTo(40,100),o.bezierCurveTo(6,100,14,164,60,164),o.lineTo(108,164),o.stroke(),o.fillRect(108,148,34,32),o.fillRect(142,153,16,6),o.fillRect(142,169,16,6)},1,1,!0),transparent:!0,depthWrite:!1});var a=new Re(new In(9.2,6.9),e);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.86,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});var n=null;(t.lines.wheel||[]).forEach(function(s){n=n||ie("#ffffff",{map:_e(128,128,function(o){o.clearRect(0,0,128,128),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=9,o.lineCap=o.lineJoin="round",o.beginPath(),o.arc(50,18,10,0,7),o.fill(),o.beginPath(),o.moveTo(51,34),o.lineTo(54,66),o.lineTo(86,66),o.lineTo(99,101),o.lineTo(112,96),o.stroke(),o.beginPath(),o.moveTo(53,48),o.lineTo(80,48),o.stroke(),o.beginPath(),o.arc(56,84,32,.12*Math.PI,1.32*Math.PI),o.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var a=new Re(new In(8,8),n);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.74,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});function r(s,a,o,l){var c=[],h=[];s.forEach(function(u){var p=u[2]-u[0],S=u[3]-u[1],f=Math.hypot(p,S)||1,g=-S/f*a/2,b=p/f*a/2,M=i.gy(u[0],u[1])+o,v=i.gy(u[2],u[3])+o,E=[i.vx(u[0]+g),M,i.vz(u[1]+b)],y=[i.vx(u[2]+g),v,i.vz(u[3]+b)],_=[i.vx(u[2]-g),v,i.vz(u[3]-b)],x=[i.vx(u[0]-g),M,i.vz(u[1]-b)];[E,y,_,E,_,x].forEach(function(C){c.push(C[0],C[1],C[2]),h.push(0,1,0)})});var d=new $e;d.setAttribute("position",new ue(c,3)),d.setAttribute("normal",new ue(h,3));var m=new Re(d,ie(l));m.receiveShadow=!0,i.scene.add(m)}r(t.lines.dash,.9,.55,"#f1f1ec"),r(t.lines.stall,.55,.62,"#f2f2ee"),r(t.lines.cross,2.4,.56,"#f4f4f0")}function Yv(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,d,m,u,p){for(var S=[],f=[],g=[],b=[],M=0;M<l;M++){var v=[[M,h],[M,d],[M+1,d],[M,h],[M+1,d],[M+1,h]].map(function(_){var x=_[0]/l,C=e.a[0]+a*s*x-o*_[1],A=e.a[1]+o*s*x+a*_[1];return[i.vx(C),i.gy(C,A)+p,i.vz(A),1-x*x*(3-2*x),C*u,A*u]});v.forEach(function(_){S.push(_[0],_[1],_[2]),f.push(1,1,1,_[3]),g.push(_[4],_[5]),b.push(0,1,0)})}var E=new $e;E.setAttribute("position",new ue(S,3)),E.setAttribute("normal",new ue(b,3)),E.setAttribute("color",new ue(f,4)),E.setAttribute("uv",new ue(g,2));var y=new Re(E,ie("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:be}));y.receiveShadow=!0,i.scene.add(y)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function Zv(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8.4,"#1d6b41"]},n=new ke,r={},s=new Ue,a=_e(64,64,function(h){h.fillStyle="#7da65f",h.fillRect(0,0,64,64),h.fillStyle="#4d7536";for(var d=0;d<64;d+=10)h.fillRect(0,d,64,3);h.fillRect(0,0,4,64)},1,1),o=new Ue;t.fences.forEach(function(h){if(h[4]==="stone"){var d=i.vx(h[0]),m=i.vz(h[1]),u=i.vx(h[2]),p=i.vz(h[3]),S=Math.hypot(u-d,p-m),f=Math.max(1,Math.round(S/10.5)),g=i.gy(h[0],h[1]),b=-(p-m)/S*.7,M=(u-d)/S*.7,v=function(It,K,I,G){n.slab([d+b*I,It+K,m+M*I],[u+b*I,It+K,p+M*I],[u-b*I,It+K,p-M*I],[d-b*I,It+K,m-M*I],K,G)};v(g-1,11.6,1,"#918a80");for(var E=0;E<6;E++)v(g+1.1+E*1.6,.22,1.08,"#766f66");v(g+10.6,.6,1.5,"#6f6961");for(var y=0;y<=f;y++){var _=d+(u-d)*y/f,x=m+(p-m)*y/f;n.box(_-1.15,_+1.15,g-1,g+12,x-1.15,x+1.15,"#857e74"),n.box(_-1.7,_+1.7,g+12,g+12.8,x-1.7,x+1.7,"#6b655d")}return}if(h[4]==="lime"||h[4]==="gate"){for(var C=Math.hypot(h[2]-h[0],h[3]-h[1]),A=h[4]==="gate"?1:Math.max(1,Math.round(C/17)),R=-(h[3]-h[1])/C*.6,N=(h[2]-h[0])/C*.6,q=function(It,K,I){var G=h[0]+(h[2]-h[0])*It,w=h[1]+(h[3]-h[1])*It;return[i.vx(G+R*K),i.gy(G,w)+I,i.vz(w+N*K)]},F=function(It,K,I,G,w,k,tt){n.slab(q(It,w,I),q(K,w,I),q(K,-w,I),q(It,-w,I),G,k,tt)},D=0;D<A;D++){var H=D/A,z=(D+1)/A;h[4]==="gate"?(F(H,z,7.4,6.9,.45,"#7a4e37","#74492f"),[2.2,3.9,5.6].forEach(function(It){F(H,z,It,.14,.52,"#4d2f20")})):(F(H,z,6.4,7.4,1,"#e8dfcd","#dcc598"),F(H,z,6.9,.5,1.45,"#eee7d9"),F(H,z,3.2,.12,1.03,"#c2a97b"))}for(var L=0;L<=A;L++){var B=q(L/A,0,0),et=1.25;n.box(B[0]-et,B[0]+et,B[1]-1,B[1]+8,B[2]-et,B[2]+et,"#dac294"),n.box(B[0]-et-.4,B[0]+et+.4,B[1]+8,B[1]+8.5,B[2]-et-.4,B[2]+et+.4,"#eee7d9"),[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(It){var K=et+.2;n.tri([B[0]+It[0]*K,B[1]+8.5,B[2]+It[1]*K],[B[0]+It[2]*K,B[1]+8.5,B[2]+It[3]*K],[B[0],B[1]+9.5,B[2]],"#e3dac9")})}return}for(var X=e[h[4]],rt=Math.hypot(h[2]-h[0],h[3]-h[1]),lt=Math.max(1,Math.ceil(rt/(h[4]==="mesh"?11.4:16))),V=[],P=0;P<=lt;P++){var W=h[0]+(h[2]-h[0])*P/lt,Q=h[1]+(h[3]-h[1])*P/lt;V.push([i.vx(W),i.gy(W,Q),i.vz(Q)])}for(var st=0;st<lt;st++){var ot=V[st],Mt=V[st+1];h[4]==="slat"?o.quad(ot,Mt,[Mt[0],Mt[1]+X[0],Mt[2]],[ot[0],ot[1]+X[0],ot[2]],[0,0],[1,0],[1,1],[0,1]):sn(h[4]==="mesh"?s:r[X[1]]=r[X[1]]||new Ue,ot,Mt,X[0]);var ct=h[4]==="mesh"?.5:.35;n.box(ot[0]-ct,ot[0]+ct,ot[1],ot[1]+X[0]+.5,ot[2]-ct,ot[2]+ct,X[1]),h[4]==="mesh"&&st===lt-1&&n.box(Mt[0]-ct,Mt[0]+ct,Mt[1],Mt[1]+X[0]+.5,Mt[2]-ct,Mt[2]+ct,X[1])}});var l=_e(128,128,function(h){h.clearRect(0,0,128,128),h.fillStyle="rgba(255,255,255,.95)";for(var d=2;d<128;d+=9.14)h.fillRect(d,0,2.6,128);for(var m=1;m<128;m+=21)h.fillRect(0,m,128,m<2||m>100?5:3)},1,1),c=s.mesh(ie("#2b8a57",{map:l,transparent:!0,depthWrite:!1,side:be,roughness:.6}),!1);c&&(c.receiveShadow=!1,i.put(c)),(t.wickets||[]).forEach(function(h){var d=e.priv[1],m=Math.hypot(h[2]-h[0],h[3]-h[1]),u=Math.atan2(h[3]-h[1],h[2]-h[0])+h[4]*.7,p=i.gy(h[0],h[1]),S=[i.vx(h[0]),p+.3,i.vz(h[1])],f=[S[0]+Math.cos(u)*(m-.8),p+.3,S[2]+Math.sin(u)*(m-.8)];[[h[0],h[1]],[h[2],h[3]]].forEach(function(g){n.box(i.vx(g[0])-.55,i.vx(g[0])+.55,i.gy(g[0],g[1]),i.gy(g[0],g[1])+8.6,i.vz(g[1])-.55,i.vz(g[1])+.55,d)}),sn(r[d]=r[d]||new Ue,S,f,6.6),n.bar([S[0],p+6.9,S[2]],[f[0],p+6.9,f[2]],.45,d),n.bar([S[0],p+.5,S[2]],[f[0],p+.5,f[2]],.45,d),n.bar([f[0],p+.3,f[2]],[f[0],p+7,f[2]],.45,d)}),i.put(o.mesh(ie("#ffffff",{map:a,side:be}))),Object.keys(r).forEach(function(h){var d=r[h].mesh(zs(h),!1);d.receiveShadow=!1,i.put(d)}),i.put(n.mesh())}function Jv(i,t){var e=new ke,n=jn(9),r=_e(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Ue;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,d=a[4]/2,m=0;m<l;m++){var u=m*o/l,p=(m+1)*o/l,S=a[5]*(.94+n()*.12),f=function(x,C){var A=a[0]+c*x-h*C,R=a[1]+h*x+c*C;return[i.vx(A),i.gy(a[0]+c*x,a[1]+h*x),i.vz(R)]},g=f(u,-d),b=f(p,-d),M=f(p,d),v=f(u,d),E=function(x){return[x[0],x[1]+S,x[2]]},y=(p-u)/7,_=S/7;s.quad(v,M,E(M),E(v),[0,0],[y,0],[y,_],[0,_]),s.quad(b,g,E(g),E(b),[0,0],[y,0],[y,_],[0,_]),s.quad(E(v),E(M),E(b),E(g),[0,0],[y,0],[y,d/3.5],[0,d/3.5]),s.quad(g,v,E(v),E(g),[0,0],[.6,0],[.6,_],[0,_]),s.quad(M,b,E(b),E(M),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(ie("#ffffff",{map:r,side:be})))}function Kv(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new Pt(c[0],c[1])}),r=new Ia(n,7),s=new _n(r,ie("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new en,o=new me,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function $v(i,t){for(var e=t.gap33,n=Mn(i,e,e.z),r=new ke,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,d=function(z,L){return[c-h*Math.cos(z),2.6+(l-2.6)*Math.sin(z),L]},m=jn(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var p=0;p<8;p++)r.bar(d(p*Math.PI/8,u),d((p+1)*Math.PI/8,u),.35,s)}for(var S=0;S<=8;S+=1){var f=d(S*Math.PI/8,-19),g=d(S*Math.PI/8,-3);r.bar(f,g,.22,s)}for(var b=0;b<74;b++)for(var M=m()*m()*1.9+(b%3?0:1.1),v=-19.4+m()*16.8,E=d(M,v),y=.7+m()*1.1,_=["#5f8a3e","#4c7431","#6b9044"][b%3],x=E[1]+.35,C=y*.9,A=0;A<6;A++){var R=A/6*6.2832+b,N=(A+1)/6*6.2832+b;r.tri([E[0],x+.9,v],[E[0]+C*Math.cos(R),x-.2,v+C*Math.sin(R)],[E[0]+C*Math.cos(N),x-.2,v+C*Math.sin(N)],_),r.tri([E[0],x-.9,v],[E[0]+C*Math.cos(R),x-.2,v+C*Math.sin(R)],[E[0]+C*Math.cos(N),x-.2,v+C*Math.sin(N)],_)}pn(i,n,r.mesh());var q=_e(320,160,function(z){z.clearRect(0,0,320,160);for(var L=0;L<26;L++)for(var B=8+L*12+m()*8,et=160,X=10+Math.floor(m()*26),rt=0;rt<X;rt++)z.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(L+rt)%4],z.beginPath(),z.arc(B,et,2.4+m()*2.8,0,7),z.fill(),B+=(m()-.5)*8,et-=3.4+m()*2},1,1,!0),F=new Ue,D=-e.w/2+.35;F.quad([D,.5,34],[D,.5,-6],[D,15,-6],[D,15,34],[0,0],[1,0],[1,1],[0,1]);var H=F.mesh(ie("#ffffff",{map:q,transparent:!0,alphaTest:.4,side:be}),!1);pn(i,n,H)}function qv(i,t){var e=new ke,n=new Ue,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],d=a[6],m=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),p=Math.max(6,Math.round((h-d)/.72)),S=(l[0]-o[0])/u,f=(l[1]-o[1])/u,g=m==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],b=m==="t"?2.7:m==="w"?.35:m==="r"?1.5:1.1,M=c-(m==="t"?b:0);function v(V,P,W){return[i.vx(o[0]+S*V-f*P),W,i.vz(o[1]+f*V+S*P)]}function E(V){return h+(d-h)*V/u+.7}for(var y=0;y<p;y++){var _=u*y/p,x=u*(y+1)/p,C=E(_),A=E(x);e.quad(v(_,-M,C),v(x,-M,C),v(x,M,C),v(_,M,C),g[0]),e.quad(v(x,-M,C),v(x,-M,A-.1),v(x,M,A-.1),v(x,M,C),g[1])}if(m==="r"){var R=jn(77),N=["#a59c8e","#8f877b","#b8b0a2","#9a9082","#857d72","#aea696"],q=Math.round(u/1.9);[-1,1].forEach(function(V){for(var P=0;P<q;P++){var W=u*P/q,Q=u*(P+1)/q,st=E(W)+1.5+R()*.35,ot=E(Q)+1.5+R()*.35,Mt=V*M,ct=V*(M+b),It=N[Math.floor(R()*6)],K=N[Math.floor(R()*6)],I=N[Math.floor(R()*6)],G=(st+E(W)-1)/2;e.quad(v(W,Mt,st),v(Q,Mt,ot),v(Q,ct,ot),v(W,ct,st),I),[[Mt,It,K],[ct,K,It]].forEach(function(w){e.quad(v(W,w[0],G),v(Q,w[0],G+ot-st),v(Q,w[0],ot),v(W,w[0],st),w[1]),e.quad(v(W,w[0],st-7),v(Q,w[0],ot-7),v(Q,w[0],G+ot-st),v(W,w[0],G),w[2])}),P===q-1&&e.quad(v(Q,Mt,ot-6),v(Q,ct,ot-6),v(Q,ct,ot),v(Q,Mt,ot),K),P||e.quad(v(W,Mt,st-6),v(W,ct,st-6),v(W,ct,st),v(W,Mt,st),It)}});var F=h+.5;[-1,1].forEach(function(V){var P=v(-1.2,V*(M+.8),0);e.box(P[0]-1.25,P[0]+1.25,F-1,F+11,P[2]-1.25,P[2]+1.25,"#5d6166","#777b80")});var D=v(-1.2,-M+.5,F+.5),H=v(-1.2,M-.5,F+.5);sn(n,D,H,8.4),[0,8.6].forEach(function(V){e.bar([D[0],D[1]+V,D[2]],[H[0],H[1]+V,H[2]],.5,"#1f5a40")});return}[-1,1].forEach(function(V){var P=V*M,W=V*(M+b),Q=m==="t"?1:m==="w"?.1:1.4,st=v(-.6,P,h+.7+Q),ot=v(u+.4,P,d+.7+Q),Mt=v(u+.4,W,d+.7+Q),ct=v(-.6,W,h+.7+Q),It=m==="t"?"#efe9db":"#efeeea";e.quad(st,ot,Mt,ct,It),[[st,ot],[ct,Mt]].forEach(function(K){e.quad([K[0][0],K[0][1]-5,K[0][2]],[K[1][0],K[1][1]-5,K[1][2]],K[1],K[0],It)}),e.quad([ot[0],ot[1]-5,ot[2]],[Mt[0],Mt[1]-5,Mt[2]],Mt,ot,It)});function z(V,P){var W=v(0,V,h+5.5),Q=v(u,V,d+5.5);e.bar(W,Q,.5,r),P&&e.bar([W[0],W[1]-2.2,W[2]],[Q[0],Q[1]-2.2,Q[2]],.3,r);for(var st=0;st<=5;st++){var ot=v(u*st/5,V,0),Mt=E(u*st/5)-.6;e.box(ot[0]-.25,ot[0]+.25,Mt,Mt+5.4,ot[2]-.25,ot[2]+.25,r)}}if(m==="t"){z(0,0);var L=u+2.4,B=d+.5;[1.5,2.7,3.9,5].forEach(function(V){e.bar(v(L,-c+.6,B+V),v(L,c-.6,B+V),V>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(V){var P=v(L,V,0);e.box(P[0]-.28,P[0]+.28,B,B+5.2,P[2]-.28,P[2]+.28,r)})}else z(-c+.5,1),z(c-.5,1);if(m==="w"){var et="#1f5a40",X=h+.7,rt=v(-1.6,-c-.4,X),lt=v(-1.6,c+.4,X);[rt,lt].forEach(function(V){e.box(V[0]-.4,V[0]+.4,X-1,X+10.4,V[2]-.4,V[2]+.4,et)}),e.bar([rt[0],X+10,rt[2]],[lt[0],X+10,lt[2]],.7,et),e.bar([rt[0],X+5,rt[2]],[lt[0],X+5,lt[2]],.35,et),sn(n,[rt[0],X+.4,rt[2]],[lt[0],X+.4,lt[2]],9.2)}});var s=n.mesh(zs("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],d=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},m=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,p){var S=h[(p+1)%4];e.quad(m(u),m(S),d(S),d(u),"#a8a196")}),e.quad(d(h[0]),d(h[1]),d(h[2]),d(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),d=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var m=Math.round(a[3]/4),u=a[3]/m,p=0;p<m;p++)e.bar([l+h*p*u,o+4.4,c+d*p*u],[l+h*(p+1)*u,o+4.4,c+d*(p+1)*u],.7,p%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+d*a[3]),o+4.2,c+d*a[3]-.7,c+d*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function jv(i,t){(t.chargers||[]).forEach(function(o){var l=Mn(i,{c:o,ang:o[2]},i.gy(o[0],o[1])+.5),c=new ke,h="#23282c";c.box(-1.1,1.1,0,.5,-.95,.95,"#9da2a5"),c.box(-.95,.95,.5,10.4,-.6,.6,h,"#3a4147"),c.box(-1.12,-.93,.5,10.4,-.62,.62,"#c9ced1"),c.box(-.7,.75,8.9,9.9,.58,.72,"#2fd0c0"),c.box(-.55,1.25,5.4,8.6,-.75,1.05,"#3b434a","#4b545b"),[6,7,8].forEach(function(d,m){c.box(.9,1.5,d-.25,d+.25,1,1.35,"#dfe3e5");var u=[m-1,.12,2.6+m*.5];c.bar([1.2,d-.1,1.3],[.9+(m-1)*.5,2.2,1.9],.26,"#111417"),c.bar([.9+(m-1)*.5,2.2,1.9],[u[0]*1.6,u[1],u[2]],.26,"#111417"),c.bar([u[0]*1.6,u[1],u[2]],[u[0]*3.4,u[1],u[2]+.8],.26,"#111417")}),pn(i,l,c.mesh())});var e=new en,n=yr([new qi(.35,.5,30,6).translate(0,15,0),new Cn(6,.5,.6).translate(0,30,2.4).rotateY(0),new Cn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new _n(n,ie("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=yr([new Cn(8,.5,2.2).translate(0,2.1,0),new Cn(8,2,.4).translate(0,3.4,-1.1),new Cn(.6,2,2).translate(-3,1,0),new Cn(.6,2,2).translate(3,1,0)]),a=new _n(s,ie("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function Qv(i,t){(t.stops||[]).forEach(function(e,n){var r=Mn(i,{c:e,ang:e[2]},0),s=new ke,a=new Ue;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(ie("#a9cbd8",{transparent:!0,opacity:.42,side:be,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),pn(i,r,s.mesh(),n?null:"bus-stop")})}function tx(i,t){(t.buses||[]).forEach(function(e){var n=Mn(i,{c:e,ang:e[2]},0),r=new ke,s=25,a=5.6,o=_e(512,128,function(c,h,d){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,d),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var m=70;m<h-20;m+=62)c.fillRect(m,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,d-12,h,12)},1,1,!0),l=new Ue;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var d=0;d<10;d++){var m=d/10*6.2832,u=(d+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(m),2.2+2.2*Math.sin(m),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(ie("#ffffff",{map:o,side:be})))})}function Mn(i,t,e){var n=new en;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function pn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function ex(i,t){var e=new ke,n=new Ue,r=_e(512,256,function(D,H,z){var L=H/22,B=function(X){return z-X*z/13},et=function(X,rt,lt,V,P){D.fillStyle=P,D.fillRect(X*L,B(V),(rt-X)*L,(V-lt)*z/13)};et(0,22,0,13,"#efdfc3"),[[2.6,1],[11.2,0]].forEach(function(X){var rt=X[0];if(X[1]){et(rt,rt+4.4,0,3,"#50362c");for(var lt=.6;lt<3;lt+=.75)et(rt,rt+4.4,lt,lt+.12,"#382520")}et(rt,rt+4.4,2.9,11,"#8a5538"),[[rt+.45,rt+2.05],[rt+2.35,rt+3.95]].forEach(function(V){var P=D.createLinearGradient(0,B(10.6),0,B(3.3));P.addColorStop(0,"#9fb2bd"),P.addColorStop(.5,"#647783"),P.addColorStop(1,"#3f4e58"),D.fillStyle=P,D.fillRect(V[0]*L,B(10.6),(V[1]-V[0])*L,(10.6-3.3)*z/13)})})},1,1),s=new Ue;function a(D,H){var z=Math.cos(D.ang),L=Math.sin(D.ang);return function(B,et,X){return[i.vx(D.c[0]+z*B-L*X),H+et,i.vz(D.c[1]+L*B+z*X)]}}function o(D,H,z){var L=z[4],B=L?z[2]:z[0],et=L?z[3]:z[1],X=L?z[0]:z[2],rt=L?z[1]:z[3],lt=3,V=(rt-X)/2+lt,P=(X+rt)/2,W=Math.min(V*.47,13),Q=function(I,G,w){return L?D(w,G,I):D(I,G,w)},st=B-lt,ot=et+lt,Mt=z[5]?st:st+V,ct=z[6]?ot:ot-V,It=Math.hypot(V,W)/10;Mt>ct&&(Mt=ct=(Mt+ct)/2);var K=H+W;return[-1,1].forEach(function(I){var G=P+I*V;n.quad(Q(st,H,G),Q(ot,H,G),Q(ct,K,P),Q(Mt,K,P),[st/10,0],[ot/10,0],[ct/10,It],[Mt/10,It]),e.quad(Q(st,H,G),Q(ot,H,G),Q(ot,H-1,G),Q(st,H-1,G),"#f3eee4"),e.bar(Q(st,H+.1,G),Q(ot,H+.1,G),.8,"#4a342c")}),[[st,Mt,z[5],1],[ot,ct,z[6],-1]].forEach(function(I){var G=I[0],w=G+I[3]*1.5;if(!I[2]){n.tri(Q(G,H,P-V),Q(G,H,P+V),Q(I[1],K,P),[0,0],[V/5,0],[V/10,It]),e.quad(Q(G,H,P-V),Q(G,H,P+V),Q(G,H-1,P+V),Q(G,H-1,P-V),"#f3eee4"),e.bar(Q(G,H+.1,P-V),Q(G,H+.1,P+V),.8,"#4a342c");return}e.tri(Q(w,H-.2,P-V+1.6),Q(w,H-.2,P+V-1.6),Q(w,K-1.2,P),"#553a2f"),[-1,1].forEach(function(k){e.quad(Q(G,H,P+k*V),Q(G,K,P),Q(G,K-1.6,P),Q(G,H-1.4,P+k*V),"#f6f2ea"),e.bar(Q(G,H+.1,P+k*V),Q(G,K+.1,P),.6,"#4a342c"),e.quad(Q(G,H-1.4,P+k*V),Q(G,K-1.6,P),Q(w,K-1.6,P),Q(w,H-1.4,P+k*V),"#ece6da"),e.quad(Q(G,H-1.4,P+k*V),Q(G,H-1.4,P+k*(V-4)),Q(G,H+.2,P+k*(V-4)),Q(G,H,P+k*V),"#f6f2ea")})}),e.quad(Q(st,H-.3,P-V),Q(ot,H-.3,P-V),Q(ot,H-.3,P+V),Q(st,H-.3,P+V),"#efe9dd"),{y:K,a:(Mt+ct)/2,l:ct-Mt,b:P,P:Q}}function l(D,H,z,L,B,et,X){var rt=D(H,0,z);e.box(rt[0]-et,rt[0]+et,rt[1]+L,rt[1]+B,rt[2]-X,rt[2]+X,"#4b3833"),e.box(rt[0]-et-.35,rt[0]+et+.35,rt[1]+B,rt[1]+B+.5,rt[2]-X-.35,rt[2]+X+.35,"#372925");for(var lt=0;lt<3;lt++)e.box(rt[0]-et-.08,rt[0]+et+.08,rt[1]+B-2.2+lt*.7,rt[1]+B-1.9+lt*.7,rt[2]-X-.08,rt[2]+X+.08,"#2b201d")}function c(D,H){if(D){var z=function(L,B,et){return[i.vx(D[0]+D[2]*L+D[4]*et),H+B,i.vz(D[1]+D[3]*L+D[5]*et)]};e.quad(z(-2.3,.9,.15),z(2.3,.9,.15),z(2.3,10,.15),z(-2.3,10,.15),"#5a3626"),e.quad(z(-2.9,.9,.1),z(2.9,.9,.1),z(2.9,10.6,.1),z(-2.9,10.6,.1),"#f3eee4"),e.slab(z(-5.6,.9,0),z(5.6,.9,0),z(5.6,.9,5.4),z(-5.6,.9,5.4),.9,"#cbc4b7","#a9a297"),e.slab(z(-5.8,13,.1),z(5.8,13,.1),z(5.8,10.9,6),z(-5.8,10.9,6),.7,"#56392f","#f3eee4"),[-5,5].forEach(function(L){e.bar(z(L,.9,5),z(L,11,5),.6,"#5a3a2d")})}}function h(D,H,z,L){for(var B=0;B<D.length;B++){var et=D[B],X=D[(B+1)%D.length],rt=Math.max(1,Math.round(Math.hypot(X[0]-et[0],X[1]-et[1])/22)),lt=[i.vx(et[0]),H-6,i.vz(et[1])],V=[i.vx(X[0]),H-6,i.vz(X[1])];e.quad(lt,V,[V[0],H,V[2]],[lt[0],H,lt[2]],"#8d8478"),s.quad([lt[0],H,lt[2]],[V[0],H,V[2]],[V[0],H+z,V[2]],[lt[0],H+z,lt[2]],[0,0],[rt,0],[rt,L],[0,L])}}t.cottages.forEach(function(D,H){h(D.poly,D.z,26,2);var z=a(D.r,D.z),L=D.q.map(function(B){return o(z,26,B)})[0];l(L.P,L.a-Math.min(L.l*.3,9),L.b+4,28,L.y+6,1.5,2.1),l(L.P,L.a+Math.min(L.l*.32,10),L.b-5,27,L.y+2.4,1.3,1.6),c(D.p,D.z)}),d("cottages");function d(D){[e.mesh(),s.mesh(ie("#ffffff",{map:r,side:be})),n.mesh(ie("#5e483e",{map:i.roofTex("tile"),side:be}))].forEach(function(H){H&&(H.userData={id:D,part:D},i.scene.add(H),i.register(D,H))}),e=new ke,s=new Ue,n=new Ue}var m=t.priv,u=Math.cos(m.ang),p=Math.sin(m.ang),S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(D){var H=D[0]*m.len/2,z=D[1]*m.wid/2;return[m.c[0]+u*H-p*z,m.c[1]+p*H+u*z]});h(S,m.z,13,1);var f=a(m,m.z),g=o(f,13,[-m.len/2,m.len/2,-m.wid/2,m.wid/2,0,0,0]);o(f,13,[-9,9,-m.wid/2,0,1,1,0]),l(g.P,g.a+8,g.b+4,15,g.y+5,1.4,1.9),d("pool-eco");var b=t.locker,M=Mn(i,{c:[b[0],b[1]],ang:b[3]},b[2]),v=_e(192,216,function(D,H,z){D.fillStyle="#2c3138",D.fillRect(0,0,H,z),D.strokeStyle="#1b1f24",D.lineWidth=3;var L=H*.58;D.beginPath(),D.moveTo(L,0),D.lineTo(L,z),[.27,.42,.6].forEach(function(B){D.moveTo(0,z*B),D.lineTo(L,z*B)}),[.2,.4,.6,.8].forEach(function(B){D.moveTo(L,z*B),D.lineTo(H,z*B)}),D.stroke(),D.fillStyle="#ffffff",D.textAlign="center",D.font="700 21px Arial",D.fillText("\u041D\u041E\u0412\u0410",L/2,28),D.fillText("\u041F\u041E\u0428\u0422\u0410",L/2,50),D.font="700 27px Arial",D.fillText("61146",L/2,84),D.fillStyle="#d5232d",D.fillRect(L-34,97,26,26),D.fillStyle="#e8ebee",[[10,100,52],[10,111,58],[10,138,62],[10,154,56],[10,170,60]].forEach(function(B){D.fillRect(B[0],B[1],B[2],4)})},1,1,!0),E=new ke;E.box(-4.7,4.7,.6,10.6,-1.9,1.9,"#2c3138"),E.box(-5,5,10.6,11.1,-2.2,2.2,"#23272d"),E.box(-5.2,5.2,.3,.6,-2.4,2.4,"#b9b5ac"),pn(i,M,E.mesh(),"np-locker");var y=new Ue;[[-1,-1.96],[1,1.96]].forEach(function(D){y.quad([-D[0]*4.7,.6,D[1]],[D[0]*4.7,.6,D[1]],[D[0]*4.7,10.6,D[1]],[-D[0]*4.7,10.6,D[1]],[0,0],[1,0],[1,1],[0,1])}),pn(i,M,y.mesh(ie("#ffffff",{map:v,side:be})),"np-locker");var _=t.tramp,x=Mn(i,{c:_,ang:-.168},_[2]),C=new ke,A=13,R=8.6,N=new Ue,q=[[-A,-R],[-A/3,-R],[A/3,-R],[A,-R],[A,R],[A/3,R],[-A/3,R],[-A,R]];C.box(-A,A,3,3.5,-R,R,"#2b3a8c","#2f6fd0"),C.box(-A+1.7,A-1.7,3.5,3.7,-R+1.7,R-1.7,"#1c1e21"),C.box(-A+1.7,-A+2.6,3.5,3.8,-R+1.7,R-1.7,"#f2c230"),C.box(A-2.6,A-1.7,3.5,3.8,-R+1.7,R-1.7,"#f2c230"),q.forEach(function(D,H){for(var z=0;z<14;z+=1.4)C.box(D[0]-.42,D[0]+.42,z,z+1.4,D[1]-.42,D[1]+.42,Math.round(z/1.4)%2?"#ffffff":"#d8242e");for(var L=q[(H+1)%8],B=Math.hypot(L[0]-D[0],L[1]-D[1]),et=Math.round(B/1.7),X=0;X<et;X++){var rt=[D[0]+(L[0]-D[0])*X/et,14,D[1]+(L[1]-D[1])*X/et],lt=[D[0]+(L[0]-D[0])*(X+1)/et,14,D[1]+(L[1]-D[1])*(X+1)/et];C.bar(rt,lt,.8,X%2?"#ffffff":"#d8242e")}uu(N,[D[0],3.8,D[1]],[L[0],3.8,L[1]],10)}),C.bar([A+4,0,0],[A,3.2,0],.7,"#8d9398"),pn(i,x,C.mesh(),"trampoline");var F=N.mesh(i.net("#dfe3e2",.75),!1);F.receiveShadow=!1,x.add(F),$d(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function $d(i,t,e,n,r){var s=Mn(i,t,e+.8),a=new ke,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",d="#f2c230",m="#2f6fd0",u="#3f9a4a",p="#8a5a3a",S="#7d4fb0";function f(w,k,tt,ut,mt){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(bt){a.box(w+bt[0]-.4,w+bt[0]+.4,0,14.5,k+bt[1]-.4,k+bt[1]+.4,tt)}),a.box(w-3.8,w+3.8,6,6.6,k-3.8,k+3.8,"#b98b5a"),[-1,1].forEach(function(bt){a.box(w-3.8,w+3.8,7,9,k+bt*3.7-.2,k+bt*3.7+.2,ut)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(bt,Lt,Dt){var j=Dt[(Lt+1)%4];a.tri([w+bt[0],14,k+bt[1]],[w+j[0],14,k+j[1]],[w,14+mt,k],c?"#d4733a":ut)})}function g(w,k,tt,ut,mt){a.slab([w-1.5*(ut?1:0),6.8,k-1.5*(tt?1:0)],[w+1.5*(ut?1:0),6.8,k+1.5*(tt?1:0)],[w+tt+1.5*(ut?1:0),1.2,k+ut+1.5*(tt?1:0)],[w+tt-1.5*(ut?1:0),1.2,k+ut-1.5*(tt?1:0)],.8,mt)}function b(w,k,tt,ut){[-1,1].forEach(function(mt){[-1,1].forEach(function(bt){a.bar([w+mt*tt/2,0,k+bt*3.2],[w+mt*tt/2,11.4,k],.8,ut)})}),a.bar([w-tt/2,11.4,k],[w+tt/2,11.4,k],.8,d),[-.24,.24].forEach(function(mt){[-1.2,1.2].forEach(function(bt){a.bar([w+mt*tt+bt,11.2,k],[w+mt*tt+bt,3,k],.18,"#3a3f44")}),a.box(w+mt*tt-1.7,w+mt*tt+1.7,2.6,3.1,k-.9,k+.9,mt>0?m:h)})}function M(w,k,tt){a.box(w-4,w+4,1.8,2.4,k-1.1,k+1.1,p),a.box(w-4,w+4,2.6,4.6,k+.9*tt,k+1.3*tt,p),a.box(w-3.2,w-2.6,0,1.8,k-1,k+1,"#33373b"),a.box(w+2.6,w+3.2,0,1.8,k-1,k+1,"#33373b")}if(c){var v=-o*.3,E=-3;f(v,E,"#5a3626",d,6),f(v+14,E-2,"#5a3626",d,8),f(v+27,E+1,"#5a3626",d,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(w){for(var k=7,tt=0;tt<k;tt++){var ut=w[0]+(w[1]-w[0])*tt/k,mt=w[0]+(w[1]-w[0])*(tt+1)/k,bt=function(Lt){var Dt=(Lt-w[0])/(w[1]-w[0]);return 6.3+Math.sin(Dt*3.1416)*1.3};a.slab([v+ut,bt(ut),E+w[2]-2],[v+mt-.1,bt(mt),E+w[2]-2],[v+mt-.1,bt(mt),E+w[2]+2],[v+ut,bt(ut),E+w[2]+2],.5,tt%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Lt){[2.2,3.8].forEach(function(Dt){a.bar([v+ut,bt(ut)+Dt,E+w[2]+Lt],[v+mt,bt(mt)+Dt,E+w[2]+Lt],.35,d)})})}});var y=[v+14,E+7.4];a.cyl(y[0],y[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var x=-1.6+_*.36,C=x+.36,A=6.6-_*.39,R=A-.39,N=function(w,k,tt){return[y[0]+k*Math.cos(w),tt,y[1]+k*Math.sin(w)]};a.slab(N(x,1.6,A),N(C,1.6,R),N(C,4.4,R),N(x,4.4,A),.5,h),a.slab(N(x,4.3,A+1.2),N(C,4.3,R+1.2),N(C,4.7,R+1.2),N(x,4.7,A+1.2),1.4,"#b7252b")}g(v+27,E+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(w){a.bar([v+27+w,7.6,E+5],[v+27+w,2,E+15],.5,d)}),g(v-4,E,-8,0,"#b98b5a");var q=o*.24,F=-l*.22,D=34;a.bar([q-D/2,12,F],[q+D/2,12,F],.9,d),[-1,1].forEach(function(w){[-1,1].forEach(function(k){a.bar([q+w*D/2,0,F+k*3.6],[q+w*D/2,12,F],.8,m)}),[3,6,9].forEach(function(k){var tt=3.6*(1-k/12);a.bar([q+w*D/2,k,F-tt],[q+w*D/2,k,F+tt],.5,m)}),[-1,1].forEach(function(k){a.bar([q+w*D/6,0,F+k*3.6],[q+w*D/6,12,F],.8,h)})}),[-D/3,D/3].forEach(function(w){[-3,3].forEach(function(k){a.bar([q+w+k,11.8,F],[q+w+k,3,F-1.6],.35,"#e0722a"),a.bar([q+w+k,11.8,F],[q+w+k,3,F+1.6],.35,"#e0722a")}),[-1,1].forEach(function(k){a.box(q+w-2.8,q+w+2.8,3,3.5,F+k*1.8-.9,F+k*1.8+.9,h),a.box(q+w-2.8,q+w+2.8,3.5,6,F+k*2.7-.2,F+k*2.7+.2,h)}),a.box(q+w-2.4,q+w+2.4,1.6,1.9,F-1.6,F+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(w){[-.9,.9].forEach(function(k){a.bar([q+w+k,11.8,F],[q+w+k,3.2,F],.18,"#3a3f44")}),a.box(q+w-1.2,q+w+1.2,2.8,3.2,F-.8,F+.8,w>0?m:h)});var H=o*.3,z=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(w){a.box(H+w[0]-.4,H+w[0]+.4,0,10.5,z+w[1]-.4,z+w[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(w){a.bar([H+w[0],10.3,z+w[1]],[H+w[2],10.3,z+w[3]],.5,"#4a4f54")}),a.box(H-7,H-6.4,.4,9.4,z-3.4,z+3.4,h);for(var L=0;L<9;L++)a.box(H-6.4,H-6,1.4+L%3*2.8,2.2+L%3*2.8,z-2.4+Math.floor(L/3)*2,z-1.6+Math.floor(L/3)*2,[d,"#ffffff",m][L%3]);for(var B=-6;B<=6;B+=2)a.bar([H+B,0,z-4],[H+B,10.3,z-4],.2,"#2b2e31");for(var et=2;et<10;et+=2)a.bar([H-7,et,z-4],[H+7,et,z-4],.2,"#2b2e31");M(0,l*.38,1),M(-o*.32,l*.38,1)}else{var X="#4a5fc0",rt="#d3264f",lt="#b9cc3a",V=-52,P=3.6;f(V,P,X,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(w){a.box(V+9+w[0]-.4,V+9+w[0]+.4,0,10.4,P+w[1]-.4,P+w[1]+.4,S)}),a.box(V+5.2,V+12.8,6,6.6,P-3.8,P+3.8,"#b98b5a"),a.box(V+5.2,V+12.8,7,9.2,P-3.9,P-3.5,rt),g(V,P+4,0,8.6,lt),g(V+12.8,P,9,0,rt),a.cyl(V+9,P+6.4,1.5,1.5,0,6.5,S,10),a.tri([V+5,10.4,P-4],[V+13,10.4,P-4],[V+9,14,P-4],"#5f7fd6"),a.tri([V+5,10.4,P+4],[V+13,10.4,P+4],[V+9,14,P+4],"#5f7fd6"),a.quad([V+5,10.4,P-4],[V+9,14,P-4],[V+9,14,P+4],[V+5,10.4,P+4],"#4d6cc8"),a.quad([V+13,10.4,P-4],[V+9,14,P-4],[V+9,14,P+4],[V+13,10.4,P+4],"#7391e2");var W=-27,Q=-3;a.box(W-2,W+1.6,5.4,6,Q-1.8,Q+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(w){a.box(W+w[0]-.3,W+w[0]+.3,0,9,Q+w[1]-.3,Q+w[1]+.3,rt)}),a.slab([W+1.6,5.8,Q-1.4],[W+1.6,5.8,Q+1.4],[W+10.4,1,Q+1.4],[W+10.4,1,Q-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(w){a.bar([W+1.6,6.8,Q+w],[W+10.4,1.8,Q+w],.5,rt),a.bar([W-5,0,Q+w],[W-2,5.6,Q+w],.5,m)});for(var st=1;st<5;st++)a.box(W-5+st*.62-.2,W-5+st*.62+.3,st*1.15,st*1.15+.35,Q-1.5,Q+1.5,d);for(var ot=-26,Mt=9.4,ct=0;ct<12;ct++){var It=ct/12*6.2832,K=(ct+1)/12*6.2832;a.tri([ot,2,Mt],[ot+5.6*Math.cos(It),1.8,Mt+5.6*Math.sin(It)],[ot+5.6*Math.cos(K),1.8,Mt+5.6*Math.sin(K)],[rt,"#ffffff",m,"#ffffff",d,"#ffffff",S,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][ct]),a.bar([ot+5.5*Math.cos(It),4.6,Mt+5.5*Math.sin(It)],[ot+5.5*Math.cos(K),4.6,Mt+5.5*Math.sin(K)],.35,ct%2?m:rt),ct%3===0&&a.bar([ot+5.5*Math.cos(It),1.8,Mt+5.5*Math.sin(It)],[ot+5.5*Math.cos(It),4.6,Mt+5.5*Math.sin(It)],.35,m)}a.cyl(ot,Mt,.5,.5,0,4.4,"#8d9398"),b(-7,-1.6,15,m),[-1,1].forEach(function(w){a.bar([-7+w*7.5,0,-1.6-3.2],[-7+w*7.5,0,-1.6+3.2],.5,d)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(w,k){var tt=Math.cos(w[2]),ut=Math.sin(w[2]),mt=function(Dt,j){return[w[0]+tt*Dt-ut*j,w[1]+ut*Dt+tt*j]};a.poly([mt(-4.6,-.6),mt(4.6,-.6),mt(4.6,.6),mt(-4.6,.6)],0,10.4,k===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var bt=0;bt<9;bt++){var Lt=mt(-3.4+bt%3*3.2+(bt>2&&bt<6?1:0),.75);a.box(Lt[0]-.5,Lt[0]+.5,1.6+Math.floor(bt/3)*3,2.5+Math.floor(bt/3)*3,Lt[1]-.35,Lt[1]+.35,[rt,d,u,"#ffffff","#e8742a"][(bt+k)%5])}});var I=9,G=3.8;a.box(I-8,I+1,1.2,4.6,G-2,G+2,u),a.box(I+1,I+6,1.2,3.6,G-2.2,G+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(w){a.box(I+w[0]-.3,I+w[0]+.3,3.6,8.4,G+w[1]-.3,G+w[1]+.3,"#2f7f3b")}),a.box(I+.4,I+6.6,8.4,9.2,G-2.8,G+2.8,u),a.cyl(I-6,G,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(I-8.4,I-8,1.6,4,G-1.6,G+1.6,d),[-6.4,-3,3.4].forEach(function(w){[-2.2,2.2].forEach(function(k){a.cyl(I+w,G+k,1.1,1.1,.2,2.3,d)})}),a.box(I+7.4,I+13,1.2,3.8,G-2,G+2,"#4fb05b"),[8.8,11.8].forEach(function(w){[-2.2,2.2].forEach(function(k){a.cyl(I+w,G+k,1.1,1.1,.2,2.3,d)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(w){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(k,tt){var ut=-1.6+tt*.8;w[2]?a.box(w[0]+ut-.3,w[0]+ut+.3,2.1,2.5,w[1]-4.6,w[1]+4.6,k):a.box(w[0]-4.6,w[0]+4.6,2.1,2.5,w[1]+ut-.3,w[1]+ut+.3,k)}),[-3.4,3.4].forEach(function(k){w[2]?a.box(w[0]-1.6,w[0]+1.6,0,2.1,w[1]+k-.3,w[1]+k+.3,"#4a4f54"):a.box(w[0]+k-.3,w[0]+k+.3,0,2.1,w[1]-1.6,w[1]+1.6,"#4a4f54")})})}pn(i,s,a.mesh(),n)}function nx(i,t){var e=t.s43,n,r;r=Mn(i,e.pool,0),n=new ke;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(K){n.box(K[0],K[1],0,1.5,K[2],K[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(K){[-1,1].forEach(function(I){n.bar([K[0]+I,1.4,K[1]+1.2],[K[0]+I,4.2,K[1]+.6],.3,"#c5cace"),n.bar([K[0]+I,4.2,K[1]+.6],[K[0]+I,1,K[1]-1],.3,"#c5cace")})});function l(K,I,G,w){var k=Math.cos(G),tt=Math.sin(G),ut=function(mt,bt,Lt){return[K+k*mt-tt*Lt,bt,I+tt*mt+k*Lt]};n.slab(ut(-3.6,2,-1.45),ut(1.6,2,-1.45),ut(1.6,2,1.45),ut(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(ut(1.6,2,-1.45),ut(4.4,4.3,-1.45),ut(4.4,4.3,1.45),ut(1.6,2,1.45),.6,w?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(ut(-3.2,2.3,-1.2),ut(1.4,2.3,-1.2),ut(1.4,2.3,1.2),ut(-3.2,2.3,1.2),.3,w?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(mt){[-1.1,1.1].forEach(function(bt){var Lt=ut(mt,0,bt);n.box(Lt[0]-.2,Lt[0]+.2,.6,1.8,Lt[2]-.2,Lt[2]+.2,"#9aa0a5")})})}function c(K,I,G){G=G||5.6,n.box(K-.25,K+.25,.6,12,I-.25,I+.25,"#8d9398"),[[-G,-G],[G,-G],[G,G],[-G,G]].forEach(function(w,k,tt){var ut=tt[(k+1)%4],mt=[K+w[0],9.6,I+w[1]],bt=[K+ut[0],9.6,I+ut[1]];n.tri(mt,bt,[K,12.6,I],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][k]),n.quad([mt[0],8.7,mt[2]],[bt[0],8.7,bt[2]],bt,mt,"#cdd5da"),n.tri([K,9.5,I],[bt[0],9.5,bt[2]],[mt[0],9.5,mt[2]],"#b9c1c6")})}function h(K,I,G){var w=Math.abs(Math.cos(G))>.5,k=w?4.4:3.6,tt=w?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(ut){n.box(K+ut[0]*k-.3,K+ut[0]*k+.3,.6,9.4,I+ut[1]*tt-.3,I+ut[1]*tt+.3,"#f2f0ea")}),n.box(K-k-.5,K+k+.5,9.4,10,I-tt-.5,I+tt+.5,"#fbfaf6"),n.box(K-k+.6,K+k-.6,1,2.6,I-tt+.8,I+tt-.8,"#e9e5da","#ffffff"),n.box(K-k+.4,K+k-.4,2.6,4.6,I-tt+.4,I-tt+1,"#d9d4c7")}var d=s+6,m;for(m=0;m<4;m++)c(-d+(m+.5)*2*d/4,-a-9.6,4.9);for(m=0;m<11;m++)l(-d+2+m*(2*d-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(K){c(K,a+9,4.9)}),m=0;m<14;m++){var u=-d+1+m*(2*d-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,m%2)}for(m=0;m<10;m++)l(-s-9.4,-a-1+m*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),pn(i,r,n.mesh(),"pool"),$d(i,e.kids2,0,"kids2","pool"),ix(i,e.cafe);for(var p=Mn(i,e.cafe,0),S=new ke,f=e.cafe.len/2,g=e.cafe.wid/2,b=Math.sin(e.cafe.ang)>=0?1:-1,M=0;M<5;M++){var v=b*(-f*.78+M*f*.38),E=b*(g+5.2);S.box(v-1.5,v+1.5,3.6,4,E-1.5,E+1.5,"#8d9499","#b4babd"),S.box(v-.25,v+.25,.6,3.6,E-.25,E+.25,"#6d7479"),[-2.6,2.6].forEach(function(K){S.box(v-.9,v+.9,.6,2.3,E+K-.8,E+K+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(K,I){S.box(Math.min(b*(f-1),b*(f+3+I*2.2)),Math.max(b*(f-1),b*(f+3+I*2.2)),0,K[1],-g*.8,g*.8,"#bdb8ae","#e6e2d9")}),S.box(Math.min(b*(f+.4),b*(f+2.6)),Math.max(b*(f+.4),b*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(K){var I=b*(f+5),G=b*(g+3)+K*1.9;[-1.7,1.7].forEach(function(w){for(var k=0;k<8;k++)S.bar([I+w+1.1*Math.cos(k*.7854),1.7+1.1*Math.sin(k*.7854),G],[I+w+1.1*Math.cos(k*.7854+.7854),1.7+1.1*Math.sin(k*.7854+.7854),G],.2,"#2b2e32")}),S.bar([I-1.7,1.7,G],[I-.3,3.2,G],.22,"#33567a"),S.bar([I-.3,3.2,G],[I+1.2,3.4,G],.22,"#33567a"),S.bar([I+1.2,3.8,G],[I+1.7,1.7,G],.22,"#33567a")}),pn(i,p,S.mesh(),"cafe"),r=Mn(i,e.terrace,0),n=new ke;for(var y=e.terrace.len/2,_=e.terrace.wid/2,x=_,C=0;C<5;C++){var A=-y+(C+.5)*2*y/5;c(A,x-8.4,y/5-.7),[-1,1].forEach(function(K){n.box(A-4,A+4,1,2.8,x-8.4+K*5-.9,x-8.4+K*5+.9,"#8a6a4c","#e9e2d2")}),n.box(A-2,A+2,3,3.5,x-10,x-6.8,"#7a5a3f"),n.box(A-.3,A+.3,1,3,x-8.7,x-8.1,"#54483d")}n.box(-y,y,.9,5,x-.9,x,"#e9eaea","#f6f6f4");for(var R=0;R<5;R++){var N=-y+(R+.5)*2*y/5,q=-_+9;n.cyl(N,q,.3,.3,.8,3.3,"#7d858b",6),n.cyl(N,q,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(K){var I=K*1.5708+.6;n.box(N+4*Math.cos(I)-.9,N+4*Math.cos(I)+.9,.8,2.5,q+4*Math.sin(I)-.9,q+4*Math.sin(I)+.9,"#9aa3a9","#c7ced2")})}pn(i,r,n.mesh(),"cafe"),rx(i,e.field),n=new ke;var F=e.bbq[0].map(function(K){return[i.vx(K[0]),i.vz(K[1])]}),D=function(K,I){var G=F[0][0]*(1-K)+F[1][0]*K,w=F[0][1]*(1-K)+F[1][1]*K,k=F[3][0]*(1-K)+F[2][0]*K,tt=F[3][1]*(1-K)+F[2][1]*K;return[G*(1-I)+k*I,w*(1-I)+tt*I]};[.18,.4,.62,.84].forEach(function(K,I){var G=D(K,.62);n.box(G[0]-5,G[0]+5,2.9,3.5,G[1]-1.7,G[1]+1.7,"#ffffff"),n.box(G[0]-4,G[0]-3.4,.8,2.9,G[1]-1,G[1]+1,"#c9c5bc"),n.box(G[0]+3.4,G[0]+4,.8,2.9,G[1]-1,G[1]+1,"#c9c5bc"),[-1,1].forEach(function(w){n.box(G[0]-4.6,G[0]+4.6,1.8,2.2,G[1]+w*3.3-.7,G[1]+w*3.3+.7,"#a0714a")}),I%2&&H(G[0],G[1])});function H(K,I){n.box(K-.2,K+.2,3,11,I-.2,I+.2,"#8d9398"),n.box(K-5,K+5,11,11.5,I-4,I+4,"#ffffff")}var z=D(.22,.05),L=D(.8,.05);n.bar([z[0],1.2,z[1]],[L[0],1.2,L[1]],2.2,"#cbbf a6".replace(" ",""));for(var B=0;B<5;B++)n.bar([z[0],2.6+B*1.6,z[1]],[L[0],2.6+B*1.6,L[1]],1.55,B%2?"#d8ccb2":"#c6b99c");n.bar([z[0],10.4,z[1]],[L[0],10.4,L[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(K){var I=D(K,.16);n.box(I[0]-3,I[0]+3,.8,4.2,I[1]-1.4,I[1]+1.4,"#7f7a72","#33363a"),n.box(I[0]+1.4,I[0]+2.8,4.2,10,I[1]-1.1,I[1]+.5,"#8e877d"),n.box(I[0]-2.4,I[0]+1,4.2,4.6,I[1]-1,I[1]+1,"#c2512a")});var et=n.mesh();et.userData={id:"bbq"},i.scene.add(et),i.register("bbq",et),r=Mn(i,{c:e.plaza,ang:0},0),n=new ke,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var X=0;X<20;X++)if(X%5!==0){var rt=X/20*6.2832,lt=(X+1)/20*6.2832;n.slab([7.4*Math.cos(rt),2.8,7.4*Math.sin(rt)],[7.4*Math.cos(lt),2.8,7.4*Math.sin(lt)],[5.6*Math.cos(lt),2.8,5.6*Math.sin(lt)],[5.6*Math.cos(rt),2.8,5.6*Math.sin(rt)],1.8,"#9a6a44")}e.ham.forEach(function(K,I){var G=K[0]-e.plaza[0],w=K[1]-e.plaza[1],k=-.825*5.4,tt=.565*5.4,ut=.565*1.7,mt=.825*1.7;[-1,1].forEach(function(de){n.bar([G+de*k,.8,w+de*tt],[G+de*k*1.22,8.2,w+de*tt*1.22],.55,"#6b4a33")});for(var bt=0;bt<6;bt++){var Lt=function(de){return[G+k*(de/3-1),2.8+3.4*Math.pow(de/3-1,2),w+tt*(de/3-1)]},Dt=Lt(bt),j=Lt(bt+1),fe=.35+.65*Math.sin(bt/6*3.1416),Nt=.35+.65*Math.sin((bt+1)/6*3.1416);n.quad([Dt[0]+ut*fe,Dt[1],Dt[2]+mt*fe],[j[0]+ut*Nt,j[1],j[2]+mt*Nt],[j[0]-ut*Nt,j[1],j[2]-mt*Nt],[Dt[0]-ut*fe,Dt[1],Dt[2]-mt*fe],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][I%4])}}),pn(i,r,n.mesh()),e.swg.forEach(function(K){var I=Mn(i,{c:K,ang:K[2]},0),G=new ke;[-4.4,4.4].forEach(function(w){[-1,1].forEach(function(k){G.bar([w,.8,k*2.6],[w,8.6,k*.7],.5,"#e9e6df")})}),G.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),G.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),G.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(w){G.bar([w,8.6,0],[w,3,.6],.22,"#7d858b")}),pn(i,I,G.mesh())});var V=Mn(i,e.gym,.9),P=new ke;[-7,0,7].forEach(function(K,I){var G=I%2?"#e0b23a":"#2f7d4f";P.box(K-.5,K+.5,0,7.4,-.5,.5,G),P.box(K-1.9,K+1.9,6.6,7.2,-.3,.3,G),I===1?(P.bar([K,3,0],[K,1,2.8],.5,"#3a3f44"),P.box(K-1.6,K+1.6,.8,1.2,2,3.6,"#3a3f44")):(P.box(K-1.1,K+1.1,2.2,2.7,1.2,3,"#3a3f44"),P.bar([K,2.4,0],[K,2.4,2],.5,"#3a3f44"),P.box(K-1,K+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),pn(i,V,P.mesh()),e.cano.forEach(function(K,I){var G=Mn(i,K,0),w=new ke,k=K.len/2+1.5,tt=K.wid/2+2,ut=12.4,mt=Math.round(K.len/23);w.slab([-k,ut+1.8,-tt],[k,ut+1.8,-tt],[k,ut+.4,tt],[-k,ut+.4,tt],1,"#69615d","#2f3235");for(var bt=0;bt<=mt;bt++){var Lt=-k+1+bt*(2*k-2)/mt;w.box(Lt-.5,Lt+.5,0,ut+.6,-tt+1,-tt+2,"#2f3235"),w.box(Lt-.5,Lt+.5,0,ut-.4,tt-5,tt-4,"#2f3235"),w.box(Lt-.35,Lt+.35,ut-.9,ut-.2,-tt+1,tt-.5,"#2f3235")}for(var Dt=0;Dt<2*k;Dt+=2.4)w.quad([-k+Dt,ut+1.95,-tt],[-k+Dt+.5,ut+1.95,-tt],[-k+Dt+.5,ut+.55,tt],[-k+Dt,ut+.55,tt],"#57504c");if(I){w.box(-k+1.5,k-2,0,9.6,tt-3.4,tt-2.4,"#d9cfbb","#cfc4ae");for(var j=1.8;j<9;j+=2)w.box(-k+1.5,k-2,j,j+.14,tt-2.45,tt-2.3,"#b9ad97");var fe=new Re(new In(22,4.4),ie("#ffffff",{map:_e(512,104,function(ne,ve,Z){ne.fillStyle="#3a2c22",ne.fillRect(0,0,ve,Z),ne.fillStyle="#fff",ne.font="700 74px Arial",ne.textAlign="center",ne.textBaseline="middle",ne.fillText("PARKING",ve/2,Z*.54)},1,1,!0)}));fe.position.set(k+.6,ut+2.6,0),fe.rotation.y=Math.PI/2,G.add(fe),w.box(k-.2,k+.5,ut+.4,ut+4.8,-11.2,11.2,"#3a2c22")}if(!I){w.box(k-.6,k+.8,0,ut+.2,-tt-1,tt+1.6,"#4a4138");for(var Nt=0;Nt<20;Nt++)for(var de=0;de<6;de++){var Vt=-tt+1.9+Nt*(2*tt-3)/19,Ye=function(ne){return Vt+.42*Math.sin(ne*1.15+Nt*.35)};w.bar([k+.95,2.3+de*.9,Ye(de)],[k+.95,3.2+de*.9,Ye(de+1)],.42,Nt%2?"#d9a93a":"#ecc868")}w.box(k+.7,k+.9,2,7.8,-tt+.8,tt-.2,"#2b2724")}G.add(w.mesh())});var W=Mn(i,{c:e.kpp,ang:e.kpp[2]},.55),Q=new ke;Q.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),Q.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),Q.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(K){Q.box(-3.2,3.2,4.4,8.4,Math.min(K*3.9,K*4.05),Math.max(K*3.9,K*4.05),"#54483a"),Q.box(-.15,.15,4.4,8.4,Math.min(K*4,K*4.15),Math.max(K*4,K*4.15),"#c9c3bd")}),Q.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),Q.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),pn(i,W,Q.mesh()),r=Mn(i,e.wash,0),n=new ke,s=e.wash.len/2,a=e.wash.wid/2;var st="#453b34",ot="#7d7167",Mt=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,st,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[Mt-3.6,Mt+3.6],[s-1.6,s]].forEach(function(K){n.box(K[0],K[1],0,11.4,a-1.6,a+.6,ot)}),[-s,s-1].forEach(function(K){n.box(K,K+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(Mt-.5,Mt+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(Mt-1.9,Mt+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var ct=-2.6;ct<2.7;ct+=.7)n.box(Mt+ct,Mt+ct+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,Mt-3.6],[Mt+3.6,s-1.6]].forEach(function(K){for(var I=9.2;I<11.2;I+=.7)n.box(K[0],K[1],I,I+.28,a-.2,a+.3,"#5d6468");var G=(K[0]+K[1])/2;n.box(G-3.4,G+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(K[0]+.2,K[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var w=K[0];w<K[1];w+=1.6)n.box(w,w+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),pn(i,r,n.mesh(),"wash");var It=new Re(new In(2*s,5),ie("#ffffff",{map:_e(1024,120,function(K,I,G){K.fillStyle="#453b34",K.fillRect(0,0,I,G),K.fillStyle="#f3efe8",K.font='500 56px "Segoe UI", Arial, sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText("Self-service car wash",I*.5,G*.42),K.fillStyle="#e08a2a",K.font="700 40px Arial, sans-serif",K.fillText("1",I*.22,G*.82),K.fillText("2",I*.76,G*.82)},1,1,!0)}));It.position.set(0,14.7,a+1.75),pn(i,r,It,"wash"),sx(i,e.dogs)}function ix(i,t){var e=Mn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new ke,l=new Ue,c=(a-s)/r,h=-1,d=Math.sin(t.ang);h=d>=0?1:-1,[-1,1].forEach(function(b){o.quad([-n,0,b*r],[n,0,b*r],[n,s,b*r],[-n,s,b*r],"#dde1e4");for(var M=1;M<14;M++){var v=-n+M*n/7;o.box(v-.1,v+.1,.6,s-.3,b*r-.1,b*r+.12*b,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,b*r-.1,b*r+.3*b,"#565c62")});var m=_e(256,384,function(b,M,v){f(b,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.font="500 30px Arial",b.fillText("CAFE",M*.64,v*.5),b.font="italic 900 54px Arial",b.fillText("43",M*.64,v*.605)},1,1,!0),u=_e(256,384,f,1,1,!0),p=h*(n-1.2),S=new Ue;function f(b,M,v){var E=b.createLinearGradient(0,0,0,v);E.addColorStop(0,"#8d8278"),E.addColorStop(.6,"#5d544c"),E.addColorStop(1,"#3a342f"),b.fillStyle=E,b.fillRect(0,0,M,v),b.fillStyle="#3a332d";for(var y=0;y<=M;y+=42)b.fillRect(y-2,0,5,v);[.62,.81].forEach(function(_){b.fillRect(0,v*_,M,5)}),b.fillStyle="#ffffff",b.fillRect(M*.36,v*.7,M*.28,5),b.fillRect(M*.36,v*.7,5,v),b.fillRect(M*.64,v*.7,5,v)}S.quad([-p,0,-h*r],[-p,0,h*r],[-p,s,h*r],[-p,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),S.tri([-p,s,-h*r],[-p,s,h*r],[-p,a,0],[0,s/a],[1,s/a],[.5,1]),pn(i,e,S.mesh(ie("#ffffff",{map:u,roughness:.12,metalness:.4,side:be})),"cafe"),l.quad([p,0,h*r],[p,0,-h*r],[p,s,-h*r],[p,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([p,s,h*r],[p,s,-h*r],[p,a,0],[0,s/a],[1,s/a],[.5,1]);var g=n+1.4;[-1,1].forEach(function(b){if(o.slab([-g,s-c*1.4,b*(r+1.4)],[g,s-c*1.4,b*(r+1.4)],[g,a+1,0],[-g,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(x){o.slab([x*g-.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,a+1.4,0],[x*g-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(x*g-.9,x*g+.9,0,s,b*(r+.6)-.8,b*(r+.6)+.8,"#fbfbf8")}),b===h)for(var M=-n+1.6;M<n-5;M+=7.2)for(var v=0;v<2;v++){var E=.16+v*.4,y=E+.34,_=function(x,C){return[x,s-c*1.4+(a+1-s+c*1.4)*C+.5,b*(r+1.4)*(1-C)]};o.slab(_(M,E),_(M+6.4,E),_(M+6.4,y),_(M,y),.4,"#7f8cc0","#e6e9ee")}}),pn(i,e,o.mesh(),"cafe"),pn(i,e,l.mesh(ie("#ffffff",{map:m,roughness:.12,metalness:.4,side:be})),"cafe")}function rx(i,t){var e=Mn(i,t,0),n=t.len/2,r=t.wid/2,s=new Ue,a=new ke,o=function(p,S,f,g){a.quad([p,1.1,f],[S,1.1,f],[S,1.1,g],[p,1.1,g],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,d=(c+1)/24*6.2832,m=function(p,S){return[p*Math.cos(S),1.1,p*Math.sin(S)]};a.quad(m(5,h),m(5,d),m(4.6,d),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(p){var S=function(y,_,x,C,A){for(var R=0;R<A;R++){var N=x+(C-x)*R/A,q=x+(C-x)*(R+1)/A,F=function(D,H){return[y-p*D*Math.cos(H),1.1,D*Math.sin(H)]};a.quad(F(_,N),F(_,q),F(_-l,q),F(_-l,N),"#f6f6f2")}},f=p*(n-1.5),g=p*(n-12.2);o(g-l/2,g+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(y){o(Math.min(g,f),Math.max(g,f),y-l/2,y+l/2)}),S(g,3.8,-1.5708,1.5708,12),S(p*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(y){o(Math.min(p*(n-4),f),Math.max(p*(n-4),f),y-l/2,y+l/2)});for(var b=0;b<8;b++){var M=b/8*6.2832,v=(b+1)/8*6.2832,E=p*(n-2.6);a.bar([E+1.1*Math.cos(M),13,1.1*Math.sin(M)],[E+1.1*Math.cos(v),13,1.1*Math.sin(v)],.3,"#e0602a")}[-4,4].forEach(function(y){a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,.8,9,y-.3,y+.3,"#ffffff")}),a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(p*(n-.6)-.15,p*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(p){var S=Math.hypot(p[2]-p[0],p[3]-p[1]),f=Math.round(S/12);uu(s,[p[0],.8,p[1]],[p[2],.8,p[3]],17);for(var g=0;g<f;g++){var b=p[0]+(p[2]-p[0])*g/f,M=p[1]+(p[3]-p[1])*g/f;a.box(b-.24,b+.24,0,18.4,M-.24,M+.24,"#3f5348")}a.box(Math.min(p[0],p[2])-.2,Math.max(p[0],p[2])+.2,17.6,18,Math.min(p[1],p[3])-.2,Math.max(p[1],p[3])+.2,"#3f5348"),a.cyl(p[0],p[1],.5,.4,0,34,"#c5cace",6),a.box(p[0]-2,p[0]+2,33,35,p[1]-.6,p[1]+.6,"#eef1f2")}),pn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function uu(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function sx(i,t){var e=Mn(i,t,0),n=t.len/2,r=t.wid/2,s=new ke,a=new Ue,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,x,C,A){sn(a,[_,.8,x],[C,.8,A],7),s.box(_-.35,_+.35,0,8.4,x-.35,x+.35,o),s.box(C-.35,C+.35,0,8.4,A-.35,A+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),sn(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var x=-n*.25+_*4.4;s.box(x-.2,x+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(x-.2,x+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(x-.15,x+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var d=0;d<6;d++)s.box(n*.14+d*1.8,n*.14+d*1.8+.35,.8,4.6,r*.5,r*.5+.35,d%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,p=(m+1)/8*3.1416,S=function(_,x){return[_,.9+2*Math.sin(x),-r*.3+2*Math.cos(x)]};s.quad(S(-n*.3,u),S(n*.06,u),S(n*.06,p),S(-n*.3,p),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],g=[-f[1],f[0]],b=function(_,x,C,A,R){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(N){for(var q=[_+(g[0]*N[0]+f[0]*N[1])*C,x+(g[1]*N[0]+f[1]*N[1])*C],F=16,D=function(z){var L=Math.cos(z)*N[2]*C,B=Math.sin(z)*N[3]*C;return[q[0]+g[0]*L+f[0]*B,R,q[1]+g[1]*L+f[1]*B]},H=0;H<F;H++)s.tri([q[0],R,q[1]],D(H/F*6.2832),D((H+1)/F*6.2832),A)})};b(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function M(_,x,C,A,R,N){var q=Math.cos(C),F=Math.sin(C),D=function(H,z,L,B,et,X,rt){var lt=function(V,P){return[_+(q*V-F*P)*N,.95+B*N,x+(F*V+q*P)*N]};s.slab(lt(H,et),lt(z,et),lt(z,X),lt(H,X),(B-L)*N,rt)};D(-1.9,1.7,1.5,3,-.65,.65,A),D(1.5,3,2.7,4.2,-.6,.6,A),D(3,3.8,2.8,3.4,-.35,.35,R),D(1.6,2.1,4.2,4.8,-.6,-.2,R),D(1.6,2.1,4.2,4.8,.2,.6,R),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(H){D(H[0],H[0]+.5,0,1.6,H[1],H[1]+.4,A)}),D(-2.8,-1.8,2.8,3.2,-.2,.2,R)}M(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),M(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),M(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var v=_e(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(x){_.beginPath(),_.ellipse(x[0],x[1],x[2],x[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),E=new Re(new In(10.4,7.2),ie("#ffffff",{map:v,side:be}));E.position.set(n*.3,7.6,r+1.1),pn(i,e,E,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),pn(i,e,s.mesh(),"dogs");var y=a.mesh(zs(o),!1);y.receiveShadow=!1,e.add(y)}function ax(i,t){for(var e=t.m33.poly,n=38,r=new ke,s=new Ue,a=_e(512,256,function(b,M,v){b.fillStyle="#eff0ee",b.fillRect(0,0,M,v),b.fillStyle="rgba(0,0,0,.06)";for(var E=0;E<M;E+=42)b.fillRect(E,0,2,v);b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v*.2),b.fillRect(0,v*.62,M,v*.035),b.fillStyle="#9a9d9f",b.fillRect(0,v*.92,M,v*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(b){return[i.vx(b[0]),i.vz(b[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var d=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(d+30+u*34,d+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(b){r.box(d+b[0],d+b[0]+16,n-2,n+6,m+b[1],m+b[1]+11,"#a7abad")});var p=i.vz(521.5),S=i.vx(1480);r.box(S-40,S+40,0,27,p-2,p+7,"#2e9b4a"),r.box(S-33,S+33,0,19,p+6.6,p+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(S-33+f*11-.4,S-33+f*11+.4,0,19,p+7.2,p+7.8,"#e9eceb");r.box(S-46,S+46,0,.8,p,p+16,"#cfcbc2","#d9d5cb");var g=_e(1024,200,function(b,M,v){b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.textBaseline="middle",b.font="800 140px Arial",b.fillText("33 \u043C\xB2",M*.25,v*.54),b.font="700 58px Arial",b.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",M*.68,v*.32),b.fillText("\u043C\u0435\u0442\u0440\u0438",M*.68,v*.7)},1,1,!0);[[S,33,p+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(b){var M=new Re(new In(b[4],b[4]*.195),ie("#ffffff",{map:g,side:be}));M.position.set(b[0],b[1],b[2]),M.rotation.y=b[3],M.userData={id:"m33"},i.scene.add(M),i.register("m33",M)}),[s.mesh(ie("#ffffff",{map:a,side:be})),r.mesh()].forEach(function(b){b.userData={id:"m33",part:"m33"},i.scene.add(b),i.register("m33",b)})}function ox(i,t){var e=13,n=new ke,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(v,E,y){return _e(128,64,function(_){if(_.fillStyle=v,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",y){_.fillRect(0,16,128,30),_.fillStyle=E,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var x=0;x<128;x+=21)_.fillRect(x,16,3,30)}else[10,74].forEach(function(C){_.fillStyle="#ffffff",_.fillRect(C,13,44,36),_.fillStyle=E,_.fillRect(C+3,16,18,30),_.fillRect(C+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return _e(128,128,function(v){v.fillStyle="#e4e3dd",v.fillRect(0,0,128,128),v.fillStyle="#54707f",v.fillRect(0,16,128,34),v.fillStyle="#eef0ee";for(var E=0;E<128;E+=21)v.fillRect(E,14,5,38);v.fillStyle="#3d78b4",v.fillRect(0,100,128,7),v.fillStyle="#c9c7bf",v.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(v){for(var E=v.fl*e,y=v.poly,_=r[v.st]=r[v.st]||new Ue,x=y.map(function(Nt){return[i.vx(Nt[0]),i.vz(Nt[1])]}),C=v.st==="hall",A=0;A<x.length;A++){var R=x[A],N=x[(A+1)%x.length],q=Math.max(.4,Math.hypot(N[0]-R[0],N[1]-R[1])/(C?40:30)),F=C?1:v.fl;_.quad([R[0],0,R[1]],[N[0],0,N[1]],[N[0],E,N[1]],[R[0],E,R[1]],[0,0],[q,0],[q,F],[0,F])}if(C){var D=[x[0],x[1],x[5],x[6]],H=function(Nt,de,Vt){return[Nt[0]+(de[0]-Nt[0])*Vt,Nt[1]+(de[1]-Nt[1])*Vt]},z=function(Nt,de,Vt){var Ye=H(H(D[0],D[1],de),H(D[3],D[2],de),Nt);return[Ye[0],Vt,Ye[1]]};n.poly(x,E-.1,E+1.6,"#d5d4ce","#6f767c"),n.quad(z(.03,.06,E+1.8),z(.97,.06,E+1.8),z(.97,.2,E+1.8),z(.03,.2,E+1.8),"#4d545a"),n.quad(z(.02,.2,E+1.9),z(.98,.2,E+1.9),z(.98,.3,E+1.9),z(.02,.3,E+1.9),"#c3c8ca");for(var L=0;L<=11;L++)n.bar(z(.03+L*.0855,0,E*.35),z(.03+L*.0855,.2,E+2.2),1.5,"#c9cccc");for(var B=1;B<9;B++)n.bar(z(B/9,.32,E+1.8),z(B/9,.98,E+1.8),.5,"#5f666c")}else if(v.st==="yellow"){var et=x[0],X=null,rt=[0,1].map(function(Nt){return Math.hypot(x[(Nt+1)%4][0]-x[Nt][0],x[(Nt+1)%4][1]-x[Nt][1])});C&&(x=[x[0],x[1],x[5],x[6]]),v.id==="west"&&(x=x.slice(0,4)),v.id==="ne"&&(x=[x[0],x[1],x[2],x[3]]);var lt=[0,1,2,3].map(function(Nt){return Math.hypot(x[(Nt+1)%4][0]-x[Nt][0],x[(Nt+1)%4][1]-x[Nt][1])}),V=lt[0]+lt[2]>lt[1]+lt[3]?0:1,P=function(Nt){return x[(Nt+V)%4]},W=[(P(0)[0]+P(3)[0])/2,(P(0)[1]+P(3)[1])/2],Q=[(P(1)[0]+P(2)[0])/2,(P(1)[1]+P(2)[1])/2],st=C?7:6,ot=function(Nt,de){return[Nt[0]+(Nt[0]-de[0])*.035,E+.2,Nt[1]+(Nt[1]-de[1])*.035]},Mt=[(W[0]+Q[0])/2,(W[1]+Q[1])/2];n.slab(ot(P(0),Mt),ot(P(1),Mt),[Q[0],E+st,Q[1]],[W[0],E+st,W[1]],.8,l[v.st]),n.slab(ot(P(3),Mt),ot(P(2),Mt),[Q[0],E+st,Q[1]],[W[0],E+st,W[1]],.8,l[v.st]),n.tri([P(0)[0],E,P(0)[1]],[P(3)[0],E,P(3)[1]],[W[0],E+st,W[1]],"#e8e0c8"),n.tri([P(1)[0],E,P(1)[1]],[P(2)[0],E,P(2)[1]],[Q[0],E+st,Q[1]],"#e8e0c8");for(var ct=1;ct<(C?14:9);ct++){var It=ct/(C?14:9),K=function(Nt,de){return[Nt[0]+(de[0]-Nt[0])*It,Nt[1]+(de[1]-Nt[1])*It]},I=K(P(0),P(1)),G=K(W,Q),w=K(P(3),P(2));n.bar([I[0],E+.5,I[1]],[G[0],E+st+.3,G[1]],.5,C?"#545b61":"#c9a24f"),n.bar([w[0],E+.5,w[1]],[G[0],E+st+.3,G[1]],.5,C?"#545b61":"#c9a24f")}}else if(n.poly(x,E-.1,E+2.2,"#d5d4ce",l[v.st]),v.st==="strip")for(var k=1;k<8;k++){var tt=k/8,ut=function(Nt,de){return[Nt[0]+(de[0]-Nt[0])*tt,Nt[1]+(de[1]-Nt[1])*tt]},mt=ut(x[0],x[1]),bt=ut(x[3],x[2]);n.bar([mt[0],E+3,mt[1]],[bt[0],E+3,bt[1]],2.4,k%2?"#c5cacd":"#737b82")}if(v.st!=="grey"||v.fl>1.5){var Lt=x[0],Dt=x[1],j=(Lt[0]+Dt[0])/2,fe=(Lt[1]+Dt[1])/2;n.box(j-4.5,j+4.5,9.6,10.4,fe-5,fe+5,"#4a5158"),n.box(j-3,j+3,0,9,fe-1.2,fe+1.2,"#33414a")}}),Object.keys(r).forEach(function(v){var E=r[v].mesh(ie("#ffffff",{map:s[v],side:be}));E.userData={id:c,part:"all"},i.scene.add(E),i.register(c,E)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function d(v,E){var y=Mn(i,v,0),_=new ke,x=v.len/2,C=v.wid/2,A=.62,R=E.l||x-4,N=E.w||C-4,q=E.line||"#f4f4f0";function F(X,rt,lt,V,P,W){_.quad([X,P,lt],[rt,P,lt],[rt,P,V],[X,P,V],W)}function D(X,rt,lt,V){F(X,rt,lt,V,1,q)}function H(X,rt,lt,V){for(var P=0,W=26;P<W;P++){var Q=lt+(V-lt)*P/W,st=lt+(V-lt)*(P+1)/W,ot=function(Mt,ct){return[X+ct*Math.cos(Mt),1,ct*Math.sin(Mt)]};_.quad(ot(Q,rt),ot(st,rt),ot(st,rt-A),ot(Q,rt-A),q)}}if(F(-x,x,-C,C,.6,E.base),E.inner&&F(-R-8,R+8,-N-6,N+6,.78,E.inner),D(-R,R,-N,-N+A),D(-R,R,N-A,N),D(-R,-R+A,-N,N),D(R-A,R,-N,N),E.foot)D(-A/2,A/2,-N,N),H(0,13.4,0,6.2832),F(-.8,.8,-.8,.8,1.02,q),H(-R,26,-1.5708,1.5708),H(R,26,1.5708,4.7124),[-1,1].forEach(function(X){[-6.7,6.7].forEach(function(rt){_.box(X*R-.3,X*R+.3,.6,9.6,rt-.3,rt+.3,"#fff"),_.bar([X*R,9.4,rt],[X*(R+4.6),.8,rt],.4,"#d9dcdc")}),_.box(X*R-.3,X*R+.3,9,9.6,-7,7,"#fff")});else{var z=18.4,L=28.6;D(-R,R,-z,-z+A),D(-R,R,z-A,z),[-L,L].forEach(function(X){D(X-A/2,X+A/2,-z,z)}),D(-L,L,-A/2,A/2),_.box(-.2,.2,.8,4.6,-N-3,N+3,"#33383c"),_.box(-.3,.3,4.4,5,-N-3,N+3,"#fff");var B=new Ue;[[-x,-C,x,-C],[x,-C,x,C],[x,C,-x,C],[-x,C,-x,-C]].forEach(function(X){uu(B,[X[0],0,X[1]],[X[2],0,X[3]],13)}),y.add(B.mesh(i.net("#6d8f7a",.45),!1))}var et=_.mesh();y.add(et),et.userData={id:c,part:"all"},i.register(c,et)}d(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),d(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),d(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),p=i.vz(m[1]),S=new ke,f=0;f<28;f++){var g=f/28*6.2832,b=(f+1)/28*6.2832,M=function(v,E,y){return[u+E*Math.cos(v),y,p+E*Math.sin(v)]};S.quad(M(g,17,1.8),M(b,17,1.8),M(b,17,.4),M(g,17,.4),"#ece8df"),S.quad(M(g,17,1.8),M(b,17,1.8),M(b,14.6,1.8),M(g,14.6,1.8),"#f3f0e8"),S.tri(M(g,14.6,1.7),M(b,14.6,1.7),[u,1.7,p],"#7fa655"),(Math.abs(Math.sin(g))>.3||Math.cos(g)>0)&&(S.bar(M(g,40,4.6),M(b,40,4.6),.9,"#f1eee6"),S.bar(M(g,40,.4),M(g,40,4.6),.8,"#e6e2d8"))}i.put(S.mesh())}function lx(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return _e(512,256,function(l,c,h){var d=jn(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var p=0;p<4;p++)for(var S=0;S<4;S++){var f=p*m,g=S*u;if(p===1){l.fillStyle=a[2],l.fillRect(f+6,g,m-12,u),l.fillStyle=a[1],l.fillRect(f+10,g+u*.58,m-20,u*.36);var b=d()<.72;if(l.fillStyle=b?"#7f98a5":"#5a4a41",l.fillRect(f+12,g+6,m-24,u*.5),b){l.fillStyle="#f2f2ee";for(var M=0;M<=4;M++)l.fillRect(f+11+M*(m-24)/4,g+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,g+7,m*.2,u*.42)}}else{var v=p===3?62:48,E=f+(m-v)/2;l.fillStyle="#ffffff",l.fillRect(E-4,g+13,v+8,u-28);var y=l.createLinearGradient(0,g+15,0,g+u-17);y.addColorStop(0,"#a3b8c3"),y.addColorStop(1,"#465965"),l.fillStyle=y,l.fillRect(E,g+17,v,u-36),l.fillStyle="#ffffff",l.fillRect(E+v/2-1.5,g+14,3,u-30),d()<.22&&(l.fillStyle="#eef0ef",l.fillRect(E+v+6,g+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,g+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new ke;o[a.pal]=new Ue;for(var c=n[a.pal],h=a.f*e+6,d=a.poly.map(function(tt){return[i.vx(tt[0]),i.vz(tt[1])]}),m=d.length,u=o[a.pal],p=0,S=0;S<m;S++){var f=d[S],g=d[(S+1)%m];p+=f[0]*g[1]-g[0]*f[1]}for(var b=0;b<m;b++){var M=d[b],v=d[(b+1)%m],E=Math.hypot(v[0]-M[0],v[1]-M[1]),y=Math.max(1,Math.round(E/15))/4;E<11?l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],c[0]):u.quad([M[0],6,M[1]],[v[0],6,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],[0,0],[y,0],[y,a.f/4],[0,a.f/4]),l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],6,v[1]],[M[0],6,M[1]],"#a79b8c");var _=(v[1]-M[1])/E*(p>0?1:-1),x=-(v[0]-M[0])/E*(p>0?1:-1);l.slab([M[0]+_*2,h+3.4,M[1]+x*2],[v[0]+_*2,h+3.4,v[1]+x*2],[v[0]-_*1.2,h+3.4,v[1]-x*1.2],[M[0]-_*1.2,h+3.4,M[1]-x*1.2],3.6,c[2]);var C=Math.max(1,Math.round(E/15));if(E>40)for(var A=1;A<C;A+=4){var R=(A+.1)/C,N=(A+.9)/C,q=function(tt,ut){return[M[0]+(v[0]-M[0])*tt+_*ut,M[1]+(v[1]-M[1])*tt+x*ut]},F=q(R,0),D=q(R,3),H=q(N,3),z=q(N,0),L=(A+.1)/4,B=(A+.9)/4;u.quad([D[0],6,D[1]],[H[0],6,H[1]],[H[0],h-1,H[1]],[D[0],h-1,D[1]],[L,0],[B,0],[B,a.f/4],[L,a.f/4]),l.quad([F[0],6,F[1]],[D[0],6,D[1]],[D[0],h-1,D[1]],[F[0],h-1,F[1]],c[1]),l.quad([H[0],6,H[1]],[z[0],6,z[1]],[z[0],h-1,z[1]],[H[0],h-1,H[1]],c[1]),l.quad([F[0],h-1,F[1]],[D[0],h-1,D[1]],[H[0],h-1,H[1]],[z[0],h-1,z[1]],"#8d8f8f")}}var et=new li;d.forEach(function(tt,ut){ut?et.lineTo(tt[0],tt[1]):et.moveTo(tt[0],tt[1])});for(var X=new dr(et),rt=X.attributes.position,lt=X.index.array,V=0;V<lt.length;V+=3)l.tri([rt.getX(lt[V]),h,rt.getY(lt[V])],[rt.getX(lt[V+1]),h,rt.getY(lt[V+1])],[rt.getX(lt[V+2]),h,rt.getY(lt[V+2])],"#a6a6a2");for(var P=0;P<m;P++){var W=d[P],Q=d[(P+1)%m],st=Math.hypot(Q[0]-W[0],Q[1]-W[1]);if(!(st<90))for(var ot=-(Q[1]-W[1])/st*(p>0?1:-1),Mt=(Q[0]-W[0])/st*(p>0?1:-1),ct=0;ct<Math.round(st/95);ct++){var It=(ct+.5)/Math.round(st/95),K=W[0]+(Q[0]-W[0])*It+ot*24,I=W[1]+(Q[1]-W[1])*It+Mt*24;cu(d,K,I)&&cu(d,K+10,I+8)&&cu(d,K-10,I-8)&&l.box(K-8,K+8,h,h+9,I-6,I+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(tt){if(tt[3]===a.id){var ut=i.vx(tt[0]),mt=i.vz(tt[1]),bt=Math.cos(tt[2]),Lt=Math.sin(tt[2]),Dt=function(j,fe){return[ut+bt*j-Lt*fe,mt+Lt*j+bt*fe]};l.poly([Dt(3,-5),Dt(9,-5),Dt(9,5),Dt(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([Dt(3,-3.2),Dt(3.4,-3.2),Dt(3.4,3.2),Dt(3,3.2)],0,8.4,"#5a4336"),l.poly([Dt(.5,-5),Dt(9,-5),Dt(9,5),Dt(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var G=[i.put(o[a.pal].mesh(ie("#ffffff",{map:r[a.pal],side:be,roughness:.85}))),i.put(l.mesh())],w=d.map(function(tt){return tt[0]}),k=d.map(function(tt){return tt[1]});i.cityB.push({m:G,o:1,min:[Math.min.apply(0,w)-6,0,Math.min.apply(0,k)-6],max:[Math.max.apply(0,w)+6,h+8,Math.max.apply(0,k)+6]})});var s=new ke;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function cu(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(T,Y){return(Y||document).querySelector(T)},e=function(T,Y){return Array.prototype.slice.call((Y||document).querySelectorAll(T))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),d=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),u={},p=null,S=null,f="all",g=function(){},b=function(){};c.forEach(function(T){u[T.getAttribute("data-gp-obj")]=T.getAttribute("data-status")||""});var M;try{M=new ac({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{M=null}if(!M||!M.getContext()){i.classList.add("is-nogl"),vu(null);return}var v=d.matches||(navigator.hardwareConcurrency||8)<=4;M.setPixelRatio(Math.min(window.devicePixelRatio||1,v?1.6:2)),M.outputColorSpace=Fn,M.toneMapping=za,M.toneMappingExposure=1,M.shadowMap.enabled=!0,M.shadowMap.type=Fr,M.shadowMap.autoUpdate=!1,M.setClearColor(0,0),M.domElement.className="gp__gl",M.domElement.setAttribute("aria-hidden","true"),r.insertBefore(M.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:M.info,corners:function(){return Zr()},get scene(){return y},get camera(){return x},get controls(){return N},view:function(T,Y,J,$,ht){var gt=new nt(T,0,Y);N.target.copy(gt),x.position.set(T+J*Math.sin(ht)*Math.sin($),J*Math.cos(ht),Y+J*Math.sin(ht)*Math.cos($)),N.update(),W=!0},tile:function(T,Y,J,$,ht,gt){M.setPixelRatio(1),M.setSize(ht,gt,!1),bn(),x.aspect=T/Y,x.setViewOffset(T,Y,J,$,ht,gt),x.updateProjectionMatrix(),M.render(y,x);var _t=M.domElement.toDataURL("image/png");return x.clearViewOffset(),x.updateProjectionMatrix(),_t},quality:function(){C.shadow.mapSize.set(8192,8192),C.shadow.map&&C.shadow.map.dispose(),C.shadow.map=null,M.shadowMap.needsUpdate=!0},project:function(T,Y){x.aspect=T/Y,x.clearViewOffset(),x.updateProjectionMatrix(),y.updateMatrixWorld(!0);var J={parts:{},pins:{},tags:{},dirs:{}},$=new nt;function ht(gt){return gt.project(x),[+((gt.x*.5+.5)*T).toFixed(1),+((-gt.y*.5+.5)*Y).toFixed(1)]}return Object.keys(rt).forEach(function(gt){rt[gt].forEach(function(_t){if(!(_t.isInstancedMesh||!_t.geometry||!_t.geometry.attributes.position))for(var Ut=gt+"|"+(_t.userData.part||gt),Et=_t.geometry.attributes.position,kt=J.parts[Ut]=J.parts[Ut]||[],Kt=Math.max(1,Math.floor(Et.count/400)),ae=0;ae<Et.count;ae+=Kt)$.fromBufferAttribute(Et,ae).applyMatrix4(_t.matrixWorld),kt.push(ht($))})}),Object.keys(lt).forEach(function(gt){J.pins[gt]=ht(lt[gt].clone())}),Object.keys(V).forEach(function(gt){J.tags[gt]=ht(V[gt].clone())}),Object.keys(z.extdir||{}).forEach(function(gt){var _t=z.extdir[gt],Ut=lt.b41.clone(),Et=lt.b41.clone();Et.x+=_t[0]*400,Et.z+=_t[1]*400;var kt=ht(Ut),Kt=ht(Et);J.dirs[gt]=+Math.atan2(Kt[1]-kt[1],Kt[0]-kt[0]).toFixed(3)}),J}});var E=new me("#e4ebef"),y=new Dr;y.fog=new pa(E,4200,10500);function _(){y.environment=new Us(M).fromScene(new dc,.04).texture}_(),y.environmentIntensity=.5;var x=new On(30,1,10,16e3);y.add(new Da(14543350,6251088,.75));var C=new As(16772300,2.9);C.position.set(-1250,1150,900),C.castShadow=!0,C.shadow.mapSize.set(v?2048:4096,v?2048:4096);var A=C.shadow.camera;A.left=-2700,A.right=2700,A.top=1500,A.bottom=-1500,A.near=100,A.far=5200,C.shadow.bias=-3e-4,C.shadow.normalBias=2.2,y.add(C),y.add(C.target);var R=new As(14279922,.95);R.position.set(620,330,-1300),y.add(R);var N=new fc(x,M.domElement);N.enableDamping=!0,N.dampingFactor=.09,N.minDistance=160,N.maxDistance=5200,N.minPolarAngle=.12,N.maxPolarAngle=1.25,N.zoomToCursor=!0,N.zoomSpeed=1.2;var q=N._updateZoomParameters;N._updateZoomParameters=function(T,Y){var J=this._pointers.length>1;q.call(this,T-(J?window.scrollX:0),Y-(J?window.scrollY:0))};var F=N._pan;N._pan=function(T,Y){F.call(this,T,Y/Math.max(.35,Math.cos(this.getPolarAngle())))},M.domElement.style.touchAction="pan-y",N.touches.TWO=2;var D=null;function H(T){return Math.atan2(T[1].clientY-T[0].clientY,T[1].clientX-T[0].clientX)}r.addEventListener("touchmove",function(T){if(T.touches.length===2){if(T.cancelable&&T.preventDefault(),!D){D={g:H(T.touches),sum:0,on:!1};return}var Y=H(T.touches),J=Math.atan2(Math.sin(Y-D.g),Math.cos(Y-D.g));D.g=Y,D.sum+=J,!D.on&&Math.abs(D.sum)>.12&&(D.on=!0),D.on&&N._rotateLeft(-J)}},{passive:!1}),["touchstart","touchend","touchcancel"].forEach(function(T){r.addEventListener(T,function(Y){D=Y.touches.length===2?{g:H(Y.touches),sum:0,on:!1}:null},{passive:!0})});var z,L,B,et=1600,X=[],rt={},lt={},V={},P=e(".gp-tag--street",i).concat(e(".gp-tag--area",i)),W=!0;function Q(T,Y,J,$,ht,gt){return function(_t,Ut,Et){var kt=jn(ht||3);_t.fillStyle=T,_t.fillRect(0,0,Ut,Et);for(var Kt=0;Kt<J;Kt++){var ae=(kt()-.5)*Y;_t.fillStyle="rgba("+(ae>0?"255,255,255,":"0,0,0,")+Math.abs(ae).toFixed(3)+")",_t.fillRect(kt()*Ut,kt()*Et,$*(.5+kt()),$*(.5+kt()))}gt&&gt(_t,Ut,Et,kt)}}function st(T,Y,J,$){return Q(T,.12,900,2,9,function(ht,gt,_t){ht.strokeStyle=Y,ht.lineWidth=1.5;for(var Ut=0;Ut<=_t;Ut+=$)ht.beginPath(),ht.moveTo(0,Ut),ht.lineTo(gt,Ut),ht.stroke();for(var Et=0;Et*$<_t;Et++)for(var kt=Et%2*J/2;kt<=gt;kt+=J)ht.beginPath(),ht.moveTo(kt,Et*$),ht.lineTo(kt,Et*$+$),ht.stroke()})}var ot={};function Mt(){ot.grass=_e(256,256,Q("#80a458",.2,5e3,2.2,5),1/70,1/70),ot.meadow=_e(1024,1024,Q("#84a259",.15,26e3,2.4,6,function(T,Y,J,$){for(var ht=0;ht<46;ht++){var gt=$()*Y,_t=$()*J,Ut=60+$()*190,Et=$(),kt=T.createRadialGradient(gt,_t,0,gt,_t,Ut),Kt=Et<.35?"166,170,98":Et<.7?"110,146,72":"132,160,84";kt.addColorStop(0,"rgba("+Kt+",.5)"),kt.addColorStop(1,"rgba("+Kt+",0)");for(var ae=-Y;ae<=Y;ae+=Y)for(var Rt=-J;Rt<=J;Rt+=J)T.save(),T.translate(ae,Rt),T.fillStyle=kt,T.fillRect(gt-Ut,_t-Ut,Ut*2,Ut*2),T.restore()}}),1,1),ot.asphalt=_e(256,256,Q("#5f6368",.14,6e3,1.6,8),1/60,1/60),ot.road=_e(256,256,Q("#5f6368",.14,6e3,1.6,8),1/60,1/60),ot.paving=_e(256,256,st("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),ot.deck=_e(256,256,st("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),ot.sand=_e(256,256,Q("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),ot.court=_e(256,256,Q("#79b356",.07,1500,2,11,function(T,Y,J){T.fillStyle="rgba(255,255,255,.09)";for(var $=0;$<Y;$+=64)T.fillRect($,0,32,J)}),1/36,1/36),ot.lawn=_e(256,256,Q("#7ba453",.2,5e3,2,15),1,1),ot.pavers=_e(256,256,st("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),ot.wood=_e(256,256,Q("#b08a62",.12,2500,2,16,function(T,Y,J){T.fillStyle="rgba(70,45,25,.35)";for(var $=0;$<J;$+=21)T.fillRect(0,$,Y,2)}),1,1),ot.stone=_e(256,256,st("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),ot.curb=_e(32,32,Q("#d3cfc6",.06,60,2,21),1,1),ot.dirt=_e(256,256,Q("#bfa980",.18,6e3,2.4,17),1,1),ot.dogs=_e(256,256,Q("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(T){ot[T].repeat.set(1,1)}),ot.gravel=_e(256,256,Q("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function ct(T){return T-L}function It(T){return-(T-B)}function K(T){return T-B}function I(T){var Y=new li;return T.forEach(function(J,$){$?Y.lineTo(ct(J[0]),It(J[1])):Y.moveTo(ct(J[0]),It(J[1]))}),Y}function G(T,Y){var J=I(T);return(Y||[]).forEach(function($){var ht=new ji;$.forEach(function(gt,_t){_t?ht.lineTo(ct(gt[0]),It(gt[1])):ht.moveTo(ct(gt[0]),It(gt[1]))}),J.holes.push(ht)}),J}function w(T,Y,J){if(!T.length)return null;var $=new dr(T);$.rotateX(-Math.PI/2);var ht=new Re($,Y);return ht.position.y=J,ht.receiveShadow=!0,y.add(ht),ht}function k(T,Y,J,$){var ht=[];T.forEach(function(Ut){var Et=ct(Ut[0]),kt=K(Ut[1]),Kt=ct(Ut[2]),ae=K(Ut[3]),Rt=Kt-Et,he=ae-kt,xt=Math.hypot(Rt,he)||1,le=-he/xt*Y/2,Me=Rt/xt*Y/2;ht.push(Et+le,J,kt+Me,Kt+le,J,ae+Me,Kt-le,J,ae-Me,Et+le,J,kt+Me,Kt-le,J,ae-Me,Et-le,J,kt-Me)});var gt=new $e;gt.setAttribute("position",new ue(ht,3)),gt.computeVertexNormals();var _t=new Re(gt,$);return _t.receiveShadow=!0,y.add(_t),_t}var tt={},ut={},mt=null,bt=function(){return 0},Lt={TX:ot,vx:ct,vz:K,lite:v,brick:!v,get scene(){return y},get cx(){return L},get cy(){return B},gy:function(T,Y){return bt(T,Y)},put:function(T){return T&&y.add(T),T},register:function(T,Y){wt(T,Y)},anchor:function(T,Y,J,$){lt[T]=new nt(Y,J,$)},net:function(T,Y){return mt=mt||_e(64,64,function(J){J.clearRect(0,0,64,64),J.strokeStyle="#fff",J.lineWidth=5;for(var $=0;$<=64;$+=32)J.beginPath(),J.moveTo($,0),J.lineTo($,64),J.stroke(),J.beginPath(),J.moveTo(0,$),J.lineTo(64,$),J.stroke()},1,1),ie(T,{map:mt,transparent:!0,opacity:Y,depthWrite:!1,side:be})},roofTex:function(T){return tt[T]=tt[T]||(T==="seam"?_e(128,128,function(Y,J,$){Y.fillStyle="#ffffff",Y.fillRect(0,0,J,$);for(var ht=0;ht<J;ht+=32)Y.fillStyle="rgba(0,0,0,.35)",Y.fillRect(ht,0,3,$),Y.fillStyle="rgba(255,255,255,.6)",Y.fillRect(ht+3,0,2,$)},1,1):_e(256,256,function(Y,J,$){var ht=jn(4);Y.fillStyle="#f4f2ee",Y.fillRect(0,0,J,$);for(var gt=0;gt<16;gt++)for(var _t=0;_t<12;_t++)Y.fillStyle="rgba(0,0,0,"+(ht()*.13).toFixed(3)+")",Y.fillRect(_t*21.3+gt%2*10,gt*16,20,15);Y.fillStyle="rgba(0,0,0,.16)";for(var Ut=0;Ut<$;Ut+=16)Y.fillRect(0,Ut,J,2)},1,1))},numTex:function(T){return ut[T]=ut[T]||_e(256,192,function(Y,J,$){Y.clearRect(0,0,J,$),Y.font="900 166px Arial, sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.fillStyle="#7f1226";for(var ht=11;ht>0;ht--)Y.fillText(T,J/2-ht,$*.53+ht);Y.fillStyle="#cf2340",Y.fillText(T,J/2,$*.53)},1,1,!0)}};function Dt(T){z=T,L=T.center[0],B=T.center[1],au.aniso=Math.min(8,M.capabilities.getMaxAnisotropy()),bt=hu(T.tin),C.target.position.set(ct(1e3),0,150),C.position.copy(C.target.position).add(new nt(-1050,1450,1e3));var Y=[Mt,function(){Z(T)},function(){dt(T)},function(){Ft(T)}],J=function($){Y.push($)};return["layers","fades","marks"].forEach(function($){J(function(){_c[$](Lt,T)})}),J(function(){T.water.forEach(function(gt){var _t=w([I(gt.q)],ie("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),gt.z+1.15);_t.userData={id:gt.id,flat:!0,base:new me("#2fa6cc")},wt(gt.id,_t)});var $=T.water[0],ht=new ke;$.q.forEach(function(gt,_t){var Ut=$.q[(_t+1)%4];ht.bar([ct(gt[0]),$.z+1.1,K(gt[1])],[ct(Ut[0]),$.z+1.1,K(Ut[1])],1.6,"#f4f1ea")}),y.add(ht.mesh())}),["b31","b33","b35","b37","b21","b41","b43","b45"].forEach(function($){J(function(){Kd(Lt,T.houses,$)})}),["yard","site43","mall","port","city","stairs","fences","hedges","thujas","passages","furniture","stops","buses"].forEach(function($){J(function(){_c[$](Lt,T)})}),J(function(){Ct(T)}),J(function(){Wt(T)}),J(function(){Object.keys(T.anchors).forEach(function($){var ht=T.anchors[$];lt[$]=new nt(ct(ht[0]),ht[2],K(ht[1]))}),Object.keys(T.tags).forEach(function($){var ht=T.tags[$];V[$]=new nt(ct(ht[0]),ht[2],K(ht[1]))})}),Y.reduce(function($,ht){return $.then(function(){return ht(),j()})},Promise.resolve())}function j(){return new Promise(function(T){var Y=new MessageChannel;Y.port1.onmessage=function(){Y.port1.close(),T()},Y.port2.postMessage(0)})}var fe=null;function Nt(T){var Y=fe.wl;if(T<=Y[0][1])return Y[0][0];for(var J=1;J<Y.length;J++)if(T<=Y[J][1]){var $=(T-Y[J-1][1])/(Y[J][1]-Y[J-1][1]);return Y[J-1][0]+$*(Y[J][0]-Y[J-1][0])}return Y[Y.length-1][0]}function de(T){var Y=fe.H,J=fe.B,$=fe.C;if(T<=0)return-Y-4-Math.min(-T,300)*.06;if(T<=J)return-Y-4+6*T/J;if(T<=J+$){var ht=(T-J)/$;return ht=ht*ht*(3-2*ht),-Y+2+(Y-2)*ht}return 0}var Vt=-7e3,Ye=8200,ne=-4600,ve=5600;function Z(T){fe=T.coast;for(var Y=fe.B+fe.C,J=[],$=ne;$<=ve;$+=30)J.push($);var ht=new li;J.forEach(function(kn,Tr){var Ar=ct(Nt(kn)+Y),cn=-K(kn);Tr?ht.lineTo(Ar,cn):ht.moveTo(Ar,cn)}),ht.lineTo(ct(Ye),-K(ve)),ht.lineTo(ct(Ye),-K(ne));var gt=ot.meadow.clone();gt.repeat.set(1/900,1/900),gt.needsUpdate=!0,w([ht],ie("#ffffff",{map:gt}),-.6);var _t=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],Ut=[],Et=[],kt=[],Kt=[],ae=new me,Rt=jn(77),he=new me("#e8d6a6"),xt=new me("#c9b78c"),le=new me("#5f8c8a"),Me=new me("#c4a273"),ze=new me("#7f8d52"),tn=new me("#8aa35b");J.forEach(function(kn){var Tr=Nt(kn),Ar=Math.sin(kn/37)*.5+Math.sin(kn/13.7+1.3)*.5;_t.forEach(function(cn){var $s=de(cn);if(cn>fe.B&&cn<Y&&($s+=Ar*2.2*Math.sin(Math.PI*(cn-fe.B)/fe.C)),Ut.push(ct(Tr+cn),$s,K(kn)),kt.push((Tr+cn)/60,kn/60),cn<-60)ae.copy(le).lerp(xt,Math.max(0,(cn+900)/840)*.6);else if(cn<fe.B*.62)ae.copy(xt).lerp(he,Math.max(0,(cn+60)/(60+fe.B*.62)));else if(cn<fe.B+4)ae.copy(he);else if(cn<Y-4){var np=(cn-fe.B)/fe.C,ip=Math.sin(cn*.9+kn*.004)*.5+.5;ae.copy(Me).lerp(ze,np>.78?.75:.12+.2*ip+(Rt()-.5)*.15)}else ae.copy(tn);Et.push(ae.r,ae.g,ae.b)})});for(var Qt=_t.length,Se=0;Se<J.length-1;Se++)for(var Ae=0;Ae<Qt-1;Ae++){var ye=Se*Qt+Ae,Ie=ye+1,Gt=ye+Qt,pe=Gt+1;Kt.push(ye,Gt,Ie,Ie,Gt,pe)}var $t=new $e;if($t.setAttribute("position",new ue(Ut,3)),$t.setAttribute("color",new ue(Et,3)),$t.setAttribute("uv",new ue(kt,2)),$t.setIndex(Kt),$t.computeVertexNormals(),$t.attributes.normal.getY(0)<0){for(var Le=0;Le<Kt.length;Le+=3){var mn=Kt[Le+1];Kt[Le+1]=Kt[Le+2],Kt[Le+2]=mn}$t.setIndex(Kt),$t.computeVertexNormals()}ot.terr=ot.terr||_e(256,256,Q("#ffffff",.12,6e3,1.8,41),1,1);var Sn=new Re($t,ie("#ffffff",{vertexColors:!0,map:ot.terr}));Sn.receiveShadow=!0,y.add(Sn);var Dn=_e(256,256,function(kn,Tr,Ar){kn.fillStyle="#ffffff",kn.fillRect(0,0,Tr,Ar);for(var cn=jn(5),$s=0;$s<140;$s++)kn.fillStyle="rgba(255,255,255,"+(.25+cn()*.3)+")",kn.globalAlpha=1,kn.fillStyle=cn()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",kn.fillRect(cn()*Tr,cn()*Ar,10+cn()*40,1.5+cn()*2)},1/140,1/140),on=new In(14e3,ve-ne);on.rotateX(-Math.PI/2);for(var Kn=on.attributes.uv,Nn=0;Nn<Kn.count;Nn++)Kn.setXY(Nn,Kn.getX(Nn)*14e3,Kn.getY(Nn)*(ve-ne));var ti=new Re(on,ie("#2a7fb0",{map:Dn,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));ti.position.set(ct(Nt(400)-7e3+20),-fe.H-.5,K((ne+ve)/2)),ti.renderOrder=2,y.add(ti);for(var ki=[],De=fe.B*.58,gn=ne;gn<ve;gn+=30){var Ii=Nt(gn)+De,Un=Nt(gn+30)+De,ir=2.2+Math.sin(gn/50)*1.2,jr=-fe.H-.25;ki.push(ct(Ii-ir),jr,K(gn),ct(Un-ir),jr,K(gn+30),ct(Un+1),jr,K(gn+30),ct(Ii-ir),jr,K(gn),ct(Un+1),jr,K(gn+30),ct(Ii+1),jr,K(gn))}var Rc=new $e;Rc.setAttribute("position",new ue(ki,3)),Rc.computeVertexNormals();var Cu=new Re(Rc,ie("#ffffff",{transparent:!0,opacity:.7,side:be,depthWrite:!1}));Cu.renderOrder=3,y.add(Cu)}function U(T){var Y={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[T],J=Y.length<2;return _e(256,256,Q(Y[0],.12,4e3,1.6,T.length*7,function($,ht,gt,_t){if(J)for(var Ut=0;Ut<(T==="dry"?900:1500);Ut++){$.fillStyle=T==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][Ut%2]:T==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][Ut%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][Ut%3];var Et=1.5+_t()*2.5;$.fillRect(_t()*ht,_t()*gt,Et,Et)}else for(var kt=0;kt<gt;kt+=8)$.fillStyle=Y[1],$.fillRect(0,kt,ht,3),$.fillStyle=Y[2],$.fillRect(0,kt+4,ht,2);if(T==="yellow"||T==="flower")for(var Kt=0;Kt<900;Kt++)$.fillStyle=T==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",$.fillRect(_t()*ht,Math.floor(_t()*gt/8)*8+1,2,2);if(T==="steppe")for(var ae=0;ae<400;ae++)$.fillStyle=_t()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",$.fillRect(_t()*ht,_t()*gt,3,3)}),1/150,1/150)}function dt(T){var Y={};T.fields.forEach(function($){$.c||(Y[$.k]=Y[$.k]||[]).push(I($.o))});var J={};T.fields.forEach(function($){if(!$.c)return;var ht=J[$.k]=J[$.k]||{p:[],c:[],u:[]},gt=[[0,.9],[.5,.8],[.8,.35],[1,0]],_t=$.o.length;function Ut(Kt,ae){var Rt=$.o[Kt%_t],he=$.c[0]+(Rt[0]-$.c[0])*ae[0],xt=$.c[1]+(Rt[1]-$.c[1])*ae[0];ht.p.push(ct(he),-.4,K(xt)),ht.c.push(1,1,1,ae[1]),ht.u.push(he,xt)}for(var Et=0;Et<_t;Et++)for(var kt=0;kt<3;kt++)Ut(Et+1,gt[kt+1]),Ut(Et,gt[kt+1]),Ut(Et,gt[kt]),kt&&(Ut(Et+1,gt[kt]),Ut(Et+1,gt[kt+1]),Ut(Et,gt[kt]))}),Object.keys(J).forEach(function($){for(var ht=J[$],gt=new $e,_t=[],Ut=0;Ut<ht.p.length/3;Ut++)_t.push(0,1,0);gt.setAttribute("position",new ue(ht.p,3)),gt.setAttribute("normal",new ue(_t,3)),gt.setAttribute("color",new ue(ht.c,4)),gt.setAttribute("uv",new ue(ht.u,2));var Et=new Re(gt,ie("#ffffff",{map:U($),vertexColors:!0,transparent:!0,depthWrite:!1,side:be}));Et.receiveShadow=!0,y.add(Et)}),Object.keys(Y).forEach(function($){w(Y[$],ie("#ffffff",{map:U($)}),-.25)})}function Ft(T){var Y=T.descent;if(Y){var J=Nt(Y.y),$=Y.x0-J,ht=Y.x1-J,gt=30,_t=($-ht)/gt,Ut=new Cn(_t+.6,2.2,Y.w);Ut.translate(0,-1.1,0);var Et=new _n(Ut,ie("#e9e5dc",{roughness:.8}),gt),kt=new Cn(_t+.6,4.5,1.4);kt.translate(0,.6,0);for(var Kt=new _n(kt,ie("#cfcac0"),gt*2),ae=new en,Rt=0;Rt<gt;Rt++){var he=$-(Rt+.5)*_t,xt=de(he)+.9;ae.position.set(ct(J+he),xt,K(Y.y)),ae.rotation.set(0,0,0),ae.updateMatrix(),Et.setMatrixAt(Rt,ae.matrix),[-1,1].forEach(function(le,Me){ae.position.set(ct(J+he),xt,K(Y.y+le*(Y.w/2+.7))),ae.updateMatrix(),Kt.setMatrixAt(Rt*2+Me,ae.matrix)})}Et.castShadow=Et.receiveShadow=Kt.castShadow=!0,y.add(Et),y.add(Kt),wt("sea-descent",Et),Et.userData={id:"sea-descent"}}}function Ct(T){var Y=jn(21);function J(Gt){for(var pe=[],$t=0;$t<Gt;$t++){var Le=.5+Y()*.32,mn=new Ca(Le,1);mn.deleteAttribute("normal"),mn.deleteAttribute("uv"),mn=Gd(mn),mn.translate((Y()-.5)*.75,(Y()-.35)*.6,(Y()-.5)*.75),pe.push(mn)}for(var Sn=yr(pe),Dn=Sn.attributes.position,on=0;on<Dn.count;on++){var Kn=Dn.getX(on),Nn=Dn.getY(on),ti=Dn.getZ(on),ki=1+.09*Math.sin(Kn*9.1+Nn*4.3)*Math.cos(ti*7.7-Nn*3.1);Dn.setXYZ(on,Kn*ki,Nn*ki,ti*ki)}return Sn.computeVertexNormals(),Sn}function $(){return yr([new fr(.45,.42,8).translate(0,.5,0),new fr(.38,.36,8).translate(0,.68,0),new fr(.28,.3,8).translate(0,.84,0),new fr(.15,.22,7).translate(0,.98,0)])}var ht=T.trees,gt=ht.filter(function(Gt){return!Gt[3]}),_t=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],Ut=ht.filter(function(Gt){return Gt[3]===1}),Et=ht.filter(function(Gt){return Gt[3]===2||Gt[3]===4}),kt=ht.filter(function(Gt){return Gt[3]===3}),Kt=Ut.filter(function(Gt,pe){return pe%10>-1}),ae=Ut.filter(function(Gt,pe){return pe%10<0}),Rt=new en,he=new me,xt=new qi(.5,.75,1,6);xt.translate(0,.5,0);var le=new _n(xt,ie("#5a4431"),ht.length-Et.length),Me=new _n(J(5),ie("#ffffff",{roughness:.95}),gt.length),ze=new _n(J(2),ie("#ffffff",{roughness:.95}),ae.length),tn=new _n($(),ie("#ffffff",{roughness:.95,flatShading:!0}),Kt.length),Qt=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],Se=0;gt.forEach(function(Gt,pe){var $t=Gt[2]*1.25,Le=6+$t*.7;Rt.position.set(ct(Gt[0]),bt(Gt[0],Gt[1]),K(Gt[1])),Rt.rotation.set(0,pe*1.7,0),Rt.scale.set($t*.12,Le,$t*.12),Rt.updateMatrix(),le.setMatrixAt(Se++,Rt.matrix),Rt.position.y+=Le+$t*.7,Rt.scale.set($t,$t*1.05,$t),Rt.updateMatrix(),Me.setMatrixAt(pe,Rt.matrix),Me.setColorAt(pe,he.set(_t[pe*7%_t.length]))}),ae.forEach(function(Gt,pe){var $t=19+Gt[2]*2.3,Le=6.4+Gt[2]*.6;Rt.position.set(ct(Gt[0]),bt(Gt[0],Gt[1]),K(Gt[1])),Rt.rotation.set(0,pe*2.3,0),Rt.scale.set(Le*.09,$t*.86,Le*.09),Rt.updateMatrix(),le.setMatrixAt(Se++,Rt.matrix),Rt.position.y+=$t-Le*.5,Rt.scale.set(Le,Le*.8,Le),Rt.updateMatrix(),ze.setMatrixAt(pe,Rt.matrix),ze.setColorAt(pe,he.set(Qt[pe*3%Qt.length]))}),Kt.forEach(function(Gt,pe){var $t=22+Gt[2]*3,Le=Gt[2]*1.6;Rt.position.set(ct(Gt[0]),bt(Gt[0],Gt[1]),K(Gt[1])),Rt.rotation.set(0,pe*2.1,0),Rt.scale.set(Le*.07,$t*.5,Le*.07),Rt.updateMatrix(),le.setMatrixAt(Se++,Rt.matrix),Rt.position.y+=-$t*.12,Rt.scale.set(Le,$t,Le),Rt.updateMatrix(),tn.setMatrixAt(pe,Rt.matrix),tn.setColorAt(pe,he.set(Qt[pe*5%Qt.length]))});var Ae=new _n(J(3),ie("#ffffff",{roughness:1}),Et.length),ye=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Et.forEach(function(Gt,pe){var $t=Gt[2]*1.25;Rt.position.set(ct(Gt[0]),(Gt[4]===void 0?bt(Gt[0],Gt[1]):Gt[4])+$t*.42,K(Gt[1])),Rt.rotation.set(0,pe*1.3,0),Rt.scale.set($t,$t*.72,$t),Rt.updateMatrix(),Ae.setMatrixAt(pe,Rt.matrix),Ae.setColorAt(pe,he.set(Gt[3]===4?_t[pe%_t.length]:ye[pe*3%ye.length]))});var Ie=new _n(J(4),ie("#ffffff",{roughness:.95}),kt.length);kt.forEach(function(Gt,pe){var $t=Gt[2]*1.1,Le=8;Rt.position.set(ct(Gt[0]),bt(Gt[0],Gt[1]),K(Gt[1])),Rt.rotation.set(0,pe*2.7,0),Rt.scale.set($t*.1,Le,$t*.1),Rt.updateMatrix(),le.setMatrixAt(Se++,Rt.matrix),Rt.position.y+=Le+$t*1.9,Rt.scale.set($t*.62,$t*2.5,$t*.62),Rt.updateMatrix(),Ie.setMatrixAt(pe,Rt.matrix),Ie.setColorAt(pe,he.set(_t[pe*5%_t.length]))}),[le,Me,ze,tn,Ae,Ie].forEach(function(Gt){Gt.castShadow=!0,Gt.receiveShadow=!0,y.add(Gt)})}function Wt(T){if(!T.cars.length)return;function Y(Qt,Se,Ae){var ye=new li;Qt.forEach(function(Gt,pe){pe?ye.lineTo(Gt[0],Gt[1]):ye.moveTo(Gt[0],Gt[1])});var Ie=new ws(ye,{depth:Se,bevelEnabled:!!Ae,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Ie.translate(0,0,-Se/2),Ie}function J(){var Qt=new li;Qt.moveTo(-13.2,1.5),[-8.4,8.4].forEach(function(Ae){for(var ye=0;ye<=6;ye++){var Ie=Math.PI-ye*Math.PI/6;Qt.lineTo(Ae+3*Math.cos(Ie),1.5+3*Math.sin(Ie))}}),[[13.2,1.5],[13.7,2.8],[13.5,4.5],[12.3,5.5],[6.6,6.3],[-8,6.6],[-12.7,6.4],[-13.6,5.2],[-13.7,2.6]].forEach(function(Ae){Qt.lineTo(Ae[0],Ae[1])});var Se=new ws(Qt,{depth:9.6,bevelEnabled:!0,bevelThickness:.7,bevelSize:.5,bevelSegments:1});return Se.translate(0,0,-4.8),Se}function $(Qt){var Se=[],Ae=[],ye=[],Ie=[],Gt=new me;Qt.forEach(function($t){var Le=[$t[1][0]-$t[0][0],$t[1][1]-$t[0][1],$t[1][2]-$t[0][2]],mn=[$t[2][0]-$t[0][0],$t[2][1]-$t[0][1],$t[2][2]-$t[0][2]],Sn=[Le[1]*mn[2]-Le[2]*mn[1],Le[2]*mn[0]-Le[0]*mn[2],Le[0]*mn[1]-Le[1]*mn[0]],Dn=Math.hypot(Sn[0],Sn[1],Sn[2])||1;Gt.set($t[4]||"#ffffff"),[0,1,2,0,2,3].forEach(function(on){Se.push($t[on][0],$t[on][1],$t[on][2]),Ae.push(Sn[0]/Dn,Sn[1]/Dn,Sn[2]/Dn),ye.push(0,0),Ie.push(Gt.r,Gt.g,Gt.b)})});var pe=new $e;return pe.setAttribute("position",new ue(Se,3)),pe.setAttribute("normal",new ue(Ae,3)),pe.setAttribute("uv",new ue(ye,2)),Qt[0][4]&&pe.setAttribute("color",new ue(Ie,3)),pe}function ht(Qt,Se,Ae,ye,Ie,Gt,pe,$t){var Le=[Se,Ae,ye],mn=[Se,Ae,-ye],Sn=[Qt,Ae,-ye],Dn=[Qt,Ae,ye],on=[Gt,pe,$t],Kn=[Gt,pe,-$t],Nn=[Ie,pe,-$t],ti=[Ie,pe,$t];return[[Le,mn,Kn,on],[mn,Sn,Nn,Kn],[Sn,Dn,ti,Nn],[Dn,Le,on,ti],[on,Kn,Nn,ti]]}function gt(Qt,Se,Ae,ye,Ie){var Gt=[[Qt,6.3,Ie*5.03],[Se,6.3,Ie*5.03],[ye,9.6,Ie*4.13],[Ae,9.6,Ie*4.13]];return Ie>0?Gt:[Gt[1],Gt[0],Gt[3],Gt[2]]}var _t=[];[1,-1].forEach(function(Qt){_t.push(gt(-9.7,-7.6,-6.2,-5.3,Qt),gt(-2.3,-1.6,-2.1,-1.5,Qt),gt(6.6,7.2,1.3,1.9,Qt))});var Ut=yr([J(),$(ht(-6.3,2,9.5,4.2,-5.9,1.6,9.95,3.9).concat(_t))]),Et=$(ht(-9.6,7.1,6.3,4.95,-6.1,1.8,9.6,4.05)),kt=yr([[-8.4,-4.7],[8.4,-4.7],[-8.4,4.7],[8.4,4.7]].map(function(Qt){return new qi(2.3,2.3,1.7,10).rotateX(Math.PI/2).translate(Qt[0],2.3,Qt[1]).toNonIndexed()}));function Kt(Qt,Se,Ae,ye,Ie,Gt,pe){var $t=[[Qt,Se,Ie],[Qt,Se,ye],[Qt,Ae,ye],[Qt,Ae,Ie],Gt];return pe>0?$t:[$t[1],$t[0],$t[3],$t[2],Gt]}var ae=[Kt(14.28,3.7,4.7,2.5,4.9,"#fbfbf3",1),Kt(14.28,3.7,4.7,-4.9,-2.5,"#fbfbf3",1),Kt(14.28,2.3,3.4,-2.6,2.6,"#23272b",1),Kt(-14.28,4.4,5.5,2.7,4.9,"#b3211b",-1),Kt(-14.28,4.4,5.5,-4.9,-2.7,"#b3211b",-1),Kt(-14.28,3,4,-1.7,1.7,"#eef0f0",-1)];[[-8.4,1],[8.4,1],[-8.4,-1],[8.4,-1]].forEach(function(Qt){for(var Se=0;Se<3;Se++){var Ae=Se*Math.PI/3,ye=1.35,Ie=Qt[1]*5.6,Gt=function($t){return[Qt[0]+ye*Math.cos($t),2.3+ye*Math.sin($t),Ie]},pe=[[Qt[0],2.3,Ie],Gt(Ae*2),Gt(Ae*2+Math.PI/3),Gt(Ae*2+2*Math.PI/3),"#aab0b5"];ae.push(Qt[1]>0?pe:[pe[0],pe[3],pe[2],pe[1],pe[4]])}});var Rt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],he=new _n(Ut,ie("#ffffff",{roughness:.36,metalness:.22}),T.cars.length),xt=new _n(Et,ie("#232d35",{roughness:.12,metalness:.45,envMapIntensity:1.2}),T.cars.length),le=new _n(kt,ie("#1b1d20"),T.cars.length),Me=new _n($(ae),ie("#ffffff",{vertexColors:!0,roughness:.4}),T.cars.length),ze=new en,tn=new me;T.cars.forEach(function(Qt,Se){ze.position.set(ct(Qt[0]),bt(Qt[0],Qt[1])+.4,K(Qt[1])),ze.rotation.set(0,-Qt[2],0),ze.scale.set(.74,.8,.76);var Ae=Math.cos(Qt[2]),ye=Math.sin(Qt[2]);ze.rotation.z=Math.atan2(bt(Qt[0]+Ae*8,Qt[1]+ye*8)-bt(Qt[0]-Ae*8,Qt[1]-ye*8),16),ze.rotation.order="YXZ",ze.updateMatrix(),he.setMatrixAt(Se,ze.matrix),xt.setMatrixAt(Se,ze.matrix),le.setMatrixAt(Se,ze.matrix),Me.setMatrixAt(Se,ze.matrix),he.setColorAt(Se,tn.set(Rt[Qt[3]]))}),[he,xt,le].forEach(function(Qt){Qt.castShadow=!0,y.add(Qt)}),y.add(Me)}function Jt(T,Y){for(var J=0,$=0,ht=0,gt=0,_t=T.length;gt<_t;gt++){var Ut=T[gt],Et=T[(gt+1)%_t],kt=Ut[0]*Et[1]-Et[0]*Ut[1];J+=kt,$+=(Ut[0]+Et[0])*kt,ht+=(Ut[1]+Et[1])*kt}return Math.abs(J)<1e-6?($=T[0][0],ht=T[0][1]):($/=3*J,ht/=3*J),new nt(ct($),Y,K(ht))}function wt(T,Y){(rt[T]=rt[T]||[]).push(Y),X.push(Y)}var Tt=0,Ot=0,it=0,St=0;function yt(){return{w:r.clientWidth,h:r.clientHeight}}var Xt=new nt(1e9,0,0),zt=new nt(1e9,0,0),Ht=0,ge=0,Pe;function Bt(){var T=yt(),Y=qe?qe.to.p:x.position,J=Y.distanceTo(Xt)<2,$=Y.distanceTo(zt)<2;M.setSize(T.w,T.h,!1),x.aspect=T.w/T.h,Te(),W=!0,Ht&&(Ht!==T.w||Math.abs(ge-T.h)>40)&&(J&&!S&&(qe=null,Xs(Jr(Er()))),!S&&($||Zt())&&(qe&&(N.target.copy(qe.to.t),x.position.copy(qe.to.p),qe=null,N.update()),x.updateMatrixWorld(),re()),clearTimeout(Pe),Pe=setTimeout(function(){S&&(St=Math.max(0,pt()-56),Ot=d.matches?0:s.offsetWidth+32,ft(S),W=!0)},250)),Ht=T.w,ge=T.h}function xe(T,Y){var J=yt();x.aspect=J.w/J.h,T>.5||Y>.5?x.setViewOffset(J.w+T,J.h+Y,T,Y,J.w,J.h):x.clearViewOffset(),x.zoom=J.h/(J.h+(Y>.5?Y:0)),x.updateProjectionMatrix()}function Te(){xe(Tt,it)}var qt=Pn.degToRad(15.5),We=.8,an=new nt(Math.sin(We)*Math.sin(qt),Math.cos(We),Math.sin(We)*Math.cos(qt)),vi=-1400,Gs=3560;function br(T,Y,J,$,ht){return{target:new nt(T,0,Y),dist:J,dir:new nt(Math.sin(ht)*Math.sin($),Math.cos(ht),Math.sin(ht)*Math.cos($))}}function vc(){var T=yt(),Y=T.w-Ot;if(d.matches&&T.w<T.h*1.3)return br(300,100,4400,1.42,1.02);if(m.matches&&T.w/T.h<1.9)return br(280,60,4100,1.08,1.03);var J=Y/T.h,$=Math.tan(Pn.degToRad(x.fov/2)),ht=(Gs-vi)/2,gt=(ht+40)/($*J),_t=620/$;return{target:new nt(ct((vi+Gs)/2),0,-40),dist:Math.min(N.maxDistance,Math.max(gt,_t))}}var ja=["b31","b33","b35","b37","b21","cottages","b41","b43","b45"],Vs=null,fi=null;function Zr(){return fi||(fi=[],["b31","b45"].forEach(function(T){(rt[T]||[]).forEach(function(Y){if(!(Y.isInstancedMesh||!Y.geometry||!Y.geometry.attributes.position)){Y.geometry.boundingBox||Y.geometry.computeBoundingBox(),Y.updateWorldMatrix(!0,!1);for(var J=Y.geometry.boundingBox,$=0;$<8;$++)fi.push(new nt($&1?J.max.x:J.min.x,$&2?J.max.y:J.min.y,$&4?J.max.z:J.min.z).applyMatrix4(Y.matrixWorld))}})})),fi}function Hs(T){var Y=yt(),J=[1e9,-1e9,1e9,-1e9],$=Vs||(Vs=new On(x.fov,1,10,16e3));$.aspect=Y.w/Y.h,$.updateProjectionMatrix(),$.position.copy(T.target).addScaledVector(T.dir||an,T.dist),$.lookAt(T.target),$.updateMatrixWorld();function ht(gt,_t){ee.copy(gt).project($);var Ut=(ee.x*.5+.5)*Y.w-Ot/2,Et=(.5-ee.y*.5)*Y.h;J=[Math.min(J[0],Ut-_t),Math.max(J[1],Ut+_t),Math.min(J[2],Et-_t),Math.max(J[3],Et+_t)]}return ja.forEach(function(gt){lt[gt]&&ht(lt[gt],14)}),Zr().forEach(function(gt){ht(gt,0)}),J}function Ws(T){var Y=yt(),J=Hs(T);return J[0]>0&&J[1]<Y.w-Ot&&J[2]>0&&J[3]<Y.h}function Sr(T,Y,J,$,ht){var gt=yt(),_t={target:new nt(-100,0,0),dist:4e3,dir:T},Ut=Math.hypot(T.x,T.z),Et,kt,Kt,ae;ht=Math.max(ht,$+60);for(var Rt=0;Rt<16;Rt++)Et=Hs(_t),_t.dist=Pn.clamp(_t.dist*(1+(Math.max((Et[1]-Et[0])/(J-Y),(Et[3]-Et[2])/(ht-$))-1)*.7),1500,N.maxDistance),kt=2*_t.dist*Math.tan(Pn.degToRad(x.fov/2))/gt.h,Kt=(Et[0]+Et[1]-Y-J)/2*kt*.8,ae=(Et[2]+Et[3]-$-ht)/2*kt/Math.max(.35,T.y)*.6,_t.target.x+=(T.z*Kt+T.x*ae)/Ut,_t.target.z+=(T.z*ae-T.x*Kt)/Ut;return _t}function Er(){for(var T=yt(),Y=T.w-Ot,J=d.matches,$=J?12:24,ht=vc(),gt=ht.dist,_t=1;_t<1.2;_t+=.03)if(ht.dist=Math.min(N.maxDistance,gt*_t),Ws(ht))return ht;return T.w>T.h&&(ht=Sr(an,$,Y-$,70,T.h-80),Ws(ht))?ht:Sr(br(0,0,1,J?1.45:1.42,J?1.05:1.08).dir,$,Y-$,J?192:212,T.h-72)}function Jr(T){return Xt.copy(T.target).addScaledVector(T.dir||an,T.dist),T}function nr(){var T=Jr(Er());xi(T.target,T.dist,T.dir||an)}function Qa(){b({fit:!0}),nr()}function Xs(T){N.target.copy(T.target),x.position.copy(T.target).addScaledVector(T.dir||an,T.dist),x.lookAt(T.target),N.update(),W=!0}var qe=null;function xi(T,Y,J){var $=J||x.position.clone().sub(N.target).normalize(),ht={t:N.target.clone(),p:x.position.clone()},gt={t:T.clone(),p:T.clone().addScaledVector($,Y)};if(n){N.target.copy(gt.t),x.position.copy(gt.p),N.update(),W=!0;return}qe={from:ht,to:gt,t0:performance.now(),dur:950}}function xc(T){return T<.5?4*T*T*T:1-Math.pow(-2*T+2,3)/2}function yc(){var T=N.target,Y=Pn.clamp(T.x,ct(-1900),ct(4300)),J=Pn.clamp(T.z,-1300,1500);if(Y!==T.x||J!==T.z||T.y!==0){var $=new nt(Y-T.x,-T.y,J-T.z);T.add($),x.position.add($)}}function to(T){var Y=new ai;return(rt[T]||[]).forEach(function(J){Y.expandByObject(J)}),Y}var O={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function at(T){var Y=to(T),J={"sea-descent":[1.35,1,800,-300],sea:[1.15,1.08,760,0]}[T];if(J&&lt[T]){xi(new nt(lt[T].x+J[3],0,lt[T].z),J[2],new nt(Math.sin(J[1])*Math.sin(J[0]),Math.cos(J[1]),Math.sin(J[1])*Math.cos(J[0])));return}if(Y.isEmpty()){if(lt[T])var $=O[T];xi(new nt(lt[T].x,0,lt[T].z),$?340:520,$&&new nt(Math.sin($[1])*Math.sin($[0]),Math.cos($[1]),Math.sin($[1])*Math.cos($[0])));return}var ht=Y.getCenter(new nt);ht.y=0;var gt=Y.getSize(new nt),_t=O[T],Ut=Pn.clamp(Math.max(gt.x,gt.z)*2.4+(_t?220:260),_t?300:380,1500);xi(ht,Ut,_t&&new nt(Math.sin(_t[1])*Math.sin(_t[0]),Math.cos(_t[1]),Math.sin(_t[1])*Math.cos(_t[0])))}function vt(T){var Y=l.filter(function($){return $.getAttribute("data-gp-open")===T})[0],J=Y&&Y.querySelector(".gp-pin__name");return Math.max(40,J?(44+J.scrollWidth)/2+8:0)}function ft(T){var Y=lt[T],J=yt(),$=Ot,ht=vt(T);if(Y){xe($,St),ee.copy(Y).project(x);var gt=(ee.x*.5+.5)*J.w,_t=(-ee.y*.5+.5)*J.h;Te(),(gt<ht||gt>J.w-$-Math.max(ht,$?90:40)||_t<40||_t>J.h-St-40)&&xi(new nt(Y.x,0,Y.z),x.position.distanceTo(N.target))}}function pt(){if(!d.matches||document.fullscreenElement)return 0;var T=document.querySelector(".header"),Y=(T?T.offsetHeight:60)+8,J=r.getBoundingClientRect(),$=window.innerHeight-10-s.offsetHeight,ht=J.top;return Math.min(J.bottom,$)-Math.max(ht,Y)<Math.min(J.height,$-Y)-4&&(window.scrollBy({top:ht-Y,behavior:n?"auto":"smooth"}),ht=Y),Math.max(0,Math.min(J.height-90,ht+J.height-$))}function Zt(){return f==="all"||f==="infra"?!1:(x.updateMatrixWorld(),!Object.keys(u).filter(nn).some(function(T){return lt[T]?(ee.copy(lt[T]).project(x),ee.z<1&&Math.abs(ee.x)<1&&Math.abs(ee.y)<1):!1}))}function re(){f!=="all"&&f!=="infra"&&Yt(Object.keys(u).filter(nn))}function Yt(T){var Y=yt(),J=T.map(function(Kt){return lt[Kt]}).filter(Boolean),$=new nt(1e9,0,1e9),ht=new nt(-1e9,0,-1e9),gt,_t,Ut,Et=Er().dir||an;if(!J.length)return;function kt(Kt,ae){return J.every(function(Rt){ee.copy(Rt).project(Kt);var he=(ee.x*.5+.5)*Y.w,xt=(-ee.y*.5+.5)*Y.h;return ee.z<1&&he>ae&&he<Y.w-ae&&xt>ae&&xt<Y.h-ae})}if(zt.copy(qe?qe.to.p:x.position),!kt(x,24)){for(J.forEach(function(Kt){$.x=Math.min($.x,Kt.x),$.z=Math.min($.z,Kt.z),ht.x=Math.max(ht.x,Kt.x),ht.z=Math.max(ht.z,Kt.z)}),gt=$.clone().add(ht).multiplyScalar(.5),_t=x.clone(),_t.clearViewOffset(),_t.zoom=1,_t.aspect=Y.w/Y.h,_t.updateProjectionMatrix(),Ut=520;Ut<N.maxDistance&&(_t.position.copy(gt).addScaledVector(Et,Ut),_t.lookAt(gt),_t.updateMatrixWorld(),!kt(_t,62));Ut*=1.06);Ut=Math.min(Ut,N.maxDistance),zt.copy(gt).addScaledVector(Et,Ut),xi(gt,Ut,Et)}}function jt(T){var Y=qe?qe.to.t:N.target,J=qe?qe.to.p:x.position,$=J.clone().sub(Y);xi(Y.clone(),Pn.clamp($.length()*T,N.minDistance,N.maxDistance),$.normalize())}var ce=1300,ee=new nt,Be=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],se=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],Fe=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var T=[],Y=-168;Y<=168;Y+=21)for(var J=-120;J<=120;J+=20)T.push([Y,J]);Fe=Fe.concat(T.sort(function($,ht){return Math.hypot($[0],$[1])-Math.hypot(ht[0],ht[1])}))})();function un(T){var Y=T.classList,J=i.classList;return!Y.contains("gp-pin--infra")||Y.contains("is-active")||J.contains("is-detail")||J.contains("is-infra")}function Xe(T){var Y=performance.now(),J=T.className;return(T._c!==J||!(Y-T._t<250))&&(T._bw=T.offsetWidth,T._bh=T.offsetHeight,T._c=J,T._t=Y),T}var Je=0,xn=[];function oe(T){return performance.now()-Je>250&&(xn=[],Je=performance.now(),e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(Y){var J=Y.getBoundingClientRect();J.width&&xn.push([J.left-T.left,J.top-T.top,J.right-T.left,J.bottom-T.top])})),xn}function Ln(T,Y){var J=Y.getBoundingClientRect(),$=oe(J).slice(),ht=[],gt=$.length,_t=T.filter(function(xt){return!xt.el.classList.contains("gp-pin--ext")&&!xt.el.classList.contains("is-active")&&un(xt.el)});_t.forEach(function(xt){Xe(xt.el),xt.h=xt.el._bh,xt.w=xt.el._bw,xt.x0=xt.x,xt.y0=xt.y});function Ut(xt,le){for(var Me=0,ze=!0;Me<gt;Me++){var tn=$[Me],Qt=xt.w/2+3,Se=xt.h/2+3;if(!(xt.x+Qt<=tn[0]||xt.x-Qt>=tn[2]||xt.y+Se<=tn[1]||xt.y-Se>=tn[3])){var Ae=[[tn[0]-Qt,xt.y],[tn[2]+Qt,xt.y],[xt.x,tn[1]-Se],[xt.x,tn[3]+Se]].filter(function(ye){return Math.hypot(ye[0]-xt.x0,ye[1]-xt.y0)<=le&&ye[0]>=Qt&&ye[0]<=J.width-Qt&&ye[1]>=Se&&ye[1]<=J.height-Se}).sort(function(ye,Ie){return Math.hypot(ye[0]-xt.x,ye[1]-xt.y)-Math.hypot(Ie[0]-xt.x,Ie[1]-xt.y)})[0];Ae?(xt.x=Ae[0],xt.y=Ae[1],xt.mv=1):ze=!1}}return ze}var Et=T.filter(function(xt){return xt.el.classList.contains("is-active")&&!xt.el.classList.contains("gp-pin--ext")})[0],kt=0,Kt=0;Et&&(Et.el.classList.remove("is-off"),Et.el._c=0,Xe(Et.el),kt=Et.el._bw/2,Kt=Et.el._bh/2,Et.w=kt*2,Et.h=Kt*2,Et.x0=Et.x,Et.y0=Et.y,Et.x>0&&Et.x<J.width&&(Et.x=Math.max(kt+4,Math.min(J.width-kt-4,Et.x)),Ut(Et,130),(Et.x!==Et.x0||Et.y!==Et.y0)&&(Et.el.style.transform="translate3d("+Et.x.toFixed(1)+"px,"+Et.y.toFixed(1)+"px,0) translate(-50%,-50%)")));for(var ae=0,Rt=!0;ae<40&&Rt;ae++)Rt=!1,_t.forEach(function(xt,le){for(var Me=le+1;Me<_t.length;Me++){var ze=_t[Me],tn=ze.x-xt.x,Qt=ze.y-xt.y,Se=Math.pow(Math.pow(Math.abs(tn)*2/(xt.w+ze.w),2.6)+Math.pow(Math.abs(Qt)*2/(xt.h+ze.h),2.6),1/2.6)||.1,Ae=1.03-Se;Ae<=.02||(tn*=Ae/Se/2,Qt*=Ae/Se/2,xt.x-=tn,xt.y-=Qt,ze.x+=tn,ze.y+=Qt,xt.mv=ze.mv=1,Rt=!0)}}),Et&&_t.forEach(function(xt){var le=xt.y-Et.y,Me=Kt+xt.h/2+2;Math.abs(xt.x-Et.x)<kt+xt.w/2-1&&Math.abs(le)<Me-1&&(xt.y=Et.y+(le<0?-1:1)*Me,xt.mv=1,Rt=!0)}),_t.forEach(function(xt){var le=xt.x,Me=xt.y;xt.gone=!Ut(xt,64),Math.abs(xt.x-le)+Math.abs(xt.y-Me)>.5&&(Rt=!0)});_t.forEach(function(xt){xt.el.classList.contains("is-off")!==xt.gone&&xt.el.classList.toggle("is-off",xt.gone)}),_t.forEach(function(xt){xt.mv&&(xt.el.style.transform="translate3d("+xt.x.toFixed(1)+"px,"+xt.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),T.forEach(function(xt){if(xt.el.classList.contains("gp-pin--ext")){ht.push(xt);return}if(!(!un(xt.el)||xt.gone)){Xe(xt.el);var le=xt.el._bw,Me=xt.el._bh;$.push([xt.x-le/2,xt.y-Me/2,xt.x+le/2,xt.y+Me/2])}});var he=function(xt){return xt.el.classList.contains("is-active")?0:1};return ht.sort(function(xt,le){return he(xt)-he(le)||Be.indexOf(xt.el.getAttribute("data-gp-open"))-Be.indexOf(le.el.getAttribute("data-gp-open"))}),ht.forEach(function(xt){var le=xt.el;if(!he(xt)){le.classList.remove("is-off","is-collapsed"),Xe(le);var Me=le._bw/2+6,ze=le._bh/2+6,tn=Math.max(Me,Math.min(J.width-Me,xt.x)),Qt=Math.max(ze,Math.min(J.height-ze,xt.y));$.slice(0,gt).forEach(function(De){tn-Me<De[2]&&tn+Me>De[0]&&Qt-ze<De[3]&&Qt+ze>De[1]&&(De[2]<J.width/2&&De[2]-De[0]<80?tn=De[2]+Me:Qt=De[1]<J.height/2?De[3]+ze:De[1]-ze)}),le.style.transform="translate3d("+tn.toFixed(1)+"px,"+Qt.toFixed(1)+"px,0) translate(-50%,-50%)",$.push([tn-Me,Qt-ze,tn+Me,Qt+ze]);return}le.classList.contains("is-collapsed")||(Xe(le),le._w=le._bw,le._h=le._bh);for(var Se=le._w||120,Ae=le._h||36,ye=0,Ie=0,Gt=!0,pe=0;pe<se.length&&Gt;pe++){ye=se[pe][0]*Se,Ie=se[pe][1];var $t=[xt.x+ye-Se/2-3,xt.y+Ie-Ae/2-3,xt.x+ye+Se/2+3,xt.y+Ie+Ae/2+3];Gt=$t[0]<0||$t[1]<0||$t[2]>J.width||$t[3]>J.height||$.some(function(De){return $t[0]<De[2]&&$t[2]>De[0]&&$t[1]<De[3]&&$t[3]>De[1]})}var Le=!1,mn=le.querySelector(".gp-pin__dir")?33:20;if(Gt&&xt.alts){var Sn=function(De,gn,Ii){return!(De[0]-gn<0||De[1]-Ii<0||De[0]+gn>J.width||De[1]+Ii>J.height||$.some(function(Un){return De[0]-gn<Un[2]&&De[0]+gn>Un[0]&&De[1]-Ii<Un[3]&&De[1]+Ii>Un[1]}))},Dn=xt.alts().sort(function(De,gn){return Math.hypot(De[0]-xt.x,De[1]-xt.y)-Math.hypot(gn[0]-xt.x,gn[1]-xt.y)}),on=Dn.filter(function(De){return Sn(De,Se/2+3,Ae/2+3)})[0];Gt=!on,on=on||Dn.filter(function(De){return Sn(De,22,20)})[0],on?(ye=on[0]-xt.x,Ie=on[1]-xt.y):Le=!0}else if(Gt){ye=Ie=0;var Kn=function(De,gn,Ii){var Un=[xt.x+De-mn,xt.y+gn-18,xt.x+De+mn,xt.y+gn+18];return Un[0]<0||Un[1]<0||Un[2]>J.width||Un[3]>J.height||$.slice(0,Ii).some(function(ir){return Un[0]<ir[2]&&Un[2]>ir[0]&&Un[1]<ir[3]&&Un[3]>ir[1]})},Nn=Fe.filter(function(De){return!Kn(De[0],De[1],$.length)})[0];Nn?(ye=Nn[0],Ie=Nn[1]):Le=Kn(0,0,gt)}if(le.classList.toggle("is-off",Le),!Le){le.classList.contains("is-collapsed")!==Gt&&le.classList.toggle("is-collapsed",Gt),(ye||Ie)&&(le.style.transform="translate3d("+(xt.x+ye).toFixed(1)+"px,"+(xt.y+Ie).toFixed(1)+"px,0) translate(-50%,-50%)");var ti=Gt?mn*2-2:Se,ki=Gt?34:Ae;$.push([xt.x+ye-ti/2,xt.y+Ie-ki/2,xt.x+ye+ti/2,xt.y+Ie+ki/2])}}),$}var Ve=new nt,Zn=new nt;function bn(){var T=Pn.clamp(x.position.distanceTo(N.target)*.045,10,240);Math.abs(T-x.near)>x.near*.1&&(x.near=T,x.updateProjectionMatrix())}function wr(){bn();var T=yt(),Y=x.position.distanceTo(N.target),J=null,$=[];lt.b41&&(Ve.copy(lt.b41).project(x),J={x:(Ve.x*.5+.5)*T.w,y:(-Ve.y*.5+.5)*T.h}),i.classList.toggle("is-detail",Y<ce);var ht=d.matches&&Y>3700&&f!=="infra";i.classList.toggle("is-far",ht),l.forEach(function(_t){var Ut=lt[_t.getAttribute("data-gp-open")];if(Ut){ee.copy(Ut).project(x);var Et=(ee.x*.5+.5)*T.w,kt=(-ee.y*.5+.5)*T.h,Kt=ee.z>1||Et<-40||Et>T.w+40||kt<-40||kt>T.h+40,ae=_t.getAttribute("data-gp-open")==="sea"&&z.seaAlt;ae&&(Kt=ee.z>1),_t.classList.toggle("is-off",Kt),Kt&&(_t.style.transform="translate3d(-400px,-400px,0)"),Kt||(_t.style.transform="translate3d("+Et.toFixed(1)+"px,"+kt.toFixed(1)+"px,0) translate(-50%,-50%)",!_t.classList.contains("is-dim")&&(!ht||!_t.classList.contains("gp-pin--far")||_t.classList.contains("is-active"))&&$.push({el:_t,x:Et,y:kt,alts:ae?function(){return z.seaAlt.map(function(he){return ee.set(ct(he[0]),he[2],K(he[1])).project(x),[(ee.x*.5+.5)*T.w,(-ee.y*.5+.5)*T.h,ee.z]}).filter(function(he){return he[2]<1})}:null}));var Rt=J&&!Kt&&z.extdir&&z.extdir[_t.getAttribute("data-gp-open")];Rt&&(Zn.copy(lt.b41),Zn.x+=Rt[0]*400,Zn.z+=Rt[1]*400,Zn.project(x),_t.style.setProperty("--rot",Math.atan2(-Zn.y*.5*T.h-J.y+.5*T.h,(Zn.x*.5+.5)*T.w-J.x).toFixed(3)+"rad"))}});var gt=Ln($,r)||[];P.forEach(function(_t){var Ut=V[_t.getAttribute("data-tag")];if(Ut){ee.copy(Ut).project(x);var Et=(ee.x*.5+.5)*T.w,kt=(-ee.y*.5+.5)*T.h,Kt=(_t._w=Xe(_t)._bw||_t._w||120)/2+8,ae=ee.z>1||Et<Kt||Et>T.w-Kt||kt<14||kt>T.h-14||gt.some(function(Rt){return Et-Kt<Rt[2]&&Et+Kt>Rt[0]&&kt-9<Rt[3]&&kt+9>Rt[1]});_t.classList.toggle("is-off",ae),!ae&&(_t.style.transform="translate3d("+Et.toFixed(1)+"px,"+kt.toFixed(1)+"px,0) translate(-50%,-50%)",gt.push([Et-Kt,kt-9,Et+Kt,kt+9]))}})}var yi=new me("#25b1ce"),zi=new me("#c9cdc8"),He=new me(.36,.37,.36);function nn(T){return f==="all"||(u[T]||"").split(" ").indexOf(f)>-1}var Jn=null;function Qe(){Object.keys(rt).forEach(function(T){var Y=nn(T),J=T===S?.42:T===p?.26:0;rt[T].forEach(function($){(Array.isArray($.material)?$.material:[$.material]).forEach(function(ht){$.userData.flat?ht.color.copy($.userData.base).lerp(yi,J?J+.25:0):ht.emissive.copy(yi).multiplyScalar(J*.1);var gt=ht.userData.c0=ht.userData.c0||ht.color.clone();if(!$.userData.flat){if(ht.userData.tr){$.visible=Y;return}ht.color.copy(gt),Y||($.userData.keep?ht.color.copy(zi):(ht.color.multiplyScalar(.3),ht.emissive.add(He)))}}),$.castShadow=!$.userData.flat&&!$.userData.keep})}),l.forEach(function(T){T.classList.toggle("is-dim",!nn(T.getAttribute("data-gp-open")))}),Jn!==f&&(Jn=f,M.shadowMap.needsUpdate=!0),W=!0}var rn=new Ur,zn=new Pt,Ci=null,Ys=null;function fu(T){var Y=M.domElement.getBoundingClientRect();zn.set((T.clientX-Y.left)/Y.width*2-1,-((T.clientY-Y.top)/Y.height)*2+1),rn.setFromCamera(zn,x);for(var J=rn.intersectObjects(X,!1),$=0;$<J.length;$++){var ht=J[$].object.userData.id;if(ht&&nn(ht))return ht}return null}var eo={},no=!1;r.addEventListener("pointerdown",function(T){eo[T.pointerId]=1,Object.keys(eo).length>1&&(no=!0,Ci=null)},!0),M.domElement.addEventListener("pointerdown",function(T){Ci=T.button===0&&!no?{x:T.clientX,y:T.clientY}:null,qe=null}),M.domElement.addEventListener("pointermove",function(T){T.pointerType!=="mouse"||T.buttons||(Ys=T)}),M.domElement.addEventListener("pointerleave",function(){Ys=null,Mc(null)}),M.domElement.addEventListener("pointerup",function(T){if(!Ci||ro||Math.hypot(T.clientX-Ci.x,T.clientY-Ci.y)>6){Ci=null;return}Ci=null;var Y=fu(T);Y?g(Y):d.matches||b()});var io={},ro=!1;r.addEventListener("pointerdown",function(T){T.button===0&&T.target.closest&&T.target.closest(".gp-pin")&&(io[T.pointerId]={x:T.clientX,y:T.clientY})}),document.addEventListener("pointermove",function(T){var Y=io[T.pointerId];if(!(!Y||Math.hypot(T.clientX-Y.x,T.clientY-Y.y)<6)){delete io[T.pointerId],ro=!0;var J=new PointerEvent("pointerdown",{pointerId:T.pointerId,pointerType:T.pointerType,isPrimary:T.isPrimary,button:0,buttons:1,clientX:T.clientX,clientY:T.clientY,bubbles:!1,cancelable:!0});Object.defineProperty(J,"pageX",{value:T.pageX}),Object.defineProperty(J,"pageY",{value:T.pageY}),M.domElement.dispatchEvent(J)}}),["pointerup","pointercancel"].forEach(function(T){document.addEventListener(T,function(Y){delete io[Y.pointerId],delete eo[Y.pointerId],setTimeout(function(){ro=!1,Object.keys(eo).length||(no=!1)},0)})}),M.domElement.addEventListener("dblclick",function(T){var Y=M.domElement.getBoundingClientRect(),J=new nt;zn.set((T.clientX-Y.left)/Y.width*2-1,-((T.clientY-Y.top)/Y.height)*2+1),rn.setFromCamera(zn,x);var $=rn.ray.origin,ht=rn.ray.direction;ht.y>-.02||(J.copy($).addScaledVector(ht,-$.y/ht.y),xi(J,Pn.clamp(x.position.distanceTo(N.target)*.55,N.minDistance,N.maxDistance)))});function Mc(T){T!==p&&(p&&Zs(p,"is-hover",!1),p=T,T&&Zs(T,"is-hover",!0),M.domElement.style.cursor=T?"pointer":"",Qe())}function Zs(T,Y,J){c.concat(l).forEach(function($){var ht=$.getAttribute("data-gp-obj")||$.getAttribute("data-gp-open");ht===T&&$.classList.toggle(Y,J)})}function du(T,Y,J){var $=M.domElement.getBoundingClientRect();zn.set((T-$.left)/$.width*2-1,-((Y-$.top)/$.height)*2+1),rn.setFromCamera(zn,x);var ht=rn.ray.origin,gt=rn.ray.direction,_t=gt.y<-.02?-ht.y/gt.y:1e5;N.zoomSpeed=J*Pn.clamp(_t/x.position.distanceTo(N.target),.35,1.6)}function pu(T){var Y=T.touches[0],J=T.touches[1];du((Y.clientX+J.clientX)/2,(Y.clientY+J.clientY)/2,1)}r.addEventListener("touchmove",function(T){T.touches.length===2&&pu(T)},{passive:!0,capture:!0});var mu;function gu(){o.classList.add("is-visible"),clearTimeout(mu),mu=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("transitionend",function(T){T.propertyName==="max-width"&&wr()}),r.addEventListener("scroll",function(){r.scrollLeft=r.scrollTop=0}),r.addEventListener("focusin",function(T){var Y=T.target.closest(".gp-pin");Y&&Y.matches(":focus-visible")&&ft(Y.getAttribute("data-gp-open"))}),r.addEventListener("wheel",function(T){N.enableZoom=!!(T.ctrlKey||T.metaKey),N.enableZoom&&du(T.clientX,T.clientY,1.2),N.enableZoom?qe=null:gu()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(T){(T.ctrlKey||T.metaKey)&&(T.preventDefault(),!(T.target===M.domElement||!T.isTrusted)&&(N.enableZoom=!0,qe=null,M.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:T.deltaX,deltaY:T.deltaY,deltaMode:T.deltaMode,clientX:T.clientX,clientY:T.clientY,ctrlKey:T.ctrlKey,metaKey:T.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1});var qd=0;r.addEventListener("touchstart",function(T){N.enableZoom=!0,T.touches.length===2&&pu(T),T.touches.length===1&&!T.target.closest(".gp-pin")&&qd++<3&&gu()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(T){var Y=T.key,J=x.position.distanceTo(N.target)*.12,$=new nt().subVectors(N.target,x.position).setY(0).normalize(),ht=new nt(-$.z,0,$.x),gt=null;if(Y==="ArrowUp")gt=$.multiplyScalar(J);else if(Y==="ArrowDown")gt=$.multiplyScalar(-J);else if(Y==="ArrowLeft")gt=ht.multiplyScalar(-J);else if(Y==="ArrowRight")gt=ht.multiplyScalar(J);else if(Y==="+"||Y==="="){jt(.7),T.preventDefault();return}else if(Y==="-"||Y==="_"){jt(1.4),T.preventDefault();return}else if(Y==="0"){Qa(),T.preventDefault();return}gt&&(T.preventDefault(),xi(N.target.clone().add(gt),x.position.distanceTo(N.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){jt(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){jt(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",Qa);var so=t("[data-gp-fullscreen]",i);so&&document.fullscreenEnabled&&i.requestFullscreen&&(so.hidden=!1,so.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){so.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function _u(){try{return decodeURIComponent(location.hash.slice(1))}catch{return""}}function vu(T){var Y=!1,J=!1,$=null;function ht(Rt,he){var xt=c.filter(function(ze){return ze.getAttribute("data-gp-obj")===Rt})[0];if(xt){Et(),nn(Rt)||ae("all");var le=document.activeElement;le&&le.closest&&le.closest(".gp-pin, .gp-obj__btn")&&($=le),Y=!!(he&&he.mouse),J=!!(he&&he.key),S&&Zs(S,"is-active",!1),S=Rt,Zs(Rt,"is-active",!0);var Me=t("[data-gp-info]",xt).cloneNode(!0);Me.hidden=!1,Me.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(Me),s.hidden=!1,s.scrollTop=0,St=Math.max(0,pt()-56),T&&(Ot=d.matches?0:s.offsetWidth+32,T.paint(),he&&he.fly?T.flyTo(Rt):T.ensureVisible(Rt),setTimeout(T.paint,340)),he&&he.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+Rt),kt()}}var gt=_u(),_t=0;function Ut(Rt){return!!Rt&&u.hasOwnProperty(Rt)}function Et(){clearTimeout(_t),gt=""}function kt(){var Rt=S||Ut(gt)&&gt;e(".gp-switch__btn, .gp__state a",i).forEach(function(he){he.hash=Rt?"#"+Rt:""})}function Kt(Rt){if(!S)return null;Zs(S,"is-active",!1);var he=S;S=null;var xt=s.contains(document.activeElement)||document.activeElement===document.body,le=Rt&&Rt.fit,Me=le?t('[data-gp-zoom="fit"]',i):$||(d.matches||J)&&t('.gp-obj[data-gp-obj="'+he+'"] .gp-obj__btn');return $=null,s.hidden=!0,Rt&&Rt.key==="Escape"&&Y&&Me===document.activeElement?Me.blur():xt&&Me&&Me.focus({preventScroll:le||!J}),kt(),Ot=St=0,T&&(T.paint(),setTimeout(T.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),he}g=ht,b=Kt,t("[data-gp-close]",s).addEventListener("click",Kt),document.addEventListener("keydown",function(Rt){Rt.key==="Escape"&&S&&!document.querySelector("dialog[open]")&&Kt(Rt)}),l.forEach(function(Rt){var he=Rt.getAttribute("data-gp-open");Rt.addEventListener("click",function(xt){!ro&&!no&&ht(he,{mouse:xt.detail>0})}),Rt.addEventListener("mouseenter",function(){T&&T.hover(he)}),Rt.addEventListener("mouseleave",function(){T&&T.hover(null)})}),c.forEach(function(Rt){var he=Rt.getAttribute("data-gp-obj");t(".gp-obj__btn",Rt).addEventListener("click",function(xt){var le=xt.detail===0;ht(he,{fly:!0,focus:d.matches||le,key:le});var Me=i.getBoundingClientRect().top;!d.matches&&(Me<0||Me>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),Rt.addEventListener("mouseenter",function(){T&&T.hover(he)}),Rt.addEventListener("mouseleave",function(){T&&T.hover(null)})});function ae(Rt){f=Rt,Et(),kt(),h.forEach(function(he){var xt=he.getAttribute("data-gp-filter")===Rt;he.classList.toggle("is-active",xt),he.setAttribute("aria-pressed",String(xt))}),c.forEach(function(he){he.classList.toggle("is-dim",!nn(he.getAttribute("data-gp-obj")))}),S&&!nn(S)&&Kt(),T&&T.paint(),i.classList.toggle("is-infra",f==="infra"),T&&f!=="all"&&f!=="infra"&&!S&&T.fitTo(Object.keys(u).filter(nn)),T&&f==="infra"&&T.overview()}h.forEach(function(Rt){Rt.addEventListener("click",function(){ae(Rt.getAttribute("data-gp-filter"))})}),kt(),Ut(gt)&&(_t=setTimeout(function(){ht(gt,{fly:!0})},400)),window.addEventListener("hashchange",function(){var Rt=_u();Ut(Rt)?ht(Rt,{fly:!0}):Rt||(Et(),kt(),Kt())})}var bc=!0;new IntersectionObserver(function(T){bc=T[0].isIntersecting,bc&&(W=!0)}).observe(i),new ResizeObserver(Bt).observe(r),N.addEventListener("change",function(){W=!0});var xu=0,Kr=16.7;function Sc(T){return n?1:1-Math.pow(1-T,Kr/16.7)}var yu=M.getPixelRatio(),ao=!0,oo=0,Mu=0,Ec=0,wc=16,lo=16,Tc=0,bu=0;function jd(){++Tc<3||oo<0||(ao?(wc+=(Kr-wc)*.12,Ec=Pn.clamp(Ec+(Kr>28?1:-1),0,10),Ec>8&&(oo=1)):(lo=Mu?lo+(Kr-lo)*.12:Kr,++Mu===20&&lo>wc*.85&&(oo=-1)))}function Su(T){ao!==T&&(ao=T,M.setPixelRatio(T?yu:Math.max(.75,yu*.66)))}var Js=new Ki,Ks=new ai,Eu=new nt,wu=new nt,co=new nt,$r=null;function Qd(){var T=(Lt.cityB||[])[0];T&&($r=T.m.map(function(Y){var J=new Re(Y.geometry,Y.material.clone());return J.material.transparent=!0,J.material.opacity=0,J.material.depthWrite=!1,J.receiveShadow=Y.receiveShadow,J.frustumCulled=!1,J.position.copy(Y.position),y.add(J),J}))}function tp(){$r&&($r.drawn?($r.forEach(function($){$.visible=!1}),$r=null):$r.drawn=!0);var T=N.target,Y=x.position.distanceTo(T),J=Y*Math.tan(Pn.degToRad(x.fov/2))*x.aspect;wu.set(1,0,0).applyQuaternion(x.quaternion),(Lt.cityB||[]).forEach(function($){var ht=!1;if(Y<1700&&T.z<$.max[2]-60){Ks.min.fromArray($.min),Ks.max.fromArray($.max);for(var gt=-4;gt<=4&&!ht;gt++)if(co.copy(T).addScaledVector(wu,gt*J*.2),co.y=12,!Ks.containsPoint(co)){Js.origin.copy(x.position),Js.direction.subVectors(co,x.position);var _t=Js.direction.length();Js.direction.normalize(),ht=Ks.containsPoint(x.position)||!!Js.intersectBox(Ks,Eu)&&Eu.distanceTo(x.position)<_t}}var Ut=ht?0:1;Math.abs($.o-Ut)<.01&&$.o===Ut||($.o=Math.abs($.o-Ut)<.02||n?Ut:$.o+(Ut-$.o)*Sc(.2),$.m.forEach(function(Et){var kt=$.o<1;Et.material.transparent!==kt&&(Et.material.transparent=kt,Et.material.needsUpdate=!0),Et.material.opacity=$.o,Et.material.depthWrite=!kt,Et.visible!==$.o>0&&(Et.visible=$.o>0,M.shadowMap.needsUpdate=!0)}),W=!0)})}function Tu(T){if(requestAnimationFrame(Tu),Kr=Math.min(500,T-xu),xu=T,!!bc){if(qe){var Y=Math.min(1,(T-qe.t0)/qe.dur),J=xc(Y);N.target.lerpVectors(qe.from.t,qe.to.t,J),x.position.lerpVectors(qe.from.p,qe.to.p,J),Y>=1&&(qe=null),W=!0}Math.abs(it-St)>.5?(it+=(St-it)*Sc(.18),Te(),W=!0):it!==St&&(it=St,Te(),W=!0),Math.abs(Tt-Ot)>.5?(Tt+=(Ot-Tt)*Sc(.18),Te(),W=!0):Tt!==Ot&&(Tt=Ot,Te(),W=!0),N.update()&&(W=!0),yc(),Ys&&(Mc(fu(Ys)),Ys=null),W?(jd(),Su(!(oo>0&&Tc>2)),bu=T):(Tc=0,!ao&&T-bu>130&&(Su(!0),W=!0)),W&&(W=!1,tp(),M.render(y,x),wr())}}var Ac;M.domElement.addEventListener("webglcontextlost",function(){clearTimeout(Ac),Ac=setTimeout(function(){i.classList.add("is-nogl"),document.fullscreenElement&&document.exitFullscreen()},4e3)}),M.domElement.addEventListener("webglcontextrestored",function(){clearTimeout(Ac),i.classList.remove("is-nogl"),_(),M.shadowMap.needsUpdate=W=!0}),document.addEventListener("visibilitychange",function(){document.hidden||(W=!0)});function Au(T){var Y=window.AbortController&&new AbortController,J=Y&&setTimeout(function(){Y.abort()},4e4);return fetch(i.getAttribute("data-gp-src"),Y?{signal:Y.signal}:{}).then(function($){if(!$.ok)throw new Error("HTTP "+$.status);return $.json()}).then(function($){return clearTimeout(J),$},function($){if(clearTimeout(J),!T)throw $;return new Promise(function(ht){setTimeout(ht,1500)}).then(function(){return Au(T-1)})})}var Ru=!1;function qr(T){return function(){if(Ru)return T.apply(null,arguments)}}vu({paint:qr(Qe),flyTo:qr(at),ensureVisible:qr(ft),fitTo:qr(Yt),hover:qr(Mc),overview:qr(nr)});function ep(){return window.performance&&performance.mark&&performance.mark("gp-built"),M.compileAsync?Promise.race([M.compileAsync(y,x).catch(function(){}),new Promise(function(T){setTimeout(T,5e3)})]):null}Au(2).then(function(T){return Dt(T)}).then(function(){return Bt(),Xs(Jr(Er())),Qe(),Qd(),ep()}).then(function(){i.classList.add("is-ready"),Ru=!0,qe=null,t(".gp__pins",i).inert=!1,y.updateMatrixWorld(!0),Qe(),S?at(S):re(),requestAnimationFrame(Tu)}).catch(function(T){console.warn("\u0413\u0435\u043D\u043F\u043B\u0430\u043D 3D:",T),i.classList.add("is-nogl")})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
