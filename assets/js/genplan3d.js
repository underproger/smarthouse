/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var _i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mu=0,kc=1,bu=2;var Lr=1,Su=2,Ss=3,gr=0,Un=1,ge=2,Dr=0,Es=1,Gc=2,Vc=3,Hc=4,Eu=5;var Nr=100,wu=101,Tu=102,Au=103,Ru=104,Cu=200,Iu=201,Pu=202,Lu=203,Wc=204,Xc=205,Du=206,Nu=207,Uu=208,Fu=209,Ou=210,Bu=211,zu=212,ku=213,Gu=214,yo=0,Mo=1,bo=2,os=3,So=4,Eo=5,wo=6,To=7,el=0,Vu=1,Hu=2,Di=0,Yc=1,Zc=2,Jc=3,Aa=4,Kc=5,$c=6,qc=7;var jc=300,Ur=301,ws=302,nl=303,il=304,ls=1e3,mi=1001,Ao=1002,In=1003,Wu=1004;var Ra=1005;var Wn=1006,rl=1007;var qi=1008;var Jn=1009,Qc=1010,th=1011,Ts=1012,sl=1013,wi=1014,vi=1015,Ti=1016,al=1017,ol=1018,Fr=1020,eh=35902,nh=35899,ih=1021,rh=1022,Ai=1023,Xi=1026,ji=1027,ll=1028,cl=1029,_r=1030,hl=1031;var ul=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,vl=37496,xl=37488,yl=37489,Da=37490,Ml=37491,bl=37808,Sl=37809,El=37810,wl=37811,Tl=37812,Al=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Fl=36492,Ol=36494,Bl=36495,zl=36283,kl=36284,Na=36285,Gl=36286;var qs=2300,Ro=2301,vo=2302,Ac=2303,Rc=2400,Cc=2401,Ic=2402;var Xu=3200;var Ua=0,Yu=1,Qi="",Nn="srgb",js="srgb-linear",Qs="linear",Je="srgb";var xo=7680;var Zu=519,Ju=512,Ku=513,$u=514,sh=515,qu=516,ju=517,ah=518,oh=519,Qu=35044;var lh="300 es",gi=2e3,cs=2001;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=ta("canvas");return i.style.display="block",i}var Gh={},hs=null;function ch(...i){let t="THREE."+i.shift();hs?hs("log",t,...i):console.log(t,...i)}function ef(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ve(...i){i=ef(i);let t="THREE."+i.shift();if(hs)hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=ef(i);let t="THREE."+i.shift();if(hs)hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ys(...i){let t=i.join(" ");t in Gh||(Gh[t]=!0,ve(...i))}function nf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var rf={[yo]:yo,[bo]:wo,[So]:So,[os]:Eo,[Mo]:Mo,[wo]:bo,[To]:To,[Eo]:os},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Zs=Math.PI/180,us=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function Cd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Id(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function Pd(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function Ld(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function Dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ud(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fd(i,t){return i+Math.random()*(t-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(Vh=i);let t=Vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*Zs}function kd(i){return i*us}function Gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hd(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),p=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),d=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*p,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*u,o*h,o*c);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(i,t){if(t.constructor===Float32Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function af(i,t){if(t.constructor===Float32Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yn={DEG2RAD:Zs,RAD2DEG:us,generateUUID:Or,clamp:Pe,euclideanModulo:hh,mapLinear:Cd,inverseLerp:Id,lerp:Js,damp:Pd,pingpong:Ld,smoothstep:Dd,smootherstep:Nd,randInt:Ud,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Gd,ceilPowerOfTwo:Vd,floorPowerOfTwo:uh,setQuaternionFromProperEuler:Hd,normalize:af,denormalize:sf},It=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],p=n[r+3],m=s[a+0],u=s[a+1],d=s[a+2],S=s[a+3];if(p!==S||l!==m||c!==u||h!==d){let f=l*m+c*u+h*d+p*S;f<0&&(m=-m,u=-u,d=-d,S=-S,f=-f);let g=1-o;if(f<.9995){let b=Math.acos(f),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,l=l*g+m*o,c=c*g+u*o,h=h*g+d*o,p=p*g+S*o}else{l=l*g+m*o,c=c*g+u*o,h=h*g+d*o,p=p*g+S*o;let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],p=s[a],m=s[a+1],u=s[a+2],d=s[a+3];return t[e]=o*d+h*p+l*u-c*m,t[e+1]=l*d+h*m+c*p-o*u,t[e+2]=c*d+h*u+o*m-l*p,t[e+3]=h*d-o*p-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),p=o(s/2),m=l(n/2),u=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=m*h*p+c*u*d,this._y=c*u*p-m*h*d,this._z=c*h*d+m*u*p,this._w=c*h*p-m*u*d;break;case"YXZ":this._x=m*h*p+c*u*d,this._y=c*u*p-m*h*d,this._z=c*h*d-m*u*p,this._w=c*h*p+m*u*d;break;case"ZXY":this._x=m*h*p-c*u*d,this._y=c*u*p+m*h*d,this._z=c*h*d+m*u*p,this._w=c*h*p-m*u*d;break;case"ZYX":this._x=m*h*p-c*u*d,this._y=c*u*p+m*h*d,this._z=c*h*d-m*u*p,this._w=c*h*p+m*u*d;break;case"YZX":this._x=m*h*p+c*u*d,this._y=c*u*p+m*h*d,this._z=c*h*d-m*u*p,this._w=c*h*p-m*u*d;break;case"XZY":this._x=m*h*p-c*u*d,this._y=c*u*p-m*h*d,this._z=c*h*d+m*u*p,this._w=c*h*p+m*u*d;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],m=n+o+p;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),p=2*(s*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-s*p,this.z=r+l*p+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new tt,Hh=new ri,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],m=n[2],u=n[5],d=n[8],S=r[0],f=r[3],g=r[6],b=r[1],M=r[4],v=r[7],E=r[2],y=r[5],_=r[8];return s[0]=a*S+o*b+l*E,s[3]=a*f+o*M+l*y,s[6]=a*g+o*v+l*_,s[1]=c*S+h*b+p*E,s[4]=c*f+h*M+p*y,s[7]=c*g+h*v+p*_,s[2]=m*S+u*b+d*E,s[5]=m*f+u*M+d*y,s[8]=m*g+u*v+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,m=o*l-h*s,u=c*s-a*l,d=e*p+n*m+r*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return t[0]=p*S,t[1]=(r*c-h*n)*S,t[2]=(o*n-r*a)*S,t[3]=m*S,t[4]=(h*e-r*l)*S,t[5]=(r*s-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new be,Wh=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?Qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var ke=Wd();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,Co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yr===void 0&&(Yr=ta("canvas")),Yr.width=t.width,Yr.height=t.height;let r=Yr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wi(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ac(r[a].image)):s.push(ac(r[a]))}else s=ac(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var Yd=0,oc=new tt,Xn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,r=mi,s=Wn,a=qi,o=Ai,l=Jn,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Or(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=jc;Xn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],p=l[8],m=l[1],u=l[5],d=l[9],S=l[2],f=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(p-S)<.01&&Math.abs(d-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+S)<.1&&Math.abs(d+f)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,E=(g+1)/2,y=(h+m)/4,_=(p+S)/4,x=(d+f)/4;return M>v&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=y/n,s=_/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=y/r,s=x/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=_/s,r=x/s),this.set(n,r,s,e),this}let b=Math.sqrt((f-d)*(f-d)+(p-S)*(p-S)+(m-h)*(m-h));return Math.abs(b)<.001&&(b=1),this.x=(f-d)/b,this.y=(p-S)/b,this.z=(m-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Xn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends Xn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends Xn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,p,m,u,d,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,p,m,u,d,S,f)}set(t,e,n,r,s,a,o,l,c,h,p,m,u,d,S,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=m,g[3]=u,g[7]=d,g[11]=S,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Zr.setFromMatrixColumn(t,0).length(),s=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*p,d=o*h,S=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=m-S*c,e[9]=-o*l,e[2]=S-m*c,e[6]=d+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*p,d=c*h,S=c*p;e[0]=m+S*o,e[4]=d*o-u,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=u*o-d,e[6]=S+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*p,d=c*h,S=c*p;e[0]=m-S*o,e[4]=-a*p,e[8]=d+u*o,e[1]=u+d*o,e[5]=a*h,e[9]=S-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*p,d=o*h,S=o*p;e[0]=l*h,e[4]=d*c-u,e[8]=m*c+S,e[1]=l*p,e[5]=S*c+m,e[9]=u*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,d=o*l,S=o*c;e[0]=l*h,e[4]=S-m*p,e[8]=d*p+u,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*p+d,e[10]=m-S*p}else if(t.order==="XZY"){let m=a*l,u=a*c,d=o*l,S=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=m*p+S,e[5]=a*h,e[9]=u*p-d,e[2]=d*p-u,e[6]=o*h,e[10]=S*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){let r=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),nr.crossVectors(n,ei),nr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),nr.crossVectors(n,ei)),nr.normalize(),Ja.crossVectors(ei,nr),r[0]=nr.x,r[4]=Ja.x,r[8]=ei.x,r[1]=nr.y,r[5]=Ja.y,r[9]=ei.y,r[2]=nr.z,r[6]=Ja.z,r[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],m=n[9],u=n[13],d=n[2],S=n[6],f=n[10],g=n[14],b=n[3],M=n[7],v=n[11],E=n[15],y=r[0],_=r[4],x=r[8],R=r[12],T=r[1],A=r[5],F=r[9],Z=r[13],L=r[2],U=r[6],H=r[10],k=r[14],P=r[3],B=r[7],J=r[11],W=r[15];return s[0]=a*y+o*T+l*L+c*P,s[4]=a*_+o*A+l*U+c*B,s[8]=a*x+o*F+l*H+c*J,s[12]=a*R+o*Z+l*k+c*W,s[1]=h*y+p*T+m*L+u*P,s[5]=h*_+p*A+m*U+u*B,s[9]=h*x+p*F+m*H+u*J,s[13]=h*R+p*Z+m*k+u*W,s[2]=d*y+S*T+f*L+g*P,s[6]=d*_+S*A+f*U+g*B,s[10]=d*x+S*F+f*H+g*J,s[14]=d*R+S*Z+f*k+g*W,s[3]=b*y+M*T+v*L+E*P,s[7]=b*_+M*A+v*U+E*B,s[11]=b*x+M*F+v*H+E*J,s[15]=b*R+M*Z+v*k+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],m=t[10],u=t[14],d=t[3],S=t[7],f=t[11],g=t[15],b=l*u-c*m,M=o*u-c*p,v=o*m-l*p,E=a*u-c*h,y=a*m-l*h,_=a*p-o*h;return e*(S*b-f*M+g*v)-n*(d*b-f*E+g*y)+r*(d*M-S*E+g*_)-s*(d*v-S*y+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],m=t[10],u=t[11],d=t[12],S=t[13],f=t[14],g=t[15],b=e*o-n*a,M=e*l-r*a,v=e*c-s*a,E=n*l-r*o,y=n*c-s*o,_=r*c-s*l,x=h*S-p*d,R=h*f-m*d,T=h*g-u*d,A=p*f-m*S,F=p*g-u*S,Z=m*g-u*f,L=b*Z-M*F+v*A+E*T-y*R+_*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(o*Z-l*F+c*A)*U,t[1]=(r*F-n*Z-s*A)*U,t[2]=(S*_-f*y+g*E)*U,t[3]=(m*y-p*_-u*E)*U,t[4]=(l*T-a*Z-c*R)*U,t[5]=(e*Z-r*T+s*R)*U,t[6]=(f*v-d*_-g*M)*U,t[7]=(h*_-m*v+u*M)*U,t[8]=(a*F-o*T+c*x)*U,t[9]=(n*T-e*F-s*x)*U,t[10]=(d*y-S*v+g*b)*U,t[11]=(p*v-h*y-u*b)*U,t[12]=(o*R-a*A-l*x)*U,t[13]=(e*A-n*R+r*x)*U,t[14]=(S*M-d*E-f*b)*U,t[15]=(h*E-p*M+m*b)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,p=o+o,m=s*c,u=s*h,d=s*p,S=a*h,f=a*p,g=o*p,b=l*c,M=l*h,v=l*p,E=n.x,y=n.y,_=n.z;return r[0]=(1-(S+g))*E,r[1]=(u+v)*E,r[2]=(d-M)*E,r[3]=0,r[4]=(u-v)*y,r[5]=(1-(m+g))*y,r[6]=(f+b)*y,r[7]=0,r[8]=(d+M)*_,r[9]=(f-b)*_,r[10]=(1-(m+S))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Zr.set(r[0],r[1],r[2]).length(),o=Zr.set(r[4],r[5],r[6]).length(),l=Zr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),yi.copy(this);let c=1/a,h=1/o,p=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=p,yi.elements[9]*=p,yi.elements[10]*=p,e.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=gi,l=!1){let c=this.elements,h=2*s/(e-t),p=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),d,S;if(l)d=s/(a-s),S=a*s/(a-s);else if(o===gi)d=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===cs)d=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),d,S;if(l)d=1/(a-s),S=a/(a-s);else if(o===gi)d=-2/(a-s),S=-(a+s)/(a-s);else if(o===cs)d=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new tt,yi=new qe,Zd=new tt(0,0,0),Jd=new tt(1,1,1),nr=new tt,Ja=new tt,ei=new tt,Yh=new qe,Zh=new ri,Pi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,Jh=new tt,Jr=new ri,zi=new qe,Ka=new tt,zs=new tt,$d=new tt,qd=new ri,Kh=new tt(1,0,0),$h=new tt(0,1,0),qh=new tt(0,0,1),jh={type:"added"},jd={type:"removed"},Kr={type:"childadded",child:null},lc={type:"childremoved",child:null},tn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Pi,n=new ri,r=new tt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new be}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Kh,t)}rotateY(t){return this.rotateOnAxis($h,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kh,t)}translateY(t){return this.translateOnAxis($h,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(zs,Ka,this.up):zi.lookAt(Ka,zs,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(zi),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),m=a(t.skeletons),u=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new tt(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rr=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qd={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),g=this._getHandJoint(c,S);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=h.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&m>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},$a={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ke.workingColorSpace){if(t=hh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=cc(a,s,t+1/3),this.g=cc(a,s,t),this.b=cc(a,s,t-1/3)}return ke.colorSpaceToWorking(this,r),this}setStyle(t,e=Nn){function n(s){s!==void 0&&parseFloat(s)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return ke.workingToColorSpace(zn.copy(this),t),Math.round(Pe(zn.r*255,0,255))*65536+Math.round(Pe(zn.g*255,0,255))*256+Math.round(Pe(zn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(zn.copy(this),e);let n=zn.r,r=zn.g,s=zn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-n)/p+2;break;case s:l=(n-r)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Nn){ke.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,r=zn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ir),this.setHSL(ir.h+t,ir.s+e,ir.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ir),t.getHSL($a);let n=Js(ir.h,$a.h,e),r=Js(ir.s,$a.s,e),s=Js(ir.l,$a.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ue;ue.NAMES=of;var na=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new tt,ki=new tt,hc=new tt,Gi=new tt,$r=new tt,qr=new tt,Qh=new tt,uc=new tt,fc=new tt,dc=new tt,pc=new an,mc=new an,gc=new an,or=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Mi.subVectors(t,e),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Mi.subVectors(r,e),ki.subVectors(n,e),hc.subVectors(t,e);let a=Mi.dot(Mi),o=Mi.dot(ki),l=Mi.dot(hc),c=ki.dot(ki),h=ki.dot(hc),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;let m=1/p,u=(c*l-o*h)*m,d=(a*h-o*l)*m;return s.set(1-u-d,d,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(pc,s.x),a.addScaledVector(mc,s.y),a.addScaledVector(gc,s.z),a}static isFrontFacing(t,e,n,r){return Mi.subVectors(n,e),ki.subVectors(t,e),Mi.cross(ki).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),Mi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;$r.subVectors(r,n),qr.subVectors(s,n),uc.subVectors(t,n);let l=$r.dot(uc),c=qr.dot(uc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,r);let h=$r.dot(fc),p=qr.dot(fc);if(h>=0&&p<=h)return e.copy(r);let m=l*p-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector($r,a);dc.subVectors(t,s);let u=$r.dot(dc),d=qr.dot(dc);if(d>=0&&u<=d)return e.copy(s);let S=u*c-l*d;if(S<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(qr,o);let f=h*d-u*p;if(f<=0&&p-h>=0&&u-d>=0)return Qh.subVectors(s,r),o=(p-h)/(p-h+(u-d)),e.copy(r).addScaledVector(Qh,o);let g=1/(f+S+m);return a=S*g,o=m*g,e.copy(n).addScaledVector($r,a).addScaledVector(qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),ja.subVectors(this.max,ks),jr.subVectors(t.a,ks),Qr.subVectors(t.b,ks),ts.subVectors(t.c,ks),rr.subVectors(Qr,jr),sr.subVectors(ts,Qr),Er.subVectors(jr,ts);let e=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Er.z,Er.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Er.z,0,-Er.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Er.y,Er.x,0];return!_c(e,jr,Qr,ts,ja)||(e=[1,0,0,0,1,0,0,0,1],!_c(e,jr,Qr,ts,ja))?!1:(Qa.crossVectors(rr,sr),e=[Qa.x,Qa.y,Qa.z],_c(e,jr,Qr,ts,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],bi=new tt,qa=new ai,jr=new tt,Qr=new tt,ts=new tt,rr=new tt,sr=new tt,Er=new tt,ks=new tt,ja=new tt,Qa=new tt,wr=new tt;function _c(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){wr.fromArray(i,s);let o=r.x*Math.abs(wr.x)+r.y*Math.abs(wr.y)+r.z*Math.abs(wr.z),l=t.dot(wr),c=e.dot(wr),h=n.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vn=new tt,to=new It,tp=0,ii=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qu,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}};var ia=class extends ii{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends ii{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends ii{constructor(t,e,n){super(new Float32Array(t),e,n)}},ep=new ai,Gs=new tt,vc=new tt,lr=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ep.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Gs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(vc)),this.expandByPoint(Gs.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},np=0,pi=new qe,xc=new tn,es=new tt,ni=new ai,Vs=new ai,Cn=new tt,Ke=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?ra:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new be().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(ni.min,Vs.min),ni.expandByPoint(Cn),Cn.addVectors(ni.max,Vs.max),ni.expandByPoint(Cn)):(ni.expandByPoint(Vs.min),ni.expandByPoint(Vs.max))}ni.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Cn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Cn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(es.fromBufferAttribute(t,c),Cn.add(es)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new tt,l[R]=new tt;let h=new tt,p=new tt,m=new tt,u=new It,d=new It,S=new It,f=new tt,g=new tt;function b(R,T,A){c[R]=c[T]=c[A]=1,h.fromBufferAttribute(n,R),p.fromBufferAttribute(n,T),m.fromBufferAttribute(n,A),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,T),S.fromBufferAttribute(s,A),p.sub(h),m.sub(h),d.sub(u),S.sub(u);let F=1/(d.x*S.y-S.x*d.y);isFinite(F)&&(f.copy(p).multiplyScalar(S.y).addScaledVector(m,-d.y).multiplyScalar(F),g.copy(m).multiplyScalar(d.x).addScaledVector(p,-S.x).multiplyScalar(F),o[R].add(f),o[T].add(f),o[A].add(f),l[R].add(g),l[T].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,T=M.length;R<T;++R){let A=M[R],F=A.start,Z=A.count;for(let L=F,U=F+Z;L<U;L+=3)b(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new tt,E=new tt,y=new tt,_=new tt;function x(R){y.fromBufferAttribute(r,R),_.copy(y);let T=o[R];v.copy(T),v.sub(y.multiplyScalar(y.dot(T))).normalize(),E.crossVectors(_,T);let F=E.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,F)}for(let R=0,T=n.count;R<T;++R)c[R]&&x(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new tt,s=new tt,a=new tt,o=new tt,l=new tt,c=new tt,h=new tt,p=new tt;if(t)for(let m=0,u=t.count;m<u;m+=3){let d=t.getX(m+0),S=t.getX(m+1),f=t.getX(m+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,m=new c.constructor(l.length*h),u=0,d=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let g=0;g<h;g++)m[d++]=c[u++]}return new ii(m,h,p)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,m=c.length;p<m;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],p=s[c];for(let m=0,u=p.length;m<u;m++)h.push(p[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new tt,ip=new tt,rp=new be,Hn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=yc.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(yc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),r=this.coplanarPoint(yc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sp=0,Yi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Es,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new tt,Mc=new tt,eo=new tt,no=new tt,Zi=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Mc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(Mc);let s=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),c=no.lengthSq(),h=Math.abs(1-a*a),p,m,u,d;if(h>0)if(p=a*l-o,m=a*o-l,d=s*h,p>=0)if(m>=-d)if(m<=d){let S=1/h;p*=S,m*=S,u=p*(p+a*m+2*o)+m*(a*p+m+2*l)+c}else m=s,p=Math.max(0,-(a*m+o)),u=-p*p+m*(m+2*l)+c;else m=-s,p=Math.max(0,-(a*m+o)),u=-p*p+m*(m+2*l)+c;else m<=-d?(p=Math.max(0,-(-a*s+o)),m=p>0?-s:Math.min(Math.max(-s,-l),s),u=-p*p+m*(m+2*l)+c):m<=d?(p=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(p=Math.max(0,-(a*s+o)),m=p>0?s:Math.min(Math.max(-s,-l),s),u=-p*p+m*(m+2*l)+c);else m=a>0?-s:s,p=Math.max(0,-(a*m+o)),u=-p*p+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Mc).addScaledVector(eo,m),u}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(t.min.z-m.z)*p,l=(t.max.z-m.z)*p):(o=(t.max.z-m.z)*p,l=(t.min.z-m.z)*p),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,m=t.y-a.y,u=t.z-a.z,d=e.x-a.x,S=e.y-a.y,f=e.z-a.z,g=n.x-a.x,b=n.y-a.y,M=n.z-a.z,v=Math.abs(l),E=Math.abs(c),y=Math.abs(h),_,x,R,T,A,F,Z,L,U,H,k,P;if(v>=E&&v>=y?(R=l,F=p,U=d,P=g,l>=0?(_=c,x=h,T=m,A=u,Z=S,L=f,H=b,k=M):(_=h,x=c,T=u,A=m,Z=f,L=S,H=M,k=b)):E>=y?(R=c,F=m,U=S,P=b,c>=0?(_=h,x=l,T=u,A=p,Z=f,L=d,H=M,k=g):(_=l,x=h,T=p,A=u,Z=d,L=f,H=g,k=M)):(R=h,F=u,U=f,P=M,h>=0?(_=l,x=c,T=p,A=m,Z=d,L=S,H=g,k=b):(_=c,x=l,T=m,A=p,Z=S,L=d,H=b,k=g)),R===0)return null;let B=_/R,J=x/R,W=1/R,st=T-B*F,ot=A-J*F,G=Z-B*U,C=L-J*U,X=H-B*P,Q=k-J*P,q=X*C-Q*G,ct=st*Q-ot*X,dt=G*ot-C*st;if(r){if(q<0||ct<0||dt<0)return null}else if((q<0||ct<0||dt<0)&&(q>0||ct>0||dt>0))return null;let pt=q+ct+dt;if(pt===0)return null;let Rt=W*(q*F+ct*U+dt*P);return(pt>0?Rt<0:Rt>0)?null:this.at(Rt/pt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lo=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tu=new qe,Tr=new Zi,io=new lr,eu=new tt,ro=new tt,so=new tt,ao=new tt,bc=new tt,oo=new tt,nu=new tt,lo=new tt,Se=class extends tn{constructor(t=new Ke,e=new Lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){oo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],p=s[l];h!==0&&(bc.fromBufferAttribute(p,t),a?oo.addScaledVector(bc,h):oo.addScaledVector(bc.sub(e),h))}e.add(oo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),Tr.copy(t.ray).recast(t.near),!(io.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(io,eu)===null||Tr.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,S=m.length;d<S;d++){let f=m[d],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);r=co(this,g,t,n,c,h,p,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let f=d,g=S;f<g;f+=3){let b=o.getX(f),M=o.getX(f+1),v=o.getX(f+2);r=co(this,a,t,n,c,h,p,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,S=m.length;d<S;d++){let f=m[d],g=a[f.materialIndex],b=Math.max(f.start,u.start),M=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let v=b,E=M;v<E;v+=3){let y=v,_=v+1,x=v+2;r=co(this,g,t,n,c,h,p,y,_,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let d=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let f=d,g=S;f<g;f+=3){let b=f,M=f+1,v=f+2;r=co(this,a,t,n,c,h,p,b,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function ap(i,t,e,n,r,s,a,o){let l;if(t.side===Un?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===gr,o),l===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:i}}function co(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,ro),i.getVertexPosition(l,so),i.getVertexPosition(c,ao);let h=ap(i,t,e,n,ro,so,ao,nu);if(h){let p=new tt;or.getBarycoord(nu,ro,so,ao,p),r&&(h.uv=or.getInterpolatedAttribute(r,o,l,c,p,new It)),s&&(h.uv1=or.getInterpolatedAttribute(s,o,l,c,p,new It)),a&&(h.normal=or.getInterpolatedAttribute(a,o,l,c,p,new tt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new tt,materialIndex:0};or.getNormal(ro,so,ao,m.normal),h.face=m,h.barycoord=p}return h}var sa=class extends Xn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=In,h=In,p,m){super(null,a,o,l,c,h,r,s,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends ii{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new qe,iu=new qe,ho=[],ru=new ai,op=new qe,Hs=new Se,Ws=new lr,un=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),ru.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Ws.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),iu.multiplyMatrices(n,ns),Hs.matrixWorld=iu,Hs.raycast(t,ho);for(let a=0,o=ho.length;a<o;a++){let l=ho[a];l.instanceId=s,l.object=this,e.push(l)}ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(r*this.count),r,this.count,ll,vi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ar=new lr,lp=new It(.5,.5),uo=new tt,cr=class{constructor(t=new Hn,e=new Hn,n=new Hn,r=new Hn,s=new Hn,a=new Hn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],p=s[5],m=s[6],u=s[7],d=s[8],S=s[9],f=s[10],g=s[11],b=s[12],M=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,u-h,g-d,E-b).normalize(),r[1].setComponents(c+a,u+h,g+d,E+b).normalize(),r[2].setComponents(c+o,u+p,g+S,E+M).normalize(),r[3].setComponents(c-o,u-p,g-S,E-M).normalize(),n)r[4].setComponents(l,m,f,v).normalize(),r[5].setComponents(c-l,u-m,g-f,E-v).normalize();else if(r[4].setComponents(c-l,u-m,g-f,E-v).normalize(),e===gi)r[5].setComponents(c+l,u+m,g+f,E+v).normalize();else if(e===cs)r[5].setComponents(l,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=lp.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(uo.x=r.normal.x>0?t.max.x:t.min.x,uo.y=r.normal.y>0?t.max.y:t.min.y,uo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new qe,Do=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];su.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new cr),n[r].setFromProjectionMatrix(su,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new cr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var aa=class extends Xn{constructor(t=[],e=Ur,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oa=class extends Xn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends Xn{constructor(t,e,n=wi,r,s,a,o=In,l=In,c,h=Xi,p=1){if(h!==Xi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends Ji{constructor(t,e=wi,n=Ur,r,s,a=In,o=In,l,c=Xi){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends Ke{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],p=[],m=0,u=0;d("z","y","x",-1,-1,n,e,t,a,s,0),d("z","y","x",1,-1,n,e,-t,a,s,1),d("x","z","y",1,1,t,n,e,r,a,2),d("x","z","y",1,-1,t,n,-e,r,a,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function d(S,f,g,b,M,v,E,y,_,x,R){let T=v/_,A=E/x,F=v/2,Z=E/2,L=y/2,U=_+1,H=x+1,k=0,P=0,B=new tt;for(let J=0;J<H;J++){let W=J*A-Z;for(let st=0;st<U;st++){let ot=st*T-F;B[S]=ot*b,B[f]=W*M,B[g]=L,c.push(B.x,B.y,B.z),B[S]=0,B[f]=0,B[g]=y>0?1:-1,h.push(B.x,B.y,B.z),p.push(st/_),p.push(1-J/x),k+=1}}for(let J=0;J<x;J++)for(let W=0;W<_;W++){let st=m+W+U*J,ot=m+W+U*(J+1),G=m+(W+1)+U*(J+1),C=m+(W+1)+U*J;l.push(st,ot,C),l.push(ot,G,C),P+=6}o.addGroup(u,P,R),u+=P,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ki=class i extends Ke{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],p=[],m=[],u=[],d=0,S=[],f=n/2,g=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(m,3)),this.setAttribute("uv",new he(u,2));function b(){let v=new tt,E=new tt,y=0,_=(e-t)/n;for(let x=0;x<=s;x++){let R=[],T=x/s,A=T*(e-t)+t;for(let F=0;F<=r;F++){let Z=F/r,L=Z*l+o,U=Math.sin(L),H=Math.cos(L);E.x=A*U,E.y=-T*n+f,E.z=A*H,p.push(E.x,E.y,E.z),v.set(U,_,H).normalize(),m.push(v.x,v.y,v.z),u.push(Z,1-T),R.push(d++)}S.push(R)}for(let x=0;x<r;x++)for(let R=0;R<s;R++){let T=S[R][x],A=S[R+1][x],F=S[R+1][x+1],Z=S[R][x+1];(t>0||R!==0)&&(h.push(T,A,Z),y+=3),(e>0||R!==s-1)&&(h.push(A,F,Z),y+=3)}c.addGroup(g,y,0),g+=y}function M(v){let E=d,y=new It,_=new tt,x=0,R=v===!0?t:e,T=v===!0?1:-1;for(let F=1;F<=r;F++)p.push(0,f*T,0),m.push(0,T,0),u.push(.5,.5),d++;let A=d;for(let F=0;F<=r;F++){let L=F/r*l+o,U=Math.cos(L),H=Math.sin(L);_.x=R*H,_.y=f*T,_.z=R*U,p.push(_.x,_.y,_.z),m.push(0,T,0),y.x=U*.5+.5,y.y=H*.5*T+.5,u.push(y.x,y.y),d++}for(let F=0;F<r;F++){let Z=E+F,L=A+F;v===!0?h.push(L,L+1,Z):h.push(L+1,L,Z),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hr=class i extends Ki{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},No=class i extends Ke{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(s.slice(),3)),this.setAttribute("uv",new he(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new tt,v=new tt,E=new tt;for(let y=0;y<e.length;y+=3)u(e[y+0],M),u(e[y+1],v),u(e[y+2],E),l(M,v,E,b)}function l(b,M,v,E){let y=E+1,_=[];for(let x=0;x<=y;x++){_[x]=[];let R=b.clone().lerp(v,x/y),T=M.clone().lerp(v,x/y),A=y-x;for(let F=0;F<=A;F++)F===0&&x===y?_[x][F]=R:_[x][F]=R.clone().lerp(T,F/A)}for(let x=0;x<y;x++)for(let R=0;R<2*(y-x)-1;R++){let T=Math.floor(R/2);R%2===0?(m(_[x][T+1]),m(_[x+1][T]),m(_[x][T])):(m(_[x][T+1]),m(_[x+1][T+1]),m(_[x+1][T]))}}function c(b){let M=new tt;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(b),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function h(){let b=new tt;for(let M=0;M<s.length;M+=3){b.x=s[M+0],b.y=s[M+1],b.z=s[M+2];let v=f(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(v,1-E)}d(),p()}function p(){for(let b=0;b<a.length;b+=6){let M=a[b+0],v=a[b+2],E=a[b+4],y=Math.max(M,v,E),_=Math.min(M,v,E);y>.9&&_<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function m(b){s.push(b.x,b.y,b.z)}function u(b,M){let v=b*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function d(){let b=new tt,M=new tt,v=new tt,E=new tt,y=new It,_=new It,x=new It;for(let R=0,T=0;R<s.length;R+=9,T+=6){b.set(s[R+0],s[R+1],s[R+2]),M.set(s[R+3],s[R+4],s[R+5]),v.set(s[R+6],s[R+7],s[R+8]),y.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),x.set(a[T+4],a[T+5]),E.copy(b).add(M).add(v).divideScalar(3);let A=f(E);S(y,T+0,b,A),S(_,T+2,M,A),S(x,T+4,v,A)}}function S(b,M,v,E){E<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=E/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new It:new tt);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new tt,r=[],s=[],a=[],o=new tt,l=new qe;for(let u=0;u<=t;u++){let d=u/t;r[u]=this.getTangentAt(d,new tt)}s[0]=new tt,a[0]=new tt;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Pe(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,d))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Pe(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],u*d)),a[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gs=class extends oi{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*p+this.aX,c=m*p+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uo=class extends gs{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var au=new tt,ou=new tt,Sc=new dh,Ec=new dh,wc=new dh,Fo=class extends oi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new tt){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(ou.subVectors(r[0],r[1]).add(r[0]),c=ou);let p=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(au.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=au),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(p),u),S=Math.pow(p.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(h),u);S<1e-4&&(S=1),d<1e-4&&(d=S),f<1e-4&&(f=S),Sc.initNonuniformCatmullRom(c.x,p.x,m.x,h.x,d,S,f),Ec.initNonuniformCatmullRom(c.y,p.y,m.y,h.y,d,S,f),wc.initNonuniformCatmullRom(c.z,p.z,m.z,h.z,d,S,f)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,p.x,m.x,h.x,this.tension),Ec.initCatmullRom(c.y,p.y,m.y,h.y,this.tension),wc.initCatmullRom(c.z,p.z,m.z,h.z,this.tension));return n.set(Sc.calc(l),Ec.calc(l),wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new tt().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function cp(i,t){let e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function up(i,t){return i*i*t}function Ks(i,t,e,n){return cp(i,t)+hp(i,e)+up(i,n)}function fp(i,t){let e=1-i;return e*e*e*t}function dp(i,t){let e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function $s(i,t,e,n,r){return fp(i,t)+dp(i,e)+pp(i,n)+mp(i,r)}var ha=class extends oi{constructor(t=new It,e=new It,n=new It,r=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new It){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set($s(t,r.x,s.x,a.x,o.x),$s(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends oi{constructor(t=new tt,e=new tt,n=new tt,r=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new tt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set($s(t,r.x,s.x,a.x,o.x),$s(t,r.y,s.y,a.y,o.y),$s(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends oi{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends oi{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends oi{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ks(t,r.x,s.x,a.x),Ks(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends oi{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(Ks(t,r.x,s.x,a.x),Ks(t,r.y,s.y,a.y),Ks(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return n.set(lu(o,l.x,c.x,h.x,p.x),lu(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new It().fromArray(r))}return this}},Pc=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:Fo,CubicBezierCurve:ha,CubicBezierCurve3:Oo,EllipseCurve:gs,LineCurve:ua,LineCurve3:Bo,QuadraticBezierCurve:fa,QuadraticBezierCurve3:zo,SplineCurve:da}),ko=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Pc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},$i=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new fa(this.currentPoint.clone(),new It(t,e),new It(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new ha(this.currentPoint.clone(),new It(t,e),new It(n,r),new It(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new gs(t,e,n,r,s,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class extends $i{constructor(t){super(t),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new $i().fromJSON(r))}return this}};function gp(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=lf(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Mp(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let m=e;m<r;m+=e){let u=i[m],d=i[m+1];u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>p&&(p=d)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return pa(s,a,e,o,l,c,0),a}function lf(i,t,e,n,r){let s;if(r===Lp(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=cu(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=cu(a/n|0,i[a],i[a+1],s);return s&&_s(s,s.next)&&(ga(s),s=s.next),s}function Ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_s(e,e.next)||ln(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Tp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?vp(i,n,r,s):_p(i)){t.push(l.i,i.i,c.i),ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xp(Ir(i),t),pa(i,t,e,n,r,s,2)):a===2&&yp(i,t,e,n,r,s):pa(Ir(i),t,e,n,r,s,1);break}}}function _p(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),p=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=m&&d.y>=p&&d.y<=u&&Xs(r,o,s,l,a,c,d.x,d.y)&&ln(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function vp(i,t,e,n){let r=i.prev,s=i,a=i.next;if(ln(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,p=s.y,m=a.y,u=Math.min(o,l,c),d=Math.min(h,p,m),S=Math.max(o,l,c),f=Math.max(h,p,m),g=Lc(u,d,t,e,n),b=Lc(S,f,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=b;){if(M.x>=u&&M.x<=S&&M.y>=d&&M.y<=f&&M!==r&&M!==a&&Xs(o,h,l,p,c,m,M.x,M.y)&&ln(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=S&&v.y>=d&&v.y<=f&&v!==r&&v!==a&&Xs(o,h,l,p,c,m,v.x,v.y)&&ln(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=S&&M.y>=d&&M.y<=f&&M!==r&&M!==a&&Xs(o,h,l,p,c,m,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=S&&v.y>=d&&v.y<=f&&v!==r&&v!==a&&Xs(o,h,l,p,c,m,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function xp(i,t){let e=i;do{let n=e.prev,r=e.next.next;!_s(n,r)&&hf(n,e,e.next,r)&&ma(n,r)&&ma(r,n)&&(t.push(n.i,e.i,r.i),ga(e),ga(e.next),e=i=r),e=e.next}while(e!==i);return Ir(e)}function yp(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cp(a,o)){let l=uf(a,o);a=Ir(a,a.next),l=Ir(l,l.next),pa(a,t,e,n,r,s,0),pa(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Mp(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Rp(c))}r.sort(bp);for(let s=0;s<r.length;s++)e=Sp(r[s],e);return e}function bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Sp(i,t){let e=Ep(i,t);if(!e)return t;let n=uf(e,i);return Ir(n,n.next),Ir(e,e.next)}function Ep(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(_s(i,e))return e;do{if(_s(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let p=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>s&&(s=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cf(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let p=Math.abs(r-e.y)/(n-e.x);ma(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&wp(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function wp(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function Tp(i,t,e,n){let r=i;do r.z===0&&(r.z=Lc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ap(r)}function Ap(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cf(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function Xs(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&cf(i,t,e,n,r,s,a,o)}function Cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ip(i,t)&&(ma(i,t)&&ma(t,i)&&Pp(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||_s(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _s(i,t){return i.x===t.x&&i.y===t.y}function hf(i,t,e,n){let r=po(ln(i,t,e)),s=po(ln(i,t,n)),a=po(ln(e,n,i)),o=po(ln(e,n,t));return!!(r!==s&&a!==o||r===0&&fo(i,e,t)||s===0&&fo(i,n,t)||a===0&&fo(e,i,n)||o===0&&fo(e,t,n))}function fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function po(i){return i>0?1:i<0?-1:0}function Ip(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function Pp(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uf(i,t){let e=Dc(i.i,i.x,i.y),n=Dc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cu(i,t,e,n){let r=Dc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Nc=class{static triangulate(t,e,n=2){return gp(t,e,n)}},Ii=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];hu(t),uu(n,t);let a=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,uu(n,e[l]);let o=Nc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var vs=class i extends Ke{constructor(t=new li([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Dp,M,v=!1,E,y,_,x;if(g){M=g.getSpacedPoints(h),v=!0,m=!1;let I=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,I),y=new tt,_=new tt,x=new tt}m||(f=0,u=0,d=0,S=0);let R=o.extractPoints(c),T=R.shape,A=R.holes;if(!Ii.isClockWise(T)){T=T.reverse();for(let I=0,V=A.length;I<V;I++){let w=A[I];Ii.isClockWise(w)&&(A[I]=w.reverse())}}function Z(I){let w=10000000000000001e-36,z=I[0];for(let K=1;K<=I.length;K++){let lt=K%I.length,gt=I[lt],xt=gt.x-z.x,Ct=gt.y-z.y,Pt=xt*xt+Ct*Ct,$=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(z.x),Math.abs(z.y)),Ee=w*$*$;if(Pt<=Ee){I.splice(lt,1),K--;continue}z=gt}}Z(T),A.forEach(Z);let L=A.length,U=T;for(let I=0;I<L;I++){let V=A[I];T=T.concat(V)}function H(I,V,w){return V||ye("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(V,w)}let k=T.length;function P(I,V,w){let z,K,lt,gt=I.x-V.x,xt=I.y-V.y,Ct=w.x-I.x,Pt=w.y-I.y,$=gt*gt+xt*xt,Ee=gt*Pt-xt*Ct;if(Math.abs(Ee)>Number.EPSILON){let Dt=Math.sqrt($),re=Math.sqrt(Ct*Ct+Pt*Pt),zt=V.x-xt/Dt,We=V.y+gt/Dt,se=w.x-Pt/re,_e=w.y+Ct/re,Y=((se-zt)*Pt-(_e-We)*Ct)/(gt*Pt-xt*Ct);z=zt+gt*Y-I.x,K=We+xt*Y-I.y;let D=z*z+K*K;if(D<=2)return new It(z,K);lt=Math.sqrt(D/2)}else{let Dt=!1;gt>Number.EPSILON?Ct>Number.EPSILON&&(Dt=!0):gt<-Number.EPSILON?Ct<-Number.EPSILON&&(Dt=!0):Math.sign(xt)===Math.sign(Pt)&&(Dt=!0),Dt?(z=-xt,K=gt,lt=Math.sqrt($)):(z=gt,K=xt,lt=Math.sqrt($/2))}return new It(z/lt,K/lt)}let B=[];for(let I=0,V=U.length,w=V-1,z=I+1;I<V;I++,w++,z++)w===V&&(w=0),z===V&&(z=0),B[I]=P(U[I],U[w],U[z]);let J=[],W,st=B.concat();for(let I=0,V=L;I<V;I++){let w=A[I];W=[];for(let z=0,K=w.length,lt=K-1,gt=z+1;z<K;z++,lt++,gt++)lt===K&&(lt=0),gt===K&&(gt=0),W[z]=P(w[z],w[lt],w[gt]);J.push(W),st=st.concat(W)}let ot;if(f===0)ot=Ii.triangulateShape(U,A);else{let I=[],V=[];for(let w=0;w<f;w++){let z=w/f,K=u*Math.cos(z*Math.PI/2),lt=d*Math.sin(z*Math.PI/2)+S;for(let gt=0,xt=U.length;gt<xt;gt++){let Ct=H(U[gt],B[gt],lt);ct(Ct.x,Ct.y,-K),z===0&&I.push(Ct)}for(let gt=0,xt=L;gt<xt;gt++){let Ct=A[gt];W=J[gt];let Pt=[];for(let $=0,Ee=Ct.length;$<Ee;$++){let Dt=H(Ct[$],W[$],lt);ct(Dt.x,Dt.y,-K),z===0&&Pt.push(Dt)}z===0&&V.push(Pt)}}ot=Ii.triangulateShape(I,V)}let G=ot.length,C=d+S;for(let I=0;I<k;I++){let V=m?H(T[I],st[I],C):T[I];v?(_.copy(E.normals[0]).multiplyScalar(V.x),y.copy(E.binormals[0]).multiplyScalar(V.y),x.copy(M[0]).add(_).add(y),ct(x.x,x.y,x.z)):ct(V.x,V.y,0)}for(let I=1;I<=h;I++)for(let V=0;V<k;V++){let w=m?H(T[V],st[V],C):T[V];v?(_.copy(E.normals[I]).multiplyScalar(w.x),y.copy(E.binormals[I]).multiplyScalar(w.y),x.copy(M[I]).add(_).add(y),ct(x.x,x.y,x.z)):ct(w.x,w.y,p/h*I)}for(let I=f-1;I>=0;I--){let V=I/f,w=u*Math.cos(V*Math.PI/2),z=d*Math.sin(V*Math.PI/2)+S;for(let K=0,lt=U.length;K<lt;K++){let gt=H(U[K],B[K],z);ct(gt.x,gt.y,p+w)}for(let K=0,lt=A.length;K<lt;K++){let gt=A[K];W=J[K];for(let xt=0,Ct=gt.length;xt<Ct;xt++){let Pt=H(gt[xt],W[xt],z);v?ct(Pt.x,Pt.y+M[h-1].y,M[h-1].x+w):ct(Pt.x,Pt.y,p+w)}}}X(),Q();function X(){let I=r.length/3;if(m){let V=0,w=k*V;for(let z=0;z<G;z++){let K=ot[z];dt(K[2]+w,K[1]+w,K[0]+w)}V=h+f*2,w=k*V;for(let z=0;z<G;z++){let K=ot[z];dt(K[0]+w,K[1]+w,K[2]+w)}}else{for(let V=0;V<G;V++){let w=ot[V];dt(w[2],w[1],w[0])}for(let V=0;V<G;V++){let w=ot[V];dt(w[0]+k*h,w[1]+k*h,w[2]+k*h)}}n.addGroup(I,r.length/3-I,0)}function Q(){let I=r.length/3,V=0;q(U,V),V+=U.length;for(let w=0,z=A.length;w<z;w++){let K=A[w];q(K,V),V+=K.length}n.addGroup(I,r.length/3-I,1)}function q(I,V){let w=I.length;for(;--w>=0;){let z=w,K=w-1;K<0&&(K=I.length-1);for(let lt=0,gt=h+f*2;lt<gt;lt++){let xt=k*lt,Ct=k*(lt+1),Pt=V+z+xt,$=V+K+xt,Ee=V+K+Ct,Dt=V+z+Ct;pt(Pt,$,Ee,Dt)}}}function ct(I,V,w){l.push(I),l.push(V),l.push(w)}function dt(I,V,w){Rt(I),Rt(V),Rt(w);let z=r.length/3,K=b.generateTopUV(n,r,z-3,z-2,z-1);j(K[0]),j(K[1]),j(K[2])}function pt(I,V,w,z){Rt(I),Rt(V),Rt(z),Rt(V),Rt(w),Rt(z);let K=r.length/3,lt=b.generateSideWallUV(n,r,K-6,K-3,K-2,K-1);j(lt[0]),j(lt[1]),j(lt[3]),j(lt[1]),j(lt[2]),j(lt[3])}function Rt(I){r.push(l[I*3+0]),r.push(l[I*3+1]),r.push(l[I*3+2])}function j(I){s.push(I.x),s.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Np(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Pc[r.type]().fromJSON(r)),new i(n,t.options)}},Dp={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new It(s,a),new It(o,l),new It(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],m=t[r*3],u=t[r*3+1],d=t[r*3+2],S=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new It(a,1-l),new It(c,1-p),new It(m,1-d),new It(S,1-g)]:[new It(o,1-l),new It(h,1-p),new It(u,1-d),new It(f,1-g)]}};function Np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _a=class i extends No{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},va=class i extends Ke{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Pe(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,p=new tt,m=new It,u=new tt,d=new tt,S=new tt,f=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,S.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,u.x=g*1,u.y=-f,u.z=g*0,d.copy(u),u.x+=S.x,u.y+=S.y,u.z+=S.z,u.normalize(),l.push(u.x,u.y,u.z),S.copy(d)}for(let b=0;b<=e;b++){let M=n+b*h*r,v=Math.sin(M),E=Math.cos(M);for(let y=0;y<=t.length-1;y++){p.x=t[y].x*v,p.y=t[y].y,p.z=t[y].x*E,a.push(p.x,p.y,p.z),m.x=b/e,m.y=y/(t.length-1),o.push(m.x,m.y);let _=l[3*y+0]*v,x=l[3*y+1],R=l[3*y+0]*E;c.push(_,x,R)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let v=M+b*t.length,E=v,y=v+t.length,_=v+t.length+1,x=v+1;s.push(E,y,x),s.push(_,x,y)}this.setIndex(s),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class i extends Ke{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,p=t/o,m=e/l,u=[],d=[],S=[],f=[];for(let g=0;g<h;g++){let b=g*m-a;for(let M=0;M<c;M++){let v=M*p-s;d.push(v,-b,0),S.push(0,0,1),f.push(M/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let M=b+c*g,v=b+c*(g+1),E=b+1+c*(g+1),y=b+1+c*g;u.push(M,v,y),u.push(v,E,y)}this.setIndex(u),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(S,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class i extends Ke{constructor(t=new li([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(s,3)),this.setAttribute("uv",new he(a,2));function c(h){let p=r.length/3,m=h.extractPoints(e),u=m.shape,d=m.holes;Ii.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,g=d.length;f<g;f++){let b=d[f];Ii.isClockWise(b)===!0&&(d[f]=b.reverse())}let S=Ii.triangulateShape(u,d);for(let f=0,g=d.length;f<g;f++){let b=d[f];u=u.concat(b)}for(let f=0,g=u.length;f<g;f++){let b=u[f];r.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let f=0,g=S.length;f<g;f++){let b=S[f],M=b[0]+p,v=b[1]+p,E=b[2]+p;n.push(M,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Up(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function Up(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function Br(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(fu(r))r.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(fu(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=Br(i[e]);for(let r in n)t[r]=n[r]}return t}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var ff={clone:Br,merge:Gn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(r.value);break;case"v2":this.uniforms[n].value=new It().fromArray(r.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new an().fromArray(r.value);break;case"m3":this.uniforms[n].value=new be().fromArray(r.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fr=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xa=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var dr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends dr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:s=t,o=2*e-n;break;case Ic:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,l=2*n-e;break;case Ic:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,u=this._weightNext,d=(n-e)/(r-e),S=d*d,f=S*d,g=-m*f+2*m*S-m*d,b=(1+m)*f+(-1.5-2*m)*S+(-.5+m)*d+1,M=(-1-u)*f+(1.5+u)*S+.5*d,v=u*f-u*S;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+b*a[c+E]+M*a[l+E]+v*a[p+E];return s}},Xo=class extends dr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),p=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*p+a[l+m]*h;return s}},Yo=class extends dr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends dr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let d=(n-e)/(r-e),S=1-d;for(let f=0;f!==o;++f)s[f]=a[c+f]*S+a[l+f]*d;return s}let m=o*2,u=t-1;for(let d=0;d!==o;++d){let S=a[c+d],f=a[l+d],g=u*m+d*2,b=p[g],M=p[g+1],v=t*m+d*2,E=h[v],y=h[v+1],_=kp(n,e,b,E,r);s[d]=df(_,S,M,y,f)}return s}};function df(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function zp(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function kp(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=df(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=zp(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ci=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),mo(t.settings)&&(n.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case vo:e=this.InterpolantFactoryMethodSmooth;break;case Ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return vo;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;mo(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;mo(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ye("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Rd(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let p=o*n,m=p-n,u=p+n;for(let d=0;d!==n;++d){let S=e[p+d];if(S!==e[m+d]||S!==e[u+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[p+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,mo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ro;var pr=class extends ci{constructor(t,e,n){super(t,e,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=qs;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};Jo.prototype.ValueTypeName="color";var Ko=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};Ko.prototype.ValueTypeName="number";var $o=class extends dr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(s,0,a,c-o,a,c,l);return s}},ya=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends ci{constructor(t,e,n){super(t,e,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=qs;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};qo.prototype.ValueTypeName="vector";var jo=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,m=c.length;p<m;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new jo,Qo=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tc=new qe,mu=new tt,gu=new tt,ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},go=new tt,_o=new ri,Ci=new tt,Sa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(go,_o,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(go,_o,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ar=new tt,_u=new It,vu=new It,kn=class extends Sa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ar.x,ar.y).multiplyScalar(-t/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-t/ar.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uc=class extends ba{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Ea=class extends xs{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wa=class extends Sa{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends ba{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rs=-90,ss=1,Ms=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(rs,ss,t,e);r.layers=this.layers,this.add(r);let s=new kn(rs,ss,t,e);s.layers=this.layers,this.add(s);let a=new kn(rs,ss,t,e);a.layers=this.layers,this.add(a);let o=new kn(rs,ss,t,e);o.layers=this.layers,this.add(o);let l=new kn(rs,ss,t,e);l.layers=this.layers,this.add(l);let c=new kn(rs,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,m,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},tl=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",Gp=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Vp="[^"+mh.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",gh),Wp=/(WCOD+)?/.source.replace("WCOD",Vp),Xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Zp=new RegExp("^"+Hp+Wp+Xp+Yp+"$"),Jp=["material","materials","bones","map"],Oc=class{constructor(t,e,n){let r=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=Zp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Jp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Oc;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var xu=new qe,Pr=class{constructor(t,e,n=0,r=1/0){this.ray=new Zi(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(yu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Bc(t[r],this,n,e);return n.sort(yu),n}};function yu(i,t){return i.distance-t.distance}function Bc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Bc(s[a],t,e,!0)}}var bs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var Ta=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function _h(i,t,e,n){let r=Kp(n);switch(e){case ih:return i*t;case ll:return i*t/r.components*r.byteLength;case cl:return i*t/r.components*r.byteLength;case _r:return i*t*2/r.components*r.byteLength;case hl:return i*t*2/r.components*r.byteLength;case rh:return i*t*3/r.components*r.byteLength;case Ai:return i*t*4/r.components*r.byteLength;case ul:return i*t*4/r.components*r.byteLength;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case _l:case xl:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case Da:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(i){switch(i){case Jn:case Qc:return{byteLength:1,components:1};case Ts:case th:case Ti:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case wi:case sl:case vi:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ff(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function nm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,p=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((u,d)=>u.start-d.start);let m=0;for(let u=1;u<p.length;u++){let d=p[m],S=p[u];S.start<=d.start+d.count+1?d.count=Math.max(d.count,S.start+S.count-d.start):(++m,p[m]=S)}p.length=m+1;for(let u=0,d=p.length;u<d;u++){let S=p[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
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
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:im,alphahash_pars_fragment:rm,alphamap_fragment:sm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:vm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:bm,color_pars_fragment:Sm,color_pars_vertex:Em,color_vertex:wm,common:Tm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Im,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Nm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Jm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:$m,lights_phong_fragment:qm,lights_phong_pars_fragment:jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:y0,normal_fragment_maps:M0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:E0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:Y0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:K0,transmission_fragment:$0,transmission_pars_fragment:q0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:rg,backgroundCube_frag:sg,cube_vert:ag,cube_frag:og,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:bg,meshnormal_frag:Sg,meshphong_vert:Eg,meshphong_frag:wg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Ig,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug},qt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ui={basic:{uniforms:Gn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Gn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Gn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Gn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Gn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new ue(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Gn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Gn([qt.points,qt.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Gn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Gn([qt.common,qt.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Gn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Gn([qt.sprite,qt.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Gn([qt.common,qt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Gn([qt.lights,qt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Ui.physical={uniforms:Gn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Vl={r:0,b:0,g:0},Fg=new qe,Of=new be;Of.set(-1,0,0,0,1,0,0,0,1);function Og(i,t,e,n,r,s){let a=new ue(0),o=r===!0?0:1,l,c,h=null,p=0,m=null;function u(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=t.get(M,v)}return M}function d(b){let M=!1,v=u(b);v===null?f(a,o):v&&v.isColor&&(f(v,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new Se(new Pn(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Br(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=ke.getTransfer(v.colorSpace)!==Je,(h!==v||p!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Se(new Ln(2,2),new Li({name:"BackgroundMaterial",uniforms:Br(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ke.getTransfer(v.colorSpace)!==Je,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,m=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,M){b.getRGB(Vl,ph(i)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:d,addToRenderList:S,dispose:g}}function Bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(A,F,Z,L,U){let H=!1,k=p(A,L,Z,F);s!==k&&(s=k,c(s.object)),H=u(A,L,Z,U),H&&d(A,L,Z,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(A,F,Z,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function p(A,F,Z,L){let U=L.wireframe===!0,H=n[F.id];H===void 0&&(H={},n[F.id]=H);let k=A.isInstancedMesh===!0?A.id:0,P=H[k];P===void 0&&(P={},H[k]=P);let B=P[Z.id];B===void 0&&(B={},P[Z.id]=B);let J=B[U];return J===void 0&&(J=m(l()),B[U]=J),J}function m(A){let F=[],Z=[],L=[];for(let U=0;U<e;U++)F[U]=0,Z[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:L,object:A,attributes:{},index:null}}function u(A,F,Z,L){let U=s.attributes,H=F.attributes,k=0,P=Z.getAttributes();for(let B in P)if(P[B].location>=0){let W=U[B],st=H[B];if(st===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(st=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(st=A.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function d(A,F,Z,L){let U={},H=F.attributes,k=0,P=Z.getAttributes();for(let B in P)if(P[B].location>=0){let W=H[B];W===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(W=A.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),U[B]=st,k++}s.attributes=U,s.attributesNum=k,s.index=L}function S(){let A=s.newAttributes;for(let F=0,Z=A.length;F<Z;F++)A[F]=0}function f(A){g(A,0)}function g(A,F){let Z=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;Z[A]=1,L[A]===0&&(i.enableVertexAttribArray(A),L[A]=1),U[A]!==F&&(i.vertexAttribDivisor(A,F),U[A]=F)}function b(){let A=s.newAttributes,F=s.enabledAttributes;for(let Z=0,L=F.length;Z<L;Z++)F[Z]!==A[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function M(A,F,Z,L,U,H,k){k===!0?i.vertexAttribIPointer(A,F,Z,U,H):i.vertexAttribPointer(A,F,Z,L,U,H)}function v(A,F,Z,L){S();let U=L.attributes,H=Z.getAttributes(),k=F.defaultAttributeValues;for(let P in H){let B=H[P];if(B.location>=0){let J=U[P];if(J===void 0&&(P==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),P==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let W=J.normalized,st=J.itemSize,ot=t.get(J);if(ot===void 0)continue;let G=ot.buffer,C=ot.type,X=ot.bytesPerElement,Q=C===i.INT||C===i.UNSIGNED_INT||J.gpuType===sl;if(J.isInterleavedBufferAttribute){let q=J.data,ct=q.isInterleavedBuffer===!0?q.stride:q.itemSize,dt=J.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let pt=0;pt<B.locationSize;pt++)g(B.location+pt,q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let pt=0;pt<B.locationSize;pt++)f(B.location+pt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let pt=0;pt<B.locationSize;pt++)M(B.location+pt,st/B.locationSize,C,W,ct*X,(dt+st/B.locationSize*pt)*X,Q)}else{if(J.isInstancedBufferAttribute){for(let q=0;q<B.locationSize;q++)g(B.location+q,J.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let q=0;q<B.locationSize;q++)f(B.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<B.locationSize;q++)M(B.location+q,st/B.locationSize,C,W,st*X,st/B.locationSize*q*X,Q)}}else if(k!==void 0){let W=k[P];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(B.location,W);break;case 3:i.vertexAttrib3fv(B.location,W);break;case 4:i.vertexAttrib4fv(B.location,W);break;default:i.vertexAttrib1fv(B.location,W)}}}}b()}function E(){R();for(let A in n){let F=n[A];for(let Z in F){let L=F[Z];for(let U in L){let H=L[U];for(let k in H)h(H[k].object),delete H[k];delete L[U]}}delete n[A]}}function y(A){if(n[A.id]===void 0)return;let F=n[A.id];for(let Z in F){let L=F[Z];for(let U in L){let H=L[U];for(let k in H)h(H[k].object),delete H[k];delete L[U]}}delete n[A.id]}function _(A){for(let F in n){let Z=n[F];for(let L in Z){let U=Z[L];if(U[A.id]===void 0)continue;let H=U[A.id];for(let k in H)h(H[k].object),delete H[k];delete U[A.id]}}}function x(A){for(let F in n){let Z=n[F],L=A.isInstancedMesh===!0?A.id:0,U=Z[L];if(U!==void 0){for(let H in U){let k=U[H];for(let P in k)h(k[P].object),delete k[P];delete U[H]}delete Z[L],Object.keys(Z).length===0&&delete n[F]}}}function R(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:f,disableUnusedAttributes:b}}function zg(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function kg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Jn&&_!==vi&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:y}}function Gg(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Hn,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let u=p.length!==0||m||n!==0||r;return r=m,n=p.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,m){e=h(p,m,0)},this.setState=function(p,m,u){let d=p.clippingPlanes,S=p.clipIntersection,f=p.clipShadows,g=i.get(p);if(!r||d===null||d.length===0||s&&!f)s?h(null):c();else{let b=s?0:n,M=b*4,v=g.clippingState||null;l.value=v,v=h(d,m,M,u);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,m,u,d){let S=p!==null?p.length:0,f=null;if(S!==0){if(f=l.value,d!==!0||f===null){let g=u+S*4,b=m.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,v=u;M!==S;++M,v+=4)a.copy(p[M]).applyMatrix4(b,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Ba=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new aa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:Br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Dr});s.uniforms.tEquirect.value=e;let a=new Se(r,s),o=e.minFilter;return e.minFilter===qi&&(e.minFilter=Wn),new Ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},mf=256,Vg=3,Hg=20,Bf=256,zf=16,Wg=3,Xg=new tt,Yg=new ue,Rs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Se(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=Xg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Yg));let f=new Ms(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=p,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=d,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mf,uh(t))}_fromTexture(t,e){t.mapping===Ur||t.mapping===ws?this._setSize(t.image.length===0?mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gf(t,!1,!1),n=Math.log2(t)-Vg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ur||t.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=Jg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Wg)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function gf(i,t,e){return new Ba(i,{minFilter:qi,generateMipmaps:t,type:Ti,colorSpace:js,depthBuffer:e})}function za(i,t,e){return new Li({name:i,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:e,side:Un,blending:Dr,depthTest:!1,depthWrite:!1})}function Zg(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function Jg(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function Kg(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function _f(){return za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(){return za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $g(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===nl||u===il)if(t.has(m)){let d=t.get(m).texture;return o(d,m.mapping)}else{let d=m.image;if(d&&d.height>0){let S=new Ba(d.height);return S.fromEquirectangularTexture(i,m),t.set(m,S),m.addEventListener("dispose",c),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,d=u===nl||u===il,S=u===Ur||u===ws;if(d||S){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Rs(i)),f=d?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let b=m.image;return d&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new Rs(i)),f=d?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function o(m,u){return u===nl?m.mapping=Ur:u===il&&(m.mapping=ws),m}function l(m){let u=0,d=6;for(let S=0;S<d;S++)m[S]!==void 0&&u++;return u===d}function c(m){let u=m.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ys("WebGLRenderer: "+n+" extension not supported."),r}}}function jg(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let S=s.get(d);S&&(t.remove(S),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(d){let S=d.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function p(d){let S=d.index,f=d.attributes.position,g=0;if(f===void 0)return;let b=S!==null?S.array.length:f.array.length/3-1,M=f.count>=65535?ra:ia,v=new M(Math.ceil(b/3)*6,1),E=v.array;if(S!==null){let _=S.array;g=S.version;for(let x=0,R=0;x<b;x+=3){let T=_[x+0],A=_[x+1],F=_[x+2];E[R++]=T,E[R++]=A,E[R++]=A,E[R++]=F,E[R++]=F,E[R++]=T}}else{g=f.version;for(let _=0,x=0;_<b;_+=3){let R=_+0,T=_+1,A=_+2;E[x++]=R,E[x++]=T,E[x++]=T,E[x++]=A,E[x++]=A,E[x++]=R}}v.version=g;let y=s.get(d);y&&t.remove(y),s.set(d,v)}function m(d){let S=s.get(d);if(S){let f=d.index;f!==null&&S.version<f.version&&p(d)}else p(d);return s.get(d)}function u(){for(let d in r){let S=r[d].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function Qg(i,t,e){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,s,p*a),e.update(m,n,1)}function c(p,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,p*a,u),e.update(m,n,u))}function h(p,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,u);let S=0;for(let f=0;f<u;f++)S+=m[f];e.update(S,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function e1(i,t,e){let n=new WeakMap,r=new an;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==p){let R=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",R)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),d===!0&&(M=2),S===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*E*4*p),_=new ea(y,v,E,p);_.type=vi,_.needsUpdate=!0;let x=M*4;for(let T=0;T<p;T++){let A=f[T],F=g[T],Z=b[T],L=v*E*4*T;for(let U=0;U<A.count;U++){let H=U*x;u===!0&&(r.fromBufferAttribute(A,U),y[L+H+0]=r.x,y[L+H+1]=r.y,y[L+H+2]=r.z,y[L+H+3]=0),d===!0&&(r.fromBufferAttribute(F,U),y[L+H+4]=r.x,y[L+H+5]=r.y,y[L+H+6]=r.z,y[L+H+7]=0),S===!0&&(r.fromBufferAttribute(Z,U),y[L+H+8]=r.x,y[L+H+9]=r.y,y[L+H+10]=r.z,y[L+H+11]=Z.itemSize===4?r.w:1)}}m={count:p,texture:_,size:new It(v,E)},n.set(o,m),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let d=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function n1(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,p=c.geometry,m=t.get(c,p);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i1={[Yc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Aa]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function r1(i,t,e,n,r,s){let a=new si(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ke;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let p=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Se(h,p),u=new wa(-1,1,1,-1,0,1),d=null,S=null,f=!1,g,b=null,M=[],v=!1;this.setSize=function(E,y){a.setSize(E,y),o!==null&&o.setSize(E,y),l!==null&&l.setSize(E,y);for(let _=0;_<M.length;_++){let x=M[_];x.setSize&&x.setSize(E,y)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let y=a.width,_=a.height;M.length>0&&o===null&&(o=new si(y,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new si(y,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let x=r===!0&&M.some(R=>R.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Ji(y,_),s===!0&&(c.format=ji,c.type=Fr)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let R=0;R<M.length;R++){let T=M[R];T.setSize&&T.setSize(y,_),x&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,y){if(f||E.toneMapping===Di&&M.length===0)return!1;if(b=y,y!==null){let _=y.width,x=y.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return v===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Di,!0},this.hasRenderPass=function(){return v},this.end=function(E,y){E.toneMapping=g,f=!0;let _=a,x=o;for(let R=0;R<M.length;R++){let T=M[R];T.enabled!==!1&&(T.render(E,x,_,y),T.needsSwap!==!1&&(_=x,x=x===o?l:o))}if(d!==E.outputColorSpace||S!==E.toneMapping){d=E.outputColorSpace,S=E.toneMapping,p.defines={},ke.getTransfer(d)===Je&&(p.defines.SRGB_TRANSFER="");let R=i1[S];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(b),E.render(m,u),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var kf=new Xn,Gf=new Ji(1,1),Vf=new la(1),Hf=new ea,Wf=new Po,Xf=new aa,xf=[],yf=[],Mf=new Float32Array(16),bf=new Float32Array(9),Sf=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=xf[r];if(s===void 0&&(s=new Float32Array(r),xf[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=yf[t];e===void 0&&(e=new Int32Array(t),yf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),En(e,n)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),En(e,n)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(Sn(e,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),En(e,n)}}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function g1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function Yl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function y1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Yl(Gf):s=kf,e.setTexture2D(t||s,r)}function M1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Wf,r)}function b1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Yl(Vf):s=Xf,e.setTextureCube(t||s,r)}function S1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Hf,r)}function E1(i){switch(i){case 5126:return s1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}function w1(i,t){i.uniform1fv(this.addr,t)}function T1(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function A1(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function R1(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function C1(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I1(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P1(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function N1(i,t){i.uniform3iv(this.addr,t)}function U1(i,t){i.uniform4iv(this.addr,t)}function F1(i,t){i.uniform1uiv(this.addr,t)}function O1(i,t){i.uniform2uiv(this.addr,t)}function B1(i,t){i.uniform3uiv(this.addr,t)}function z1(i,t){i.uniform4uiv(this.addr,t)}function k1(i,t,e){let n=this.cache,r=t.length,s=Xl(e,r);Sn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yl(Gf):a=kf;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function G1(i,t,e){let n=this.cache,r=t.length,s=Xl(e,r);Sn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Wf,s[a])}function V1(i,t,e){let n=this.cache,r=t.length,s=Xl(e,r);Sn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yl(Vf):a=Xf;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function H1(i,t,e){let n=this.cache,r=t.length,s=Xl(e,r);Sn(n,s)||(i.uniform1iv(this.addr,s),En(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Hf,s[a])}function W1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}},Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function X1(i,t,e){let n=i.name,r=n.length;for(vh.lastIndex=0;;){let s=vh.exec(n),a=vh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ef(e,c===void 0?new yh(o,i,t):new Mh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new bh(o),Ef(e,p)),e=p}}}var As=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);X1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Y1=37297,Z1=0;function J1(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tf=new be;function K1(i){ke._getMatrix(Tf,ke.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Af(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+J1(i.getShaderSource(t),o)}else return s}function $1(i,t){let e=K1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q1={[Yc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[Aa]:"ACESFilmic",[$c]:"AgX",[qc]:"Neutral",[Kc]:"Custom"};function j1(i,t){let e=q1[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new tt;function Q1(){ke.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function e_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Oa(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(i_,r_)}function r_(i,t){let e=Fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(s_,a_)}function a_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var o_={[Lr]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function l_(i){return o_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[ws]:"ENVMAP_MODE_REFRACTION"};function h_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[el]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function f_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u_[i.combine]||"ENVMAP_BLENDING_NONE"}function d_(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=l_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h_(e),p=f_(e),m=t_(e),u=e_(s),d=r.createProgram(),S,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Oa).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Oa).join(`
`),f.length>0&&(f+=`
`)):(S=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),f=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Fe.tonemapping_pars_fragment:"",e.toneMapping!==Di?j1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,$1("linearToOutputTexel",e.outputColorSpace),Q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Sh(a),a=Rf(a,e),a=Cf(a,e),o=Sh(o),o=Rf(o,e),o=Cf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=g+S+a,M=g+f+o,v=wf(r,r.VERTEX_SHADER,b),E=wf(r,r.FRAGMENT_SHADER,M);r.attachShader(d,v),r.attachShader(d,E),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function y(T){if(i.debug.checkShaderErrors){let A=r.getProgramInfoLog(d)||"",F=r.getShaderInfoLog(v)||"",Z=r.getShaderInfoLog(E)||"",L=A.trim(),U=F.trim(),H=Z.trim(),k=!0,P=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,v,E);else{let B=Af(r,v,"vertex"),J=Af(r,E,"fragment");ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+B+`
`+J)}else L!==""?ve("WebGLProgram: Program Info Log:",L):(U===""||H==="")&&(P=!1);P&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:U,prefix:S},fragmentShader:{log:H,prefix:f}})}r.deleteShader(v),r.deleteShader(E),_=new As(r,d),x=n_(r,d)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(d,Y1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=E,this}var p_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(i){return i===_r||i===Da||i===Na}function g_(i,t,e,n,r,s){let a=new ds,o=new Eh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,x,R,T,A,F){let Z=T.fog,L=A.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||U,H),P=m[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&ve("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=J!==void 0?J.length:0,st=0;L.morphAttributes.position!==void 0&&(st=1),L.morphAttributes.normal!==void 0&&(st=2),L.morphAttributes.color!==void 0&&(st=3);let ot,G,C,X;if(P){let Jt=Ui[P];ot=Jt.vertexShader,G=Jt.fragmentShader}else{ot=_.vertexShader,G=_.fragmentShader;let Jt=o.getVertexShaderStage(_),Me=o.getFragmentShaderStage(_);o.update(_,Jt,Me),C=Jt.id,X=Me.id}let Q=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ct=A.isInstancedMesh===!0,dt=A.isBatchedMesh===!0,pt=!!_.map,Rt=!!_.matcap,j=!!k,I=j&&k.isPMREMTexture===!0,V=!!_.aoMap,w=!!_.lightMap,z=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,lt=!!_.displacementMap,gt=!!_.emissiveMap,xt=!!_.metalnessMap,Ct=!!_.roughnessMap,Pt=_.anisotropy>0,$=_.clearcoat>0,Ee=_.diffuseRoughness>0,Dt=_.dispersion>0,re=_.retroreflectivity>0,zt=_.iridescence>0,We=_.sheen>0,se=_.transmission>0,_e=Pt&&!!_.anisotropyMap,Y=$&&!!_.clearcoatMap,D=$&&!!_.clearcoatNormalMap,mt=$&&!!_.clearcoatRoughnessMap,Nt=Ee&&!!_.diffuseRoughnessMap,Tt=zt&&!!_.iridescenceMap,Bt=zt&&!!_.iridescenceThicknessMap,kt=We&&!!_.sheenColorMap,Mt=We&&!!_.sheenRoughnessMap,St=!!_.specularMap,Xt=!!_.specularColorMap,it=!!_.specularIntensityMap,wt=se&&!!_.transmissionMap,bt=se&&!!_.thicknessMap,Ht=!!_.gradientMap,Ot=!!_.alphaMap,Wt=_.alphaTest>0,fe=!!_.alphaHash,Ie=!!_.extensions,Ft=Di;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let pe=I?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ae={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:ot,fragmentShader:G,defines:_.defines,customVertexShaderID:C,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:dt,batchingColor:dt&&A._colorsTexture!==null,instancing:ct,instancingColor:ct&&A.instanceColor!==null,instancingMorph:ct&&A.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:pt,matcap:Rt,envMap:j,envMapMode:j&&k.mapping,envMapPMREM:I,envMapMaxLod:I?pe.length-1:null,envMapSize:I?pe[0].width:null,aoMap:V,lightMap:w,bumpMap:z,normalMap:K,displacementMap:lt,emissiveMap:gt,normalMapObjectSpace:K&&_.normalMapType===Yu,normalMapTangentSpace:K&&_.normalMapType===Ua,packedNormalMap:K&&_.normalMapType===Ua&&m_(_.normalMap.format),metalnessMap:xt,roughnessMap:Ct,anisotropy:Pt,anisotropyMap:_e,clearcoat:$,clearcoatMap:Y,clearcoatNormalMap:D,clearcoatRoughnessMap:mt,diffuseRoughness:Ee,diffuseRoughnessMap:Nt,dispersion:Dt,retroreflection:re,iridescence:zt,iridescenceMap:Tt,iridescenceThicknessMap:Bt,sheen:We,sheenColorMap:kt,sheenRoughnessMap:Mt,specularMap:St,specularColorMap:Xt,specularIntensityMap:it,transmission:se,transmissionMap:wt,thicknessMap:bt,gradientMap:Ht,opaque:_.transparent===!1&&_.blending===Es&&_.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Wt,alphaHash:fe,combine:_.combine,mapUv:pt&&u(_.map.channel),aoMapUv:V&&u(_.aoMap.channel),lightMapUv:w&&u(_.lightMap.channel),bumpMapUv:z&&u(_.bumpMap.channel),normalMapUv:K&&u(_.normalMap.channel),displacementMapUv:lt&&u(_.displacementMap.channel),emissiveMapUv:gt&&u(_.emissiveMap.channel),metalnessMapUv:xt&&u(_.metalnessMap.channel),roughnessMapUv:Ct&&u(_.roughnessMap.channel),anisotropyMapUv:_e&&u(_.anisotropyMap.channel),clearcoatMapUv:Y&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:D&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Tt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&u(_.sheenRoughnessMap.channel),specularMapUv:St&&u(_.specularMap.channel),specularColorMapUv:Xt&&u(_.specularColorMap.channel),specularIntensityMapUv:it&&u(_.specularIntensityMap.channel),transmissionMapUv:wt&&u(_.transmissionMap.channel),thicknessMapUv:bt&&u(_.thicknessMap.channel),alphaMapUv:Ot&&u(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(K||Pt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(pt||Ot),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:q,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:st,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:F.filter(Jt=>Jt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:pt&&_.map.isVideoTexture===!0&&ke.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&ke.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ge,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&_.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function S(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)x.push(R),x.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(f(x,_),g(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function f(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function g(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let x=m[_.type],R;if(x){let T=Ui[x];R=ff.clone(T.uniforms)}else R=_.uniforms;return R}function M(_,x){let R=h.get(x);return R!==void 0?++R.usedTimes:(R=new d_(i,x,_,r),c.push(R),h.set(x,R)),R}function v(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function y(){o.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:b,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function __(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function v_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Df(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,d,S,f,g){let b=i[t];return b===void 0?(b={id:m.id,object:m,geometry:u,material:d,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:f,group:g},i[t]=b):(b.id=m.id,b.object=m,b.geometry=u,b.material=d,b.materialVariant=a(m),b.groupOrder=S,b.renderOrder=m.renderOrder,b.z=f,b.group=g),t++,b}function l(m,u,d,S,f,g,b){b.reversedDepth===!0&&(f=-f);let M=o(m,u,d,S,f,g);d.transmission>0?n.push(M):d.transparent===!0?r.push(M):e.push(M)}function c(m,u,d,S,f,g){let b=o(m,u,d,S,f,g);d.transmission>0?n.unshift(b):d.transparent===!0?r.unshift(b):e.unshift(b)}function h(m,u){e.length>1&&e.sort(m||v_),n.length>1&&n.sort(u||Lf),r.length>1&&r.sort(u||Lf)}function p(){for(let m=t,u=i.length;m<u;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:p,sort:h}}function x_(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new Df,i.set(n,[a])):r>=s.length?(a=new Df,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new ue};break;case"SpotLight":e={position:new tt,direction:new tt,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b_=0;function S_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E_(i){let t=new y_,e=M_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new tt);let r=new tt,s=new qe,a=new qe;function o(c){let h=0,p=0,m=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,d=0,S=0,f=0,g=0,b=0,M=0,v=0,E=0,y=0,_=0,x=0,R=0,T=0;c.sort(S_);for(let F=0,Z=c.length;F<Z;F++){let L=c[F],U=L.color,H=L.intensity,k=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===_r?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*H,p+=U.g*H,m+=U.b*H;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],H);T++}else if(L.isSunLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[d]=W,n.sunShadowMap[d]=P;let st=J.getViewportCount();for(let ot=0;ot<st;ot++)n.sunShadowMatrix[S+ot]=J.getMatrix(ot),n.sunShadowCascade[S+ot]=J._cascadeData[ot];S+=st,d++}n.sun[u]=B,u++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=L.shadow.matrix,E++}n.directional[f]=B,f++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(U).multiplyScalar(H),B.distance=k,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[b]=B;let J=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,J.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[b]=J.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=P,_++}b++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(U).multiplyScalar(H),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=B,M++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let J=L.shadow,W=e.get(L);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=B,g++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(H),B.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[v]=B,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=m;let A=n.hash;(A.sunLength!==u||A.directionalLength!==f||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==d||A.numDirectionalShadows!==E||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==x||A.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=f,n.spot.length=b,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-R,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,A.sunLength=u,A.directionalLength=f,A.pointLength=g,A.spotLength=b,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=d,A.numDirectionalShadows=E,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=x,A.numLightProbes=T,n.version=b_++)}function l(c,h){let p=0,m=0,u=0,d=0,S=0,f=0,g=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let v=c[b];if(v.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),p++}else if(v.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function Nf(i){let t=new E_(i),e=[],n=[],r=[];function s(p){h.camera=p,e.length=0,n.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),r.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function w_(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Nf(i),t.set(r,[o])):s>=a.length?(o=new Nf(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,R_=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],C_=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Uf=new qe,Fa=new tt,xh=new tt;function I_(i,t,e){let n=new cr,r=new It,s=new It,a=new an,o=new Vo,l=new Ho,c={},h=e.maxTextureSize,p={[gr]:Un,[Un]:gr,[ge]:ge},m=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let d=new Ke;d.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Se(d,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let g=this.type;this.render=function(y,_,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===Su&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Dr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Z=g!==this.type;Z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=y.length;L<U;L++){let H=y[L],k=H.shadow;if(k===void 0){ve("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let P=k.getFrameExtents();r.multiply(P),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/P.x),r.x=s.x*P.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/P.y),r.y=s.y*P.y,k.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||Z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ss){if(H.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new si(r.x,r.y,{format:_r,type:Ti,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Ji(r.x,r.y,vi),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In}else H.isPointLight?(k.map=new Ba(r.x),k.map.depthTexture=new la(r.x,wi)):(k.map=new si(r.x,r.y),k.map.depthTexture=new Ji(r.x,r.y,wi)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Xi,this.type===Lr?(k.map.depthTexture.compareFunction=B?ah:sh,k.map.depthTexture.minFilter=Wn,k.map.depthTexture.magFilter=Wn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,x);let W=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let st=0;st<J;st++){let ot=k.getCamera(st);if(H.isPointLight){let G=k.camera,C=k.matrix,X=H.distance||G.far;X!==G.far&&(G.far=X,G.updateProjectionMatrix()),Fa.setFromMatrixPosition(H.matrixWorld),G.position.copy(Fa),xh.copy(G.position),xh.add(R_[st]),G.up.copy(C_[st]),G.lookAt(xh),G.updateMatrixWorld(),C.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Uf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Uf,G.coordinateSystem,G.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,st),i.clear();else{st===0&&(i.setRenderTarget(k.map),i.clear());let G=k.getViewport(st);a.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),F.viewport(a)}n=k.getFrustum(st),v(_,x,ot,H,W,this.type)}k.isPointLightShadow!==!0&&this.type===Ss&&b(k,x),k.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(R,T,A)};function b(y,_){let x=t.update(S);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new si(r.x,r.y,{format:_r,type:Ti}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,x,m,S,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,x,u,S,null)}function M(y,_,x,R){let T=null,A=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)T=A;else if(T=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=T.uuid,Z=_.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let U=L[Z];U===void 0&&(U=T.clone(),L[Z]=U,_.addEventListener("dispose",E)),T=U}if(T.visible=_.visible,T.wireframe=_.wireframe,R===Ss?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:p[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,x.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=x}return T}function v(y,_,x,R,T,A){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&A===Ss)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let L=t.update(y),U=y.material;if(Array.isArray(U)){let H=L.groups;for(let k=0,P=H.length;k<P;k++){let B=H[k],J=U[B.materialIndex];if(J&&J.visible){let W=M(y,J,R,A);y.onBeforeShadow(i,y,_,x,L,W,B),i.renderBufferDirect(x,null,L,W,y,B),y.onAfterShadow(i,y,_,x,L,W,B)}}}else if(U.visible){let H=M(y,U,R,A);y.onBeforeShadow(i,y,_,x,L,H,null),i.renderBufferDirect(x,null,L,H,y,null),y.onAfterShadow(i,y,_,x,L,H,null)}}let Z=y.children;for(let L=0,U=Z.length;L<U;L++)v(Z[L],_,x,R,T,A)}function E(y){y.target.removeEventListener("dispose",E);for(let x in c){let R=c[x],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function P_(i,t){function e(){let it=!1,wt=new an,bt=null,Ht=new an(0,0,0,0);return{setMask:function(Ot){bt!==Ot&&!it&&(i.colorMask(Ot,Ot,Ot,Ot),bt=Ot)},setLocked:function(Ot){it=Ot},setClear:function(Ot,Wt,fe,Ie,Ft){Ft===!0&&(Ot*=Ie,Wt*=Ie,fe*=Ie),wt.set(Ot,Wt,fe,Ie),Ht.equals(wt)===!1&&(i.clearColor(Ot,Wt,fe,Ie),Ht.copy(wt))},reset:function(){it=!1,bt=null,Ht.set(-1,0,0,0)}}}function n(){let it=!1,wt=!1,bt=null,Ht=null,Ot=null;return{setReversed:function(Wt){if(wt!==Wt){let fe=t.get("EXT_clip_control");Wt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),wt=Wt;let Ie=Ot;Ot=null,this.setClear(Ie)}},getReversed:function(){return wt},setTest:function(Wt){Wt?q(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Wt){bt!==Wt&&!it&&(i.depthMask(Wt),bt=Wt)},setFunc:function(Wt){if(wt&&(Wt=rf[Wt]),Ht!==Wt){switch(Wt){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ht=Wt}},setLocked:function(Wt){it=Wt},setClear:function(Wt){Ot!==Wt&&(Ot=Wt,wt&&(Wt=1-Wt),i.clearDepth(Wt))},reset:function(){it=!1,bt=null,Ht=null,Ot=null,wt=!1}}}function r(){let it=!1,wt=null,bt=null,Ht=null,Ot=null,Wt=null,fe=null,Ie=null,Ft=null;return{setTest:function(pe){it||(pe?q(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(pe){wt!==pe&&!it&&(i.stencilMask(pe),wt=pe)},setFunc:function(pe,Ae,Jt){(bt!==pe||Ht!==Ae||Ot!==Jt)&&(i.stencilFunc(pe,Ae,Jt),bt=pe,Ht=Ae,Ot=Jt)},setOp:function(pe,Ae,Jt){(Wt!==pe||fe!==Ae||Ie!==Jt)&&(i.stencilOp(pe,Ae,Jt),Wt=pe,fe=Ae,Ie=Jt)},setLocked:function(pe){it=pe},setClear:function(pe){Ft!==pe&&(i.clearStencil(pe),Ft=pe)},reset:function(){it=!1,wt=null,bt=null,Ht=null,Ot=null,Wt=null,fe=null,Ie=null,Ft=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},p={},m={},u=new WeakMap,d=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new ue(0,0,0),R=0,T=!1,A=null,F=null,Z=null,L=null,U=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,P=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=P>=1):B.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=P>=2);let J=null,W={},st=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),G=new an().fromArray(st),C=new an().fromArray(ot);function X(it,wt,bt,Ht){let Ot=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(it,Wt),i.texParameteri(it,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(it,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<bt;fe++)it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(wt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Wt}let Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(os),z(!1),K(kc),q(i.CULL_FACE),V(Dr);function q(it){h[it]!==!0&&(i.enable(it),h[it]=!0)}function ct(it){h[it]!==!1&&(i.disable(it),h[it]=!1)}function dt(it,wt){return m[it]!==wt?(i.bindFramebuffer(it,wt),m[it]=wt,it===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=wt),it===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function pt(it,wt){let bt=d,Ht=!1;if(it){bt=u.get(wt),bt===void 0&&(bt=[],u.set(wt,bt));let Ot=it.textures;if(bt.length!==Ot.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,fe=Ot.length;Wt<fe;Wt++)bt[Wt]=i.COLOR_ATTACHMENT0+Wt;bt.length=Ot.length,Ht=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ht=!0);Ht&&i.drawBuffers(bt)}function Rt(it){return S!==it?(i.useProgram(it),S=it,!0):!1}let j={[Nr]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};j[Au]=i.MIN,j[Ru]=i.MAX;let I={[Cu]:i.ZERO,[Iu]:i.ONE,[Pu]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Ou]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Bu]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function V(it,wt,bt,Ht,Ot,Wt,fe,Ie,Ft,pe){if(it===Dr){f===!0&&(ct(i.BLEND),f=!1);return}if(f===!1&&(q(i.BLEND),f=!0),it!==Eu){if(it!==g||pe!==T){if((b!==Nr||E!==Nr)&&(i.blendEquation(i.FUNC_ADD),b=Nr,E=Nr),pe)switch(it){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",it);break}else switch(it){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",it);break}M=null,v=null,y=null,_=null,x.set(0,0,0),R=0,g=it,T=pe}return}Ot=Ot||wt,Wt=Wt||bt,fe=fe||Ht,(wt!==b||Ot!==E)&&(i.blendEquationSeparate(j[wt],j[Ot]),b=wt,E=Ot),(bt!==M||Ht!==v||Wt!==y||fe!==_)&&(i.blendFuncSeparate(I[bt],I[Ht],I[Wt],I[fe]),M=bt,v=Ht,y=Wt,_=fe),(Ie.equals(x)===!1||Ft!==R)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Ft),x.copy(Ie),R=Ft),g=it,T=!1}function w(it,wt){it.side===ge?ct(i.CULL_FACE):q(i.CULL_FACE);let bt=it.side===Un;wt&&(bt=!bt),z(bt),it.blending===Es&&it.transparent===!1?V(Dr):V(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),a.setFunc(it.depthFunc),a.setTest(it.depthTest),a.setMask(it.depthWrite),s.setMask(it.colorWrite);let Ht=it.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(it.stencilWriteMask),o.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),o.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),gt(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(it){A!==it&&(it?i.frontFace(i.CW):i.frontFace(i.CCW),A=it)}function K(it){it!==Mu?(q(i.CULL_FACE),it!==F&&(it===kc?i.cullFace(i.BACK):it===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),F=it}function lt(it){it!==Z&&(k&&i.lineWidth(it),Z=it)}function gt(it,wt,bt){it?(q(i.POLYGON_OFFSET_FILL),(L!==wt||U!==bt)&&(L=wt,U=bt,a.getReversed()&&(wt=-wt,bt=-bt),i.polygonOffset(wt,bt))):ct(i.POLYGON_OFFSET_FILL)}function xt(it){it?q(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Ct(it){it===void 0&&(it=i.TEXTURE0+H-1),J!==it&&(i.activeTexture(it),J=it)}function Pt(it,wt,bt){bt===void 0&&(J===null?bt=i.TEXTURE0+H-1:bt=J);let Ht=W[bt];Ht===void 0&&(Ht={type:void 0,texture:void 0},W[bt]=Ht),(Ht.type!==it||Ht.texture!==wt)&&(J!==bt&&(i.activeTexture(bt),J=bt),i.bindTexture(it,wt||Q[it]),Ht.type=it,Ht.texture=wt)}function $(){let it=W[J];it!==void 0&&it.type!==void 0&&(i.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Ee(){try{i.compressedTexImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function re(){try{i.texSubImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function zt(){try{i.texSubImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function _e(){try{i.texStorage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function Y(){try{i.texStorage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function D(){try{i.texImage2D(...arguments)}catch(it){ye("WebGLState:",it)}}function mt(){try{i.texImage3D(...arguments)}catch(it){ye("WebGLState:",it)}}function Nt(it){return p[it]!==void 0?p[it]:i.getParameter(it)}function Tt(it,wt){p[it]!==wt&&(i.pixelStorei(it,wt),p[it]=wt)}function Bt(it){G.equals(it)===!1&&(i.scissor(it.x,it.y,it.z,it.w),G.copy(it))}function kt(it){C.equals(it)===!1&&(i.viewport(it.x,it.y,it.z,it.w),C.copy(it))}function Mt(it,wt){let bt=c.get(wt);bt===void 0&&(bt=new WeakMap,c.set(wt,bt));let Ht=bt.get(it);Ht===void 0&&(Ht=i.getUniformBlockIndex(wt,it.name),i.uniformBlockBinding(wt,Ht,Ht),bt.set(it,Ht))}function St(it,wt,bt){let Ot=c.get(wt).get(it);l[Ot]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,bt),l[Ot]=bt)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},J=null,W={},m={},l={},u=new WeakMap,d=[],S=null,f=!1,g=null,b=null,M=null,v=null,E=null,y=null,_=null,x=new ue(0,0,0),R=0,T=!1,A=null,F=null,Z=null,L=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:q,disable:ct,bindFramebuffer:dt,drawBuffers:pt,useProgram:Rt,setBlending:V,setMaterial:w,setFlipSided:z,setCullFace:K,setLineWidth:lt,setPolygonOffset:gt,setScissorTest:xt,activeTexture:Ct,bindTexture:Pt,unbindTexture:$,compressedTexImage2D:Ee,compressedTexImage3D:Dt,texImage2D:D,texImage3D:mt,pixelStorei:Tt,getParameter:Nt,updateUBOMapping:Mt,uniformBlockBinding:St,texStorage2D:_e,texStorage3D:Y,texSubImage2D:re,texSubImage3D:zt,compressedTexSubImage2D:We,compressedTexSubImage3D:se,scissor:Bt,viewport:kt,reset:Xt}}function L_(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,p=new Set,m,u=new WeakMap,d=new Set,S=new FinalizationRegistry(Y=>d.delete(Y)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,D){return f?new OffscreenCanvas(Y,D):ta("canvas")}function b(Y,D,mt){let Nt=1,Tt=_e(Y);if((Tt.width>mt||Tt.height>mt)&&(Nt=mt/Math.max(Tt.width,Tt.height)),Nt<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Bt=Math.floor(Nt*Tt.width),kt=Math.floor(Nt*Tt.height);m===void 0&&(m=g(Bt,kt));let Mt=D?g(Bt,kt):m;return Mt.width=Bt,Mt.height=kt,Mt.getContext("2d").drawImage(Y,0,0,Bt,kt),ve("WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+Bt+"x"+kt+")."),Mt}else return"data"in Y&&ve("WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),Y;return Y}function M(Y){return Y.generateMipmaps}function v(Y){i.generateMipmap(Y)}function E(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(Y,D,mt,Nt,Tt,Bt=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let kt;Nt&&(kt=t.get("EXT_texture_norm16"),kt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=D;if(D===i.RED&&(mt===i.FLOAT&&(Mt=i.R32F),mt===i.HALF_FLOAT&&(Mt=i.R16F),mt===i.UNSIGNED_BYTE&&(Mt=i.R8),mt===i.UNSIGNED_SHORT&&kt&&(Mt=kt.R16_EXT),mt===i.SHORT&&kt&&(Mt=kt.R16_SNORM_EXT)),D===i.RED_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.R8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.R16UI),mt===i.UNSIGNED_INT&&(Mt=i.R32UI),mt===i.BYTE&&(Mt=i.R8I),mt===i.SHORT&&(Mt=i.R16I),mt===i.INT&&(Mt=i.R32I)),D===i.RG&&(mt===i.FLOAT&&(Mt=i.RG32F),mt===i.HALF_FLOAT&&(Mt=i.RG16F),mt===i.UNSIGNED_BYTE&&(Mt=i.RG8),mt===i.UNSIGNED_SHORT&&kt&&(Mt=kt.RG16_EXT),mt===i.SHORT&&kt&&(Mt=kt.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),mt===i.UNSIGNED_INT&&(Mt=i.RG32UI),mt===i.BYTE&&(Mt=i.RG8I),mt===i.SHORT&&(Mt=i.RG16I),mt===i.INT&&(Mt=i.RG32I)),D===i.RGB_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),mt===i.UNSIGNED_INT&&(Mt=i.RGB32UI),mt===i.BYTE&&(Mt=i.RGB8I),mt===i.SHORT&&(Mt=i.RGB16I),mt===i.INT&&(Mt=i.RGB32I)),D===i.RGBA_INTEGER&&(mt===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),mt===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),mt===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),mt===i.BYTE&&(Mt=i.RGBA8I),mt===i.SHORT&&(Mt=i.RGBA16I),mt===i.INT&&(Mt=i.RGBA32I)),D===i.RGB&&(mt===i.UNSIGNED_SHORT&&kt&&(Mt=kt.RGB16_EXT),mt===i.SHORT&&kt&&(Mt=kt.RGB16_SNORM_EXT),mt===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),mt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),D===i.RGBA){let St=Bt?Qs:ke.getTransfer(Tt);mt===i.FLOAT&&(Mt=i.RGBA32F),mt===i.HALF_FLOAT&&(Mt=i.RGBA16F),mt===i.UNSIGNED_BYTE&&(Mt=St===Je?i.SRGB8_ALPHA8:i.RGBA8),mt===i.UNSIGNED_SHORT&&kt&&(Mt=kt.RGBA16_EXT),mt===i.SHORT&&kt&&(Mt=kt.RGBA16_SNORM_EXT),mt===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),mt===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function _(Y,D){let mt;return Y?D===null||D===wi||D===Fr?mt=i.DEPTH24_STENCIL8:D===vi?mt=i.DEPTH32F_STENCIL8:D===Ts&&(mt=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===wi||D===Fr?mt=i.DEPTH_COMPONENT24:D===vi?mt=i.DEPTH_COMPONENT32F:D===Ts&&(mt=i.DEPTH_COMPONENT16),mt}function x(Y,D){return M(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==In&&Y.minFilter!==Wn?Math.log2(Math.max(D.width,D.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?D.mipmaps.length:1}function R(Y){let D=new WeakRef(Y);n.get(Y).__ref=D,d.add(D),S.register(Y,D,D)}function T(Y){let D=n.get(Y).__ref;D!==void 0&&(d.delete(D),S.unregister(D))}function A(Y){Z(Y.target)}function F(Y){L(Y.target)}function Z(Y){Y.removeEventListener("dispose",A),T(Y),H(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&p.delete(Y)}function L(Y){Y.removeEventListener("dispose",F),T(Y),P(Y)}function U(){for(let Y of d){let D=Y.deref();D!==void 0&&(D.isRenderTarget===!0?L(D):Z(D))}d.clear(),p.clear()}function H(Y){let D=n.get(Y);if(D.__webglInit===void 0)return;let mt=Y.source,Nt=u.get(mt);if(Nt){let Tt=Nt[D.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&k(Y),Object.keys(Nt).length===0&&u.delete(mt)}n.remove(Y)}function k(Y){let D=n.get(Y);i.deleteTexture(D.__webglTexture);let mt=Y.source,Nt=u.get(mt);delete Nt[D.__cacheKey],a.memory.textures--}function P(Y){let D=n.get(Y);D.__depthDisposeCallback&&D.__depthDisposeCallback();let mt=Y.depthTexture;if(mt&&mt.renderTarget===Y&&Z(mt),Y.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(D.__webglFramebuffer[Tt]))for(let Bt=0;Bt<D.__webglFramebuffer[Tt].length;Bt++)i.deleteFramebuffer(D.__webglFramebuffer[Tt][Bt]);else i.deleteFramebuffer(D.__webglFramebuffer[Tt]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[Tt])}else{if(Array.isArray(D.__webglFramebuffer))for(let Tt=0;Tt<D.__webglFramebuffer.length;Tt++)i.deleteFramebuffer(D.__webglFramebuffer[Tt]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Tt=0;Tt<D.__webglColorRenderbuffer.length;Tt++)D.__webglColorRenderbuffer[Tt]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[Tt]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Nt=Y.textures;for(let Tt=0,Bt=Nt.length;Tt<Bt;Tt++){let kt=n.get(Nt[Tt]);kt.__webglTexture&&(i.deleteTexture(kt.__webglTexture),a.memory.textures--),n.remove(Nt[Tt])}n.remove(Y)}let B=0;function J(){B=0}function W(){return B}function st(Y){B=Y}function ot(){let Y=B;return Y>=r.maxTextures&&ve("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,Y}function G(Y){let D=[];return D.push(Y.wrapS),D.push(Y.wrapT),D.push(Y.wrapR||0),D.push(Y.magFilter),D.push(Y.minFilter),D.push(Y.anisotropy),D.push(Y.internalFormat),D.push(Y.format),D.push(Y.type),D.push(Y.generateMipmaps),D.push(Y.mipmapsAutoUpdate),D.push(Y.premultiplyAlpha),D.push(Y.flipY),D.push(Y.unpackAlignment),D.push(Y.colorSpace),D.join()}function C(Y,D){let mt=n.get(Y);if(Y.isVideoTexture&&We(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&mt.__version!==Y.version){let Nt=Y.image;if(Nt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{w(mt,Y,D);return}}else Y.isExternalTexture&&(mt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture,i.TEXTURE0+D)}function X(Y,D){let mt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&mt.__version!==Y.version){w(mt,Y,D);return}else Y.isExternalTexture&&(mt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,mt.__webglTexture,i.TEXTURE0+D)}function Q(Y,D){let mt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&mt.__version!==Y.version){w(mt,Y,D);return}e.bindTexture(i.TEXTURE_3D,mt.__webglTexture,i.TEXTURE0+D)}function q(Y,D){let mt=n.get(Y);if(Y.version>0&&mt.__version!==Y.version){z(mt,Y,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture,i.TEXTURE0+D)}let ct={[ls]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},dt={[In]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[Ra]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[rl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},pt={[Ju]:i.NEVER,[oh]:i.ALWAYS,[Ku]:i.LESS,[sh]:i.LEQUAL,[$u]:i.EQUAL,[ah]:i.GEQUAL,[qu]:i.GREATER,[ju]:i.NOTEQUAL};function Rt(Y,D){if(D.type===vi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Wn||D.magFilter===rl||D.magFilter===Ra||D.magFilter===qi||D.minFilter===Wn||D.minFilter===rl||D.minFilter===Ra||D.minFilter===qi)&&ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,ct[D.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,ct[D.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,ct[D.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,dt[D.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,dt[D.minFilter]),D.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,pt[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===In||D.minFilter!==Ra&&D.minFilter!==qi||D.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function j(Y,D){let mt=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,D.addEventListener("dispose",A),R(D));let Nt=D.source,Tt=u.get(Nt);Tt===void 0&&(Tt={},u.set(Nt,Tt));let Bt=G(D);if(Bt!==Y.__cacheKey){Tt[Bt]===void 0&&(Tt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,mt=!0),Tt[Bt].usedTimes++;let kt=Tt[Y.__cacheKey];kt!==void 0&&(Tt[Y.__cacheKey].usedTimes--,kt.usedTimes===0&&k(D)),Y.__cacheKey=Bt,Y.__webglTexture=Tt[Bt].texture}return mt}function I(Y,D,mt){return Math.floor(Math.floor(Y/mt)/D)}function V(Y,D,mt,Nt){let Bt=Y.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,mt,Nt,D.data);else{Bt.sort((it,wt)=>it.start-wt.start);let kt=0;for(let it=1;it<Bt.length;it++){let wt=Bt[kt],bt=Bt[it],Ht=wt.start+wt.count,Ot=I(bt.start,D.width,4),Wt=I(wt.start,D.width,4);bt.start<=Ht+1&&Ot===Wt&&I(bt.start+bt.count-1,D.width,4)===Ot?wt.count=Math.max(wt.count,bt.start+bt.count-wt.start):(++kt,Bt[kt]=bt)}Bt.length=kt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),St=e.getParameter(i.UNPACK_SKIP_PIXELS),Xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let it=0,wt=Bt.length;it<wt;it++){let bt=Bt[it],Ht=Math.floor(bt.start/4),Ot=Math.ceil(bt.count/4),Wt=Ht%D.width,fe=Math.floor(Ht/D.width),Ie=Ot,Ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,fe),e.texSubImage2D(i.TEXTURE_2D,0,Wt,fe,Ie,Ft,mt,Nt,D.data)}Y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function w(Y,D,mt){let Nt=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Nt=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Nt=i.TEXTURE_3D);let Tt=j(Y,D),Bt=D.source;e.bindTexture(Nt,Y.__webglTexture,i.TEXTURE0+mt);let kt=n.get(Bt);if(Bt.version!==kt.__version||Tt===!0){if(e.activeTexture(i.TEXTURE0+mt),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let Ft=ke.getPrimaries(ke.workingColorSpace),pe=D.colorSpace===Qi?null:ke.getPrimaries(D.colorSpace),Ae=D.colorSpace===Qi||Ft===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let St=b(D.image,!1,r.maxTextureSize);St=se(D,St);let Xt=s.convert(D.format,D.colorSpace),it=s.convert(D.type),wt=y(D.internalFormat,Xt,it,D.normalized,D.colorSpace,D.isVideoTexture);Rt(Nt,D);let bt,Ht=D.mipmaps,Ot=D.isVideoTexture!==!0,Wt=kt.__version===void 0||Tt===!0,fe=Bt.dataReady,Ie=x(D,St);if(D.isDepthTexture)wt=_(D.format===ji,D.type),Wt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,wt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,wt,St.width,St.height,0,Xt,it,null));else if(D.isDataTexture)if(Ht.length>0){Ot&&Wt&&e.texStorage2D(i.TEXTURE_2D,Ie,wt,Ht[0].width,Ht[0].height);for(let Ft=0,pe=Ht.length;Ft<pe;Ft++)bt=Ht[Ft],Ot?fe&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,bt.width,bt.height,Xt,it,bt.data):e.texImage2D(i.TEXTURE_2D,Ft,wt,bt.width,bt.height,0,Xt,it,bt.data);D.generateMipmaps=!1}else Ot?(Wt&&e.texStorage2D(i.TEXTURE_2D,Ie,wt,St.width,St.height),fe&&V(D,St,Xt,it)):e.texImage2D(i.TEXTURE_2D,0,wt,St.width,St.height,0,Xt,it,St.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ot&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,wt,Ht[0].width,Ht[0].height,St.depth);for(let Ft=0,pe=Ht.length;Ft<pe;Ft++)if(bt=Ht[Ft],D.format!==Ai)if(Xt!==null)if(Ot){if(fe)if(D.layerUpdates.size>0){let Ae=_h(bt.width,bt.height,D.format,D.type);for(let Jt of D.layerUpdates){let Me=bt.data.subarray(Jt*Ae/bt.data.BYTES_PER_ELEMENT,(Jt+1)*Ae/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,Jt,bt.width,bt.height,1,Xt,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,bt.width,bt.height,St.depth,Xt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ft,wt,bt.width,bt.height,St.depth,0,bt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?fe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ft,0,0,0,bt.width,bt.height,St.depth,Xt,it,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ft,wt,bt.width,bt.height,St.depth,0,Xt,it,bt.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Ot&&Wt&&e.texStorage2D(i.TEXTURE_2D,Ie,wt,Ht[0].width,Ht[0].height);for(let Ft=0,pe=Ht.length;Ft<pe;Ft++)bt=Ht[Ft],D.format!==Ai?Xt!==null?Ot?fe&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ft,0,0,bt.width,bt.height,Xt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ft,wt,bt.width,bt.height,0,bt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?fe&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,bt.width,bt.height,Xt,it,bt.data):e.texImage2D(i.TEXTURE_2D,Ft,wt,bt.width,bt.height,0,Xt,it,bt.data)}else if(D.isDataArrayTexture)if(Ot){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,wt,St.width,St.height,St.depth),fe)if(D.layerUpdates.size>0){let Ft=_h(St.width,St.height,D.format,D.type);for(let pe of D.layerUpdates){let Ae=St.data.subarray(pe*Ft/St.data.BYTES_PER_ELEMENT,(pe+1)*Ft/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,St.width,St.height,1,Xt,it,Ae)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Xt,it,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,St.width,St.height,St.depth,0,Xt,it,St.data);else if(D.isData3DTexture)Ot?(Wt&&e.texStorage3D(i.TEXTURE_3D,Ie,wt,St.width,St.height,St.depth),fe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Xt,it,St.data)):e.texImage3D(i.TEXTURE_3D,0,wt,St.width,St.height,St.depth,0,Xt,it,St.data);else if(D.isFramebufferTexture){if(Wt)if(Ot)e.texStorage2D(i.TEXTURE_2D,Ie,wt,St.width,St.height);else{let Ft=St.width,pe=St.height;for(let Ae=0;Ae<Ie;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,wt,Ft,pe,0,Xt,it,null),Ft>>=1,pe>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let Ft=i.canvas;if(Ft.hasAttribute("layoutsubtree")||Ft.setAttribute("layoutsubtree","true"),St.parentNode!==Ft){Ft.appendChild(St),p.add(D),Ft.onpaint=pe=>{let Ae=pe.changedElements;for(let Jt of p)Ae.includes(Jt.image)&&(Jt.needsUpdate=!0)},Ft.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,St);else{let Ae=i.RGBA,Jt=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,Jt,Me,St)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Ot&&Wt){let Ft=_e(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Ie,wt,Ft.width,Ft.height)}for(let Ft=0,pe=Ht.length;Ft<pe;Ft++)bt=Ht[Ft],Ot?fe&&e.texSubImage2D(i.TEXTURE_2D,Ft,0,0,Xt,it,bt):e.texImage2D(i.TEXTURE_2D,Ft,wt,Xt,it,bt);D.generateMipmaps=!1}else if(Ot){if(Wt){let Ft=_e(St);e.texStorage2D(i.TEXTURE_2D,Ie,wt,Ft.width,Ft.height)}fe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,it,St)}else e.texImage2D(i.TEXTURE_2D,0,wt,Xt,it,St);M(D)&&D.mipmapsAutoUpdate===!0&&v(Nt),kt.__version=Bt.version,D.onUpdate&&D.onUpdate(D)}Y.__version=D.version}function z(Y,D,mt){if(D.image.length!==6)return;let Nt=j(Y,D),Tt=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+mt);let Bt=n.get(Tt);if(Tt.version!==Bt.__version||Nt===!0){e.activeTexture(i.TEXTURE0+mt);let kt=ke.getPrimaries(ke.workingColorSpace),Mt=D.colorSpace===Qi?null:ke.getPrimaries(D.colorSpace),St=D.colorSpace===Qi||kt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Xt=D.isCompressedTexture||D.image[0].isCompressedTexture,it=D.image[0]&&D.image[0].isDataTexture,wt=[];for(let Jt=0;Jt<6;Jt++)!Xt&&!it?wt[Jt]=b(D.image[Jt],!0,r.maxCubemapSize):wt[Jt]=it?D.image[Jt].image:D.image[Jt],wt[Jt]=se(D,wt[Jt]);let bt=wt[0],Ht=s.convert(D.format,D.colorSpace),Ot=s.convert(D.type),Wt=y(D.internalFormat,Ht,Ot,D.normalized,D.colorSpace),fe=D.isVideoTexture!==!0,Ie=Bt.__version===void 0||Nt===!0,Ft=Tt.dataReady,pe=x(D,bt);Rt(i.TEXTURE_CUBE_MAP,D);let Ae;if(D.isDepthTexture){if(Wt=_(D.format===ji,D.type),Ie)if(fe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,bt.width,bt.height);else for(let Jt=0;Jt<6;Jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0,Wt,bt.width,bt.height,0,Ht,Ot,null)}else if(Xt){fe&&Ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Wt,bt.width,bt.height);for(let Jt=0;Jt<6;Jt++){Ae=wt[Jt].mipmaps;for(let Me=0;Me<Ae.length;Me++){let Ye=Ae[Me];D.format!==Ai?Ht!==null?fe?Ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me,0,0,Ye.width,Ye.height,Ht,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me,Wt,Ye.width,Ye.height,0,Ye.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me,0,0,Ye.width,Ye.height,Ht,Ot,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me,Wt,Ye.width,Ye.height,0,Ht,Ot,Ye.data)}}}else{if(Ae=D.mipmaps,fe&&Ie){Ae.length>0&&pe++;let Jt=_e(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Wt,Jt.width,Jt.height)}for(let Jt=0;Jt<6;Jt++)if(it){fe?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0,0,0,wt[Jt].width,wt[Jt].height,Ht,Ot,wt[Jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0,Wt,wt[Jt].width,wt[Jt].height,0,Ht,Ot,wt[Jt].data);for(let Me=0;Me<Ae.length;Me++){let Ri=Ae[Me].image[Jt].image;fe?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me+1,0,0,Ri.width,Ri.height,Ht,Ot,Ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me+1,Wt,Ri.width,Ri.height,0,Ht,Ot,Ri.data)}}else{fe?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0,0,0,Ht,Ot,wt[Jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0,Wt,Ht,Ot,wt[Jt]);for(let Me=0;Me<Ae.length;Me++){let Ye=Ae[Me];fe?Ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me+1,0,0,Ht,Ot,Ye.image[Jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,Me+1,Wt,Ht,Ot,Ye.image[Jt])}}}M(D)&&D.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Bt.__version=Tt.version,D.onUpdate&&D.onUpdate(D)}Y.__version=D.version}function K(Y,D,mt,Nt,Tt,Bt){let kt=s.convert(mt.format,mt.colorSpace),Mt=s.convert(mt.type),St=y(mt.internalFormat,kt,Mt,mt.normalized,mt.colorSpace),Xt=n.get(D),it=n.get(mt);if(it.__renderTarget=D,!Xt.__hasExternalTextures){let wt=Math.max(1,D.width>>Bt),bt=Math.max(1,D.height>>Bt);Tt===i.TEXTURE_3D||Tt===i.TEXTURE_2D_ARRAY?e.texImage3D(Tt,Bt,St,wt,bt,D.depth,0,kt,Mt,null):e.texImage2D(Tt,Bt,St,wt,bt,0,kt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),zt(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,Tt,it.__webglTexture,0,re(D)):(Tt===i.TEXTURE_2D||Tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Nt,Tt,it.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(Y,D,mt){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),D.depthBuffer){let Nt=D.depthTexture,Tt=Nt&&Nt.isDepthTexture?Nt.type:null,Bt=_(D.stencilBuffer,Tt),kt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;zt(D)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(D),Bt,D.width,D.height):mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(D),Bt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,Y)}else{let Nt=D.textures;for(let Tt=0;Tt<Nt.length;Tt++){let Bt=Nt[Tt],kt=s.convert(Bt.format,Bt.colorSpace),Mt=s.convert(Bt.type),St=y(Bt.internalFormat,kt,Mt,Bt.normalized,Bt.colorSpace);zt(D)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(D),St,D.width,D.height):mt?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(D),St,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,St,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(Y,D,mt){let Nt=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Tt=n.get(D.depthTexture);Tt.__renderTarget=D;let Bt=Nt?D.depthTexture.image[0]:D.depthTexture.image;(!Tt.__webglTexture||Bt.width!==D.width||Bt.height!==D.height)&&(Bt.width=D.width,Bt.height=D.height,D.depthTexture.needsUpdate=!0),Nt?q(D.depthTexture,0):C(D.depthTexture,0);let kt=Tt.__webglTexture,Mt=re(D),St=Nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+mt:i.TEXTURE_2D,Xt=D.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===Xi)zt(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,St,kt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,St,kt,0);else if(D.depthTexture.format===ji)zt(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,St,kt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,St,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(Y){let D=n.get(Y),mt=Y.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==Y.depthTexture){let Nt=Y.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Nt){let Tt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Nt.removeEventListener("dispose",Tt)};Nt.addEventListener("dispose",Tt),D.__depthDisposeCallback=Tt}D.__boundDepthTexture=Nt}if(Y.depthTexture&&!D.__autoAllocateDepthBuffer)if(mt)for(let Nt=0;Nt<6;Nt++)gt(D.__webglFramebuffer[Nt],Y,Nt);else Y.texture.mipmaps.length>0?gt(D.__webglFramebuffer[0],Y,0):gt(D.__webglFramebuffer,Y,0);else if(mt){D.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Nt]),D.__webglDepthbuffer[Nt]===void 0)D.__webglDepthbuffer[Nt]=i.createRenderbuffer(),lt(D.__webglDepthbuffer[Nt],Y,!1);else{let Tt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=D.__webglDepthbuffer[Nt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,Bt)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),lt(D.__webglDepthbuffer,Y,!1);else{let Tt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(Y,D,mt){let Nt=n.get(Y);D!==void 0&&K(Nt.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),mt!==void 0&&xt(Y)}function Pt(Y){let D=Y.texture,mt=n.get(Y),Nt=n.get(D);Y.addEventListener("dispose",F),R(Y);let Tt=Y.textures,Bt=Y.isWebGLCubeRenderTarget===!0,kt=Tt.length>1;if(kt||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture()),Nt.__version=D.version,a.memory.textures++),Bt){mt.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(D.mipmaps.length>0){mt.__webglFramebuffer[Mt]=[];for(let St=0;St<D.mipmaps.length;St++)mt.__webglFramebuffer[Mt][St]=i.createFramebuffer()}else mt.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(D.mipmaps.length>0){mt.__webglFramebuffer=[];for(let Mt=0;Mt<D.mipmaps.length;Mt++)mt.__webglFramebuffer[Mt]=i.createFramebuffer()}else mt.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Mt=0,St=Tt.length;Mt<St;Mt++){let Xt=n.get(Tt[Mt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&zt(Y)===!1){mt.__webglMultisampledFramebuffer=i.createFramebuffer(),mt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer);for(let Mt=0;Mt<Tt.length;Mt++){let St=Tt[Mt];mt.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,mt.__webglColorRenderbuffer[Mt]);let Xt=s.convert(St.format,St.colorSpace),it=s.convert(St.type),wt=y(St.internalFormat,Xt,it,St.normalized,St.colorSpace,Y.isXRRenderTarget===!0),bt=re(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,wt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(mt.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(mt.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,Nt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,D);for(let Mt=0;Mt<6;Mt++)if(D.mipmaps.length>0)for(let St=0;St<D.mipmaps.length;St++)K(mt.__webglFramebuffer[Mt][St],Y,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,St);else K(mt.__webglFramebuffer[Mt],Y,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);M(D)?v(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let Mt=0,St=Tt.length;Mt<St;Mt++){let Xt=Tt[Mt],it=n.get(Xt),wt=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(wt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,it.__webglTexture),Rt(wt,Xt),K(mt.__webglFramebuffer,Y,Xt,i.COLOR_ATTACHMENT0+Mt,wt,0),M(Xt)&&v(wt)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Mt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Nt.__webglTexture),Rt(Mt,D),D.mipmaps.length>0)for(let St=0;St<D.mipmaps.length;St++)K(mt.__webglFramebuffer[St],Y,D,i.COLOR_ATTACHMENT0,Mt,St);else K(mt.__webglFramebuffer,Y,D,i.COLOR_ATTACHMENT0,Mt,0);M(D)?v(Mt):D.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&xt(Y)}function $(Y){let D=Y.textures;for(let mt=0,Nt=D.length;mt<Nt;mt++){let Tt=D[mt];if(M(Tt)&&Tt.mipmapsAutoUpdate===!0){let Bt=E(Y),kt=n.get(Tt).__webglTexture;e.bindTexture(Bt,kt),v(Bt),e.unbindTexture()}}}let Ee=[];function Dt(Y){if(Y.samples>0){if(zt(Y)===!1){let D=Y.textures,mt=Y.width,Nt=Y.height,Tt=i.COLOR_BUFFER_BIT,Bt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(Y),Mt=D.length>1;if(Mt)for(let Xt=0;Xt<D.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Xt=0;Xt<D.length;Xt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(Tt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(Tt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Xt]);let it=n.get(D[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,mt,Nt,0,0,mt,Nt,Tt,i.NEAREST),l===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+Xt),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&Ee.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Xt=0;Xt<D.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Xt]);let it=n.get(D[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let D=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function re(Y){return Math.min(r.maxSamples,Y.samples)}function zt(Y){let D=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function We(Y){let D=a.render.frame;h.get(Y)!==D&&(h.set(Y,D),Y.update())}function se(Y,D){let mt=Y.colorSpace,Nt=Y.format,Tt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||mt!==js&&mt!==Qi&&(ke.getTransfer(mt)===Je?(Nt!==Ai||Tt!==Jn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",mt)),D}function _e(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=J,this.getTextureUnits=W,this.setTextureUnits=st,this.setTexture2D=C,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=Ct,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=zt,this.dispose=U}function D_(i,t){function e(n,r=Qi){let s,a=ke.getTransfer(r);if(n===Jn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===th)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===rh)return i.RGB;if(n===Ai)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===_r)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===Ca||n===Ia||n===Pa||n===La)if(a===Je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ca)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ca)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===vl||n===xl||n===yl||n===Da||n===Ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gl||n===_l)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return s.COMPRESSED_R11_EAC;if(n===yl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return s.COMPRESSED_RG11_EAC;if(n===Ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===Ol||n===Bl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Fl)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===Na||n===Gl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===zl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Si{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,m=null,u=null,d=null,S=typeof XRWebGLBinding<"u",f=new Th,g={},b=e.getContextAttributes(),M=null,v=null,E=[],y=[],_=new It,x=null,R=null,T=new kn;T.viewport=new an;let A=new kn;A.viewport=new an;let F=[T,A],Z=new tl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let C=E[G];return C===void 0&&(C=new ps,E[G]=C),C.getTargetRaySpace()},this.getControllerGrip=function(G){let C=E[G];return C===void 0&&(C=new ps,E[G]=C),C.getGripSpace()},this.getHand=function(G){let C=E[G];return C===void 0&&(C=new ps,E[G]=C),C.getHandSpace()};function H(G){let C=y.indexOf(G.inputSource);if(C===-1)return;let X=E[C];X!==void 0&&(X.update(G.inputSource,G.frame,c||a),X.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",P);for(let G=0;G<E.length;G++){let C=y[G];C!==null&&(y[G]=null,E[G].disconnect(C))}L=null,U=null,f.reset();for(let G in g)delete g[G];if(t.setRenderTarget(M),u=null,m=null,p=null,r=null,v=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(_.width,_.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,e)),p},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",k),r.addEventListener("inputsourceschange",P),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,Q=null,q=null;b.depth&&(q=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=b.stencil?ji:Xi,Q=b.stencil?Fr:wi);let ct={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:s};p=this.getBinding(),m=p.createProjectionLayer(ct),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new si(m.textureWidth,m.textureHeight,{format:Ai,type:Jn,depthTexture:new Ji(m.textureWidth,m.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let X={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,X),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new si(u.framebufferWidth,u.framebufferHeight,{format:Ai,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ot.setContext(r),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function P(G){for(let C=0;C<G.removed.length;C++){let X=G.removed[C],Q=y.indexOf(X);Q>=0&&(y[Q]=null,E[Q].disconnect(X))}for(let C=0;C<G.added.length;C++){let X=G.added[C],Q=y.indexOf(X);if(Q===-1){for(let ct=0;ct<E.length;ct++)if(ct>=y.length){y.push(X),Q=ct;break}else if(y[ct]===null){y[ct]=X,Q=ct;break}if(Q===-1)break}let q=E[Q];q&&q.connect(X)}}function B(G,C){C===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(C.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let C=G.near,X=G.far;f.texture!==null&&(f.depthNear>0&&(C=f.depthNear),f.depthFar>0&&(X=f.depthFar)),Z.near=A.near=T.near=C,Z.far=A.far=T.far=X,(L!==Z.near||U!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),L=Z.near,U=Z.far),Z.layers.mask=G.layers.mask|6,T.layers.mask=Z.layers.mask&-5,A.layers.mask=Z.layers.mask&-3;let Q=G.parent,q=Z.cameras;B(Z,Q);for(let ct=0;ct<q.length;ct++)B(q[ct],Q);Z.projectionMatrix.copy(T.projectionMatrix),Z.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),J(G,Z,Q)};function J(G,C,X){X===null?G.matrix.copy(C.matrixWorld):(G.matrix.copy(X.matrixWorld),G.matrix.invert(),G.matrix.multiply(C.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=us*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(G){l=G,m!==null&&(m.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(Z)},this.getCameraTexture=function(G){return g[G]};let W=null;function st(G,C){if(h=C.getViewerPose(c||a),d=C,h!==null){let X=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Q=!1;X.length!==Z.cameras.length&&(Z.cameras.length=0,Q=!0);for(let pt=0;pt<X.length;pt++){let Rt=X[pt],j=null;if(u!==null)j=u.getViewport(Rt);else{let V=p.getViewSubImage(m,Rt);j=V.viewport,pt===0&&(t.setRenderTargetTextures(v,V.colorTexture,V.depthStencilTexture),t.setRenderTarget(v))}let I=F[pt];I===void 0&&(I=new kn,I.layers.enable(pt),I.viewport=new an,F[pt]=I),I.matrix.fromArray(Rt.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(Rt.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(j.x,j.y,j.width,j.height),pt===0&&(Z.matrix.copy(I.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Q===!0&&Z.cameras.push(I)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let pt=p.getDepthInformation(X[0]);pt&&pt.isValid&&pt.texture&&f.init(pt,r.renderState)}if(q&&q.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let pt=0;pt<X.length;pt++){let Rt=X[pt].camera;if(Rt){let j=g[Rt];j||(j=new ca,g[Rt]=j);let I=p.getCameraImage(Rt);j.sourceTexture=I}}}}for(let X=0;X<E.length;X++){let Q=y[X],q=E[X];Q!==null&&q!==void 0&&q.update(Q,C,c||a)}W&&W(G,C),C.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:C}),d=null}let ot=new Ff;ot.setAnimationLoop(st),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},F_=new qe,Yf=new be;Yf.set(-1,0,0,0,1,0,0,0,1);function O_(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,ph(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,b,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),p(f,g)):g.isMeshPhongMaterial?(s(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),m(f,g),g.isMeshPhysicalMaterial&&u(f,g,v)):g.isMeshMatcapMaterial?(s(f,g),d(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),S(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,b,M):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Un&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Un&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let b=t.get(g),M=b.envMap,v=b.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yf),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,b,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*b,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function p(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function u(f,g,b){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,g){g.matcap&&(f.matcap.value=g.matcap)}function S(f,g){let b=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function B_(i,t,e,n){let r={},s={};function a(b,M){let v=M.program;n.uniformBlockBinding(b,v,r[b.id])}function o(b,M){let v=r[b.id];v===void 0&&(d(b),v=l(b),r[b.id]=v,b.addEventListener("dispose",f));let E=M.program;n.updateUBOMapping(b,E);let y=t.render.frame;s[b.id]!==y&&(c(b),s[b.id]=y)}function l(b){let M=i.createBuffer(),v=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(b){let M=r[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=v.length;y<_;y++){let x=v[y];if(Array.isArray(x))for(let R=0,T=x.length;R<T;R++)h(x[R],y,R,E);else h(x,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,M,v,E){if(m(b,M,v,E)===!0){let y=b.__offset,_=b.value;if(Array.isArray(_)){let x=0;for(let R=0;R<_.length;R++){let T=_[R],A=S(T,!0);p(T,b.__data,x),x+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function p(b,M,v){typeof b=="number"||typeof b=="boolean"?M[v]=b:b.isMatrix3?(M[v]=b.elements[0],M[v+1]=b.elements[1],M[v+2]=b.elements[2],M[v+3]=0,M[v+4]=b.elements[3],M[v+5]=b.elements[4],M[v+6]=b.elements[5],M[v+7]=0,M[v+8]=b.elements[6],M[v+9]=b.elements[7],M[v+10]=b.elements[8],M[v+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-v),v):b.toArray(M,v)}function m(b,M,v,E){let y=b.value,_=M+"_"+v;if(Array.isArray(y)){E[_]===void 0&&(E[_]=[]);let x=E[_],R=!1;for(let T=0;T<y.length;T++)u(y[T],x,T)===!0&&(R=!0);return R}return u(y,E,_)}function u(b,M,v){if(M[v]===void 0)return typeof b=="number"||typeof b=="boolean"?M[v]=b:ArrayBuffer.isView(b)?M[v]=b.slice():M[v]=b.clone(),!0;{let E=M[v];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function d(b){let M=b.uniforms,v=0,E=16;for(let _=0,x=M.length;_<x;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let T=0,A=R.length;T<A;T++){let F=R[T],Z=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(M[_])||Array.isArray(F.value),U=v;for(let k=0,P=Z.length;k<P;k++){let B=Z[k],J=S(B,L),W=v%E,st=W%J.boundary,ot=W+st;v+=st,ot!==0&&E-ot<J.storage&&(v+=E-ot),k===0&&(U=v),v+=J.storage}let H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((v-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let y=v%E;return y>0&&(v+=E-y),b.__size=v,b.__cache={},this}function S(b,M){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let M=b.target;M.removeEventListener("dispose",f),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:a,update:o,dispose:g}}var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function k_(){return Ni===null&&(Ni=new sa(z_,16,16,_r,Ti),Ni.name="DFG_LUT",Ni.minFilter=Wn,Ni.magFilter=Wn,Ni.wrapS=mi,Ni.wrapT=mi,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Wl=class{constructor(t={}){let{canvas:e=tf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:u=Jn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let S=u,f=new Set([ul,hl,cl]),g=new Set([Jn,wi,Ts,Fr,al,ol]),b=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,y=null,_=[],x=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,F=null,Z=null,L=null,U=null;this._outputColorSpace=Nn;let H=0,k=0,P=null,B=-1,J=null,W=new an,st=new an,ot=null,G=new ue(0),C=0,X=e.width,Q=e.height,q=1,ct=null,dt=null,pt=new an(0,0,X,Q),Rt=new an(0,0,X,Q),j=!1,I=new cr,V=new Do,w=!1,z=!1,K=new qe,lt=new tt,gt=new an,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Pt(){return P===null?q:1}let $=n;function Ee(O,at){return e.getContext(O,at)}let Dt,re,zt,We,se,_e,Y,D,mt,Nt,Tt,Bt,kt,Mt,St,Xt,it,wt,bt,Ht,Ot,Wt,fe;try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Jt,!1),$===null){let at="webgl2";if($=Ee(at,O),$===null)throw Ee(at)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(O){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Jt,!1),ye("WebGLRenderer: "+O.message),O}function Ie(){Dt=new qg($),Dt.init(),Ot=new D_($,Dt),re=new kg($,Dt,t,Ot),zt=new P_($,Dt),re.reversedDepthBuffer&&m&&zt.buffers.depth.setReversed(!0),Z=$.createFramebuffer(),L=$.createFramebuffer(),U=$.createFramebuffer(),We=new t1($),se=new __,_e=new L_($,Dt,zt,se,re,Ot,We),Y=new $g(T),D=new nm($),Wt=new Bg($,D),mt=new jg($,D,We,Wt),Nt=new n1($,mt,D,Wt,We),wt=new e1($,re,_e),St=new Gg(se),Tt=new g_(T,Y,Dt,re,Wt,St),Bt=new O_(T,se),kt=new x_,Mt=new w_(Dt),it=new Og(T,Y,zt,Nt,d,l),Xt=new I_(T,Nt,re),fe=new B_($,We,re,zt),bt=new zg($,Dt,We),Ht=new Qg($,Dt,We),We.programs=Tt.programs,T.capabilities=re,T.extensions=Dt,T.properties=se,T.renderLists=kt,T.shadowMap=Xt,T.state=zt,T.info=We}S!==Jn&&(R=new r1(S,e.width,e.height,o,r,s));let Ft=new Ah(T,$);this.xr=Ft,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let O=Dt.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Dt.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(O){O!==void 0&&(q=O,this.setSize(X,Q,!1))},this.getSize=function(O){return O.set(X,Q)},this.setSize=function(O,at,_t=!0){if(Ft.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}X=O,Q=at,e.width=Math.floor(O*q),e.height=Math.floor(at*q),_t===!0&&(e.style.width=O+"px",e.style.height=at+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,O,at)},this.getDrawingBufferSize=function(O){return O.set(X*q,Q*q).floor()},this.setDrawingBufferSize=function(O,at,_t){X=O,Q=at,q=_t,e.width=Math.floor(O*_t),e.height=Math.floor(at*_t),this.setViewport(0,0,O,at)},this.setEffects=function(O){if(S===Jn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let at=0;at<O.length;at++)if(O[at].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(W)},this.getViewport=function(O){return O.copy(pt)},this.setViewport=function(O,at,_t,ft){O.isVector4?pt.set(O.x,O.y,O.z,O.w):pt.set(O,at,_t,ft),zt.viewport(W.copy(pt).multiplyScalar(Pt()).round())},this.getScissor=function(O){return O.copy(Rt)},this.setScissor=function(O,at,_t,ft){O.isVector4?Rt.set(O.x,O.y,O.z,O.w):Rt.set(O,at,_t,ft),zt.scissor(st.copy(Rt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(O){zt.setScissorTest(j=O)},this.setOpaqueSort=function(O){ct=O},this.setTransparentSort=function(O){dt=O},this.getClearColor=function(O){return O.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(O=!0,at=!0,_t=!0){let ft=0;if(O){let ut=!1;if(P!==null){let Gt=P.texture.format;ut=f.has(Gt)}if(ut){let Gt=P.texture.type,Qt=g.has(Gt),Vt=it.getClearColor(),Kt=it.getClearAlpha(),ae=Vt.r,xe=Vt.g,De=Vt.b;Qt?(b[0]=ae,b[1]=xe,b[2]=De,b[3]=Kt,$.clearBufferuiv($.COLOR,0,b)):(M[0]=ae,M[1]=xe,M[2]=De,M[3]=Kt,$.clearBufferiv($.COLOR,0,M))}else ft|=$.COLOR_BUFFER_BIT}at&&(ft|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ft|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&$.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),F=O},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Jt,!1),it.dispose(),kt.dispose(),Mt.dispose(),_e.dispose(),se.dispose(),Y.dispose(),Nt.dispose(),mt.dispose(),Wt.dispose(),fe.dispose(),Tt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Va),Ft.removeEventListener("sessionend",Ha),Oi.stop()};function pe(O){O.preventDefault(),ch("WebGLRenderer: Context Lost."),A=!0}function Ae(){ch("WebGLRenderer: Context Restored."),A=!1;let O=We.autoReset,at=Xt.enabled,_t=Xt.autoUpdate,ft=Xt.needsUpdate,ut=Xt.type;Ie(),We.autoReset=O,Xt.enabled=at,Xt.autoUpdate=_t,Xt.needsUpdate=ft,Xt.type=ut}function Jt(O){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Me(O){let at=O.target;at.removeEventListener("dispose",Me),Ye(at)}function Ye(O){Ri(O),se.remove(O)}function Ri(O){let at=se.get(O).programs;at!==void 0&&(at.forEach(function(_t){Tt.releaseProgram(_t)}),O.isShaderMaterial&&Tt.releaseShaderCache(O))}this.renderBufferDirect=function(O,at,_t,ft,ut,Gt){at===null&&(at=xt);let Qt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Vt=tr(O,at,_t,ft,ut);zt.setMaterial(ft,Qt);let Kt=_t.index,ae=1;if(ft.wireframe===!0){if(Kt=mt.getWireframeAttribute(_t),Kt===void 0)return;ae=2}let xe=_t.drawRange,De=_t.attributes.position,te=xe.start*ae,Oe=(xe.start+xe.count)*ae;Gt!==null&&(te=Math.max(te,Gt.start*ae),Oe=Math.min(Oe,(Gt.start+Gt.count)*ae)),Kt!==null?(te=Math.max(te,0),Oe=Math.min(Oe,Kt.count)):De!=null&&(te=Math.max(te,0),Oe=Math.min(Oe,De.count));let on=Oe-te;if(on<0||on===1/0)return;Wt.setup(ut,ft,Vt,_t,Kt);let $e,Ze=bt;if(Kt!==null&&($e=D.get(Kt),Ze=Ht,Ze.setIndex($e)),ut.isMesh)ft.wireframe===!0?(zt.setLineWidth(ft.wireframeLinewidth*Pt()),Ze.setMode($.LINES)):Ze.setMode($.TRIANGLES);else if(ut.isLine){let Tn=ft.linewidth;Tn===void 0&&(Tn=1),zt.setLineWidth(Tn*Pt()),ut.isLineSegments?Ze.setMode($.LINES):ut.isLineLoop?Ze.setMode($.LINE_LOOP):Ze.setMode($.LINE_STRIP)}else ut.isPoints?Ze.setMode($.POINTS):ut.isSprite&&Ze.setMode($.TRIANGLES);if(ut.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ze.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let Tn=ut._multiDrawStarts,ne=ut._multiDrawCounts,An=ut._multiDrawCount,Ge=Kt?D.get(Kt).bytesPerElement:1,xi=se.get(ft).currentProgram.getUniforms();for(let yn=0;yn<An;yn++)xi.setValue($,"_gl_DrawID",yn),Ze.render(Tn[yn]/Ge,ne[yn])}else if(ut.isInstancedMesh)Ze.renderInstances(te,on,ut.count);else if(_t.isInstancedBufferGeometry){let Tn=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,ne=Math.min(_t.instanceCount,Tn);Ze.renderInstances(te,on,ne)}else Ze.render(te,on)};function ka(O,at,_t,ft){F!==null&&O.isNodeMaterial&&F.setObject(ft,O),w===!0&&St.setState(O,_t,!1),O.transparent===!0&&O.side===ge&&O.forceSinglePass===!1?(O.side=Un,O.needsUpdate=!0,Bi(O,at,ft),O.side=gr,O.needsUpdate=!0,Bi(O,at,ft),O.side=ge):Bi(O,at,ft)}this.compile=function(O,at,_t=null){_t===null&&(_t=O),F!==null&&F.renderStart(O,at,_t),y=Mt.get(_t),y.init(at),x.push(y),_t.traverseVisible(function(ut){ut.isLight&&ut.layers.test(at.layers)&&(y.pushLight(ut),ut.castShadow&&y.pushShadow(ut))}),O!==_t&&O.traverseVisible(function(ut){ut.isLight&&ut.layers.test(at.layers)&&(y.pushLight(ut),ut.castShadow&&y.pushShadow(ut))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),z=this.localClippingEnabled,w=St.init(this.clippingPlanes,z),w===!0&&St.setGlobalState(this.clippingPlanes,at),F!==null&&Xt.render(y.state.shadowsArray,_t,at);let ft=new Set;return O.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Gt=ut.material;if(Gt)if(Array.isArray(Gt))for(let Qt=0;Qt<Gt.length;Qt++){let Vt=Gt[Qt];ka(Vt,_t,at,ut),ft.add(Vt)}else ka(Gt,_t,at,ut),ft.add(Gt)}),y=x.pop(),F!==null&&F.renderEnd(),ft},this.compileAsync=function(O,at,_t=null){let ft=this.compile(O,at,_t);return new Promise(ut=>{function Gt(){if(ft.forEach(function(Qt){let Kt=se.get(Qt).currentProgram;(Kt===void 0||Kt.isReady())&&ft.delete(Qt)}),ft.size===0){ut(O);return}setTimeout(Gt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let Ns=null;function Ga(O){Ns&&Ns(O)}function Va(){Oi.stop()}function Ha(){Oi.start()}let Oi=new Ff;Oi.setAnimationLoop(Ga),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(O){Ns=O,Ft.setAnimationLoop(O),O===null?Oi.stop():Oi.start()},Ft.addEventListener("sessionstart",Va),Ft.addEventListener("sessionend",Ha),this.render=function(O,at){if(at!==void 0&&at.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;F!==null&&F.renderStart(O,at);let _t=Ft.enabled===!0&&Ft.isPresenting===!0,ft=R!==null&&(P===null||_t)&&R.begin(T,P);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(at),at=Ft.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,at,P),y=Mt.get(O,x.length),y.init(at),y.state.textureUnits=_e.getTextureUnits(),x.push(y),K.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),at.isArrayCamera?V.setFromArrayCamera(at):I.setFromProjectionMatrix(K,gi,at.reversedDepth),z=this.localClippingEnabled,w=St.init(this.clippingPlanes,z),E=kt.get(O,_.length),E.init(),_.push(E),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let Qt=T.xr.getDepthSensingMesh();Qt!==null&&Us(Qt,at,-1/0,T.sortObjects)}Us(O,at,0,T.sortObjects),E.finish(),F!==null&&F.updateLights(y.state.lightsArray),T.sortObjects===!0&&E.sort(ct,dt),Ct=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,Ct&&it.addToRenderList(E,O),this.info.autoReset===!0&&this.info.reset(),w===!0&&St.beginShadows();let ut=y.state.shadowsArray;if(Xt.render(ut,O,at),w===!0&&St.endShadows(),(ft&&R.hasRenderPass())===!1){let Qt=E.opaque,Vt=E.transmissive;if(y.setupLights(),at.isArrayCamera){let Kt=at.cameras;if(Vt.length>0)for(let ae=0,xe=Kt.length;ae<xe;ae++){let De=Kt[ae];Wa(Qt,Vt,O,De)}Ct&&it.render(O);for(let ae=0,xe=Kt.length;ae<xe;ae++){let De=Kt[ae];yr(E,O,De,De.viewport)}}else Vt.length>0&&Wa(Qt,Vt,O,at),Ct&&it.render(O),yr(E,O,at)}P!==null&&k===0&&(_e.updateMultisampleRenderTarget(P),_e.updateRenderTargetMipmap(P)),ft&&R.end(T),O.isScene===!0&&O.onAfterRender(T,O,at),Wt.resetDefaultState(),B=-1,J=null,x.pop(),x.length>0?(y=x[x.length-1],_e.setTextureUnits(y.state.textureUnits),w===!0&&St.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function Us(O,at,_t,ft){if(O.visible===!1)return;if(O.layers.test(at.layers)){if(O.isGroup)_t=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(at);else if(O.isLight)y.pushLight(O),O.castShadow&&y.pushShadow(O);else if(O.isSprite){let Qt=at.isArrayCamera?V:I;if(!O.frustumCulled||O.intersectsFrustum(Qt)){ft&&gt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(K);let Vt=Nt.update(O),Kt=O.material;Kt.visible&&E.push(O,Vt,Kt,_t,gt.z,null,at)}}else if(O.isMesh||O.isLine||O.isPoints){let Qt=at.isArrayCamera?V:I;if(!O.frustumCulled||O.intersectsFrustum(Qt)){let Vt=Nt.update(O),Kt=O.material;if(ft&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),gt.copy(O.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),gt.copy(Vt.boundingSphere.center)),gt.applyMatrix4(O.matrixWorld).applyMatrix4(K)),Array.isArray(Kt)){let ae=Vt.groups;for(let xe=0,De=ae.length;xe<De;xe++){let te=ae[xe],Oe=Kt[te.materialIndex];Oe&&Oe.visible&&E.push(O,Vt,Oe,_t,gt.z,te,at)}}else Kt.visible&&E.push(O,Vt,Kt,_t,gt.z,null,at)}}}let Gt=O.children;for(let Qt=0,Vt=Gt.length;Qt<Vt;Qt++)Us(Gt[Qt],at,_t,ft)}function yr(O,at,_t,ft){let{opaque:ut,transmissive:Gt,transparent:Qt}=O;y.setupLightsView(_t),w===!0&&St.setGlobalState(T.clippingPlanes,_t),ft&&zt.viewport(W.copy(ft)),ut.length>0&&nn(ut,at,_t),Gt.length>0&&nn(Gt,at,_t),Qt.length>0&&nn(Qt,at,_t),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Wa(O,at,_t,ft){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ft.id]===void 0){let te=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ft.id]=new si(1,1,{generateMipmaps:!0,type:te?Ti:Jn,minFilter:qi,samples:Math.max(4,re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let Gt=y.state.transmissionRenderTarget[ft.id],Qt=ft.viewport||W;Gt.setSize(Qt.z*T.transmissionResolutionScale,Qt.w*T.transmissionResolutionScale);let Vt=T.getRenderTarget(),Kt=T.getActiveCubeFace(),ae=T.getActiveMipmapLevel();T.setRenderTarget(Gt),T.getClearColor(G),C=T.getClearAlpha(),C<1&&T.setClearColor(16777215,.5),T.clear(),Ct&&it.render(_t);let xe=T.toneMapping;T.toneMapping=Di;let De=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),w===!0&&St.setGlobalState(T.clippingPlanes,ft),nn(O,_t,ft),_e.updateMultisampleRenderTarget(Gt),_e.updateRenderTargetMipmap(Gt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Oe=0,on=at.length;Oe<on;Oe++){let $e=at[Oe],{object:Ze,geometry:Tn,material:ne,group:An}=$e;if(ne.side===ge&&Ze.layers.test(ft.layers)){let Ge=ne.side;ne.side=Un,ne.needsUpdate=!0,Fs(Ze,_t,ft,Tn,ne,An),ne.side=Ge,ne.needsUpdate=!0,te=!0}}te===!0&&(_e.updateMultisampleRenderTarget(Gt),_e.updateRenderTargetMipmap(Gt))}T.setRenderTarget(Vt,Kt,ae),T.setClearColor(G,C),De!==void 0&&(ft.viewport=De),T.toneMapping=xe}function nn(O,at,_t){let ft=at.isScene===!0?at.overrideMaterial:null;for(let ut=0,Gt=O.length;ut<Gt;ut++){let Qt=O[ut],{object:Vt,geometry:Kt,group:ae}=Qt,xe=Qt.material;xe.allowOverride===!0&&ft!==null&&(xe=ft),Vt.layers.test(_t.layers)&&Fs(Vt,at,_t,Kt,xe,ae)}}function Fs(O,at,_t,ft,ut,Gt){F!==null&&ut.isNodeMaterial&&F.setObject(O,ut),O.onBeforeRender(T,at,_t,ft,ut,Gt),O.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ut.onBeforeRender(T,at,_t,ft,O,Gt),ut.transparent===!0&&ut.side===ge&&ut.forceSinglePass===!1?(ut.side=Un,ut.needsUpdate=!0,T.renderBufferDirect(_t,at,ft,ut,O,Gt),ut.side=gr,ut.needsUpdate=!0,T.renderBufferDirect(_t,at,ft,ut,O,Gt),ut.side=ge):T.renderBufferDirect(_t,at,ft,ut,O,Gt),O.onAfterRender(T,at,_t,ft,ut,Gt)}function Hr(O){let at=0;for(let _t of O)_t.texture!==null&&at++;return at}function Bi(O,at,_t){at.isScene!==!0&&(at=xt);let ft=se.get(O),ut=y.state.lights,Gt=y.state.shadowsArray,Qt=ut.state.version,Vt=Tt.getParameters(O,ut.state,Gt,at,_t,y.state.lightProbeGridArray),Kt=Tt.getProgramCacheKey(Vt),ae=ft.programs;ft.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?at.environment:null,ft.fog=at.fog;let xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ft.envMap=Y.get(O.envMap||ft.environment,xe),ft.envMapRotation=ft.environment!==null&&O.envMap===null?at.environmentRotation:O.envMapRotation,ae===void 0&&(O.addEventListener("dispose",Me),ae=new Map,ft.programs=ae,ft.programVariants=new Map);let De=ae.get(Kt);if(De!==void 0){if(ft.currentProgram===De&&ft.lightsStateVersion===Qt)return Wr(O,Vt),De}else Vt.uniforms=Tt.getUniforms(O),F!==null&&O.isNodeMaterial&&F.build(O,_t,Vt),O.onBeforeCompile(Vt,T),De=Tt.acquireProgram(Vt,Kt),ae.set(Kt,De),ft.uniforms=Vt.uniforms;let te=ft.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(te.clippingPlanes=St.uniform),Wr(O,Vt),ft.needsLights=ec(O),ft.lightsStateVersion=Qt,ft.needsLights&&(te.ambientLightColor.value=ut.state.ambient,te.lightProbe.value=ut.state.probe,te.sunLights.value=ut.state.sun,te.sunLightShadows.value=ut.state.sunShadow,te.directionalLights.value=ut.state.directional,te.directionalLightShadows.value=ut.state.directionalShadow,te.spotLights.value=ut.state.spot,te.spotLightShadows.value=ut.state.spotShadow,te.rectAreaLights.value=ut.state.rectArea,te.ltc_1.value=ut.state.rectAreaLTC1,te.ltc_2.value=ut.state.rectAreaLTC2,te.pointLights.value=ut.state.point,te.pointLightShadows.value=ut.state.pointShadow,te.hemisphereLights.value=ut.state.hemi,te.sunShadowMatrix.value=ut.state.sunShadowMatrix,te.sunShadowCascade.value=ut.state.sunShadowCascade,te.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,te.spotLightMatrix.value=ut.state.spotLightMatrix,te.spotLightMap.value=ut.state.spotLightMap,te.pointShadowMatrix.value=ut.state.pointShadowMatrix),ft.numLightProbeGrids=Hr(y.state.lightProbeGridArray),ft.currentProgram=De,ft.uniformsList=null,De}function Xa(O,at,_t,ft,ut){let Gt=se.get(O),Qt=Gt.currentProgram.id+","+ft+","+ut,Vt=Gt.programVariants.get(Qt);return Vt===void 0?(Vt=Bi(O,at,_t),Gt.programVariants.set(Qt,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=ft,Gt.toneMapping=ut),Vt}function Ya(O){if(O.uniformsList===null){let at=O.currentProgram.getUniforms();O.uniformsList=As.seqWithValue(at.seq,O.uniforms)}return O.uniformsList}function Wr(O,at){let _t=se.get(O);_t.outputColorSpace=at.outputColorSpace,_t.batching=at.batching,_t.batchingColor=at.batchingColor,_t.instancing=at.instancing,_t.instancingColor=at.instancingColor,_t.instancingMorph=at.instancingMorph,_t.skinning=at.skinning,_t.morphTargets=at.morphTargets,_t.morphNormals=at.morphNormals,_t.morphColors=at.morphColors,_t.morphTargetsCount=at.morphTargetsCount,_t.numClippingPlanes=at.numClippingPlanes,_t.numIntersection=at.numClipIntersection,_t.vertexAlphas=at.vertexAlphas,_t.vertexTangents=at.vertexTangents,_t.toneMapping=at.toneMapping}function tr(O,at,_t,ft,ut){at.isScene!==!0&&(at=xt),_e.resetTextureUnits();let Gt=at.fog,Qt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?at.environment:null,Vt=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ke.workingColorSpace,Kt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ae=Y.get(ft.envMap||Qt,Kt),xe=ft.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,De=!!_t.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),te=!!_t.morphAttributes.position,Oe=!!_t.morphAttributes.normal,on=!!_t.morphAttributes.color,$e=Di;ft.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=T.toneMapping);let Ze=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Tn=Ze!==void 0?Ze.length:0,ne=se.get(ft),An=y.state.lights;if(w===!0&&(z===!0||O!==J)){let je=O===J&&ft.id===B;St.setState(ft,O,je)}let Ge=!1,xi=!1;ft.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==An.state.version||ut.isBatchedMesh&&ne.batching===!1||!ut.isBatchedMesh&&ne.batching===!0||ut.isBatchedMesh&&ne.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&ne.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&ne.instancing===!1||!ut.isInstancedMesh&&ne.instancing===!0||ut.isSkinnedMesh&&ne.skinning===!1||!ut.isSkinnedMesh&&ne.skinning===!0||ut.isInstancedMesh&&ne.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&ne.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&ne.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&ne.instancingMorph===!1&&ut.morphTexture!==null||ne.envMap!==ae||ft.fog===!0&&ne.fog!==Gt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==xe||ne.vertexTangents!==De||ne.morphTargets!==te||ne.morphNormals!==Oe||ne.morphColors!==on||ne.morphTargetsCount!==Tn||ne.numLightProbeGrids!==Hr(y.state.lightProbeGridArray)?Ge=!0:(ne.outputColorSpace!==Vt||ne.toneMapping!==$e)&&(xi=!0):(Ge=!0,ne.__version=ft.version);let yn=ne.currentProgram;(Ge===!0||xi===!0)&&(yn=xi===!0?Xa(ft,at,ut,Vt,$e):Bi(ft,at,ut),F&&ft.isNodeMaterial&&F.onUpdateProgram(ft,yn,ne));let Mr=!1,fi=!1,jn=!1,Be=yn.getUniforms(),gn=ne.uniforms;if(zt.useProgram(yn.program)&&(Mr=!0,fi=!0,jn=!0),ft.id!==B&&(B=ft.id,fi=!0),Mr||J!==O){zt.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Be.setValue($,"projectionMatrix",O.projectionMatrix),Be.setValue($,"viewMatrix",O.matrixWorldInverse);let _n=Be.map.cameraPosition;_n!==void 0&&_n.setValue($,lt.setFromMatrixPosition(O.matrixWorld)),re.logarithmicDepthBuffer&&Be.setValue($,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Be.setValue($,"isOrthographic",O.isOrthographicCamera===!0),J!==O&&(J=O,fi=!0,jn=!0)}if(ne.needsLights&&(An.state.sunShadowMap.length>0&&Be.setValue($,"sunShadowMap",An.state.sunShadowMap,_e),An.state.directionalShadowMap.length>0&&Be.setValue($,"directionalShadowMap",An.state.directionalShadowMap,_e),An.state.spotShadowMap.length>0&&Be.setValue($,"spotShadowMap",An.state.spotShadowMap,_e),An.state.pointShadowMap.length>0&&Be.setValue($,"pointShadowMap",An.state.pointShadowMap,_e)),ut.isSkinnedMesh){Be.setOptional($,ut,"bindMatrix"),Be.setOptional($,ut,"bindMatrixInverse");let je=ut.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Be.setValue($,"boneTexture",je.boneTexture,_e))}ut.isBatchedMesh&&(Be.setOptional($,ut,"batchingTexture"),Be.setValue($,"batchingTexture",ut._matricesTexture,_e),Be.setOptional($,ut,"batchingIdTexture"),Be.setValue($,"batchingIdTexture",ut._indirectTexture,_e),Be.setOptional($,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Be.setValue($,"batchingColorTexture",ut._colorsTexture,_e));let Zn=_t.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&wt.update(ut,_t,yn),(fi||ne.receiveShadow!==ut.receiveShadow)&&(ne.receiveShadow=ut.receiveShadow,Be.setValue($,"receiveShadow",ut.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&at.environment!==null&&(gn.envMapIntensity.value=at.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=k_()),fi){if(Be.setValue($,"toneMappingExposure",T.toneMappingExposure),ne.needsLights&&Za(gn,jn),Gt&&ft.fog===!0&&Bt.refreshFogUniforms(gn,Gt),Bt.refreshMaterialUniforms(gn,ft,q,Q,y.state.transmissionRenderTarget[O.id]),ne.needsLights&&ne.numLightProbeGrids>0){let je=v,_n=0;for(let di of y.state.lightProbeGridArray)di.texture!==null&&(je.textures[_n]=di.texture,je.min[_n]=di.boundingBox.min,je.max[_n]=di.boundingBox.max,je.resolution[_n]=di.resolution,_n++);for(let di in je)je[di].length=_n;gn.probesSH.value=je.textures,gn.probesMin.value=je.min,gn.probesMax.value=je.max,gn.probesResolution.value=je.resolution}As.upload($,Ya(ne),gn,_e)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(As.upload($,Ya(ne),gn,_e),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Be.setValue($,"center",ut.center),Be.setValue($,"modelViewMatrix",ut.modelViewMatrix),Be.setValue($,"normalMatrix",ut.normalMatrix),Be.setValue($,"modelMatrix",ut.matrixWorld),ft.uniformsGroups!==void 0){let je=ft.uniformsGroups;for(let _n=0,di=je.length;_n<di;_n++){let N=je[_n];fe.update(N,yn),fe.bind(N,yn)}}return yn}function Za(O,at){O.ambientLightColor.needsUpdate=at,O.lightProbe.needsUpdate=at,O.sunLights.needsUpdate=at,O.sunLightShadows.needsUpdate=at,O.directionalLights.needsUpdate=at,O.directionalLightShadows.needsUpdate=at,O.pointLights.needsUpdate=at,O.pointLightShadows.needsUpdate=at,O.spotLights.needsUpdate=at,O.spotLightShadows.needsUpdate=at,O.rectAreaLights.needsUpdate=at,O.hemisphereLights.needsUpdate=at}function ec(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(O,at,_t){let ft=se.get(O);ft.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),se.get(O.texture).__webglTexture=at,se.get(O.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:_t,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,at){let _t=se.get(O);_t.__webglFramebuffer=at,_t.__useDefaultFramebuffer=at===void 0},this.setRenderTarget=function(O,at=0,_t=0){P=O,H=at,k=_t;let ft=null,ut=!1,Gt=!1;if(O){let Vt=se.get(O);if(Vt.__useDefaultFramebuffer!==void 0){zt.bindFramebuffer($.FRAMEBUFFER,Vt.__webglFramebuffer),W.copy(O.viewport),st.copy(O.scissor),ot=O.scissorTest,zt.viewport(W),zt.scissor(st),zt.setScissorTest(ot),B=-1;return}else if(Vt.__webglFramebuffer===void 0)_e.setupRenderTarget(O);else if(Vt.__hasExternalTextures)_e.rebindTextures(O,se.get(O.texture).__webglTexture,se.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let xe=O.depthTexture;if(Vt.__boundDepthTexture!==xe){if(xe!==null&&se.has(xe)&&(O.width!==xe.image.width||O.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(O)}}let Kt=O.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Gt=!0);let ae=se.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ae[at])?ft=ae[at][_t]:ft=ae[at],ut=!0):O.samples>0&&_e.useMultisampledRTT(O)===!1?ft=se.get(O).__webglMultisampledFramebuffer:Array.isArray(ae)?ft=ae[_t]:ft=ae,W.copy(O.viewport),st.copy(O.scissor),ot=O.scissorTest}else W.copy(pt).multiplyScalar(q).floor(),st.copy(Rt).multiplyScalar(q).floor(),ot=j;if(_t!==0&&(ft=Z),zt.bindFramebuffer($.FRAMEBUFFER,ft)&&zt.drawBuffers(O,ft),zt.viewport(W),zt.scissor(st),zt.setScissorTest(ot),ut){let Vt=se.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+at,Vt.__webglTexture,_t)}else if(Gt){let Vt=at;for(let Kt=0;Kt<O.textures.length;Kt++){let ae=se.get(O.textures[Kt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Kt,ae.__webglTexture,_t,Vt)}}else if(O!==null&&_t!==0){let Vt=se.get(O.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Vt.__webglTexture,_t)}B=-1};function Os(O){let at=se.get(O);return(at.__readFormat!==O.format||at.__readType!==O.type)&&(at.__readFormat=O.format,at.__readType=O.type,at.__formatReadable=re.textureFormatReadable(O.format),at.__typeReadable=re.textureTypeReadable(O.type)),at}this.readRenderTargetPixels=function(O,at,_t,ft,ut,Gt,Qt,Vt=0){if(!(O&&O.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=se.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Qt!==void 0&&(Kt=Kt[Qt],Array.isArray(Kt)&&(Kt=Kt[0])),Kt){zt.bindFramebuffer($.FRAMEBUFFER,Kt);try{let ae=O.textures[Vt],xe=ae.format,De=ae.type;O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Vt);let te=Os(ae);if(te.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=O.width-ft&&_t>=0&&_t<=O.height-ut&&$.readPixels(at,_t,ft,ut,Ot.convert(xe),Ot.convert(De),Gt)}finally{let ae=P!==null?se.get(P).__webglFramebuffer:null;zt.bindFramebuffer($.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(O,at,_t,ft,ut,Gt,Qt,Vt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=se.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Qt!==void 0&&(Kt=Kt[Qt],Array.isArray(Kt)&&(Kt=Kt[0])),Kt)if(at>=0&&at<=O.width-ft&&_t>=0&&_t<=O.height-ut){zt.bindFramebuffer($.FRAMEBUFFER,Kt);let ae=O.textures[Vt],xe=ae.format,De=ae.type;O.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Vt);let te=Os(ae);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Oe),$.bufferData($.PIXEL_PACK_BUFFER,Gt.byteLength,$.STREAM_READ),$.readPixels(at,_t,ft,ut,Ot.convert(xe),Ot.convert(De),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let on=P!==null?se.get(P).__webglFramebuffer:null;zt.bindFramebuffer($.FRAMEBUFFER,on);let $e=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await nf($,$e,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Oe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Gt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Oe),$.deleteSync($e),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,at=null,_t=0){let ft=Math.pow(2,-_t),ut=Math.floor(O.image.width*ft),Gt=Math.floor(O.image.height*ft),Qt=at!==null?at.x:0,Vt=at!==null?at.y:0;_e.setTexture2D(O,0),$.copyTexSubImage2D($.TEXTURE_2D,_t,0,0,Qt,Vt,ut,Gt),zt.unbindTexture()},this.copyTextureToTexture=function(O,at,_t=null,ft=null,ut=0,Gt=0){let Qt,Vt,Kt,ae,xe,De,te,Oe,on,$e=O.isCompressedTexture?O.mipmaps[Gt]:O.image;if(_t!==null)Qt=_t.max.x-_t.min.x,Vt=_t.max.y-_t.min.y,Kt=_t.isBox3?_t.max.z-_t.min.z:1,ae=_t.min.x,xe=_t.min.y,De=_t.isBox3?_t.min.z:0;else{let Be=Math.pow(2,-ut);Qt=Math.floor($e.width*Be),Vt=Math.floor($e.height*Be),O.isDataArrayTexture?Kt=$e.depth:O.isData3DTexture?Kt=Math.floor($e.depth*Be):Kt=1,ae=0,xe=0,De=0}ft!==null?(te=ft.x,Oe=ft.y,on=ft.z):(te=0,Oe=0,on=0);let Ze=Ot.convert(at.format),Tn=Ot.convert(at.type),ne;at.isData3DTexture?(_e.setTexture3D(at,0),ne=$.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(_e.setTexture2DArray(at,0),ne=$.TEXTURE_2D_ARRAY):(_e.setTexture2D(at,0),ne=$.TEXTURE_2D),zt.activeTexture($.TEXTURE0),zt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,at.flipY),zt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),zt.pixelStorei($.UNPACK_ALIGNMENT,at.unpackAlignment);let An=zt.getParameter($.UNPACK_ROW_LENGTH),Ge=zt.getParameter($.UNPACK_IMAGE_HEIGHT),xi=zt.getParameter($.UNPACK_SKIP_PIXELS),yn=zt.getParameter($.UNPACK_SKIP_ROWS),Mr=zt.getParameter($.UNPACK_SKIP_IMAGES);zt.pixelStorei($.UNPACK_ROW_LENGTH,$e.width),zt.pixelStorei($.UNPACK_IMAGE_HEIGHT,$e.height),zt.pixelStorei($.UNPACK_SKIP_PIXELS,ae),zt.pixelStorei($.UNPACK_SKIP_ROWS,xe),zt.pixelStorei($.UNPACK_SKIP_IMAGES,De);let fi=O.isDataArrayTexture||O.isData3DTexture,jn=at.isDataArrayTexture||at.isData3DTexture;if(O.isDepthTexture){let Be=se.get(O),gn=se.get(at),Zn=se.get(Be.__renderTarget),je=se.get(gn.__renderTarget);zt.bindFramebuffer($.READ_FRAMEBUFFER,Zn.__webglFramebuffer),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let _n=0;_n<Kt;_n++)fi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(O).__webglTexture,ut,De+_n),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,se.get(at).__webglTexture,Gt,on+_n)),$.blitFramebuffer(ae,xe,ae+Qt,xe+Vt,te,Oe,te+Qt,Oe+Vt,$.DEPTH_BUFFER_BIT,$.NEAREST);zt.bindFramebuffer($.READ_FRAMEBUFFER,null),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ut!==0||O.isRenderTargetTexture||se.has(O)){let Be=se.get(O),gn=se.get(at);zt.bindFramebuffer($.READ_FRAMEBUFFER,L),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,U);for(let Zn=0;Zn<Kt;Zn++)fi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Be.__webglTexture,ut,De+Zn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Be.__webglTexture,ut),jn?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,gn.__webglTexture,Gt,on+Zn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,gn.__webglTexture,Gt),ut!==0?$.blitFramebuffer(ae,xe,ae+Qt,xe+Vt,te,Oe,te+Qt,Oe+Vt,$.COLOR_BUFFER_BIT,$.NEAREST):jn?$.copyTexSubImage3D(ne,Gt,te,Oe,on+Zn,ae,xe,Qt,Vt):$.copyTexSubImage2D(ne,Gt,te,Oe,ae,xe,Qt,Vt);zt.bindFramebuffer($.READ_FRAMEBUFFER,null),zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else jn?O.isDataTexture||O.isData3DTexture?$.texSubImage3D(ne,Gt,te,Oe,on,Qt,Vt,Kt,Ze,Tn,$e.data):at.isCompressedArrayTexture?$.compressedTexSubImage3D(ne,Gt,te,Oe,on,Qt,Vt,Kt,Ze,$e.data):$.texSubImage3D(ne,Gt,te,Oe,on,Qt,Vt,Kt,Ze,Tn,$e):O.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Gt,te,Oe,Qt,Vt,Ze,Tn,$e.data):O.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Gt,te,Oe,$e.width,$e.height,Ze,$e.data):$.texSubImage2D($.TEXTURE_2D,Gt,te,Oe,Qt,Vt,Ze,Tn,$e);zt.pixelStorei($.UNPACK_ROW_LENGTH,An),zt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ge),zt.pixelStorei($.UNPACK_SKIP_PIXELS,xi),zt.pixelStorei($.UNPACK_SKIP_ROWS,yn),zt.pixelStorei($.UNPACK_SKIP_IMAGES,Mr),Gt===0&&at.generateMipmaps===!0&&at.mipmapsAutoUpdate===!0&&$.generateMipmap(ne),zt.unbindTexture()},this.initRenderTarget=function(O){se.get(O).__webglFramebuffer===void 0&&_e.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?_e.setTextureCube(O,0):O.isData3DTexture?_e.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?_e.setTexture2DArray(O,0):_e.setTexture2D(O,0),zt.unbindTexture()},this.resetState=function(){H=0,k=0,P=null,zt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var Zf={type:"change"},Ch={type:"start"},Kf={type:"end"},Zl=new Zi,Jf=new Hn,G_=Math.cos(70*Yn.DEG2RAD),wn=new tt,Kn=2*Math.PI,Xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rh=1e-6,Jl=class extends Ta{constructor(t,e=null){super(t,e),this.state=Xe.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new ri,this._lastTargetPosition=new tt,this._quat=new ri().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bs,this._sphericalDelta=new bs,this._scale=1,this._panOffset=new tt,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new tt,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=H_.bind(this),this._onPointerDown=V_.bind(this),this._onPointerUp=W_.bind(this),this._onContextMenu=q_.bind(this),this._onMouseWheel=Z_.bind(this),this._onKeyDown=J_.bind(this),this._onTouchStart=K_.bind(this),this._onTouchMove=$_.bind(this),this._onMouseDown=X_.bind(this),this._onMouseMove=Y_.bind(this),this._interceptControlDown=j_.bind(this),this._interceptControlUp=Q_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zf),this.update(),this.state=Xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;wn.copy(e).sub(this.target),wn.applyQuaternion(this._quat),this._spherical.setFromVector3(wn),this.autoRotate&&this.state===Xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Kn:n>Math.PI&&(n-=Kn),r<-Math.PI?r+=Kn:r>Math.PI&&(r-=Kn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(wn.setFromSpherical(this._spherical),wn.applyQuaternion(this._quatInverse),e.copy(this.target).add(wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=wn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new tt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new tt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<G_?this.object.lookAt(this.target):(Jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(Jf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rh||this._lastTargetPosition.distanceToSquared(this.target)>Rh?(this.dispatchEvent(Zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Kn/60*this.autoRotateSpeed*t:Kn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){wn.setFromMatrixColumn(e,0),wn.multiplyScalar(-t),this._panOffset.add(wn)}_panUp(t,e){this.screenSpacePanning===!0?wn.setFromMatrixColumn(e,1):(wn.setFromMatrixColumn(e,0),wn.crossVectors(this.object.up,wn)),wn.multiplyScalar(t),this._panOffset.add(wn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;wn.copy(r).sub(this.target);let s=wn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function V_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function H_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function W_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kf),this.state=Xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function X_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xe.DOLLY;break;case _i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xe.ROTATE}break;case _i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xe.PAN}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(Ch)}function Y_(i){switch(this.state){case Xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Z_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xe.NONE||(i.preventDefault(),this.dispatchEvent(Ch),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kf))}function J_(i){this.enabled!==!1&&this._handleKeyDown(i)}function K_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1){this.state=Xe.NONE;break}this._handleTouchStartRotate(i),this.state=Xe.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1){this.state=Xe.NONE;break}this._handleTouchStartPan(i),this.state=Xe.TOUCH_PAN;break;default:this.state=Xe.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xe.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xe.TOUCH_DOLLY_ROTATE;break;default:this.state=Xe.NONE}break;default:this.state=Xe.NONE}this.state!==Xe.NONE&&this.dispatchEvent(Ch)}function $_(i){switch(this._trackPointer(i),this.state){case Xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xe.NONE}}function q_(i){this.enabled!==!1&&i.preventDefault()}function j_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Q_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ih=new Hn,Kl=new Pr,Is=new It,Ph=new tt,$l=class extends Jl{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:_i.PAN,MIDDLE:_i.DOLLY,RIGHT:_i.ROTATE},this.touches={ONE:Ei.PAN,TWO:Ei.DOLLY_ROTATE},this._panWorldStart=new tt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Ih.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Is.x=(t.clientX-n.left)/n.width*2-1,Is.y=-((t.clientY-n.top)/n.height)*2+1,Kl.setFromCamera(Is,this.object),Kl.ray.intersectPlane(Ih,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Is.x=(t.clientX-n.left)/n.width*2-1,Is.y=-((t.clientY-n.top)/n.height)*2+1,Kl.setFromCamera(Is,this.object),Kl.ray.intersectPlane(Ih,Ph)&&(Ph.sub(this._panWorldStart),this._panOffset.copy(Ph).negate(),this.update())}};var ql=class extends Cr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Pn;t.deleteAttribute("uv");let e=new fr({side:Un}),n=new fr,r=new Ea(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Se(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new un(t,n,6),o=new tn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Se(t,Ps(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(t,Ps(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(t,Ps(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let p=new Se(t,Ps(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new Se(t,Ps(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Se(t,Ps(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ps(i){return new xa({color:0,emissive:16777215,emissiveIntensity:i})}function vr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Ke;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],m=0,u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(p.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(p.morphAttributes[d]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,p=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let d=0;d<u.count;++d)p.push(u.getX(d)+h);h+=i[m].attributes.position.count}l.setIndex(p)}for(let h in s){let p=$f(s[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<p;++m){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][m]);let d=$f(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function $f(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ii(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let m=0,u=h.count;m<u;m++)for(let d=0;d<e;d++){let S=h.getComponent(m,d);o.setComponent(m+p,d,S)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function jf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],p=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),d=Math.pow(10,u),S=m*d;for(let g=0;g<s;g++){let b=n?n.getX(g):g,M="";for(let v=0,E=o.length;v<E;v++){let y=o[v],_=i.getAttribute(y),x=_.itemSize;for(let R=0;R<x;R++)M+=`${Math.trunc(_[p[R]](b)*d+S)},`}M in e?h.push(e[M]):(l.push(b),e[M]=a,h.push(a),a++)}let f=i.clone();for(let g in i.attributes)f.setAttribute(g,qf(i.attributes[g],l,c));for(let g in i.morphAttributes)f.morphAttributes[g]=i.morphAttributes[g].map(b=>qf(b,l,c));return f.setIndex(h),f}function qf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var Uh={aniso:8,scene:null};function $n(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function de(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new oa(a);return o.colorSpace=Nn,o.anisotropy=Uh.aniso,o.wrapS=o.wrapT=s?mi:ls,o.repeat.set(n||1,r||1),o}function ee(i,t){var e=new fr(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function Nh(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function ed(i,t,e){var n=Nh(t,i),r=Nh(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var jl=new ue;function ze(){this.p=[],this.n=[],this.c=[]}ze.prototype={tri:function(i,t,e,n){var r=ed(i,t,e);jl.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(jl.r,jl.g,jl.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],p=[i,e,s],m=[i,n,r],u=[t,n,r],d=[t,n,s],S=[i,n,s];return this.quad(p,h,d,S,a),this.quad(c,l,m,u,a),this.quad(h,c,u,d,a),this.quad(l,p,S,m,a),this.quad(S,d,u,m,o||a),this.quad(l,c,h,p,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=Nh(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],p=function(m,u,d){return[m[0]+l[0]*u+h[0]*d,m[1]+l[1]*u+h[1]*d,m[2]+l[2]*u+h[2]*d]};return this.quad(p(i,-1,-1),p(i,1,-1),p(t,1,-1),p(t,-1,-1),n),this.quad(p(i,1,-1),p(i,1,1),p(t,1,1),p(t,1,-1),n),this.quad(p(i,1,1),p(i,-1,1),p(t,-1,1),p(t,1,1),n),this.quad(p(i,-1,1),p(i,-1,-1),p(t,-1,-1),p(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Ke;t.setAttribute("position",new he(this.p,3)),t.setAttribute("normal",new he(this.n,3)),t.setAttribute("color",new he(this.c,3));var e=new Se(t,ee("#ffffff",Object.assign({vertexColors:!0,side:ge,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Le(){this.p=[],this.n=[],this.u=[]}Le.prototype={tri:function(i,t,e,n,r,s){var a=ed(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Ke;e.setAttribute("position",new he(this.p,3)),e.setAttribute("normal",new he(this.n,3)),e.setAttribute("uv",new he(this.u,2));var n=new Se(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var Lh=null,Qf={};function Ls(i){return Lh=Lh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),Qf[i]=Qf[i]||ee(i,{map:Lh,transparent:!0,depthWrite:!1,side:ge,roughness:.6})}var Dh=null,td={};function Fh(i){return Dh=Dh||de(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),td[i]=td[i]||ee(i,{map:Dh,transparent:!0,alphaTest:.35,side:ge,roughness:.8})}function en(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var Et=13,cn="#f1efea";var zr="#38342f",ui="#c4680f",tc="#c4232a";function qn(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Fi(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Fi.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function p(U,H,k,P){qn(s,h.x(U),h.y(P),(H-U)*r,(P-k)*r,n.dark)}function m(U,H,k,P,B){h.rect(U,H,k,P,B)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;p(t-o/2,t-o/2+u-.2,l+2.6,l+8),p(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),p(t-o/2+u+.1,t+o/2,l+.1,l+8),p(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var d=o*.38,S=n.flip?t+o/2-d:t-o/2,f=n.flip?t-o/2:t-o/2+d+.45;p(S,S+d,l+2.7,l+7.7),p(S,S+d,l+8.15,l+c),p(S,S+d,l+.2,l+2.3),p(f,f+o-d-.45,l+.2,l+2.3),p(f,f+o-d-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var g=0;g<3;g++){var b=t-o/2+g*o/3+(g?.22:0),M=t-o/2+(g+1)*o/3-(g<2?.22:0);p(b,M,l+.2,l+2.3),p(b,M,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var v=o*.36,E=t-v/2-.35,y=t+v/2+.35;p(t-o/2,E,l+.2,l+3.1),p(t-o/2,E,l+3.6,l+c),p(y,t+o/2,l+.2,l+3.1),p(y,t+o/2,l+3.6,l+c),p(t-v/2+.3,t+v/2-.3,l+.4,l+3.1),p(t-v/2+.3,t+v/2-.3,l+3.6,l+8.2),p(t-v/2+.3,t+v/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,x=n.flip?t+o/2-_:t-o/2,R=n.flip?t-o/2:t-o/2+_+.4,T=o-_-.4;p(x+.35,x+_-.35,l+.4,l+3.1),p(x+.35,x+_-.35,l+3.6,l+8.2),p(x+.35,x+_-.35,l+8.8,l+c-.2),p(R,R+T,l+.2,l+3.1),p(R,R+T,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var A=n.md;A?(p(t-o/2,t+o/2,A+.2,n.y1),n.two?(p(t-o/2,t-.18,n.y0,A-.2),p(t+.18,t+o/2,n.y0,A-.2)):p(t-o/2,t+o/2,n.y0,A-.2)):(p(t-o/2,t-.18,n.y0,n.y1),p(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),p(t-o/2,t-.2,e+4,e+10.2),p(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var F=0;F<3;F++){var Z=t-o/2+F*o/3+.18,L=Z+o/3-.36;p(Z,L,e+1,e+3.6),p(Z,L,e+3.95,e+9),p(Z,L,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),p(t-o/2,t-.15,e+1.8,e+8),p(t+.15,t+o/2,e+1.8,e+8),p(t-o/2,t-.15,e+8.35,e+10.8),p(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;qn(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),qn(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),qn(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=$n(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return de(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};var kr="#332b2c";function xr(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*Et,l=new ze,c={},h=new tn,p=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),p.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new Le},m.sideU=function(u,d){return(u>0?d-.5:.5-d)*s},m.side=function(u,d,S,f){var g=new Fi(s,o,f||0,r);S(g);var b=null,M=new Le,v=o+(f||0),E={P:g,T:M,uv:function(y,_){return[y/s,_/v]},q:function(y,_,x,R,T){var A=function(Z){return u>0?Z-s/2:s/2-Z},F=d+(u>0?T||0:-(T||0));M.quad([A(y),x,F],[A(_),x,F],[A(_),R,F],[A(y),R,F],E.uv(y,x),E.uv(_,x),E.uv(_,R),E.uv(y,R))},t:function(y,_,x,R){var T=function(F){return u>0?F-s/2:s/2-F},A=d+(u>0?R:-R);M.tri([T(y[0]),y[1],A],[T(_[0]),_[1],A],[T(x[0]),x[1],A],E.uv(y[0],y[1]),E.uv(_[0],_[1]),E.uv(x[0],x[1]))},done:function(y){m.add(M.mesh(ee("#ffffff",Object.assign({map:g.tex(),side:ge,roughness:.7},y||{}))))}};return E},m.balcony=function(u,d,S,f,g,b,M,v){v=v||{};var E=u>0?d-s/2:s/2-d,y=u*a/2,_=u*(a/2+g),x=m.rail(M||n.rail||"#2f3133");l.box(E-f/2,E+f/2,S-1.3,S,Math.min(y,_),Math.max(y,_),b),en(x,[E-f/2,S,_-u*.2],[E+f/2,S,_-u*.2],4.7),v.open||(en(x,[E-f/2,S,y],[E-f/2,S,_],4.7),en(x,[E+f/2,S,y],[E+f/2,S,_],4.7))},m.fin=function(u,d,S,f,g,b,M){var v=u>0?d-s/2:s/2-d,E=u*a/2,y=u*(a/2+g);M=M||.9,l.box(v-M/2,v+M/2,S,f,Math.min(E,y),Math.max(E,y),b)},m.entrance=function(u,d,S,f){f=f||{};var g=u>0?d-s/2:s/2-d,b=u*a/2,M=f.d||7,v=f.w||12,E=function(_){return b+u*_},y=function(_,x,R,T,A,F,Z,L){l.box(_,x,R,T,Math.min(E(A),E(F)),Math.max(E(A),E(F)),Z,L)};y(g-v/2,g+v/2,S+11.2,S+12.1,0,M,f.canopy||"#2f3235"),f.posts&&(y(g-v/2,g-v/2+.7,S,S+11.2,M-.8,M,f.posts),y(g+v/2-.7,g+v/2,S,S+11.2,M-.8,M,f.posts)),y(g-v/2-1,g+v/2+1,S,S+1.1,0,M+.6,"#c9c5bc","#d9d5cc"),y(g-v/2-1,g+v/2+1,S,S+.55,M+.6,M+2.2,"#bdb9b0","#cfcbc2"),f.side&&(y(g-v/2-.2,g-v/2+.8,S,S+12,0,1.6,f.side),y(g+v/2-.8,g+v/2+.2,S,S+12,0,1.6,f.side))},m.roof=function(u){var d=u.x0===void 0?-s/2:u.x0,S=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,g=u.E||o,b=u.rh,M=1.1,v=new Le,E=a/2,y=b/E,_=g-f*y+.9,x=g+b+.9,R=d-(u.end0||0),T=S+(u.end1||0);function A(F,Z,L,U,H,k){var P=Math.hypot(Z[0]-F[0],Z[1]-F[1],Z[2]-F[2]),B=Math.hypot(U[0]-F[0],U[1]-F[1],U[2]-F[2]);k=k||[[0,0],[P/10,0],[P/10,B/10],[0,B/10]],v.quad(F,Z,L,U,k[0],k[1],k[2],k[3]),l.skirt(F,Z,L,U,M,H||u.edge||"#5b5550")}[1,-1].forEach(function(F){var Z=(u.gables||[]).filter(function(P){return P.sd===F}).sort(function(P,B){return P.x-B.x}),L=[R];Z.forEach(function(P){P.kn!==void 0&&L.push(P.x-P.hw-.2,P.x+P.hw+.2)}),L.push(T);for(var U=0;U+1<L.length;U++){var H=U%2?E-.6:E+f,k=U%2?g+.6*y+.9:_;L[U+1]-L[U]>.3&&A([L[U],k,F*H],[L[U+1],k,F*H],[L[U+1],x,0],[L[U],x,0]),!(U%2)&&u.gutter&&l.box(L[U],L[U+1],_-1.5,_-.4,Math.min(F*(E+f),F*(E+f+.8)),Math.max(F*(E+f),F*(E+f+.8)),u.gutter)}Z.forEach(function(P){var B=P.kn||0,J=P.h,W=P.dy||0,st=P.eo||3.2,ot=F*(E+5),G=J/P.hw,C=Math.min(x,g+W+B+J+1.5),X=g+W+B,Q=C-G*(P.hw+st),q=function(dt){return F*Math.max(0,(x-dt)/y-.5)},ct=Math.hypot(P.hw+st,C-Q)/10;X>g&&[-1,1].forEach(function(dt){var pt=P.x+dt*P.hw,Rt=Math.max(0,E-(X-g)/y);l.tri([pt,g,F*E],[pt,X,F*E],[pt,X,F*Rt],P.col||"#46474a")}),[-1,1].forEach(function(dt){var pt=q(Q),Rt=q(C),j=P.x+dt*(P.hw+st);A([j,Q,ot],[P.x,C,ot],[P.x,C,Rt],[j,Q,pt],P.edge,[[0,0],[0,ct],[Math.abs(ot-Rt)/10,ct],[Math.abs(ot-pt)/10,0]])})})}),m.add(v.mesh(ee(u.color,{map:i.roofTex(u.tex||"tile"),side:ge,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,d){var S=u*s/2,f=d.E||o,g=d.rh||0,b=d.y0===void 0?-e.z:d.y0,M=a/2,v=g/M,E=d.par?2:0;if(l.quad([S,b,M],[S,b,-M],[S,f+E,-M],[S,f+E,M],d.col),g&&l.tri([S,f+E,-M],[S,f+g+E,0],[S,f+E,M],d.col),d.plinth){var y=S+u*.15;l.quad([y,b,M],[y,b,-M],[y,d.ph||8,-M],[y,d.ph||8,M],d.plinth)}d.num&&m.num(d.num,S+u*.5,f-(d.ny||6),d.nz===void 0?M-9:d.nz,u,d.ns),d.par&&[-1,1].forEach(function(_){var x=M+(d.pe===void 0?1.4:d.pe),R=f+E-(x-M)*v;l.slab([S-u*1.5,R,_*x],[S+u*.02,R,_*x],[S+u*.02,f+g+E,0],[S-u*1.5,f+g+E,0],3.4,d.col),l.slab([S-u*1.8,R+.75,_*(x+.2)],[S+u*.5,R+.75,_*(x+.2)],[S+u*.5,f+g+E+.75,0],[S-u*1.8,f+g+E+.75,0],.75,d.par)})},m.num=function(u,d,S,f,g,b){b=b||1;var M=new Se(new Ln(11.6*b,8.7*b),ee("#ffffff",{map:i.numTex(u),transparent:!0,side:ge}));M.position.set(d,S,f),M.rotation.y=g*Math.PI/2,M.castShadow=!1,M.userData.keep=1,m.add(M)},m.chimney=function(u,d,S,f,g,b,M){var v=(n.rh||14)/(a/2),E=o+(n.rh||14)-Math.abs(d)*v;if(l.box(u-S/2,u+S/2,E-6,E+g,d-f/2,d+f/2,b),l.box(u-S/2-.5,u+S/2+.5,E+g,E+g+.9,d-f/2-.5,d+f/2+.5,M||"#3a3634"),i.brick&&b==="#8a5a48")for(var y=-S/2+.8;y<S/2;y+=1.6)l.box(u+y-.2,u+y+.2,E-5,E+g,d-f/2-.12,d+f/2+.12,"#5d3b30")},m.terraces=function(u,d,S,f){f=f||{};var g=f.y||0,b=u*a/2,M=function(v,E,y,_,x,R,T,A){var F=b+u*x,Z=b+u*R;l.box(Math.min(v,E),Math.max(v,E),y,_,Math.min(F,Z),Math.max(F,Z),T,A)};d.forEach(function(v){var E=m.sideU(u,v[0]),y=m.sideU(u,v[1]),_=Math.max(1,Math.round(Math.abs(y-E)/(f.step||16)));M(E,y,g,g+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&M(E,y,g,g+.85,f.deck||5,S,"#6d9a4a","#79a854");for(var x=0;x<=_;x++){var R=E+(y-E)*x/_;M(R-.35,R+.35,g,g+(f.ph||5),0,f.pd||S,f.part||"#e9e7e2")}f.hedge&&M(E,y,g,g+f.hedge,S-2.8,S,"#47702f","#5a8a3a"),f.front&&en(m.rail(f.front),[E,g+.8,b+u*S],[y,g+.8,b+u*S],f.fh||4.6)})},m.cage=function(u,d,S,f){var g=u*s/2,b="#34373a",M=function(_){return g+u*_},v=function(_,x,R,T,A,F){l.box(Math.min(M(_),M(x)),Math.max(M(_),M(x)),R,T,A,F,b)};[-1.1,1.1].forEach(function(_){v(1,1.35,S,f,d+_-.16,d+_+.16)});for(var E=S+1;E<f;E+=1.5)v(1.05,1.25,E,E+.22,d-1.1,d+1.1);for(var y=S+8;y<=f;y+=3.4)v(1,4,y,y+.3,d-1.7,d-1.45),v(1,4,y,y+.3,d+1.45,d+1.7),v(3.8,4.05,y,y+.3,d-1.7,d+1.7);[-1.6,0,1.6].forEach(function(_){v(3.8,4.05,S+8,f,d+_-.12,d+_+.12)})},m.fire=function(u,d,S,f,g){var b=u*s/2,M="#2b2e32",v=function(L){return b+u*L},E=6.4,y=3.1,_=function(L,U,H,k,P,B){l.box(Math.min(v(L),v(U)),Math.max(v(L),v(U)),H,k,Math.min(P,B),Math.max(P,B),M)},x=function(L,U,H,k,P,B,J){l.bar([v(L),U,H],[v(k),P,B],J,M)};function R(L,U,H,k,P,B){B=B===void 0?P:B,[2.4,4.6].forEach(function(X){x(L,P+X,U,H,B+X,k,.3)});for(var J=0,W=Math.max(1,Math.round(Math.hypot(H-L,k-U)/5));J<=W;J++){var st=J/W,ot=L+(H-L)*st,G=U+(k-U)*st,C=P+(B-P)*st;x(ot,C,G,ot,C+4.7,G,.32)}}function T(L,U){x(.2,U-6,L,E-.5,U-.4,L,.5)}if(f.length<2){_(.2,E,f[0]-.5,f[0],d,S),R(E,d,E,S,f[0]),R(.3,d,E,d,f[0]),R(.3,S,E,S,f[0]),T(d+1,f[0]),T(S-1,f[0]);return}var A=g>0?d:S,F=g>0?S:d,Z=F>A?1:-1;f.forEach(function(L,U){if(!U){_(.2,E,L-.5,L,A-Z*1,A+Z*8.5),R(E,A-Z,E,A+Z*4.5,L),R(.3,A-Z,E,A-Z,L),R(.3,A+Z*8.5,y,A+Z*8.5,L),T(A,L),T(A+Z*7.5,L);return}_(.2,y,L-.5,L,A,F),_(y,E,L-.5,L,F-Z*9,F),R(E,F-Z*9,E,F,L),R(.3,F,E,F,L),R(y,A+Z*6,y,F-Z*9,L),T(F-Z,L),T(F-Z*8,L),U<f.length-1?(_(y,E,L-.5,L,A,A+Z*5.5),R(E,A,E,A+Z*5,L),R(.3,A,E,A,L),T(A+Z,L)):R(.3,A,y,A,L);for(var H=f[U-1],k=A+Z*5.2,P=F-Z*9,B=9,J=0;J<B;J++){var W=(J+.5)/B,st=k+(P-k)*W,ot=H+(L-H)*W;_(y+.3,E-.2,ot,ot+.3,st-.8,st+.8)}[y+.25,E-.15].forEach(function(G){x(G,H,k,G,L,P,.5)}),R(E-.15,k,E-.15,P,H,L)})},m.pit=function(u,d,S,f,g){var b=u*s/2,M=function(x){return b+u*x},v=f-S,E=new Le,y=de(Math.round(v*7),Math.round(d*7),function(x,R,T){x.fillStyle="#2f3132",x.fillRect(0,0,R,T),g.forEach(function(A){for(var F=Math.max(4,Math.round(Math.abs(A[1]-A[0])/1.7)),Z=A[1]>A[0]?1:-1,L=Math.abs(A[1]-A[0])/F,U=0;U<F;U++){var H=1-U/F,k=Math.round(62+118*H),P=A[0]-S+Z*U*L;x.fillStyle="rgb("+k+","+Math.round(k*.97)+","+Math.round(k*.92)+")",x.fillRect(Math.min(P,P+Z*L)*7,0,L*7+1,T),x.fillStyle="rgba(0,0,0,.35)",x.fillRect((Z>0?P+L-.3:P-L)*7,0,2,T)}})},1,1,!0);E.quad([M(.1),.66,S],[M(.1),.66,f],[M(d),.66,f],[M(d),.66,S],[0,0],[1,0],[1,1],[0,1]),m.add(E.mesh(ee("#ffffff",{map:y,side:ge}),!1)),l.box(Math.min(M(d),M(d+.8)),Math.max(M(d),M(d+.8)),0,1.3,S,f,"#a7a299","#b9b4aa");var _=m.rail("#2b2e32");en(_,[M(d+.4),1.2,S],[M(d+.4),1.2,f],4.4),[S,f].forEach(function(x){g.some(function(R){return Math.abs(R[0]-x)<4})||(l.box(Math.min(M(0),M(d)),Math.max(M(0),M(d)),0,1.3,x-.4,x+.4,"#a7a299"),en(_,[M(.2),1.2,x],[M(d+.4),1.2,x],4.4))})},m.stack=function(u,d,S,f,g,b,M,v){var E=a/2,y=n.rh,_=d*(S-g/2),x=d*(S+g/2),R=o+y*(1-(S+g/2)/E)-1,T=o+y+b;if(l.box(u-f/2,u+f/2,R,T,Math.min(_,x),Math.max(_,x),M),l.box(u-f/2-.5,u+f/2+.5,T,T+.8,Math.min(_,x)-.5,Math.max(_,x)+.5,v||"#26262a"),n.plank)for(var A=_;Math.abs(A-_)<g;A+=d*1.5)[-1,1].forEach(function(Z){l.box(u+Z*f/2-.12,u+Z*f/2+.12,R,T,Math.min(A,A+d*.5),Math.max(A,A+d*.5),n.plank)});if(n.plank)for(var F=-f/2+.4;F<f/2;F+=1.3)[_,x].forEach(function(Z){l.box(u+F,u+F+.5,R,T,Z-.12,Z+.12,n.plank)})},m.party=function(u,d,S){var f=a/2,g=n.rh,b=2.4,M=g/f;[-1,1].forEach(function(v){l.slab([u-d/2,o-b*M+1.9,v*(f+b)],[u+d/2,o-b*M+1.9,v*(f+b)],[u+d/2,o+g+2.1,0],[u-d/2,o+g+2.1,0],1.6,S)})},m.strip=function(u,d,S,f,g,b,M){var v=(d+S)/2,E=u>0?d-s/2:s/2-d,y=u>0?S-s/2:s/2-S,_=u*a/2,x=u*(a/2+g);l.box(Math.min(E,y),Math.max(E,y),f-1.3,f,Math.min(_,x),Math.max(_,x),b);var R=m.rail(M||n.rail||"#2f3133");en(R,[E,f,x-u*.2],[y,f,x-u*.2],4.7),[E,y].forEach(function(T){en(R,[T,f,_],[T,f,x],4.7)})},m.boards=function(u,d,S,f,g,b){var M=m.sideU(u,d),v=m.sideU(u,S),E=u*(a/2+f);if(M>v){var y=M;M=v,v=y}l.box(M,v,g,g+1.4,E-.5,E+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(T){l.box(M,v,g+T,g+T+.75,E-.2,E+.2,b)});for(var _=0,x=Math.max(1,Math.round((v-M)/9));_<=x;_++){var R=M+(v-M)*_/x;l.box(R-.3,R+.3,g,g+6.2,E-.4,E+.4,b)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var d=c[u].mesh(Ls(u),!1);d.receiveShadow=!1,d.userData.keep=1,m.add(d)}),{group:h,meshes:p,top:o+(n.rh||14)}},m}function Gr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var p=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(p-t),r+17),d=Math.min(c(m-t),r+17),S=r+(h[2]?.7:1.4);function f(M){n.beginPath(),n.moveTo(i.x(p+M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(S+M)),n.lineTo(i.x(m-M),i.y(d-M)),n.lineTo(i.x(p+M),i.y(u-M)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),qn(n,i.x(p),i.y(Math.max(u,d)),h[1]*i.S,(Math.max(u,d)-S)*i.S,e.dark),n.restore();var g=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),b=Math.min(u,d)-1.6;i.rect(g-.22,g+.22,S,h[2]?Math.min(b,r+9.6):b+1.4,l),b>r+8&&i.rect(p,m,Math.min(b,r+9.4),Math.min(b,r+9.4)+.45,l),i.rect(p,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Vr(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function Ds(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||zr,acc:t||ui,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function tv(i,t,e){var n=xr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,zr);var d=a.map(function(S,f){return[f?(a[f-1]+S)/2:0,f<13?(S+a[f+1])/2:1]});a.forEach(function(S,f){o[f]||u.rect(d[f][0]*r,d[f][1]*r,Et,Et*4,cn),(f===6||f===7)&&u.rect(d[f][0]*r,d[f][1]*r,Et*2,Et*3,ui)}),a.forEach(function(S,f){for(var g=0;g<5;g++)(g||f>2)&&u.opening("d",S*r,g*Et,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,d){for(var S=1;S<5;S++)S===1&&d<3||n.balcony(1,u*r,S*Et+.6,12.6,o[d]?4:5.4,o[d]?"#4b4744":d===3||d===10?ui:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(d){n.fin(1,a[u]*r+d*6.8,u===1?Et:0,s,2.6,"#38342f",1.4)})}),Oh(n,i,-r/2-4,Ql(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),en(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[Ql(r),12.6,n.zs+8.6],4.7),en(n.rail("#2f3133"),[Ql(r),12.6,n.zs],[Ql(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],p=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,zr),u.rect(0,r,Et,Et*4,cn),c.forEach(function(d,S){for(var f=S===3||S===10,g=0;g<5;g++)f?g&&u.opening("t",d*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:g*Et+1,y1:g*Et+11,md:g*Et+4.6,two:1}):u.opening("d",d*r,g*Et,{frame:"#f4f4f2",dark:2});f&&u.door(d*r,0,{portal:"#ffffff"})}),h.forEach(function(d){Gr(u,d*r,Ds(s))})},18);p.q(0,r,0,s,0),h.forEach(function(u){Vr(p,u*r,Ds(s),.2),n.balcony(-1,u*r,s+.4,23,6,ui),n.fin(-1,u*r,s,s+11,5.8,ui,1.4)}),p.done(),c.forEach(function(u,d){if(d===3||d===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var S=1;S<5;S++)n.balcony(-1,u*r,S*Et+.6,12.6,5.4,d===2||d===4?ui:d>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:kr,edge:"#2c2527",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:zr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),sd(n,1,-4,26);var m=r/2+2;return n.sol.box(m,m+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(m+.85,m+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(m+1.05,m+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(m-2,m,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,d){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#453430","#2d211e"),d%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#453430","#2d211e"),n.stack(u[0]*r+1.5,-1,9,2.8,d%2?9:6,3.8,"#453430","#2d211e")}),n.done()}function Ql(i){return-i/2+.212*i}function Oh(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,p=i.S,m=o>a?1:-1,u=function(g){return de(Math.max(64,Math.round(g*p)),Math.round(h*p),function(b,M,v){b.fillStyle=l.fascia,b.fillRect(0,0,M,v);var E=l.fh*p;qn(b,0,E,M,v-E-.7*p,l.glass||!0),b.fillStyle=l.frame||"#26282b";for(var y=0;y<=g;y+=l.mull)b.fillRect(y*p-p*.25,E,p*.5,v);b.fillRect(0,E+(v-E)*.24,M,p*.35),b.fillRect(0,v-.8*p,M,p),l.draw&&g>40&&l.draw(b,p,g,h)},1,1,!0)},d=new Le;d.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(d.mesh(ee("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:ge})));var S=new Le,f=Math.abs(o-a);[e,n].forEach(function(g){S.quad([g,r,a],[g,r,o],[g,s,o],[g,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(S.mesh(ee("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:ge}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function ev(i,t,e){var n=xr(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,zr),f.rect(0,r,Et,Et*4,cn),a.forEach(function(g,b){for(var M=0;M<5;M++)o[b]?M&&f.opening("t",g*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:M*Et+1,y1:M*Et+11,md:M*Et+4.6,two:1}):f.opening("d",g*r,M*Et,{frame:"#f4f4f2",dark:2,w:7});o[b]&&f.door(g*r,0,{portal:"#ffffff"})}),c.forEach(function(g){Gr(f,g*r,Ds(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Vr(h,f*r,Ds(s),.2),n.balcony(1,f*r,s+.4,23,6,ui),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,g){if(o[g]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var b=1;b<5;b++)n.balcony(1,f*r,b*Et+.6,12.4,5.4,l[g]?ui:b===4&&g<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var p="t d p d t d p d t d p d t".split(" "),m=[];p.forEach(function(f){for(var g=f==="t"?3:f==="p"?2:1,b=0;b<g;b++)m.push([f,b])});var u=m.length,d=r/u,S=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,zr),m.forEach(function(g,b){g[0]!=="d"&&f.rect(b*d,(b+1)*d,Et,Et*4,cn),g[0]==="p"&&f.rect(b*d,(b+1)*d,Et*2,Et*3,ui)}),m.forEach(function(g,b){for(var M=0;M<5;M++)f.opening("d",(b+.5)*d,M*Et,{frame:"#f4f4f2",dark:2,w:7})})});return S.q(0,r,0,s,0),S.done(),m.forEach(function(f,g){for(var b=1;b<5;b++)n.balcony(-1,(g+.5)*d,b*Et+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?ui:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(M){n.fin(-1,(g+M)*d,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:d,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:kr,edge:"#2c2527",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:zr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:Et,num:"45",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),hv(n,f),sd(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,g){var b=g%3?15:9;n.stack(f*r,-1,b/2+4,2.8,b,3.8,"#453430","#2d211e"),g%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#453430","#2d211e"),[1,5,9].includes(g)||n.stack(f*r+2,1,7,2.8,7,3.8,"#453430","#2d211e")}),n.done()}function nv(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=xr(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var p=c.H,m=p-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var d="#e6e3de",S="#77716b",f="#b9652a",g=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function b(P,B,J){var W=B[1];P.opening(W==="v"?"v":"a",B[0]*h,J*Et,{frame:d,dark:2,flip:W==="b"})}var M=c.side(1,c.zs,function(P){P.rect(0,h,0,p,cn),P.rect(.7144*h,.779*h,Et,Et*3,f),g.forEach(function(B){for(var J=0;J<4;J++)b(P,B,J)})});M.q(0,h,0,p,0),M.done();function v(P,B,J){for(var W=0;W<4;W++){for(var st=W*Et+.6,ot=0;ot+1<B.length;ot++)c.balcony(P,(B[ot]+B[ot+1])/2*h,st,(B[ot+1]-B[ot])*h,5.4,W&&J[ot]?ui:"#f1efea",S,{open:1});[B[0],B[B.length-1]].forEach(function(C,X){var Q=C*h+(X?-.15:.15),q=P>0?Q-h/2:h/2-Q;en(c.rail(S),[q,st,P*n/2],[q,st,P*(n/2+5.4)],4.7)})}for(var G=1;G+1<B.length;G++)c.fin(P,B[G]*h,0,p,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,Et,Et*3+.6,5.6,f,1.3),c.fin(1,.7144*h,Et,Et*3,5.2,f,.8),c.fin(1,.779*h,Et,Et*3,5.2,f,.8);var E=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],y=[.292,.72],_=c.side(-1,c.zy,function(P){P.rect(0,h,0,p,cn),[[.2423,.295],[.7207,.772]].forEach(function(B){P.rect(B[0]*h,B[1]*h,0,p,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(B){P.stripes(B[0]*h,B[1]*h,0,p,u,"#443829",1.4)}),E.forEach(function(B){for(var J=0;J<4;J++)if(B[1]==="s"){var W=B[0]*h,st=J*Et+1.6;P.rect(W-2.9,W+2.9,st,st+7.6,d),qn(P.g,P.x(W-2.5),P.y(st+7.2),2.3*P.S,6.8*P.S,2),qn(P.g,P.x(W+.2),P.y(st+7.2),2.3*P.S,6.8*P.S,2)}else b(P,B,J)}),y.forEach(function(B){Gr(P,B*h,Ds(m,ui,cn,d))})},18);_.q(0,h,0,p,0),y.forEach(function(P){Vr(_,P*h,Ds(m),.2),c.balcony(-1,P*h,m+.4,31,6.4,"#f1efea",S),c.fin(-1,P*h,m,m+13,6,ui,1.4)}),_.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,Et*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:kr,edge:"#2c2527",end0:.5,end1:.5,gables:y.map(function(P){return{sd:-1,x:c.sideU(-1,P),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#3a2826",col:cn}})}),[-1,1].forEach(function(P){c.end(P,{col:"#eceae6",rh:15.4,num:"41",par:"#352b2b",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(P){for(var B=0;B<P[1];B++)c.chimney(P[0]*h+(B-1)*1.2,11-B*6.4,3.3,3.5,5.4-(B===1?1.4:0),"#453430","#2d211e");P[1]>1&&c.chimney(P[0]*h+5,5,3.3,3.5,5,"#453430","#2d211e")});var x=de(Math.round(h*c.S),Math.round(l*c.S),function(P,B,J){var W={S:c.S,H:l,top:0,g:P,x:Fi.prototype.x,y:Fi.prototype.y,rect:Fi.prototype.rect,door:Fi.prototype.door};W.rect(0,h,0,l,"#857c74");function st(G,C){W.rect(G*h-C/2-.4,G*h+C/2+.4,5.6,13.4,d),qn(P,W.x(G*h-C/2),W.y(13),C*c.S,7*c.S,2),W.rect(G*h-.2,G*h+.2,5.6,13.4,d)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(G){W.rect(G[0]*h,G[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(G){W.rect(G[0]*h,G[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(G){st(G,6)}),W.rect(.15*h,.192*h,0,15.2,"#6b523c");for(var ot=1;ot<15;ot+=1.1)W.rect(.15*h,.192*h,ot,ot+.16,"#523d2c");W.rect(.192*h,.199*h,0,15.2,"#7c3a2c"),W.rect(.199*h,.238*h,0,15.2,"#e6a22e"),W.rect(.715*h,.775*h,0,15.2,"#e6a22e"),W.door(.171*h,0,{portal:"#d9d6d1",h:10.4,w:5}),W.door(.219*h,0,{portal:"#d9d6d1",h:11,w:5.6}),W.door(.25*h,0,{portal:"#857c74",h:10,w:4}),W.door(.665*h,0,{portal:"#857c74",h:10,w:4}),W.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),R=new Le;R.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(R.mesh(ee("#ffffff",{map:x,side:ge}))),[[.206,23],[.712,35]].forEach(function(P){var B=h/2-P[0]*h,J=B-P[1]/2,W=B+P[1]/2,st=c.zy,ot=st-10.4,G=-l+15.2,C="#f4f2ee",X=function(q,ct,dt,pt,Rt,j,I,V){c.sol.box(q,ct,dt,pt,Math.min(Rt,j),Math.max(Rt,j),I,V)};X(J,W,G,G+1.3,ot,ot+1,C),X(J,W,G,G+1.3,st-.8,st,C),X(J,J+1,G,G+1.3,st,ot,C),X(W-1,W,G,G+1.3,st,ot,C);for(var Q=J+1.4;Q<W-1.4;Q+=1.5)X(Q,Q+.7,G+.3,G+.9,st-.8,ot+1,"#4a4440");X(J,J+1.1,-l,G,ot,ot+1.1,C),X(J-1,W+1,-l,-l+.7,st,ot-.6,"#c9c5bc","#d9d5cc")});var T=c.zs+e.wid-n,A=-l,F=24,Z=de(2048,Math.round(F*2048/h),function(P,B,J){var W=B/h,st=function(X){return J-X*W};P.fillStyle="#62564b",P.fillRect(0,0,B,J),P.fillStyle="#4b423a";for(var ot=0;ot<B;ot+=15*W)P.fillRect(ot,0,2,J);P.fillRect(0,st(18.6),B,2),qn(P,0,st(13.4),B,12.6*W,3),P.fillStyle="#3f3833";for(var G=0;G<=26;G++)P.fillRect(G*B/26-2,st(13.4),G%4?4:16,13.4*W);P.fillRect(0,st(13.6),B,5),P.fillRect(0,st(10.6),B,3);function C(X,Q){P.fillStyle="#93693f",P.fillRect(X*B,st(13.4),(Q-X)*B,13.4*W),P.fillStyle="rgba(50,30,15,.35)";for(var q=0;q<13;q+=1)P.fillRect(X*B,st(q),(Q-X)*B,2)}P.fillStyle="#4b423a",P.fillRect(0,st(2.2),.81*B,2.2*W),C(.283,.362),[.2,.445].forEach(function(X){C(X-.021,X+.021),P.fillStyle="#2d2824",P.fillRect((X-.021)*B,st(13.4),.042*B,3*W),P.fillRect((X-.012)*B,st(10.4),.024*B,10.4*W),qn(P,(X-.0095)*B,st(9.6),.019*B,9.2*W,3),P.fillStyle="#d7dadb",P.fillRect((X-.008)*B,st(6.2),3,3*W),P.font="700 "+2*W+"px Arial, sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText("\u21166",X*B,st(12))}),P.strokeStyle="#cfd3d4",P.lineWidth=3,P.strokeRect(.862*B,st(10),.093*B,10*W),P.fillStyle="#cfd3d4",[.893,.924].forEach(function(X){P.fillRect(X*B-1,st(13),3,13*W)}),P.fillStyle="#f4f4f2",P.font="700 "+4.6*W+"px Arial, sans-serif",P.textAlign="right",P.textBaseline="middle",P.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",B*.985,st(18.8))},1,1,!0),L=new Le,U=de(1024,192,function(P,B,J){var W=J/F;P.fillStyle="#62564b",P.fillRect(0,0,B,J),qn(P,0,J-13.4*W,B,12.6*W,3),P.fillStyle="#3f3833";for(var st=0;st<=8;st++)P.fillRect(st*B/8-4,J-13.4*W,8,J);P.fillRect(0,J-13.6*W,B,5)},1,1,!0);L.quad([-h/2,A,T],[h/2,A,T],[h/2,A+F,T],[-h/2,A+F,T],[0,0],[1,0],[1,1],[0,1]),c.add(L.mesh(ee("#ffffff",{map:Z,roughness:.4,metalness:.1,side:ge})));var H=new Le;[-1,1].forEach(function(P){H.quad([P*h/2,A,c.zs-1],[P*h/2,A,T],[P*h/2,A+F,T],[P*h/2,A+F,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(H.mesh(ee("#ffffff",{map:U,roughness:.4,metalness:.1,side:ge}))),c.sol.quad([-h/2,A+F-4,c.zs],[h/2,A+F-4,c.zs],[h/2,A+F-4,T],[-h/2,A+F-4,T],"#5d534b"),c.sol.box(-h/2,h/2,A+F-4,A+F,T-1.4,T-.1,"#6b5f54"),[-1,1].forEach(function(P){c.sol.box(P*h/2-.7,P*h/2+.7,A+F-4,A+F,c.zs,T-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,A+F-1,A+F+8,T-14,T-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(P){c.sol.box(P[0],P[0]+14,A+F-4,A+F+1.5,c.zs+P[1],c.zs+P[1]+8,"#a7abad")});var k=new Se(new Ln(37,14.4),ee("#ffffff",{map:de(740,288,function(P,B,J){P.clearRect(0,0,B,J),P.font="italic 900 262px Arial, sans-serif",P.textAlign="center",P.textBaseline="middle",P.lineJoin="miter",P.lineWidth=14,P.fillStyle=P.strokeStyle="#8f1109";for(var W=18;W>0;W-=2)P.fillText("\u0410\u0422\u0411",B/2+W,J*.53+W*.5),P.strokeText("\u0410\u0422\u0411",B/2+W,J*.53+W*.5);P.fillStyle=P.strokeStyle="#ee2418",P.fillText("\u0410\u0422\u0411",B/2-4,J*.53),P.strokeText("\u0410\u0422\u0411",B/2-4,J*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return k.position.set(h/2-20,A+F+5,T+.5),k.userData.keep=1,c.add(k),[.2-.5,.445-.5].forEach(function(P){c.sol.box(P*h-5.4,P*h+5.4,A,A+.7,T,T+4.4,"#cbc6bc","#d8d3c9"),c.sol.box(P*h-7,P*h+7,A+13.5,A+14.2,T,T+6,"#9a7046","#4b423a")}),c.sol.box(.36*h,.456*h,A,A+.6,T,T+5,"#cbc6bc","#d8d3c9"),c.sol.box(h/2,h/2+5,A+13.5,A+14.2,T-34,T-21,"#9a7046","#4b423a"),c.sol.box(h/2+.02,h/2+.3,A,A+13.4,T-32,T-23,"#93693f"),c.sol.box(h/2+.2,h/2+.45,A,A+10,T-30,T-25,"#2d2824"),c.done()}var iv={frame:"#f7f7f5",dark:4};function mn(i){return Object.assign({},iv,i)}function rv(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,p=a+l[1]*n,m=e+r*.3,u=c===1||c===2;[[e,m-.22],u?[m+.22,e+r*.84]:[m+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(d){d&&qn(o,i.x(h+(u?.3:0)),i.y(d[1]),(p-h-(u?.6:0))*i.S,(d[1]-d[0])*i.S,4)})})}function sv(i,t,e){var n=16.4,r=xr(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",p=17.4,m=30.4,u=3.8,d=a+16.4,S="#f1efea",f=-s/2,g=13.2,b=16.5,M=21,v="#434b55",E=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function y(C,X){for(var Q=0;Q<4;Q++)C.opening("e",X*s,Q*Et+.3,mn({w:8.8,hh:10.6}))}function _(C,X){C.rect(X-(m-p)/2,X+(m-p)/2,0,d,cn);for(var Q=0;Q<5;Q++)C.opening("e",X,Q*Et+(Q===4?1.4:.3),mn({w:7.6,hh:10.6}));C.rect(X+5.2,X+5.7,0,d-2,"#dcdad5")}var x=r.side(1,r.zs,function(C){C.rect(0,s,0,a,cn),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(Q){C.rect(Q[0]*s,Q[1]*s,Et*3,a,h),C.rect(Q[0]*s,Q[1]*s,0,Et-1,h)}),E.forEach(function(Q){var q=Q[1]*s;if(Q[0]==="r")for(var ct=1;ct<4;ct++)C.rect(q-6.6,q+6.6,ct*Et,ct*Et+12.2,tc)}),C.rect(.7705*s,.7785*s,Et*2,a,"#e8c420"),E.forEach(function(Q){if(Q[0]==="c")return y(C,Q[1]);for(var q=0;q<4;q++)C.opening(Q[0]==="h"&&q?"h":"e",Q[1]*s,q*Et,mn({w:Q[0]==="h"&&q?7.4:9.2}))});for(var X=0;X<4;X++)C.opening("h",p-4.4,X*Et,mn({w:6.8,flip:1}));_(C,(p+m)/2)},17);x.q(m-.1,s,0,a,0),x.q(7,p+.1,0,a,0),x.q(p,m,0,d,u),E.forEach(function(C){var X=C[1]*s;C[0]==="c"&&(x.q(X-7,X+7,0,a-1.2,2.6),r.sol.box(X-s/2-7,X-s/2+7,0,a-1.25,r.zs,r.zs+2.55,cn))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(C){for(var X=1;X<4;X++)r.strip(1,C[0]*s,C[1]*s,X*Et+.5,5.2,S)}),x.done();var R=-s/2+.373*s,T=-s/2+.562*s;Oh(r,i,f-g,R,-13,-.05,r.zs-1,r.zs+b,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(C,X,Q){[[.27,5],[.58,5],[.83,5]].forEach(function(q){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(ct,dt){C.fillStyle=ct,C.fillRect((q[0]*Q+dt*4)*X,1.1*X,3.6*X,.7*X)})}),C.fillStyle="#e02a2e",C.font="900 "+2.7*X+"px Arial",C.textBaseline="middle",C.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*X,1.5*X),C.fillStyle="#e9ecee",[30,33.6].forEach(function(q){C.fillRect(q*X,4*X,.3*X,9*X)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(q){C.fillStyle=q[1],C.fillRect(q[0]*X,6*X,3*X,4*X)})}}),r.sol.quad([f-g,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-g,-.02,r.zs],"#bcb7ad"),r.sol.box(f-g+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-g+.4,r.zy+.4],[f-g+.4,r.zs+b-.4]],[[f-g+.4,r.zs+b-.4],[R,r.zs+b-.4]],[[f-g+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(C){en(r.rail("#2f3133"),[C[0][0],0,C[0][1]],[C[1][0],0,C[1][1]],4.7)});var A=f-g-.08,F=de(Math.round((l+b)*r.S),Math.round(13*r.S),function(C,X,Q){var q={S:r.S,g:C,x:Fi.prototype.x,rect:Fi.prototype.rect,y:function(pt){return(13-pt)*this.S}},ct=l/2;q.rect(0,l+b,0,13,"#43474d"),q.rect(0,l+b,12,13,"#2c2f34"),q.rect(ct-33,ct-17,0,10.6,"#30343a"),q.rect(ct-32,ct-17.8,0,10,"#1b1d20"),q.rect(ct-32,ct-17.8,7,10,"#3c4148");for(var dt=7.4;dt<10;dt+=.7)q.rect(ct-32,ct-17.8,dt,dt+.15,"#2c3036");[[ct-7,8,11.6,6.6],[ct-7,.8,7.6,6.6],[ct+19,7.4,11.6,5.4],[ct+33,7.4,11.4,5]].forEach(function(pt){q.rect(pt[0],pt[0]+pt[3],pt[1],pt[2],"#d9dcdc"),C.fillStyle="#5d6368",C.beginPath(),C.arc(q.x(pt[0]+pt[3]*.4),q.y((pt[1]+pt[2])/2),Math.min(pt[2]-pt[1],pt[3])*.36*q.S,0,7),C.fill()})},1,1,!0),Z=new Le;Z.quad([A,-13,r.zy],[A,-13,r.zs+b],[A,0,r.zs+b],[A,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(Z.mesh(ee("#ffffff",{map:F,side:ge}))),Oh(r,i,R,T,-13,4.2,r.zs-1,r.zs+b+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(C,X,Q){C.strokeStyle="rgba(120,95,50,.35)",C.lineWidth=Math.max(1,.1*X);for(var q=0;q<Q;q+=4.4)C.beginPath(),C.moveTo(q*X,0),C.lineTo(q*X,6.4*X),C.stroke();C.beginPath(),C.moveTo(0,3.2*X),C.lineTo(Q*X,3.2*X),C.stroke(),C.fillStyle="#1b1d20",C.fillRect(6*X,1.6*X,15*X,3*X),C.fillRect(27*X,1.6*X,12.6*X,3*X),C.fillStyle="#fff",C.font="900 "+2.2*X+"px Arial",C.textAlign="center",C.textBaseline="middle",C.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*X,3.2*X),C.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*X,3.2*X,11.6*X),C.fillStyle="#e8d9b0";for(var ct=7;ct<10;ct+=.9)C.fillRect(1.2*X,ct*X,(Q-14)*X,.42*X);C.fillStyle="#efb51e",C.fillRect((Q-6.6)*X,7*X,5.4*X,9.6*X),C.fillStyle="#f7f3e6",C.fillRect((Q-6.2)*X,7.4*X,4.6*X,1.7*X)}});var L=r.zs+b,U=R-27;r.sol.slab([U,-2.6,L],[R,-2.6,L],[R,-4.2,L+9],[U,-4.2,L+9],.5,"#eadfc8");for(var H=U;H<R-.1;H+=1.8)r.sol.box(H,H+1.5,-5.4,-4.2,L+8.8,L+9,H%3.6<1.8?"#f3ead7":"#dccfb2");[U+.4,(U+R)/2,R-.6].forEach(function(C){r.sol.box(C-.3,C+.3,-13,-4.4,L+8.2,L+8.8,"#8a7a5e"),r.sol.box(C-1.3,C+1.3,-11,-5,L+8,L+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var k=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],P=[.232,.735],B={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},J=r.side(-1,r.zy,function(C){C.rect(0,s,0,a,cn),[[.424,.4975],[.5025,.572]].forEach(function(Q){C.rect(Q[0]*s,Q[1]*s,Et*3,a,h),C.rect(Q[0]*s,Q[1]*s,0,Et-1,h)}),P.forEach(function(Q){var q=Q*s;C.rect(q-25,q+25,Et*3,a,h),C.rect(q-6,q+6,Et*.95,a,tc),C.rect(q-8.6,q+8.6,0,Et*.95,"#fbfbfa"),Gr(C,q,B)}),k.forEach(function(Q){var q=Q[1]*s;if(Q[0]==="c")return y(C,Q[1]);if(Q[0]==="t")rd(C,q,4),C.door(q,0,{portal:"#ffffff",w:6.4});else for(var ct=0;ct<4;ct++)C.opening(Q[0],q,ct*Et,mn({w:Q[0]==="h"?7.4:9.6,flip:Q[2]}))});for(var X=0;X<4;X++)C.opening("h",s-p+4.4,X*Et,mn({w:6.8}));_(C,s-(p+m)/2)},19);J.q(0,s-m+.1,0,a,0),J.q(s-p-.1,s-7,0,a,0),J.q(s-m,s-p,0,d,u),P.forEach(function(C){Vr(J,C*s,B,.2),r.strip(-1,C*s-11.3,C*s+11.3,o+.4,5.6,S),r.entrance(-1,C*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),k.forEach(function(C){var X=C[1]*s,Q=s/2-X;C[0]==="c"&&(J.q(X-7,X+7,0,a-1.2,2.6),r.sol.box(Q-7,Q+7,0,a-1.25,r.zy-2.55,r.zy,cn))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(C){for(var X=1;X<4;X++)r.strip(-1,C[0]*s,C[1]*s,X*Et+.5,5.2,S)}),J.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var W=de(Math.round(M*2*12),Math.round((a+4)*12),function(C,X,Q){var q={S:12,g:C,x:Fi.prototype.x,rect:Fi.prototype.rect,y:function(ct){return(a+4-ct)*this.S}};q.rect(0,M*2,0,a+4,cn),[-1,1].forEach(function(ct){for(var dt=0;dt<4;dt++)rv(q,M+ct*11.4,dt*Et+.7,14,11.2,c)})},1,1,!0),st=new Le;st.quad([f-.05,0,-M],[f-.05,0,M],[f-.05,a+4,M],[f-.05,a+4,-M],[0,0],[1,0],[1,1],[0,1]),r.add(st.mesh(ee("#ffffff",{map:W,side:ge}))),r.sol.box(f,f+p,0,a+4,-M,M,cn,"#8d9092"),r.sol.box(f+p,f+m,0,d,r.zy-u+.05,r.zs+u-.05,cn,"#8d9092"),r.sol.box(f+p-.3,f+m+.3,d,d+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(C){var X=function(lt,gt){return[Math.min(C*lt,C*gt),Math.max(C*lt,C*gt)]},Q=X(M-.2,l/2-.05),q=X(M,l/2+4.6);r.sol.box(f+7,f+p+.2,0,a-1.4,Q[0],Q[1],cn);for(var ct=1;ct<4;ct++)r.sol.box(f-2.2,f+p,ct*Et-1.2,ct*Et,q[0],q[1],"#f4f3f0"),en(r.rail("#2f3133"),[f-2,ct*Et,C*M],[f-2,ct*Et,C*(l/2+4.4)],4.7),en(r.rail("#2f3133"),[f-2,ct*Et,C*(l/2+4.4)],[f+p,ct*Et,C*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+p,a-1.6,a+4.8,q[0],q[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+p,a+4.8,a+5.2,q[0]-.2,q[1]+.2,"#5b5f64");var dt=3.1,pt=18.3,Rt=Et*3-1.4,j=a+15.3,I=f-3,V=function(lt,gt,xt,Ct,Pt,$,Ee){var Dt=X(Pt,$);r.sol.box(lt,gt,xt,Ct,Dt[0],Dt[1],Ee)};V(I,f,Rt,a+4,dt,dt+1.5,v),V(I,f,Rt,a+4,pt-1.5,pt,v),V(I,f,Rt,Rt+1.5,dt,pt,v),V(I,f+4,a+4,j,dt,dt+1.5,v),V(I,f+4,a+4,j,pt-1.5,pt,v),V(I,f+4,j-1.4,j,dt,pt,v),V(f-1.1,f-.1,a-.8,a+5,dt+1.4,pt-1.4,"#3d444d"),V(f-2.4,f-1.6,a+.2,j-1.4,(dt+pt)/2-.35,(dt+pt)/2+.35,v);for(var w=a-.4;w<j-1.8;w+=1.18)V(f-2.3,f-1.4,w,w+.42,dt+1.4,pt-1.4,"#4a525c");r.sol.bar([f-1.8,j-1.6,C*(C>0,pt-2)],[f+3.4,a+4.4,C*(pt-5)],.7,v),V(f+4,f+p,j-1.4,j,dt,dt+1.2,v),V(f+4,f+p,j-1.4,j,pt-1.2,pt,v);for(var z=f+1.2;z<f+p-.6;z+=1.5)V(z,z+.55,j-1,j-.35,dt+1,pt-1,"#4a525c");for(var K=a+5;K<j-1.6;K+=1.3)V(f+p-5.4,f+p,K,K+.45,pt-.9,pt-.5,"#4a525c")}),r.sol.box(f-1.1,f+2,Et+.3,Et*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,Et*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+m,rh:n,ov:3.6,color:kr,edge:"#2c2527",gutter:"#e9e9e6",end1:0,tex:"tile",gables:P.map(function(C){return{sd:-1,x:r.sideU(-1,C),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,Et*1.2,a+16),r.fire(1,-18,-8,[Et*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var ot=n/(l/2),G=function(C,X,Q,q,ct){for(var dt=Math.round((X-C)/6.4),pt=0;pt<dt;pt++){var Rt=C+(X-C)*pt/dt+.12,j=C+(X-C)*(pt+1)/dt-.12,I=[Rt,a+n-ct*ot+1.9,Q*ct],V=[j,a+n-ct*ot+1.9,Q*ct],w=[j,a+n-q*ot+1.9,Q*q],z=[Rt,a+n-q*ot+1.9,Q*q];Q>0?r.sol.slab(I,V,w,z,.5,pt%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(z,w,V,I,.5,pt%2?"#2a3a56":"#263450","#c9ced2")}};return G(f+m+22,f+m+66,1,24,38),G(f+m+72,f+m+104,1,24,38),G(-s/2+.53*s,-s/2+.64*s,1,24,38),G(-s/2+.66*s,s/2-8,1,24,38),G(s*.024,s*.108,-1,15,33),G(-s*.104,-s*.026,-1,15,33),G(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#4a3833"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(C){r.stack(C[0]*s,1,C[1],2.8,C[2],C[4],"#46322d","#2d211e"),C[3]&&r.stack(C[0]*s+4.4,1,C[1]-2,2.8,C[2]*.7,C[4]+.5,"#46322d","#2d211e"),r.stack(C[0]*s+2,-1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function rd(i,t,e){for(var n=e-1;n>0;n--){var r=n*Et;n===e-1?i.opening("t",t,0,mn({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,mn({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,mn({y0:r+1.2,y1:r+7}))}}function av(i,t,e){var n=15,r=xr(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",p="#f1efea",m;function u(v,E){for(var y=0;y<3;y++)v.opening("e",E*s,y*Et+.3,mn({w:8.8,hh:10.6}))}var d=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],S=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},g=r.side(1,r.zs,function(v){v.rect(0,s,0,a,cn),[[.437,.4975],[.5025,.563]].forEach(function(E){v.rect(E[0]*s,E[1]*s,Et*2,a,h),v.rect(E[0]*s,E[1]*s,0,Et-1,h)}),S.forEach(function(E){var y=E*s;v.rect(y-25,y+25,Et*2,a,h),v.rect(y-6,y+6,Et*.95,a,tc),v.rect(y-8.6,y+8.6,0,Et*.95,"#fbfbfa"),Gr(v,y,f)}),d.forEach(function(E){var y=E[1]*s;if(E[0]==="c")return u(v,E[1]);if(E[0]==="t")rd(v,y,3),v.door(y,0,{portal:"#ffffff",w:6.4});else for(var _=0;_<3;_++)v.opening(E[0],y,_*Et,mn({w:E[0]==="h"?7.4:9.6,flip:E[2]}))})},18);g.q(0,s,0,a,0),S.forEach(function(v){Vr(g,v*s,f,.2),r.strip(1,v*s-11.3,v*s+11.3,o+.4,5.6,p),r.entrance(1,v*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),d.forEach(function(v){var E=v[1]*s;v[0]==="c"&&(g.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(E-s/2-7,E-s/2+7,0,a-1.25,r.zs,r.zs+2.55,cn))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(1,v[0]*s,v[1]*s,E*Et+.5,5.2,p)}),g.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var b=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],M=r.side(-1,r.zy,function(v){v.rect(0,s,0,a,cn),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(E){v.rect(E[0]*s,E[1]*s,Et*2,a,h),v.rect(E[0]*s,E[1]*s,0,Et-1,h)}),b.forEach(function(E){var y=E[1]*s;if(E[0]==="r")for(var _=1;_<3;_++)v.rect(y-6.6,y+6.6,_*Et,_*Et+12.2,tc)}),b.forEach(function(E){if(E[0]==="c")return u(v,E[1]);for(var y=0;y<3;y++)v.opening(E[0]==="h"&&y?"h":"e",E[1]*s,y*Et,mn({w:E[0]==="h"&&y?7.4:9.2}))})});return M.q(0,s,0,a,0),b.forEach(function(v){var E=v[1]*s,y=s/2-E;v[0]==="c"&&(M.q(E-7,E+7,0,a-1.2,2.6),r.sol.box(y-7,y+7,0,a-1.25,r.zy-2.55,r.zy,cn))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(v){for(var E=1;E<3;E++)r.strip(-1,v[0]*s,v[1]*s,E*Et+.5,5.2,p)}),M.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"}),r.roof({rh:n,ov:3.6,color:kr,edge:"#2c2527",gutter:"#e9e9e6",tex:"tile",gables:S.map(function(v){return{sd:1,x:r.sideU(1,v),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#4a3833"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(v){r.stack(v[0]*s,-1,v[1],3,v[2],7,"#46322d","#2d211e"),v[3]&&r.stack(v[0]*s+4.4,-1,v[1]-3,3,v[2]*.6,8,"#46322d","#2d211e"),Math.abs(Math.abs(v[0])-.245)>.1&&r.stack(v[0]*s+2,1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function ov(i,t,e){var n=xr(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",p="#cb2418",m=14,u=r/m;function d(y,_){_.forEach(function(x){for(var R=1;R<3;R++)n.strip(y,x[0]*u+.3,x[1]*u-.3,R*Et+.5,5.4,h);for(var T=Math.ceil(x[0]+.5);T<x[1];T++)n.fin(y,T*u,0,Et*2+5.2,5.2,h,.8)})}var S={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(A){y.rect(A*u,(A+1)*u,Et*2,s,l),y.rect(A*u,(A+1)*u,0,Et-.8,l)}),[3,10].forEach(function(A){y.rect((A+.06)*u,(A+.94)*u,Et,Et*2-.9,p),y.rect((A+.06)*u,(A+.94)*u,Et*2,s,p)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var _=0;_<m;_++)for(var x=0;x<3;x++){var R=S[_]||(_===3||_===10)&&x;y.opening(R?"h":"e",(_+.5)*u,x*Et,mn({w:R?7.4:9.6,flip:_>6}))}y.rect(11.5*u-5.2,11.5*u+5.2,.5,11.4,"#f3f4f2");for(var T=1.2;T<11;T+=.9)y.rect(11.5*u-4.9,11.5*u+4.9,T,T+.14,"#cfd2d2")});f.q(0,r,0,s,0),f.done(),[1,2,5,6,8,12,13].forEach(function(y){var _=y*u-r/2,x=n.zs+5.1;n.sol.bar([_,Et*2+5,x],[_,s-1.1,x],.34,"#26282c"),n.sol.bar([_,s-1.3,x],[_,s-1.3,n.zs],.34,"#26282c")});var g=new Le;en(g,[6*u-r/2+.6,.9,n.zs+8],[7*u-r/2-.9,.9,n.zs+8],4.6),en(g,[7*u-r/2+.9,.9,n.zs+8],[8*u-r/2-.6,.9,n.zs+8],4.6);var b=g.mesh(Fh("#ffffff"),!0);b.userData.keep=1,n.add(b),d(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var M=[3.5/14,10.5/14],v={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},E=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,c),[0,6,7,13].forEach(function(T){y.rect(T*u,(T+1)*u,Et*2,s,l)}),[6,7].forEach(function(T){y.rect(T*u,(T+1)*u,0,Et-.8,l)}),y.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),M.forEach(function(T){var A=T*r;y.rect(A-24,A+24,Et*2,s,l),Gr(y,A,v),y.rect(A-7.3,A+7.3,0,a,p),y.rect(A-2.9,A+2.9,Et,a,c),y.opening("t",A,0,mn({w:4.4,y0:Et*2-1.4,y1:Et*2+9.6,md:Et*2+2.6,two:1})),y.opening("t",A,0,mn({w:4.8,y0:Et+.8,y1:Et+7})),y.door(A,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<m;_++)if(!(_===3||_===10))for(var x={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],R=0;R<3;R++)y.opening(x?"h":"e",(_+.5)*u,R*Et,mn({w:x?7.4:9.6,flip:_%2}))},19);return E.q(0,r,0,s,0),M.forEach(function(y){Vr(E,y*r,v,.2),n.strip(-1,y*r-11,y*r+11,a+.4,6,h),n.entrance(-1,y*r,0,{canopy:"#26292c",w:13,d:7})}),E.done(),d(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:kr,edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:M.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(y){n.end(y,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(y,-3.5,Et*1.25,s+16),n.fire(y,-9,-1,[Et*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#3b3031"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(y){n.stack(y[0]*r,1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#3b3031","#292122"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(y){n.stack(y[0]*r,-1,y[1],3,y[2],y[3],"#3b3031","#292122")}),n.done()}function lv(i,t,e){var n=xr(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",p="#3f302b",m="#3b3e42",u="#2b2d30",d=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function S(y,_,x,R){y.stripes(_,x,R*Et+.2,(R+1)*Et-(R===2?0:.8),p,"#2f231f",1)}var f=n.side(1,n.zs,function(y){y.rect(0,r,0,s,cn),[.206,.69].forEach(function(_){y.rect(_*r-6.4,_*r+6.4,0,Et*2,l),y.rect(_*r-6.4,_*r+6.4,Et*2,s,h)}),y.rect(.362*r,.513*r,0,Et,"#5a5a5e"),y.rect(.362*r,.513*r,Et,Et*2,h),y.rect(.362*r,.513*r,Et*2,s,l),y.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(_,x){y.rect(_*r-1.9,_*r+1.9,Et,Et*2,h),(x===1||x===2)&&y.rect(_*r-1.9,_*r+1.9,Et*2,s,l)}),S(y,.031*r-6.4,.031*r-3.9,2),S(y,.4*r+3.9,.4*r+6.6,2),S(y,.475*r-6.6,.475*r-3.9,2),S(y,.93*r+3.9,.93*r+7.6,2),S(y,.93*r-7.4,.93*r-3.9,1),d.forEach(function(_,x){for(var R=0;R<3;R++)y.opening(_[0]==="e"||!R?"e":"h",_[1]*r,R*Et,mn({w:_[0]==="e"?9.8:R?7.2:8.6,flip:x>6&&x%2}))})});f.q(0,r,0,s,0),f.done(),d.forEach(function(y){for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(1,y[1]*r-_,y[1]*r+_,x*Et+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var g=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],b=[.26,.765],M={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(y){y.rect(0,r,0,s,cn),y.rect(.442*r,.597*r,0,Et-.6,p),y.rect(.505*r,.535*r,Et*2,s,c),y.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),b.forEach(function(_){y.rect(_*r-22,_*r+22,0,s,c),Gr(y,_*r,M)}),g.forEach(function(_){if(_[0]==="n"){var x=_[1]*r,R=_[1]<.23||_[1]>.6&&_[1]<.74?-1:1;y.rect(x-6,x+6,Et,Et*2-.4,h),y.stripes(x-6,x+6,0,Et-.8,p,"#2f231f",1)}_[0]==="e"&&y.rect(_[1]*r-5.2,_[1]*r+5.2,Et*2-2,Et*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(_){var x=g[_[0]][1]*r,R=_[1]>0;S(y,R?x-6.4:x+3.9,R?x-3.9:x+6.4,2),S(y,R?x+3.9:x-6.4,R?x+6.4:x-3.9,1)}),g.forEach(function(_,x){var R=_[1]*r;if(_[0]==="t")y.opening("t",R,0,mn({w:5.4,y0:25.6,y1:33.6,md:31})),y.opening("t",R,0,mn({w:5.4,y0:20.2,y1:23.8})),y.opening("t",R,0,mn({w:5.4,y0:13.4,y1:18.8})),y.door(R,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var T=0;T<3;T++)y.opening(_[0]==="e"||!T?"e":"h",R,T*Et,mn({w:_[0]==="e"?9.8:T?7.2:8.6,flip:x%2}))})},19);v.q(0,r,0,s,0),b.forEach(function(y){Vr(v,y*r,M,.2),[-6.4,6.4].forEach(function(_){n.strip(-1,y*r+_-4,y*r+_+4,a+.4,3,m,u)}),n.entrance(-1,y*r,0,{canopy:"#26282b",w:9.5})}),g.forEach(function(y){if(y[0]!=="t")for(var _=y[0]==="e"?5.9:4.7,x=1;x<3;x++)n.strip(-1,y[1]*r-_,y[1]*r+_,x*Et+.4,3,m,u)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(y){n.boards(-1,y[0],y[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:kr,edge:"#2c2527",end0:.5,end1:.5,gables:b.map(function(y){return{sd:-1,x:n.sideU(-1,y),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(y){n.end(y,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:y<0?27:-14,pe:3.2}),n.fire(y,-13,17,[7,17.5,29.5],y<0?1:-1),n.cage(y,y<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var E=new Se(new Ln(8.4,6),ee("#ffffff",{map:de(224,160,function(y,_,x){y.fillStyle="#2b2e32",y.fillRect(0,0,_,x),y.fillStyle="#f7f7f5",y.fillRect(6,6,_-12,x-12),y.strokeStyle="#a02034",y.lineWidth=5,y.beginPath(),y.moveTo(24,62),y.lineTo(78,26),y.lineTo(200,26),y.lineTo(200,108),y.stroke(),y.fillStyle="#a02034",y.font="700 46px Arial, sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText("Smart",106,62),y.font="700 24px Arial, sans-serif",y.fillText("HOUSE",108,94),y.fillStyle="#26282b",y.font="700 25px Arial, sans-serif",y.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",_/2,132)},1,1,!0),side:ge}));return E.position.set(-r/2-.7,12,32),E.rotation.y=-Math.PI/2,E.userData.keep=1,n.add(E),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#3b3031"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(y){n.stack(y[0]*r,1,y[1],y[4],y[2],y[3],"#3b3031","#292122")}),[-.35,-.128,-.017,.099,.326].forEach(function(y){n.stack(y*r,-1,11,3.2,12,1.8,"#3b3031","#292122")}),n.done()}var nd={br:["#93705c","#573a2b"],rd:["#c0563e","#46342d"],cr:["#e2d2b4","#574232"],or:["#cf6433","#42302a"]},id=[{t:"open",pil:"br",up:"br",rec:"br"},{t:"half",pil:"br",up:"br",rec:"br"},{t:"glass",pil:"br",up:"br",rec:"rd",wall:"#dfd0b8",gar:"#4c3428",side:"#dfd0b8",low:"#dfd0b8"},{t:"siding",pil:"rd",up:"",rec:"rd",wall:"#ece3d3",side:"#ece3d3",low:"#e0603f"},{t:"glass",pil:"cr",up:"cr",rec:"or",side:"#d8703a",low:"#d8733c",sash:1},{t:"open",pil:"br",up:"br",rec:"rd"},{t:"half",pil:"br",up:"br",rec:"br"}];function hi(i,t,e,n,r,s,a,o){o=o||{};var l=o.fr||"#f7f7f5",c=(e-t)/s,h=o.ws,p=t;i.rect(t-.4,e+.4,n-.4,r+.4,l);for(var m=0;m<s;m++){for(var u=h?(e-t)*h[m]:c,d=p+.2,S=p+u-.2,f=[n].concat(o.lo?[o.lo]:[],a?[a]:[],[r]),g=0;g+1<f.length;g++)qn(i.g,i.x(d),i.y(f[g+1]-(g+2<f.length?.2:0)),(S-d)*i.S,(f[g+1]-f[g]-(g?.2:0)-(g+2<f.length?.2:0))*i.S,o.dark);p+=u}}function cv(i,t,e){var n=xr(i,t,e,{floors:30/Et,rh:10}),r=n.L,s=7,a=r/s,o=n.sol,l=14.5,c=31,h=37,p="#f2efe8",m="#573628",u="#4c3025",d=n.zy,S=d+6.65,f=d-1.6,g=function(I){return r/2-I};function b(I,V,w,z,K,lt){lt&&I.stripes(V,w,z,K,nd[lt][0],nd[lt][1],1.74)}function M(I,V,w,z,K,lt,gt,xt){o.box(Math.min(g(I),g(V)),Math.max(g(I),g(V)),w,z,Math.min(K,lt),Math.max(K,lt),gt,xt)}var v=n.side(1,n.zs,function(I){I.rect(0,r,0,h,p);for(var V=0;V<s;V++){var w=(V+.5)*a;b(I,w-11.8,w+11.8,l,h,"br"),hi(I,w-9.5,w-.55,l+.6,l+11.6,2,l+8.9),hi(I,w+.55,w+9.5,l+.6,l+11.6,2,l+8.9),I.rect(w-.55,w+.55,l+.2,l+12,"#f7f7f5"),hi(I,w-9.5,w+9.5,.9,12,4,9.1),I.rect(V*a+1,V*a+1.55,0,c,"#d9d5ca")}},7);v.q(0,r,0,c+.6,0);for(var E=0;E<s;E++){var y=(E+.5)*a;v.t([y-11.8,c+.4],[y+11.8,c+.4],[y,36.3],.06)}var _=n.side(-1,d,function(I){I.rect(0,r,0,h,p),id.forEach(function(V,w){var z=w*a,K=V.t==="open"||V.t==="half",lt=K?19:26.4,gt=z+27.6,xt=Math.min(z+32.5,r),Ct=V.wall||p,Pt;for(b(I,gt,xt,1.4,c+2,V.rec),hi(I,gt+.6,xt-.6,6,12.6,1,10.3),hi(I,gt+.6,xt-.6,21,27.8,1,25.3),I.rect(z+lt,xt,0,1.4,"#4b362c"),I.rect(z+2.6,z+lt,0,l,Ct),I.rect(z+2.6,z+lt,0,1.4,"#4b362c"),b(I,z+2.6,z+5.9,1.4,l,V.pil),(V.t!=="glass"||!V.sash)&&b(I,z+17,z+19,1.4,l,V.pil),I.rect(z+5.7,z+17.2,0,13.4,"#f6f6f4"),I.rect(z+6,z+17,13.1,l,"#e2dfd7"),V.gar&&I.rect(z+7.6,z+16.2,0,11.6,V.gar),Pt=.7;Pt<12.6;Pt+=.74)I.rect(z+(V.gar?7.6:6.2),z+(V.gar?16.2:16.7),Pt,Pt+.13,V.gar?"#3a2620":"#c9cdce");if(K?(I.rect(z+21.9,z+26.3,.9,11.4,"#f2efe8"),I.rect(z+22.3,z+25.9,.9,11,"#4a2d22"),I.rect(z+23,z+25.2,6.6,10.2,"#5f3d2e")):hi(I,z+20.9,z+24.9,6,12.6,1,10.3),V.up&&b(I,z+2.6,z+5.6,l,c,V.up),V.t==="open")b(I,z+5.6,z+8.6,l,c,"br"),hi(I,z+9.2,z+17,l+.8,28.2,3,25.2),b(I,z+17.6,z+21.6,l,c,"br"),hi(I,z+22.6,z+25,l+2,28.2,1,25.2);else if(V.t==="half")hi(I,z+7.6,z+16.2,16.4,28.2,2,25),b(I,z+18.6,z+22.8,l,c,"br"),hi(I,z+23.4,z+25.4,l+.8,27,1,24.4);else if(I.rect(z+5.6,z+25.6,l,c,Ct),V.sash?hi(I,z+6.5,z+16.6,18.8,29.4,3,26.3,{ws:[.29,.42,.29]}):hi(I,z+6.5,z+16.2,15.6,29.4,3,26.3,{lo:19.6}),I.rect(z+17.6,z+25.6,l,19.9,V.low),V.t==="siding")for(I.rect(z+17.6,z+25.6,19.9,c,u),Pt=20.8;Pt<c;Pt+=.95)I.rect(z+17.6,z+25.6,Pt,Pt+.12,"#38221a");else V.sash&&I.rect(z+17,z+18.7,19.9,c,u),hi(I,z+19,z+24.9,20.3,29.4,2,26.3)})},7);function x(I,V,w,z,K,lt,gt){_.T.quad([g(I),z,V],[g(I),z,w],[g(I),K,w],[g(I),K,V],_.uv(lt,z),_.uv(gt,z),_.uv(gt,K),_.uv(lt,K))}_.q(0,r,0,33.6,d-S);var R=new Le,T="#3d3c3c",A="#f3f0ea";function F(I,V,w,z,K,lt,gt){[-1,1].forEach(function(xt){var Ct=[I+xt*V,K,w],Pt=[I,z,w],$=[I,z,lt],Ee=[I+xt*V,K,gt],Dt=Math.hypot(V,z-K)/10;R.quad(Ct,Pt,$,Ee,[0,0],[0,Dt],[Math.abs(w-lt)/10,Dt],[Math.abs(w-gt)/10,0]),o.skirt(Ct,Pt,$,Ee,1.55,A),o.bar([Ct[0],Ct[1]+.02,w],[Pt[0],Pt[1]+.02,w],.55,T)})}id.forEach(function(I,V){var w=V*a,z=I.t==="open"||I.t==="half",K=z?19:26.4,lt=I.t==="open"?0:I.t==="half"?18.6:25.6,gt=I.wall||p;if(_.q(w+2.6,w+K,0,l,0),_.q(w+2.6,w+5.6,l,c+.6,0),x(w+2.6,S,d,0,c+.6,w+2.7,w+5.4),z?x(w+K,S,d,0,l,w+17.2,w+18.8):(o.quad([g(w+K),0,S],[g(w+K),0,d],[g(w+K),l,d],[g(w+K),l,S],I.side),M(w+K-.1,w+K+.22,.9,11.2,S+-1.2,d+1.2,"#24262b")),M(w+5.6,w+25.6,l-.7,l,f,S,"#e6e2d9"),lt&&(_.q(w+5.6,w+lt,l,c+.4,1.6),o.quad([g(w+5.6),l,d],[g(w+5.6),l,f],[g(w+5.6),c,f],[g(w+5.6),c,d],gt),I.t==="half"?o.quad([g(w+lt),l,S],[g(w+lt),l,f],[g(w+lt),c,f],[g(w+lt),c,S],p):x(w+lt,S,f,l,c+.4,w+(I.t==="siding"?17.8:18.9),w+25.4)),z){var xt=I.t==="open"?15.4:18.6;M(w+xt,w+25.6,l,19.8,f,f+.8,p),M(w+24.8,w+25.6,l,19.8,f,S,p),I.t==="open"&&(M(w+5.6,w+xt,l,l+1.1,f,f+.8,p),[16.4,17.4,18.4,19.4].forEach(function($){M(w+5.6,w+xt,$,$+.5,f+.1,f+.4,"#3d2a22"),M(w+5.6,w+5.9,$,$+.5,f,S,"#3d2a22")}),[5.7,9,12.2,15].forEach(function($){M(w+$,w+$+.4,l+1,19.9,f,f+.5,"#3d2a22")}))}M(w+4.7,w+26.5,30.1,31.2,f-1,f,m),M(w+25.6,w+26.5,30.1,31.2,f,S,m),z&&M(w+5.6,w+25.6,30.4,31,f,S,"#4a3125"),[4.7,25.6].forEach(function($){M(w+$,w+$+.9,13.3,31.2,f-1,f-.1,m)}),M(w+25.6,w+26.5,13.3,14.2,f-1,f+4.6,m);var Ct=g(w+12),Pt=f-3.1;F(Ct,11.6,Pt,37,32,-18.8,-29),o.tri([Ct-11,31,f+.5],[Ct+11,31,f+.5],[Ct,36,f+.5],"#efebe1"),[-1,1].forEach(function($){o.box(Math.min(Ct+$*11.6,Ct+$*7.4),Math.max(Ct+$*11.6,Ct+$*7.4),31,31.9,Pt,f+.5,A)}),M(w+K,Math.min(w+33,r),0,.55,S,d,"#bcb6aa","#cbc5b9"),I.sash&&M(w+26.4,w+32.9,13.5,14.2,d-.5,d+.3,m),z?M(w+19.4,w+27.2,0,.9,S,S-4.4,"#b7b3aa","#c6c2b8"):(M(w+26.4,w+31.4,0,.9,S,d+.4,"#8d8a84","#bdb9b0"),M(w+26.4,w+30,0,.45,d+.4,d-1.4,"#8d8a84","#bdb9b0"),[1.8,3.2,4.6].forEach(function($){o.bar([g(w+31.2),$+.9,S-1],[g(w+31.2),$+.9,d+.6],.3,"#2c2c2e")}))}),_.done(),v.done();for(var Z=0;Z<s;Z++)(function(I){var V=n.zs,w=V+6,z="#38302b",K,lt;for(o.box(I-11.8,I+11.8,l-1.7,l,V,w,"#f4f1ea"),o.box(I-12,I+12,l-2.6,l-1.7,w-.7,w+.2,m),K=-1;K<2;K+=2)o.box(I+K*11.6-.4,I+K*11.6+.4,l-2.6,l-1.7,V,w,m),o.box(I+K*11.6-.5,I+K*11.6+.5,l-2.6,c+.9,w-.7,w+.3,m),o.box(I+K*11.6-.35,I+K*11.6+.35,29,30,V,w,m),o.box(I+K*11.6-.35,I+K*11.6+.35,l+4.3,l+5,V,w,"#6b4433");o.box(I-11.6,I+11.6,29,30.1,w-.6,w+.2,m),o.box(I-11.6,I+11.6,l+4.3,l+5,w-.5,w+.1,"#6b4433"),[.8,1.5,2.2,2.9,3.6].forEach(function(gt){o.bar([I-11.6,l+gt,w-.2],[I+11.6,l+gt,w-.2],.16,z),[-1,1].forEach(function(xt){o.bar([I+xt*11.6,l+gt,V],[I+xt*11.6,l+gt,w],.16,z)})}),[-7,-2.4,2.4,7].forEach(function(gt){o.box(I+gt-.18,I+gt+.18,l,l+4.4,w-.4,w,z)}),F(I,13.1,w+1.6,37,31.7,4.6,31.4)})(-r/2+(Z+.5)*a);var L=-r/2-2.2,U=r/2+2.2,H=40.4,k=-12,P=8.2/16.4,B=9.1/45.6;function J(I,V,w,z,K){var lt=H-Math.abs(w-k)*(z>0?B:P),gt=[I,lt,w],xt=[V,lt,w],Ct=[V,H,k],Pt=[I,H,k],$=Math.hypot(H-lt,k-w)/10;R.quad(gt,xt,Ct,Pt,[I/10,0],[V/10,0],[V/10,$],[I/10,$]),K&&(o.skirt(gt,xt,Ct,Pt,1.2,A),o.box(I,V,lt-1.4,lt-.3,Math.min(w,w+z*.8),Math.max(w,w+z*.8),"#eceae4"))}J(L,U,-28.4,-1,1),o.box(-r/2,r/2,31,31.4,-28.4,S,"#f3f0ea");for(var W=0;W<=s;W++){var st=W?-r/2+(W-.5)*a+13:L,ot=W<s?-r/2+(W+.5)*a-13:U;J(st,ot,33.6,1,1),o.box(st,ot,30.6,31,n.zs,33.6,"#f3f0ea"),W<s&&J(ot,ot+26,n.zs-.3,1)}n.add(R.mesh(ee("#4a4a4e",{map:i.roofTex("tile"),side:ge}))),[-1,1].forEach(function(I){for(var V=I*r/2,w=[[0,S],[0,n.zs],[31,n.zs],[H-1,k],[33.4,S]],z=1;z<4;z++)o.tri([V,w[0][0],w[0][1]],[V,w[z][0],w[z][1]],[V,w[z+1][0],w[z+1][1]],"#f1eee7")});function G(I,V,w,z,K,lt,gt){gt=gt||1.4,o.box(I-gt,I+gt,z,K,V,w,"#f1eee6"),o.box(I-gt-.45,I+gt+.45,K,K+.5,V-.45,w+.45,"#4b4441");for(var xt=0;xt<lt;xt++){var Ct=V+(w-V)*(xt+.5)/lt,Pt=Math.min(.5,(w-V)/lt*.32);[-1,1].forEach(function($){o.quad([I+$*(gt+.05),K-2.3,Ct-Pt],[I+$*(gt+.05),K-2.3,Ct+Pt],[I+$*(gt+.05),K-.6,Ct+Pt],[I+$*(gt+.05),K-.6,Ct-Pt],"#3b3735")})}}for(var C=0;C<s;C++){var X=-r/2+C*a+(C?.3:1.9);G(X,-11.8,2.2,34,51,7),G(X,6.6,11,32,50.6,3),G(X,21.6,25.2,30,43.4,1),G(-r/2+(C+1)*a-17.6,-9.6,-6.2,34,51.2,1)}G(r/2-1.9,21.6,25.2,30,43.4,1);for(var Q=0;Q<s;Q++){var q=Q*a+25.2;[[0,2.4],[3.4,2.4]].forEach(function(I){var V=P,w=-21,z=-17.4,K=function(lt){return 32.2+(lt+28.4)*V+.35};o.quad([g(q+I[0]),K(w),w],[g(q+I[0]+I[1]),K(w),w],[g(q+I[0]+I[1]),K(z),z],[g(q+I[0]),K(z),z],"#a9bcc6")})}for(var ct=n.zs+31,dt=new Le,pt=0;pt<=s;pt++)en(dt,[-r/2+pt*a,0,n.zs+5],[-r/2+pt*a,0,ct],4.8);en(dt,[-r/2,0,ct],[r/2,0,ct],4.8);var Rt=dt.mesh(Fh("#ffffff"),!0);Rt.userData.keep=1,n.add(Rt),o.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8");function j(I,V){o.box(I-.2,I+.2,.6,10.6,V-.2,V+.2,"#8a8780");for(var w=4.6,z=[[I-w,9,V-w],[I+w,9,V-w],[I+w,9,V+w],[I-w,9,V+w]],K=0;K<4;K++)o.tri(z[K],z[(K+1)%4],[I,11.4,V],"#f8f6f1");o.box(I-1.8,I+1.8,3,3.3,V-1.8,V+1.8,"#b98f62")}return j(-r/2+5.5*a-3,n.zs+20),j(-r/2+3.5*a+4,n.zs+21),o.box(-r/2+2.12*a,-r/2+2.88*a,0,1,n.zs+12,n.zs+27,"#a97f55","#bd9266"),j(-r/2+2.5*a,n.zs+20),n.done()}function hv(i,t){var e=i.L,n=i.W,r=de(96,128,function(p,m,u){var d=$n(17);p.fillStyle="#77726c",p.fillRect(0,0,m,u);for(var S=0;S<150;S++)p.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][S%5],p.beginPath(),p.ellipse(d()*m,d()*u,5+d()*6,3.5+d()*4,d()*3,0,7),p.fill()},1,1),s=new Le,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(p){s.quad([p[0][0],0,p[0][1]],[p[1][0],0,p[1][1]],[p[1][0],h,p[1][1]],[p[0][0],h,p[0][1]],[0,0],[p[2],0],[p[2],1],[0,1])}),i.add(s.mesh(ee("#ffffff",{map:r,side:ge}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function sd(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function ad(i,t){var e={b31:sv,b33:ov,b35:lv,b37:av,b21:cv,b41:nv,b43:tv,b45:ev};Object.keys(e).forEach(function(n){i.obj=n;var r=e[n](i,n,Object.assign({},t[n])),s=r.group;i.anchor(n,s.position.x,s.position.y+r.top+6,s.position.z)}),i.obj=null}function od(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),p=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=p;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],p=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(p){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/p,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/p;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function ld(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(p){var m=new li;p.o.forEach(function(E,y){y?m.lineTo(E[0],E[1]):m.moveTo(E[0],E[1])}),p.h.forEach(function(E){var y=new $i;E.forEach(function(_,x){x?y.lineTo(_[0],_[1]):y.moveTo(_[0],_[1])}),m.holes.push(y)});var u=null;p.z&&(u={},p.o.forEach(function(E,y){u[Math.round(E[0]*10)+","+Math.round(E[1]*10)]=p.z[y]}),(p.zh||[]).forEach(function(E,y){E.forEach(function(_,x){u[Math.round(p.h[y][x][0]*10)+","+Math.round(p.h[y][x][1]*10)]=_})}));for(var d=new ur(m),S=d.attributes.position,f=d.index.array,g=0;g<f.length;g++){var b=g-g%3+2-g%3,M=S.getX(f[b]),v=S.getY(f[b]);r.push(i.vx(M),(u&&u[Math.round(M*10)+","+Math.round(v*10)]||0)+n.dy,i.vz(v)),e[n.m][0]==="meadow"?s.push((M-i.cx)*a,-(v-i.cy)*a):s.push(M*a,v*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Ke;c.setAttribute("position",new he(r,3)),c.setAttribute("normal",new he(o,3)),c.setAttribute("uv",new he(s,2));var h=new Se(c,ee("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new ue("#ffffff")},i.register(n.id,h))}})}function cd(i,t){(t.lines.dis||[]).forEach(function(s){var a=new Ke,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.58,i.vz(c[1])]});a.setAttribute("position",new he([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new he([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Se(a,ee("#74bcae",{side:ge}));l.receiveShadow=!0,i.scene.add(l)}),(t.lines.ev||[]).forEach(function(s){var a=new Ke,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.72,i.vz(c[1])]});a.setAttribute("position",new he([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new he([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Se(a,ee("#46b7ab",{side:ge}));l.receiveShadow=!0,i.scene.add(l)});var e=null;(t.lines.evic||[]).forEach(function(s){e=e||ee("#ffffff",{map:de(256,192,function(o){o.clearRect(0,0,256,192),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=13,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(40,112),o.lineTo(40,82),o.quadraticCurveTo(42,70,58,66),o.lineTo(82,34),o.quadraticCurveTo(88,26,100,26),o.lineTo(156,26),o.quadraticCurveTo(166,26,172,34),o.lineTo(196,66),o.quadraticCurveTo(216,70,216,86),o.lineTo(216,112),o.closePath(),o.stroke(),[78,178].forEach(function(l){o.beginPath(),o.arc(l,114,17,0,7),o.fill()}),o.beginPath(),o.moveTo(138,40),o.lineTo(108,76),o.lineTo(126,76),o.lineTo(118,102),o.lineTo(150,64),o.lineTo(131,64),o.closePath(),o.fill(),o.lineWidth=9,o.beginPath(),o.moveTo(40,100),o.bezierCurveTo(6,100,14,164,60,164),o.lineTo(108,164),o.stroke(),o.fillRect(108,148,34,32),o.fillRect(142,153,16,6),o.fillRect(142,169,16,6)},1,1,!0),transparent:!0,depthWrite:!1});var a=new Se(new Ln(9.2,6.9),e);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.86,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});var n=null;(t.lines.wheel||[]).forEach(function(s){n=n||ee("#ffffff",{map:de(128,128,function(o){o.clearRect(0,0,128,128),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=9,o.lineCap=o.lineJoin="round",o.beginPath(),o.arc(50,18,10,0,7),o.fill(),o.beginPath(),o.moveTo(51,34),o.lineTo(54,66),o.lineTo(86,66),o.lineTo(99,101),o.lineTo(112,96),o.stroke(),o.beginPath(),o.moveTo(53,48),o.lineTo(80,48),o.stroke(),o.beginPath(),o.arc(56,84,32,.12*Math.PI,1.32*Math.PI),o.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var a=new Se(new Ln(8,8),n);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.74,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});function r(s,a,o,l){var c=[],h=[];s.forEach(function(u){var d=u[2]-u[0],S=u[3]-u[1],f=Math.hypot(d,S)||1,g=-S/f*a/2,b=d/f*a/2,M=i.gy(u[0],u[1])+o,v=i.gy(u[2],u[3])+o,E=[i.vx(u[0]+g),M,i.vz(u[1]+b)],y=[i.vx(u[2]+g),v,i.vz(u[3]+b)],_=[i.vx(u[2]-g),v,i.vz(u[3]-b)],x=[i.vx(u[0]-g),M,i.vz(u[1]-b)];[E,y,_,E,_,x].forEach(function(R){c.push(R[0],R[1],R[2]),h.push(0,1,0)})});var p=new Ke;p.setAttribute("position",new he(c,3)),p.setAttribute("normal",new he(h,3));var m=new Se(p,ee(l));m.receiveShadow=!0,i.scene.add(m)}r(t.lines.dash,.9,.55,"#f1f1ec"),r(t.lines.stall,.55,.62,"#f2f2ee"),r(t.lines.cross,2.4,.56,"#f4f4f0")}function hd(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,p,m,u,d){for(var S=[],f=[],g=[],b=[],M=0;M<l;M++){var v=[[M,h],[M,p],[M+1,p],[M,h],[M+1,p],[M+1,h]].map(function(_){var x=_[0]/l,R=e.a[0]+a*s*x-o*_[1],T=e.a[1]+o*s*x+a*_[1];return[i.vx(R),i.gy(R,T)+d,i.vz(T),1-x*x*(3-2*x),R*u,T*u]});v.forEach(function(_){S.push(_[0],_[1],_[2]),f.push(1,1,1,_[3]),g.push(_[4],_[5]),b.push(0,1,0)})}var E=new Ke;E.setAttribute("position",new he(S,3)),E.setAttribute("normal",new he(b,3)),E.setAttribute("color",new he(f,4)),E.setAttribute("uv",new he(g,2));var y=new Se(E,ee("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:ge}));y.receiveShadow=!0,i.scene.add(y)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function ud(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8.4,"#1d6b41"]},n=new ze,r={},s=new Le,a=de(64,64,function(h){h.fillStyle="#7da65f",h.fillRect(0,0,64,64),h.fillStyle="#4d7536";for(var p=0;p<64;p+=10)h.fillRect(0,p,64,3);h.fillRect(0,0,4,64)},1,1),o=new Le;t.fences.forEach(function(h){if(h[4]==="stone"){var p=i.vx(h[0]),m=i.vz(h[1]),u=i.vx(h[2]),d=i.vz(h[3]),S=Math.hypot(u-p,d-m),f=Math.max(1,Math.round(S/10.5)),g=i.gy(h[0],h[1]),b=-(d-m)/S*.7,M=(u-p)/S*.7,v=function(Rt,j,I,V){n.slab([p+b*I,Rt+j,m+M*I],[u+b*I,Rt+j,d+M*I],[u-b*I,Rt+j,d-M*I],[p-b*I,Rt+j,m-M*I],j,V)};v(g-1,11.6,1,"#918a80");for(var E=0;E<6;E++)v(g+1.1+E*1.6,.22,1.08,"#766f66");v(g+10.6,.6,1.5,"#6f6961");for(var y=0;y<=f;y++){var _=p+(u-p)*y/f,x=m+(d-m)*y/f;n.box(_-1.15,_+1.15,g-1,g+12,x-1.15,x+1.15,"#857e74"),n.box(_-1.7,_+1.7,g+12,g+12.8,x-1.7,x+1.7,"#6b655d")}return}if(h[4]==="lime"||h[4]==="gate"){for(var R=Math.hypot(h[2]-h[0],h[3]-h[1]),T=h[4]==="gate"?1:Math.max(1,Math.round(R/17)),A=-(h[3]-h[1])/R*.6,F=(h[2]-h[0])/R*.6,Z=function(Rt,j,I){var V=h[0]+(h[2]-h[0])*Rt,w=h[1]+(h[3]-h[1])*Rt;return[i.vx(V+A*j),i.gy(V,w)+I,i.vz(w+F*j)]},L=function(Rt,j,I,V,w,z,K){n.slab(Z(Rt,w,I),Z(j,w,I),Z(j,-w,I),Z(Rt,-w,I),V,z,K)},U=0;U<T;U++){var H=U/T,k=(U+1)/T;h[4]==="gate"?(L(H,k,7.4,6.9,.45,"#7a4e37","#74492f"),[2.2,3.9,5.6].forEach(function(Rt){L(H,k,Rt,.14,.52,"#4d2f20")})):(L(H,k,6.4,7.4,1,"#e8dfcd","#dcc598"),L(H,k,6.9,.5,1.45,"#eee7d9"),L(H,k,3.2,.12,1.03,"#c2a97b"))}for(var P=0;P<=T;P++){var B=Z(P/T,0,0),J=1.25;n.box(B[0]-J,B[0]+J,B[1]-1,B[1]+8,B[2]-J,B[2]+J,"#dac294"),n.box(B[0]-J-.4,B[0]+J+.4,B[1]+8,B[1]+8.5,B[2]-J-.4,B[2]+J+.4,"#eee7d9"),[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(Rt){var j=J+.2;n.tri([B[0]+Rt[0]*j,B[1]+8.5,B[2]+Rt[1]*j],[B[0]+Rt[2]*j,B[1]+8.5,B[2]+Rt[3]*j],[B[0],B[1]+9.5,B[2]],"#e3dac9")})}return}for(var W=e[h[4]],st=Math.hypot(h[2]-h[0],h[3]-h[1]),ot=Math.max(1,Math.ceil(st/(h[4]==="mesh"?11.4:16))),G=[],C=0;C<=ot;C++){var X=h[0]+(h[2]-h[0])*C/ot,Q=h[1]+(h[3]-h[1])*C/ot;G.push([i.vx(X),i.gy(X,Q),i.vz(Q)])}for(var q=0;q<ot;q++){var ct=G[q],dt=G[q+1];h[4]==="slat"?o.quad(ct,dt,[dt[0],dt[1]+W[0],dt[2]],[ct[0],ct[1]+W[0],ct[2]],[0,0],[1,0],[1,1],[0,1]):en(h[4]==="mesh"?s:r[W[1]]=r[W[1]]||new Le,ct,dt,W[0]);var pt=h[4]==="mesh"?.5:.35;n.box(ct[0]-pt,ct[0]+pt,ct[1],ct[1]+W[0]+.5,ct[2]-pt,ct[2]+pt,W[1]),h[4]==="mesh"&&q===ot-1&&n.box(dt[0]-pt,dt[0]+pt,dt[1],dt[1]+W[0]+.5,dt[2]-pt,dt[2]+pt,W[1])}});var l=de(128,128,function(h){h.clearRect(0,0,128,128),h.fillStyle="rgba(255,255,255,.95)";for(var p=2;p<128;p+=9.14)h.fillRect(p,0,2.6,128);for(var m=1;m<128;m+=21)h.fillRect(0,m,128,m<2||m>100?5:3)},1,1),c=s.mesh(ee("#2b8a57",{map:l,transparent:!0,depthWrite:!1,side:ge,roughness:.6}),!1);c&&(c.receiveShadow=!1,i.put(c)),(t.wickets||[]).forEach(function(h){var p=e.priv[1],m=Math.hypot(h[2]-h[0],h[3]-h[1]),u=Math.atan2(h[3]-h[1],h[2]-h[0])+h[4]*.7,d=i.gy(h[0],h[1]),S=[i.vx(h[0]),d+.3,i.vz(h[1])],f=[S[0]+Math.cos(u)*(m-.8),d+.3,S[2]+Math.sin(u)*(m-.8)];[[h[0],h[1]],[h[2],h[3]]].forEach(function(g){n.box(i.vx(g[0])-.55,i.vx(g[0])+.55,i.gy(g[0],g[1]),i.gy(g[0],g[1])+8.6,i.vz(g[1])-.55,i.vz(g[1])+.55,p)}),en(r[p]=r[p]||new Le,S,f,6.6),n.bar([S[0],d+6.9,S[2]],[f[0],d+6.9,f[2]],.45,p),n.bar([S[0],d+.5,S[2]],[f[0],d+.5,f[2]],.45,p),n.bar([f[0],d+.3,f[2]],[f[0],d+7,f[2]],.45,p)}),i.put(o.mesh(ee("#ffffff",{map:a,side:ge}))),Object.keys(r).forEach(function(h){var p=r[h].mesh(Ls(h),!1);p.receiveShadow=!1,i.put(p)}),i.put(n.mesh())}function fd(i,t){var e=new ze,n=$n(9),r=de(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Le;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,p=a[4]/2,m=0;m<l;m++){var u=m*o/l,d=(m+1)*o/l,S=a[5]*(.94+n()*.12),f=function(x,R){var T=a[0]+c*x-h*R,A=a[1]+h*x+c*R;return[i.vx(T),i.gy(a[0]+c*x,a[1]+h*x),i.vz(A)]},g=f(u,-p),b=f(d,-p),M=f(d,p),v=f(u,p),E=function(x){return[x[0],x[1]+S,x[2]]},y=(d-u)/7,_=S/7;s.quad(v,M,E(M),E(v),[0,0],[y,0],[y,_],[0,_]),s.quad(b,g,E(g),E(b),[0,0],[y,0],[y,_],[0,_]),s.quad(E(v),E(M),E(b),E(g),[0,0],[y,0],[y,p/3.5],[0,p/3.5]),s.quad(g,v,E(v),E(g),[0,0],[.6,0],[.6,_],[0,_]),s.quad(M,b,E(b),E(M),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(ee("#ffffff",{map:r,side:ge})))}function dd(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new It(c[0],c[1])}),r=new va(n,7),s=new un(r,ee("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new tn,o=new ue,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function pd(i,t){for(var e=t.gap33,n=xn(i,e,e.z),r=new ze,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,p=function(k,P){return[c-h*Math.cos(k),2.6+(l-2.6)*Math.sin(k),P]},m=$n(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var d=0;d<8;d++)r.bar(p(d*Math.PI/8,u),p((d+1)*Math.PI/8,u),.35,s)}for(var S=0;S<=8;S+=1){var f=p(S*Math.PI/8,-19),g=p(S*Math.PI/8,-3);r.bar(f,g,.22,s)}for(var b=0;b<74;b++)for(var M=m()*m()*1.9+(b%3?0:1.1),v=-19.4+m()*16.8,E=p(M,v),y=.7+m()*1.1,_=["#5f8a3e","#4c7431","#6b9044"][b%3],x=E[1]+.35,R=y*.9,T=0;T<6;T++){var A=T/6*6.2832+b,F=(T+1)/6*6.2832+b;r.tri([E[0],x+.9,v],[E[0]+R*Math.cos(A),x-.2,v+R*Math.sin(A)],[E[0]+R*Math.cos(F),x-.2,v+R*Math.sin(F)],_),r.tri([E[0],x-.9,v],[E[0]+R*Math.cos(A),x-.2,v+R*Math.sin(A)],[E[0]+R*Math.cos(F),x-.2,v+R*Math.sin(F)],_)}hn(i,n,r.mesh());var Z=de(320,160,function(k){k.clearRect(0,0,320,160);for(var P=0;P<26;P++)for(var B=8+P*12+m()*8,J=160,W=10+Math.floor(m()*26),st=0;st<W;st++)k.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(P+st)%4],k.beginPath(),k.arc(B,J,2.4+m()*2.8,0,7),k.fill(),B+=(m()-.5)*8,J-=3.4+m()*2},1,1,!0),L=new Le,U=-e.w/2+.35;L.quad([U,.5,34],[U,.5,-6],[U,15,-6],[U,15,34],[0,0],[1,0],[1,1],[0,1]);var H=L.mesh(ee("#ffffff",{map:Z,transparent:!0,alphaTest:.4,side:ge}),!1);hn(i,n,H)}function md(i,t){var e=new ze,n=new Le,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],p=a[6],m=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),d=Math.max(6,Math.round((h-p)/.72)),S=(l[0]-o[0])/u,f=(l[1]-o[1])/u,g=m==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],b=m==="t"?2.7:m==="w"?.35:m==="r"?1.5:1.1,M=c-(m==="t"?b:0);function v(G,C,X){return[i.vx(o[0]+S*G-f*C),X,i.vz(o[1]+f*G+S*C)]}function E(G){return h+(p-h)*G/u+.7}for(var y=0;y<d;y++){var _=u*y/d,x=u*(y+1)/d,R=E(_),T=E(x);e.quad(v(_,-M,R),v(x,-M,R),v(x,M,R),v(_,M,R),g[0]),e.quad(v(x,-M,R),v(x,-M,T-.1),v(x,M,T-.1),v(x,M,R),g[1])}if(m==="r"){var A=$n(77),F=["#a59c8e","#8f877b","#b8b0a2","#9a9082","#857d72","#aea696"],Z=Math.round(u/1.9);[-1,1].forEach(function(G){for(var C=0;C<Z;C++){var X=u*C/Z,Q=u*(C+1)/Z,q=E(X)+1.5+A()*.35,ct=E(Q)+1.5+A()*.35,dt=G*M,pt=G*(M+b),Rt=F[Math.floor(A()*6)],j=F[Math.floor(A()*6)],I=F[Math.floor(A()*6)],V=(q+E(X)-1)/2;e.quad(v(X,dt,q),v(Q,dt,ct),v(Q,pt,ct),v(X,pt,q),I),[[dt,Rt,j],[pt,j,Rt]].forEach(function(w){e.quad(v(X,w[0],V),v(Q,w[0],V+ct-q),v(Q,w[0],ct),v(X,w[0],q),w[1]),e.quad(v(X,w[0],q-7),v(Q,w[0],ct-7),v(Q,w[0],V+ct-q),v(X,w[0],V),w[2])}),C===Z-1&&e.quad(v(Q,dt,ct-6),v(Q,pt,ct-6),v(Q,pt,ct),v(Q,dt,ct),j),C||e.quad(v(X,dt,q-6),v(X,pt,q-6),v(X,pt,q),v(X,dt,q),Rt)}});var L=h+.5;[-1,1].forEach(function(G){var C=v(-1.2,G*(M+.8),0);e.box(C[0]-1.25,C[0]+1.25,L-1,L+11,C[2]-1.25,C[2]+1.25,"#5d6166","#777b80")});var U=v(-1.2,-M+.5,L+.5),H=v(-1.2,M-.5,L+.5);en(n,U,H,8.4),[0,8.6].forEach(function(G){e.bar([U[0],U[1]+G,U[2]],[H[0],H[1]+G,H[2]],.5,"#1f5a40")});return}[-1,1].forEach(function(G){var C=G*M,X=G*(M+b),Q=m==="t"?1:m==="w"?.1:1.4,q=v(-.6,C,h+.7+Q),ct=v(u+.4,C,p+.7+Q),dt=v(u+.4,X,p+.7+Q),pt=v(-.6,X,h+.7+Q),Rt=m==="t"?"#efe9db":"#efeeea";e.quad(q,ct,dt,pt,Rt),[[q,ct],[pt,dt]].forEach(function(j){e.quad([j[0][0],j[0][1]-5,j[0][2]],[j[1][0],j[1][1]-5,j[1][2]],j[1],j[0],Rt)}),e.quad([ct[0],ct[1]-5,ct[2]],[dt[0],dt[1]-5,dt[2]],dt,ct,Rt)});function k(G,C){var X=v(0,G,h+5.5),Q=v(u,G,p+5.5);e.bar(X,Q,.5,r),C&&e.bar([X[0],X[1]-2.2,X[2]],[Q[0],Q[1]-2.2,Q[2]],.3,r);for(var q=0;q<=5;q++){var ct=v(u*q/5,G,0),dt=E(u*q/5)-.6;e.box(ct[0]-.25,ct[0]+.25,dt,dt+5.4,ct[2]-.25,ct[2]+.25,r)}}if(m==="t"){k(0,0);var P=u+2.4,B=p+.5;[1.5,2.7,3.9,5].forEach(function(G){e.bar(v(P,-c+.6,B+G),v(P,c-.6,B+G),G>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(G){var C=v(P,G,0);e.box(C[0]-.28,C[0]+.28,B,B+5.2,C[2]-.28,C[2]+.28,r)})}else k(-c+.5,1),k(c-.5,1);if(m==="w"){var J="#1f5a40",W=h+.7,st=v(-1.6,-c-.4,W),ot=v(-1.6,c+.4,W);[st,ot].forEach(function(G){e.box(G[0]-.4,G[0]+.4,W-1,W+10.4,G[2]-.4,G[2]+.4,J)}),e.bar([st[0],W+10,st[2]],[ot[0],W+10,ot[2]],.7,J),e.bar([st[0],W+5,st[2]],[ot[0],W+5,ot[2]],.35,J),en(n,[st[0],W+.4,st[2]],[ot[0],W+.4,ot[2]],9.2)}});var s=n.mesh(Ls("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],p=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},m=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,d){var S=h[(d+1)%4];e.quad(m(u),m(S),p(S),p(u),"#a8a196")}),e.quad(p(h[0]),p(h[1]),p(h[2]),p(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),p=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var m=Math.round(a[3]/4),u=a[3]/m,d=0;d<m;d++)e.bar([l+h*d*u,o+4.4,c+p*d*u],[l+h*(d+1)*u,o+4.4,c+p*(d+1)*u],.7,d%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+p*a[3]),o+4.2,c+p*a[3]-.7,c+p*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function gd(i,t){(t.chargers||[]).forEach(function(o){var l=xn(i,{c:o,ang:o[2]},i.gy(o[0],o[1])+.5),c=new ze,h="#23282c";c.box(-1.1,1.1,0,.5,-.95,.95,"#9da2a5"),c.box(-.95,.95,.5,10.4,-.6,.6,h,"#3a4147"),c.box(-1.12,-.93,.5,10.4,-.62,.62,"#c9ced1"),c.box(-.7,.75,8.9,9.9,.58,.72,"#2fd0c0"),c.box(-.55,1.25,5.4,8.6,-.75,1.05,"#3b434a","#4b545b"),[6,7,8].forEach(function(p,m){c.box(.9,1.5,p-.25,p+.25,1,1.35,"#dfe3e5");var u=[m-1,.12,2.6+m*.5];c.bar([1.2,p-.1,1.3],[.9+(m-1)*.5,2.2,1.9],.26,"#111417"),c.bar([.9+(m-1)*.5,2.2,1.9],[u[0]*1.6,u[1],u[2]],.26,"#111417"),c.bar([u[0]*1.6,u[1],u[2]],[u[0]*3.4,u[1],u[2]+.8],.26,"#111417")}),hn(i,l,c.mesh())});var e=new tn,n=vr([new Ki(.35,.5,30,6).translate(0,15,0),new Pn(6,.5,.6).translate(0,30,2.4).rotateY(0),new Pn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new un(n,ee("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=vr([new Pn(8,.5,2.2).translate(0,2.1,0),new Pn(8,2,.4).translate(0,3.4,-1.1),new Pn(.6,2,2).translate(-3,1,0),new Pn(.6,2,2).translate(3,1,0)]),a=new un(s,ee("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function _d(i,t){(t.stops||[]).forEach(function(e,n){var r=xn(i,{c:e,ang:e[2]},0),s=new ze,a=new Le;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(ee("#a9cbd8",{transparent:!0,opacity:.42,side:ge,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),hn(i,r,s.mesh(),n?null:"bus-stop")})}function vd(i,t){(t.buses||[]).forEach(function(e){var n=xn(i,{c:e,ang:e[2]},0),r=new ze,s=25,a=5.6,o=de(512,128,function(c,h,p){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,p),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var m=70;m<h-20;m+=62)c.fillRect(m,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,p-12,h,12)},1,1,!0),l=new Le;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var p=0;p<10;p++){var m=p/10*6.2832,u=(p+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(m),2.2+2.2*Math.sin(m),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(ee("#ffffff",{map:o,side:ge})))})}function xn(i,t,e){var n=new tn;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function hn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function xd(i,t){var e=new ze,n=new Le,r=de(512,256,function(U,H,k){var P=H/22,B=function(W){return k-W*k/13},J=function(W,st,ot,G,C){U.fillStyle=C,U.fillRect(W*P,B(G),(st-W)*P,(G-ot)*k/13)};J(0,22,0,13,"#efdfc3"),[[2.6,1],[11.2,0]].forEach(function(W){var st=W[0];if(W[1]){J(st,st+4.4,0,3,"#50362c");for(var ot=.6;ot<3;ot+=.75)J(st,st+4.4,ot,ot+.12,"#382520")}J(st,st+4.4,2.9,11,"#8a5538"),[[st+.45,st+2.05],[st+2.35,st+3.95]].forEach(function(G){var C=U.createLinearGradient(0,B(10.6),0,B(3.3));C.addColorStop(0,"#9fb2bd"),C.addColorStop(.5,"#647783"),C.addColorStop(1,"#3f4e58"),U.fillStyle=C,U.fillRect(G[0]*P,B(10.6),(G[1]-G[0])*P,(10.6-3.3)*k/13)})})},1,1),s=new Le;function a(U,H){var k=Math.cos(U.ang),P=Math.sin(U.ang);return function(B,J,W){return[i.vx(U.c[0]+k*B-P*W),H+J,i.vz(U.c[1]+P*B+k*W)]}}function o(U,H,k){var P=k[4],B=P?k[2]:k[0],J=P?k[3]:k[1],W=P?k[0]:k[2],st=P?k[1]:k[3],ot=3,G=(st-W)/2+ot,C=(W+st)/2,X=Math.min(G*.47,13),Q=function(I,V,w){return P?U(w,V,I):U(I,V,w)},q=B-ot,ct=J+ot,dt=k[5]?q:q+G,pt=k[6]?ct:ct-G,Rt=Math.hypot(G,X)/10;dt>pt&&(dt=pt=(dt+pt)/2);var j=H+X;return[-1,1].forEach(function(I){var V=C+I*G;n.quad(Q(q,H,V),Q(ct,H,V),Q(pt,j,C),Q(dt,j,C),[q/10,0],[ct/10,0],[pt/10,Rt],[dt/10,Rt]),e.quad(Q(q,H,V),Q(ct,H,V),Q(ct,H-1,V),Q(q,H-1,V),"#f3eee4"),e.bar(Q(q,H+.1,V),Q(ct,H+.1,V),.8,"#4a342c")}),[[q,dt,k[5],1],[ct,pt,k[6],-1]].forEach(function(I){var V=I[0],w=V+I[3]*1.5;if(!I[2]){n.tri(Q(V,H,C-G),Q(V,H,C+G),Q(I[1],j,C),[0,0],[G/5,0],[G/10,Rt]),e.quad(Q(V,H,C-G),Q(V,H,C+G),Q(V,H-1,C+G),Q(V,H-1,C-G),"#f3eee4"),e.bar(Q(V,H+.1,C-G),Q(V,H+.1,C+G),.8,"#4a342c");return}e.tri(Q(w,H-.2,C-G+1.6),Q(w,H-.2,C+G-1.6),Q(w,j-1.2,C),"#553a2f"),[-1,1].forEach(function(z){e.quad(Q(V,H,C+z*G),Q(V,j,C),Q(V,j-1.6,C),Q(V,H-1.4,C+z*G),"#f6f2ea"),e.bar(Q(V,H+.1,C+z*G),Q(V,j+.1,C),.6,"#4a342c"),e.quad(Q(V,H-1.4,C+z*G),Q(V,j-1.6,C),Q(w,j-1.6,C),Q(w,H-1.4,C+z*G),"#ece6da"),e.quad(Q(V,H-1.4,C+z*G),Q(V,H-1.4,C+z*(G-4)),Q(V,H+.2,C+z*(G-4)),Q(V,H,C+z*G),"#f6f2ea")})}),e.quad(Q(q,H-.3,C-G),Q(ct,H-.3,C-G),Q(ct,H-.3,C+G),Q(q,H-.3,C+G),"#efe9dd"),{y:j,a:(dt+pt)/2,l:pt-dt,b:C,P:Q}}function l(U,H,k,P,B,J,W){var st=U(H,0,k);e.box(st[0]-J,st[0]+J,st[1]+P,st[1]+B,st[2]-W,st[2]+W,"#4b3833"),e.box(st[0]-J-.35,st[0]+J+.35,st[1]+B,st[1]+B+.5,st[2]-W-.35,st[2]+W+.35,"#372925");for(var ot=0;ot<3;ot++)e.box(st[0]-J-.08,st[0]+J+.08,st[1]+B-2.2+ot*.7,st[1]+B-1.9+ot*.7,st[2]-W-.08,st[2]+W+.08,"#2b201d")}function c(U,H){if(U){var k=function(P,B,J){return[i.vx(U[0]+U[2]*P+U[4]*J),H+B,i.vz(U[1]+U[3]*P+U[5]*J)]};e.quad(k(-2.3,.9,.15),k(2.3,.9,.15),k(2.3,10,.15),k(-2.3,10,.15),"#5a3626"),e.quad(k(-2.9,.9,.1),k(2.9,.9,.1),k(2.9,10.6,.1),k(-2.9,10.6,.1),"#f3eee4"),e.slab(k(-5.6,.9,0),k(5.6,.9,0),k(5.6,.9,5.4),k(-5.6,.9,5.4),.9,"#cbc4b7","#a9a297"),e.slab(k(-5.8,13,.1),k(5.8,13,.1),k(5.8,10.9,6),k(-5.8,10.9,6),.7,"#56392f","#f3eee4"),[-5,5].forEach(function(P){e.bar(k(P,.9,5),k(P,11,5),.6,"#5a3a2d")})}}function h(U,H,k,P){for(var B=0;B<U.length;B++){var J=U[B],W=U[(B+1)%U.length],st=Math.max(1,Math.round(Math.hypot(W[0]-J[0],W[1]-J[1])/22)),ot=[i.vx(J[0]),H-6,i.vz(J[1])],G=[i.vx(W[0]),H-6,i.vz(W[1])];e.quad(ot,G,[G[0],H,G[2]],[ot[0],H,ot[2]],"#8d8478"),s.quad([ot[0],H,ot[2]],[G[0],H,G[2]],[G[0],H+k,G[2]],[ot[0],H+k,ot[2]],[0,0],[st,0],[st,P],[0,P])}}t.cottages.forEach(function(U,H){h(U.poly,U.z,26,2);var k=a(U.r,U.z),P=U.q.map(function(B){return o(k,26,B)})[0];l(P.P,P.a-Math.min(P.l*.3,9),P.b+4,28,P.y+6,1.5,2.1),l(P.P,P.a+Math.min(P.l*.32,10),P.b-5,27,P.y+2.4,1.3,1.6),c(U.p,U.z)}),p("cottages");function p(U){[e.mesh(),s.mesh(ee("#ffffff",{map:r,side:ge})),n.mesh(ee("#5e483e",{map:i.roofTex("tile"),side:ge}))].forEach(function(H){H&&(H.userData={id:U,part:U},i.scene.add(H),i.register(U,H))}),e=new ze,s=new Le,n=new Le}var m=t.priv,u=Math.cos(m.ang),d=Math.sin(m.ang),S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(U){var H=U[0]*m.len/2,k=U[1]*m.wid/2;return[m.c[0]+u*H-d*k,m.c[1]+d*H+u*k]});h(S,m.z,13,1);var f=a(m,m.z),g=o(f,13,[-m.len/2,m.len/2,-m.wid/2,m.wid/2,0,0,0]);o(f,13,[-9,9,-m.wid/2,0,1,1,0]),l(g.P,g.a+8,g.b+4,15,g.y+5,1.4,1.9),p("pool-eco");var b=t.locker,M=xn(i,{c:[b[0],b[1]],ang:b[3]},b[2]),v=de(192,216,function(U,H,k){U.fillStyle="#2c3138",U.fillRect(0,0,H,k),U.strokeStyle="#1b1f24",U.lineWidth=3;var P=H*.58;U.beginPath(),U.moveTo(P,0),U.lineTo(P,k),[.27,.42,.6].forEach(function(B){U.moveTo(0,k*B),U.lineTo(P,k*B)}),[.2,.4,.6,.8].forEach(function(B){U.moveTo(P,k*B),U.lineTo(H,k*B)}),U.stroke(),U.fillStyle="#ffffff",U.textAlign="center",U.font="700 21px Arial",U.fillText("\u041D\u041E\u0412\u0410",P/2,28),U.fillText("\u041F\u041E\u0428\u0422\u0410",P/2,50),U.font="700 27px Arial",U.fillText("61146",P/2,84),U.fillStyle="#d5232d",U.fillRect(P-34,97,26,26),U.fillStyle="#e8ebee",[[10,100,52],[10,111,58],[10,138,62],[10,154,56],[10,170,60]].forEach(function(B){U.fillRect(B[0],B[1],B[2],4)})},1,1,!0),E=new ze;E.box(-4.7,4.7,.6,10.6,-1.9,1.9,"#2c3138"),E.box(-5,5,10.6,11.1,-2.2,2.2,"#23272d"),E.box(-5.2,5.2,.3,.6,-2.4,2.4,"#b9b5ac"),hn(i,M,E.mesh(),"np-locker");var y=new Le;[[-1,-1.96],[1,1.96]].forEach(function(U){y.quad([-U[0]*4.7,.6,U[1]],[U[0]*4.7,.6,U[1]],[U[0]*4.7,10.6,U[1]],[-U[0]*4.7,10.6,U[1]],[0,0],[1,0],[1,1],[0,1])}),hn(i,M,y.mesh(ee("#ffffff",{map:v,side:ge})),"np-locker");var _=t.tramp,x=xn(i,{c:_,ang:-.168},_[2]),R=new ze,T=13,A=8.6,F=new Le,Z=[[-T,-A],[-T/3,-A],[T/3,-A],[T,-A],[T,A],[T/3,A],[-T/3,A],[-T,A]];R.box(-T,T,3,3.5,-A,A,"#2b3a8c","#2f6fd0"),R.box(-T+1.7,T-1.7,3.5,3.7,-A+1.7,A-1.7,"#1c1e21"),R.box(-T+1.7,-T+2.6,3.5,3.8,-A+1.7,A-1.7,"#f2c230"),R.box(T-2.6,T-1.7,3.5,3.8,-A+1.7,A-1.7,"#f2c230"),Z.forEach(function(U,H){for(var k=0;k<14;k+=1.4)R.box(U[0]-.42,U[0]+.42,k,k+1.4,U[1]-.42,U[1]+.42,Math.round(k/1.4)%2?"#ffffff":"#d8242e");for(var P=Z[(H+1)%8],B=Math.hypot(P[0]-U[0],P[1]-U[1]),J=Math.round(B/1.7),W=0;W<J;W++){var st=[U[0]+(P[0]-U[0])*W/J,14,U[1]+(P[1]-U[1])*W/J],ot=[U[0]+(P[0]-U[0])*(W+1)/J,14,U[1]+(P[1]-U[1])*(W+1)/J];R.bar(st,ot,.8,W%2?"#ffffff":"#d8242e")}zh(F,[U[0],3.8,U[1]],[P[0],3.8,P[1]],10)}),R.bar([T+4,0,0],[T,3.2,0],.7,"#8d9398"),hn(i,x,R.mesh(),"trampoline");var L=F.mesh(i.net("#dfe3e2",.75),!1);L.receiveShadow=!1,x.add(L),yd(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function yd(i,t,e,n,r){var s=xn(i,t,e+.8),a=new ze,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",p="#f2c230",m="#2f6fd0",u="#3f9a4a",d="#8a5a3a",S="#7d4fb0";function f(w,z,K,lt,gt){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(xt){a.box(w+xt[0]-.4,w+xt[0]+.4,0,14.5,z+xt[1]-.4,z+xt[1]+.4,K)}),a.box(w-3.8,w+3.8,6,6.6,z-3.8,z+3.8,"#b98b5a"),[-1,1].forEach(function(xt){a.box(w-3.8,w+3.8,7,9,z+xt*3.7-.2,z+xt*3.7+.2,lt)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(xt,Ct,Pt){var $=Pt[(Ct+1)%4];a.tri([w+xt[0],14,z+xt[1]],[w+$[0],14,z+$[1]],[w,14+gt,z],c?"#d4733a":lt)})}function g(w,z,K,lt,gt){a.slab([w-1.5*(lt?1:0),6.8,z-1.5*(K?1:0)],[w+1.5*(lt?1:0),6.8,z+1.5*(K?1:0)],[w+K+1.5*(lt?1:0),1.2,z+lt+1.5*(K?1:0)],[w+K-1.5*(lt?1:0),1.2,z+lt-1.5*(K?1:0)],.8,gt)}function b(w,z,K,lt){[-1,1].forEach(function(gt){[-1,1].forEach(function(xt){a.bar([w+gt*K/2,0,z+xt*3.2],[w+gt*K/2,11.4,z],.8,lt)})}),a.bar([w-K/2,11.4,z],[w+K/2,11.4,z],.8,p),[-.24,.24].forEach(function(gt){[-1.2,1.2].forEach(function(xt){a.bar([w+gt*K+xt,11.2,z],[w+gt*K+xt,3,z],.18,"#3a3f44")}),a.box(w+gt*K-1.7,w+gt*K+1.7,2.6,3.1,z-.9,z+.9,gt>0?m:h)})}function M(w,z,K){a.box(w-4,w+4,1.8,2.4,z-1.1,z+1.1,d),a.box(w-4,w+4,2.6,4.6,z+.9*K,z+1.3*K,d),a.box(w-3.2,w-2.6,0,1.8,z-1,z+1,"#33373b"),a.box(w+2.6,w+3.2,0,1.8,z-1,z+1,"#33373b")}if(c){var v=-o*.3,E=-3;f(v,E,"#5a3626",p,6),f(v+14,E-2,"#5a3626",p,8),f(v+27,E+1,"#5a3626",p,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(w){for(var z=7,K=0;K<z;K++){var lt=w[0]+(w[1]-w[0])*K/z,gt=w[0]+(w[1]-w[0])*(K+1)/z,xt=function(Ct){var Pt=(Ct-w[0])/(w[1]-w[0]);return 6.3+Math.sin(Pt*3.1416)*1.3};a.slab([v+lt,xt(lt),E+w[2]-2],[v+gt-.1,xt(gt),E+w[2]-2],[v+gt-.1,xt(gt),E+w[2]+2],[v+lt,xt(lt),E+w[2]+2],.5,K%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Ct){[2.2,3.8].forEach(function(Pt){a.bar([v+lt,xt(lt)+Pt,E+w[2]+Ct],[v+gt,xt(gt)+Pt,E+w[2]+Ct],.35,p)})})}});var y=[v+14,E+7.4];a.cyl(y[0],y[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var x=-1.6+_*.36,R=x+.36,T=6.6-_*.39,A=T-.39,F=function(w,z,K){return[y[0]+z*Math.cos(w),K,y[1]+z*Math.sin(w)]};a.slab(F(x,1.6,T),F(R,1.6,A),F(R,4.4,A),F(x,4.4,T),.5,h),a.slab(F(x,4.3,T+1.2),F(R,4.3,A+1.2),F(R,4.7,A+1.2),F(x,4.7,T+1.2),1.4,"#b7252b")}g(v+27,E+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(w){a.bar([v+27+w,7.6,E+5],[v+27+w,2,E+15],.5,p)}),g(v-4,E,-8,0,"#b98b5a");var Z=o*.24,L=-l*.22,U=34;a.bar([Z-U/2,12,L],[Z+U/2,12,L],.9,p),[-1,1].forEach(function(w){[-1,1].forEach(function(z){a.bar([Z+w*U/2,0,L+z*3.6],[Z+w*U/2,12,L],.8,m)}),[3,6,9].forEach(function(z){var K=3.6*(1-z/12);a.bar([Z+w*U/2,z,L-K],[Z+w*U/2,z,L+K],.5,m)}),[-1,1].forEach(function(z){a.bar([Z+w*U/6,0,L+z*3.6],[Z+w*U/6,12,L],.8,h)})}),[-U/3,U/3].forEach(function(w){[-3,3].forEach(function(z){a.bar([Z+w+z,11.8,L],[Z+w+z,3,L-1.6],.35,"#e0722a"),a.bar([Z+w+z,11.8,L],[Z+w+z,3,L+1.6],.35,"#e0722a")}),[-1,1].forEach(function(z){a.box(Z+w-2.8,Z+w+2.8,3,3.5,L+z*1.8-.9,L+z*1.8+.9,h),a.box(Z+w-2.8,Z+w+2.8,3.5,6,L+z*2.7-.2,L+z*2.7+.2,h)}),a.box(Z+w-2.4,Z+w+2.4,1.6,1.9,L-1.6,L+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(w){[-.9,.9].forEach(function(z){a.bar([Z+w+z,11.8,L],[Z+w+z,3.2,L],.18,"#3a3f44")}),a.box(Z+w-1.2,Z+w+1.2,2.8,3.2,L-.8,L+.8,w>0?m:h)});var H=o*.3,k=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(w){a.box(H+w[0]-.4,H+w[0]+.4,0,10.5,k+w[1]-.4,k+w[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(w){a.bar([H+w[0],10.3,k+w[1]],[H+w[2],10.3,k+w[3]],.5,"#4a4f54")}),a.box(H-7,H-6.4,.4,9.4,k-3.4,k+3.4,h);for(var P=0;P<9;P++)a.box(H-6.4,H-6,1.4+P%3*2.8,2.2+P%3*2.8,k-2.4+Math.floor(P/3)*2,k-1.6+Math.floor(P/3)*2,[p,"#ffffff",m][P%3]);for(var B=-6;B<=6;B+=2)a.bar([H+B,0,k-4],[H+B,10.3,k-4],.2,"#2b2e31");for(var J=2;J<10;J+=2)a.bar([H-7,J,k-4],[H+7,J,k-4],.2,"#2b2e31");M(0,l*.38,1),M(-o*.32,l*.38,1)}else{var W="#4a5fc0",st="#d3264f",ot="#b9cc3a",G=-52,C=3.6;f(G,C,W,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(w){a.box(G+9+w[0]-.4,G+9+w[0]+.4,0,10.4,C+w[1]-.4,C+w[1]+.4,S)}),a.box(G+5.2,G+12.8,6,6.6,C-3.8,C+3.8,"#b98b5a"),a.box(G+5.2,G+12.8,7,9.2,C-3.9,C-3.5,st),g(G,C+4,0,8.6,ot),g(G+12.8,C,9,0,st),a.cyl(G+9,C+6.4,1.5,1.5,0,6.5,S,10),a.tri([G+5,10.4,C-4],[G+13,10.4,C-4],[G+9,14,C-4],"#5f7fd6"),a.tri([G+5,10.4,C+4],[G+13,10.4,C+4],[G+9,14,C+4],"#5f7fd6"),a.quad([G+5,10.4,C-4],[G+9,14,C-4],[G+9,14,C+4],[G+5,10.4,C+4],"#4d6cc8"),a.quad([G+13,10.4,C-4],[G+9,14,C-4],[G+9,14,C+4],[G+13,10.4,C+4],"#7391e2");var X=-27,Q=-3;a.box(X-2,X+1.6,5.4,6,Q-1.8,Q+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(w){a.box(X+w[0]-.3,X+w[0]+.3,0,9,Q+w[1]-.3,Q+w[1]+.3,st)}),a.slab([X+1.6,5.8,Q-1.4],[X+1.6,5.8,Q+1.4],[X+10.4,1,Q+1.4],[X+10.4,1,Q-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(w){a.bar([X+1.6,6.8,Q+w],[X+10.4,1.8,Q+w],.5,st),a.bar([X-5,0,Q+w],[X-2,5.6,Q+w],.5,m)});for(var q=1;q<5;q++)a.box(X-5+q*.62-.2,X-5+q*.62+.3,q*1.15,q*1.15+.35,Q-1.5,Q+1.5,p);for(var ct=-26,dt=9.4,pt=0;pt<12;pt++){var Rt=pt/12*6.2832,j=(pt+1)/12*6.2832;a.tri([ct,2,dt],[ct+5.6*Math.cos(Rt),1.8,dt+5.6*Math.sin(Rt)],[ct+5.6*Math.cos(j),1.8,dt+5.6*Math.sin(j)],[st,"#ffffff",m,"#ffffff",p,"#ffffff",S,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][pt]),a.bar([ct+5.5*Math.cos(Rt),4.6,dt+5.5*Math.sin(Rt)],[ct+5.5*Math.cos(j),4.6,dt+5.5*Math.sin(j)],.35,pt%2?m:st),pt%3===0&&a.bar([ct+5.5*Math.cos(Rt),1.8,dt+5.5*Math.sin(Rt)],[ct+5.5*Math.cos(Rt),4.6,dt+5.5*Math.sin(Rt)],.35,m)}a.cyl(ct,dt,.5,.5,0,4.4,"#8d9398"),b(-7,-1.6,15,m),[-1,1].forEach(function(w){a.bar([-7+w*7.5,0,-1.6-3.2],[-7+w*7.5,0,-1.6+3.2],.5,p)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(w,z){var K=Math.cos(w[2]),lt=Math.sin(w[2]),gt=function(Pt,$){return[w[0]+K*Pt-lt*$,w[1]+lt*Pt+K*$]};a.poly([gt(-4.6,-.6),gt(4.6,-.6),gt(4.6,.6),gt(-4.6,.6)],0,10.4,z===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var xt=0;xt<9;xt++){var Ct=gt(-3.4+xt%3*3.2+(xt>2&&xt<6?1:0),.75);a.box(Ct[0]-.5,Ct[0]+.5,1.6+Math.floor(xt/3)*3,2.5+Math.floor(xt/3)*3,Ct[1]-.35,Ct[1]+.35,[st,p,u,"#ffffff","#e8742a"][(xt+z)%5])}});var I=9,V=3.8;a.box(I-8,I+1,1.2,4.6,V-2,V+2,u),a.box(I+1,I+6,1.2,3.6,V-2.2,V+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(w){a.box(I+w[0]-.3,I+w[0]+.3,3.6,8.4,V+w[1]-.3,V+w[1]+.3,"#2f7f3b")}),a.box(I+.4,I+6.6,8.4,9.2,V-2.8,V+2.8,u),a.cyl(I-6,V,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(I-8.4,I-8,1.6,4,V-1.6,V+1.6,p),[-6.4,-3,3.4].forEach(function(w){[-2.2,2.2].forEach(function(z){a.cyl(I+w,V+z,1.1,1.1,.2,2.3,p)})}),a.box(I+7.4,I+13,1.2,3.8,V-2,V+2,"#4fb05b"),[8.8,11.8].forEach(function(w){[-2.2,2.2].forEach(function(z){a.cyl(I+w,V+z,1.1,1.1,.2,2.3,p)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(w){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(z,K){var lt=-1.6+K*.8;w[2]?a.box(w[0]+lt-.3,w[0]+lt+.3,2.1,2.5,w[1]-4.6,w[1]+4.6,z):a.box(w[0]-4.6,w[0]+4.6,2.1,2.5,w[1]+lt-.3,w[1]+lt+.3,z)}),[-3.4,3.4].forEach(function(z){w[2]?a.box(w[0]-1.6,w[0]+1.6,0,2.1,w[1]+z-.3,w[1]+z+.3,"#4a4f54"):a.box(w[0]+z-.3,w[0]+z+.3,0,2.1,w[1]-1.6,w[1]+1.6,"#4a4f54")})})}hn(i,s,a.mesh(),n)}function Md(i,t){var e=t.s43,n,r;r=xn(i,e.pool,0),n=new ze;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(j){n.box(j[0],j[1],0,1.5,j[2],j[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(j){[-1,1].forEach(function(I){n.bar([j[0]+I,1.4,j[1]+1.2],[j[0]+I,4.2,j[1]+.6],.3,"#c5cace"),n.bar([j[0]+I,4.2,j[1]+.6],[j[0]+I,1,j[1]-1],.3,"#c5cace")})});function l(j,I,V,w){var z=Math.cos(V),K=Math.sin(V),lt=function(gt,xt,Ct){return[j+z*gt-K*Ct,xt,I+K*gt+z*Ct]};n.slab(lt(-3.6,2,-1.45),lt(1.6,2,-1.45),lt(1.6,2,1.45),lt(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(lt(1.6,2,-1.45),lt(4.4,4.3,-1.45),lt(4.4,4.3,1.45),lt(1.6,2,1.45),.6,w?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(lt(-3.2,2.3,-1.2),lt(1.4,2.3,-1.2),lt(1.4,2.3,1.2),lt(-3.2,2.3,1.2),.3,w?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(gt){[-1.1,1.1].forEach(function(xt){var Ct=lt(gt,0,xt);n.box(Ct[0]-.2,Ct[0]+.2,.6,1.8,Ct[2]-.2,Ct[2]+.2,"#9aa0a5")})})}function c(j,I,V){V=V||5.6,n.box(j-.25,j+.25,.6,12,I-.25,I+.25,"#8d9398"),[[-V,-V],[V,-V],[V,V],[-V,V]].forEach(function(w,z,K){var lt=K[(z+1)%4],gt=[j+w[0],9.6,I+w[1]],xt=[j+lt[0],9.6,I+lt[1]];n.tri(gt,xt,[j,12.6,I],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][z]),n.quad([gt[0],8.7,gt[2]],[xt[0],8.7,xt[2]],xt,gt,"#cdd5da"),n.tri([j,9.5,I],[xt[0],9.5,xt[2]],[gt[0],9.5,gt[2]],"#b9c1c6")})}function h(j,I,V){var w=Math.abs(Math.cos(V))>.5,z=w?4.4:3.6,K=w?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(lt){n.box(j+lt[0]*z-.3,j+lt[0]*z+.3,.6,9.4,I+lt[1]*K-.3,I+lt[1]*K+.3,"#f2f0ea")}),n.box(j-z-.5,j+z+.5,9.4,10,I-K-.5,I+K+.5,"#fbfaf6"),n.box(j-z+.6,j+z-.6,1,2.6,I-K+.8,I+K-.8,"#e9e5da","#ffffff"),n.box(j-z+.4,j+z-.4,2.6,4.6,I-K+.4,I-K+1,"#d9d4c7")}var p=s+6,m;for(m=0;m<4;m++)c(-p+(m+.5)*2*p/4,-a-9.6,4.9);for(m=0;m<11;m++)l(-p+2+m*(2*p-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(j){c(j,a+9,4.9)}),m=0;m<14;m++){var u=-p+1+m*(2*p-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,m%2)}for(m=0;m<10;m++)l(-s-9.4,-a-1+m*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),hn(i,r,n.mesh(),"pool"),yd(i,e.kids2,0,"kids2","pool"),uv(i,e.cafe);for(var d=xn(i,e.cafe,0),S=new ze,f=e.cafe.len/2,g=e.cafe.wid/2,b=Math.sin(e.cafe.ang)>=0?1:-1,M=0;M<5;M++){var v=b*(-f*.78+M*f*.38),E=b*(g+5.2);S.box(v-1.5,v+1.5,3.6,4,E-1.5,E+1.5,"#8d9499","#b4babd"),S.box(v-.25,v+.25,.6,3.6,E-.25,E+.25,"#6d7479"),[-2.6,2.6].forEach(function(j){S.box(v-.9,v+.9,.6,2.3,E+j-.8,E+j+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(j,I){S.box(Math.min(b*(f-1),b*(f+3+I*2.2)),Math.max(b*(f-1),b*(f+3+I*2.2)),0,j[1],-g*.8,g*.8,"#bdb8ae","#e6e2d9")}),S.box(Math.min(b*(f+.4),b*(f+2.6)),Math.max(b*(f+.4),b*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(j){var I=b*(f+5),V=b*(g+3)+j*1.9;[-1.7,1.7].forEach(function(w){for(var z=0;z<8;z++)S.bar([I+w+1.1*Math.cos(z*.7854),1.7+1.1*Math.sin(z*.7854),V],[I+w+1.1*Math.cos(z*.7854+.7854),1.7+1.1*Math.sin(z*.7854+.7854),V],.2,"#2b2e32")}),S.bar([I-1.7,1.7,V],[I-.3,3.2,V],.22,"#33567a"),S.bar([I-.3,3.2,V],[I+1.2,3.4,V],.22,"#33567a"),S.bar([I+1.2,3.8,V],[I+1.7,1.7,V],.22,"#33567a")}),hn(i,d,S.mesh(),"cafe"),r=xn(i,e.terrace,0),n=new ze;for(var y=e.terrace.len/2,_=e.terrace.wid/2,x=_,R=0;R<5;R++){var T=-y+(R+.5)*2*y/5;c(T,x-8.4,y/5-.7),[-1,1].forEach(function(j){n.box(T-4,T+4,1,2.8,x-8.4+j*5-.9,x-8.4+j*5+.9,"#8a6a4c","#e9e2d2")}),n.box(T-2,T+2,3,3.5,x-10,x-6.8,"#7a5a3f"),n.box(T-.3,T+.3,1,3,x-8.7,x-8.1,"#54483d")}n.box(-y,y,.9,5,x-.9,x,"#e9eaea","#f6f6f4");for(var A=0;A<5;A++){var F=-y+(A+.5)*2*y/5,Z=-_+9;n.cyl(F,Z,.3,.3,.8,3.3,"#7d858b",6),n.cyl(F,Z,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(j){var I=j*1.5708+.6;n.box(F+4*Math.cos(I)-.9,F+4*Math.cos(I)+.9,.8,2.5,Z+4*Math.sin(I)-.9,Z+4*Math.sin(I)+.9,"#9aa3a9","#c7ced2")})}hn(i,r,n.mesh(),"cafe"),fv(i,e.field),n=new ze;var L=e.bbq[0].map(function(j){return[i.vx(j[0]),i.vz(j[1])]}),U=function(j,I){var V=L[0][0]*(1-j)+L[1][0]*j,w=L[0][1]*(1-j)+L[1][1]*j,z=L[3][0]*(1-j)+L[2][0]*j,K=L[3][1]*(1-j)+L[2][1]*j;return[V*(1-I)+z*I,w*(1-I)+K*I]};[.18,.4,.62,.84].forEach(function(j,I){var V=U(j,.62);n.box(V[0]-5,V[0]+5,2.9,3.5,V[1]-1.7,V[1]+1.7,"#ffffff"),n.box(V[0]-4,V[0]-3.4,.8,2.9,V[1]-1,V[1]+1,"#c9c5bc"),n.box(V[0]+3.4,V[0]+4,.8,2.9,V[1]-1,V[1]+1,"#c9c5bc"),[-1,1].forEach(function(w){n.box(V[0]-4.6,V[0]+4.6,1.8,2.2,V[1]+w*3.3-.7,V[1]+w*3.3+.7,"#a0714a")}),I%2&&H(V[0],V[1])});function H(j,I){n.box(j-.2,j+.2,3,11,I-.2,I+.2,"#8d9398"),n.box(j-5,j+5,11,11.5,I-4,I+4,"#ffffff")}var k=U(.22,.05),P=U(.8,.05);n.bar([k[0],1.2,k[1]],[P[0],1.2,P[1]],2.2,"#cbbf a6".replace(" ",""));for(var B=0;B<5;B++)n.bar([k[0],2.6+B*1.6,k[1]],[P[0],2.6+B*1.6,P[1]],1.55,B%2?"#d8ccb2":"#c6b99c");n.bar([k[0],10.4,k[1]],[P[0],10.4,P[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(j){var I=U(j,.16);n.box(I[0]-3,I[0]+3,.8,4.2,I[1]-1.4,I[1]+1.4,"#7f7a72","#33363a"),n.box(I[0]+1.4,I[0]+2.8,4.2,10,I[1]-1.1,I[1]+.5,"#8e877d"),n.box(I[0]-2.4,I[0]+1,4.2,4.6,I[1]-1,I[1]+1,"#c2512a")});var J=n.mesh();J.userData={id:"bbq"},i.scene.add(J),i.register("bbq",J),r=xn(i,{c:e.plaza,ang:0},0),n=new ze,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var W=0;W<20;W++)if(W%5!==0){var st=W/20*6.2832,ot=(W+1)/20*6.2832;n.slab([7.4*Math.cos(st),2.8,7.4*Math.sin(st)],[7.4*Math.cos(ot),2.8,7.4*Math.sin(ot)],[5.6*Math.cos(ot),2.8,5.6*Math.sin(ot)],[5.6*Math.cos(st),2.8,5.6*Math.sin(st)],1.8,"#9a6a44")}e.ham.forEach(function(j,I){var V=j[0]-e.plaza[0],w=j[1]-e.plaza[1],z=-.825*5.4,K=.565*5.4,lt=.565*1.7,gt=.825*1.7;[-1,1].forEach(function(re){n.bar([V+re*z,.8,w+re*K],[V+re*z*1.22,8.2,w+re*K*1.22],.55,"#6b4a33")});for(var xt=0;xt<6;xt++){var Ct=function(re){return[V+z*(re/3-1),2.8+3.4*Math.pow(re/3-1,2),w+K*(re/3-1)]},Pt=Ct(xt),$=Ct(xt+1),Ee=.35+.65*Math.sin(xt/6*3.1416),Dt=.35+.65*Math.sin((xt+1)/6*3.1416);n.quad([Pt[0]+lt*Ee,Pt[1],Pt[2]+gt*Ee],[$[0]+lt*Dt,$[1],$[2]+gt*Dt],[$[0]-lt*Dt,$[1],$[2]-gt*Dt],[Pt[0]-lt*Ee,Pt[1],Pt[2]-gt*Ee],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][I%4])}}),hn(i,r,n.mesh()),e.swg.forEach(function(j){var I=xn(i,{c:j,ang:j[2]},0),V=new ze;[-4.4,4.4].forEach(function(w){[-1,1].forEach(function(z){V.bar([w,.8,z*2.6],[w,8.6,z*.7],.5,"#e9e6df")})}),V.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),V.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),V.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(w){V.bar([w,8.6,0],[w,3,.6],.22,"#7d858b")}),hn(i,I,V.mesh())});var G=xn(i,e.gym,.9),C=new ze;[-7,0,7].forEach(function(j,I){var V=I%2?"#e0b23a":"#2f7d4f";C.box(j-.5,j+.5,0,7.4,-.5,.5,V),C.box(j-1.9,j+1.9,6.6,7.2,-.3,.3,V),I===1?(C.bar([j,3,0],[j,1,2.8],.5,"#3a3f44"),C.box(j-1.6,j+1.6,.8,1.2,2,3.6,"#3a3f44")):(C.box(j-1.1,j+1.1,2.2,2.7,1.2,3,"#3a3f44"),C.bar([j,2.4,0],[j,2.4,2],.5,"#3a3f44"),C.box(j-1,j+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),hn(i,G,C.mesh()),e.cano.forEach(function(j,I){var V=xn(i,j,0),w=new ze,z=j.len/2+1.5,K=j.wid/2+2,lt=12.4,gt=Math.round(j.len/23);w.slab([-z,lt+1.8,-K],[z,lt+1.8,-K],[z,lt+.4,K],[-z,lt+.4,K],1,"#69615d","#2f3235");for(var xt=0;xt<=gt;xt++){var Ct=-z+1+xt*(2*z-2)/gt;w.box(Ct-.5,Ct+.5,0,lt+.6,-K+1,-K+2,"#2f3235"),w.box(Ct-.5,Ct+.5,0,lt-.4,K-5,K-4,"#2f3235"),w.box(Ct-.35,Ct+.35,lt-.9,lt-.2,-K+1,K-.5,"#2f3235")}for(var Pt=0;Pt<2*z;Pt+=2.4)w.quad([-z+Pt,lt+1.95,-K],[-z+Pt+.5,lt+1.95,-K],[-z+Pt+.5,lt+.55,K],[-z+Pt,lt+.55,K],"#57504c");if(I){w.box(-z+1.5,z-2,0,9.6,K-3.4,K-2.4,"#d9cfbb","#cfc4ae");for(var $=1.8;$<9;$+=2)w.box(-z+1.5,z-2,$,$+.14,K-2.45,K-2.3,"#b9ad97");var Ee=new Se(new Ln(22,4.4),ee("#ffffff",{map:de(512,104,function(se,_e,Y){se.fillStyle="#3a2c22",se.fillRect(0,0,_e,Y),se.fillStyle="#fff",se.font="700 74px Arial",se.textAlign="center",se.textBaseline="middle",se.fillText("PARKING",_e/2,Y*.54)},1,1,!0)}));Ee.position.set(z+.6,lt+2.6,0),Ee.rotation.y=Math.PI/2,V.add(Ee),w.box(z-.2,z+.5,lt+.4,lt+4.8,-11.2,11.2,"#3a2c22")}if(!I){w.box(z-.6,z+.8,0,lt+.2,-K-1,K+1.6,"#4a4138");for(var Dt=0;Dt<20;Dt++)for(var re=0;re<6;re++){var zt=-K+1.9+Dt*(2*K-3)/19,We=function(se){return zt+.42*Math.sin(se*1.15+Dt*.35)};w.bar([z+.95,2.3+re*.9,We(re)],[z+.95,3.2+re*.9,We(re+1)],.42,Dt%2?"#d9a93a":"#ecc868")}w.box(z+.7,z+.9,2,7.8,-K+.8,K-.2,"#2b2724")}V.add(w.mesh())});var X=xn(i,{c:e.kpp,ang:e.kpp[2]},.55),Q=new ze;Q.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),Q.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),Q.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(j){Q.box(-3.2,3.2,4.4,8.4,Math.min(j*3.9,j*4.05),Math.max(j*3.9,j*4.05),"#54483a"),Q.box(-.15,.15,4.4,8.4,Math.min(j*4,j*4.15),Math.max(j*4,j*4.15),"#c9c3bd")}),Q.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),Q.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),hn(i,X,Q.mesh()),r=xn(i,e.wash,0),n=new ze,s=e.wash.len/2,a=e.wash.wid/2;var q="#453b34",ct="#7d7167",dt=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,q,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[dt-3.6,dt+3.6],[s-1.6,s]].forEach(function(j){n.box(j[0],j[1],0,11.4,a-1.6,a+.6,ct)}),[-s,s-1].forEach(function(j){n.box(j,j+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(dt-.5,dt+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(dt-1.9,dt+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var pt=-2.6;pt<2.7;pt+=.7)n.box(dt+pt,dt+pt+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,dt-3.6],[dt+3.6,s-1.6]].forEach(function(j){for(var I=9.2;I<11.2;I+=.7)n.box(j[0],j[1],I,I+.28,a-.2,a+.3,"#5d6468");var V=(j[0]+j[1])/2;n.box(V-3.4,V+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(j[0]+.2,j[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var w=j[0];w<j[1];w+=1.6)n.box(w,w+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),hn(i,r,n.mesh(),"wash");var Rt=new Se(new Ln(2*s,5),ee("#ffffff",{map:de(1024,120,function(j,I,V){j.fillStyle="#453b34",j.fillRect(0,0,I,V),j.fillStyle="#f3efe8",j.font='500 56px "Segoe UI", Arial, sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText("Self-service car wash",I*.5,V*.42),j.fillStyle="#e08a2a",j.font="700 40px Arial, sans-serif",j.fillText("1",I*.22,V*.82),j.fillText("2",I*.76,V*.82)},1,1,!0)}));Rt.position.set(0,14.7,a+1.75),hn(i,r,Rt,"wash"),dv(i,e.dogs)}function uv(i,t){var e=xn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new ze,l=new Le,c=(a-s)/r,h=-1,p=Math.sin(t.ang);h=p>=0?1:-1,[-1,1].forEach(function(b){o.quad([-n,0,b*r],[n,0,b*r],[n,s,b*r],[-n,s,b*r],"#dde1e4");for(var M=1;M<14;M++){var v=-n+M*n/7;o.box(v-.1,v+.1,.6,s-.3,b*r-.1,b*r+.12*b,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,b*r-.1,b*r+.3*b,"#565c62")});var m=de(256,384,function(b,M,v){f(b,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.font="500 30px Arial",b.fillText("CAFE",M*.64,v*.5),b.font="italic 900 54px Arial",b.fillText("43",M*.64,v*.605)},1,1,!0),u=de(256,384,f,1,1,!0),d=h*(n-1.2),S=new Le;function f(b,M,v){var E=b.createLinearGradient(0,0,0,v);E.addColorStop(0,"#8d8278"),E.addColorStop(.6,"#5d544c"),E.addColorStop(1,"#3a342f"),b.fillStyle=E,b.fillRect(0,0,M,v),b.fillStyle="#3a332d";for(var y=0;y<=M;y+=42)b.fillRect(y-2,0,5,v);[.62,.81].forEach(function(_){b.fillRect(0,v*_,M,5)}),b.fillStyle="#ffffff",b.fillRect(M*.36,v*.7,M*.28,5),b.fillRect(M*.36,v*.7,5,v),b.fillRect(M*.64,v*.7,5,v)}S.quad([-d,0,-h*r],[-d,0,h*r],[-d,s,h*r],[-d,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),S.tri([-d,s,-h*r],[-d,s,h*r],[-d,a,0],[0,s/a],[1,s/a],[.5,1]),hn(i,e,S.mesh(ee("#ffffff",{map:u,roughness:.12,metalness:.4,side:ge})),"cafe"),l.quad([d,0,h*r],[d,0,-h*r],[d,s,-h*r],[d,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([d,s,h*r],[d,s,-h*r],[d,a,0],[0,s/a],[1,s/a],[.5,1]);var g=n+1.4;[-1,1].forEach(function(b){if(o.slab([-g,s-c*1.4,b*(r+1.4)],[g,s-c*1.4,b*(r+1.4)],[g,a+1,0],[-g,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(x){o.slab([x*g-.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,s-c*1.4+.3,b*(r+1.6)],[x*g+.9,a+1.4,0],[x*g-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(x*g-.9,x*g+.9,0,s,b*(r+.6)-.8,b*(r+.6)+.8,"#fbfbf8")}),b===h)for(var M=-n+1.6;M<n-5;M+=7.2)for(var v=0;v<2;v++){var E=.16+v*.4,y=E+.34,_=function(x,R){return[x,s-c*1.4+(a+1-s+c*1.4)*R+.5,b*(r+1.4)*(1-R)]};o.slab(_(M,E),_(M+6.4,E),_(M+6.4,y),_(M,y),.4,"#7f8cc0","#e6e9ee")}}),hn(i,e,o.mesh(),"cafe"),hn(i,e,l.mesh(ee("#ffffff",{map:m,roughness:.12,metalness:.4,side:ge})),"cafe")}function fv(i,t){var e=xn(i,t,0),n=t.len/2,r=t.wid/2,s=new Le,a=new ze,o=function(d,S,f,g){a.quad([d,1.1,f],[S,1.1,f],[S,1.1,g],[d,1.1,g],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,p=(c+1)/24*6.2832,m=function(d,S){return[d*Math.cos(S),1.1,d*Math.sin(S)]};a.quad(m(5,h),m(5,p),m(4.6,p),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(d){var S=function(y,_,x,R,T){for(var A=0;A<T;A++){var F=x+(R-x)*A/T,Z=x+(R-x)*(A+1)/T,L=function(U,H){return[y-d*U*Math.cos(H),1.1,U*Math.sin(H)]};a.quad(L(_,F),L(_,Z),L(_-l,Z),L(_-l,F),"#f6f6f2")}},f=d*(n-1.5),g=d*(n-12.2);o(g-l/2,g+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(y){o(Math.min(g,f),Math.max(g,f),y-l/2,y+l/2)}),S(g,3.8,-1.5708,1.5708,12),S(d*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(y){o(Math.min(d*(n-4),f),Math.max(d*(n-4),f),y-l/2,y+l/2)});for(var b=0;b<8;b++){var M=b/8*6.2832,v=(b+1)/8*6.2832,E=d*(n-2.6);a.bar([E+1.1*Math.cos(M),13,1.1*Math.sin(M)],[E+1.1*Math.cos(v),13,1.1*Math.sin(v)],.3,"#e0602a")}[-4,4].forEach(function(y){a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,.8,9,y-.3,y+.3,"#ffffff")}),a.box(d*(n-1.6)-.3,d*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(d*(n-.6)-.15,d*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(d){var S=Math.hypot(d[2]-d[0],d[3]-d[1]),f=Math.round(S/12);zh(s,[d[0],.8,d[1]],[d[2],.8,d[3]],17);for(var g=0;g<f;g++){var b=d[0]+(d[2]-d[0])*g/f,M=d[1]+(d[3]-d[1])*g/f;a.box(b-.24,b+.24,0,18.4,M-.24,M+.24,"#3f5348")}a.box(Math.min(d[0],d[2])-.2,Math.max(d[0],d[2])+.2,17.6,18,Math.min(d[1],d[3])-.2,Math.max(d[1],d[3])+.2,"#3f5348"),a.cyl(d[0],d[1],.5,.4,0,34,"#c5cace",6),a.box(d[0]-2,d[0]+2,33,35,d[1]-.6,d[1]+.6,"#eef1f2")}),hn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function zh(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function dv(i,t){var e=xn(i,t,0),n=t.len/2,r=t.wid/2,s=new ze,a=new Le,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,x,R,T){en(a,[_,.8,x],[R,.8,T],7),s.box(_-.35,_+.35,0,8.4,x-.35,x+.35,o),s.box(R-.35,R+.35,0,8.4,T-.35,T+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),en(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var x=-n*.25+_*4.4;s.box(x-.2,x+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(x-.2,x+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(x-.15,x+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var p=0;p<6;p++)s.box(n*.14+p*1.8,n*.14+p*1.8+.35,.8,4.6,r*.5,r*.5+.35,p%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,d=(m+1)/8*3.1416,S=function(_,x){return[_,.9+2*Math.sin(x),-r*.3+2*Math.cos(x)]};s.quad(S(-n*.3,u),S(n*.06,u),S(n*.06,d),S(-n*.3,d),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],g=[-f[1],f[0]],b=function(_,x,R,T,A){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(F){for(var Z=[_+(g[0]*F[0]+f[0]*F[1])*R,x+(g[1]*F[0]+f[1]*F[1])*R],L=16,U=function(k){var P=Math.cos(k)*F[2]*R,B=Math.sin(k)*F[3]*R;return[Z[0]+g[0]*P+f[0]*B,A,Z[1]+g[1]*P+f[1]*B]},H=0;H<L;H++)s.tri([Z[0],A,Z[1]],U(H/L*6.2832),U((H+1)/L*6.2832),T)})};b(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function M(_,x,R,T,A,F){var Z=Math.cos(R),L=Math.sin(R),U=function(H,k,P,B,J,W,st){var ot=function(G,C){return[_+(Z*G-L*C)*F,.95+B*F,x+(L*G+Z*C)*F]};s.slab(ot(H,J),ot(k,J),ot(k,W),ot(H,W),(B-P)*F,st)};U(-1.9,1.7,1.5,3,-.65,.65,T),U(1.5,3,2.7,4.2,-.6,.6,T),U(3,3.8,2.8,3.4,-.35,.35,A),U(1.6,2.1,4.2,4.8,-.6,-.2,A),U(1.6,2.1,4.2,4.8,.2,.6,A),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(H){U(H[0],H[0]+.5,0,1.6,H[1],H[1]+.4,T)}),U(-2.8,-1.8,2.8,3.2,-.2,.2,A)}M(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),M(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),M(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var v=de(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(x){_.beginPath(),_.ellipse(x[0],x[1],x[2],x[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),E=new Se(new Ln(10.4,7.2),ee("#ffffff",{map:v,side:ge}));E.position.set(n*.3,7.6,r+1.1),hn(i,e,E,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),hn(i,e,s.mesh(),"dogs");var y=a.mesh(Ls(o),!1);y.receiveShadow=!1,e.add(y)}function bd(i,t){for(var e=t.m33.poly,n=38,r=new ze,s=new Le,a=de(512,256,function(b,M,v){b.fillStyle="#eff0ee",b.fillRect(0,0,M,v),b.fillStyle="rgba(0,0,0,.06)";for(var E=0;E<M;E+=42)b.fillRect(E,0,2,v);b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v*.2),b.fillRect(0,v*.62,M,v*.035),b.fillStyle="#9a9d9f",b.fillRect(0,v*.92,M,v*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(b){return[i.vx(b[0]),i.vz(b[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var p=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(p+30+u*34,p+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(b){r.box(p+b[0],p+b[0]+16,n-2,n+6,m+b[1],m+b[1]+11,"#a7abad")});var d=i.vz(521.5),S=i.vx(1480);r.box(S-40,S+40,0,27,d-2,d+7,"#2e9b4a"),r.box(S-33,S+33,0,19,d+6.6,d+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(S-33+f*11-.4,S-33+f*11+.4,0,19,d+7.2,d+7.8,"#e9eceb");r.box(S-46,S+46,0,.8,d,d+16,"#cfcbc2","#d9d5cb");var g=de(1024,200,function(b,M,v){b.fillStyle="#2e9b4a",b.fillRect(0,0,M,v),b.fillStyle="#ffffff",b.textAlign="center",b.textBaseline="middle",b.font="800 140px Arial",b.fillText("33 \u043C\xB2",M*.25,v*.54),b.font="700 58px Arial",b.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",M*.68,v*.32),b.fillText("\u043C\u0435\u0442\u0440\u0438",M*.68,v*.7)},1,1,!0);[[S,33,d+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(b){var M=new Se(new Ln(b[4],b[4]*.195),ee("#ffffff",{map:g,side:ge}));M.position.set(b[0],b[1],b[2]),M.rotation.y=b[3],M.userData={id:"m33"},i.scene.add(M),i.register("m33",M)}),[s.mesh(ee("#ffffff",{map:a,side:ge})),r.mesh()].forEach(function(b){b.userData={id:"m33",part:"m33"},i.scene.add(b),i.register("m33",b)})}function Sd(i,t){var e=13,n=new ze,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(v,E,y){return de(128,64,function(_){if(_.fillStyle=v,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",y){_.fillRect(0,16,128,30),_.fillStyle=E,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var x=0;x<128;x+=21)_.fillRect(x,16,3,30)}else[10,74].forEach(function(R){_.fillStyle="#ffffff",_.fillRect(R,13,44,36),_.fillStyle=E,_.fillRect(R+3,16,18,30),_.fillRect(R+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return de(128,128,function(v){v.fillStyle="#e4e3dd",v.fillRect(0,0,128,128),v.fillStyle="#54707f",v.fillRect(0,16,128,34),v.fillStyle="#eef0ee";for(var E=0;E<128;E+=21)v.fillRect(E,14,5,38);v.fillStyle="#3d78b4",v.fillRect(0,100,128,7),v.fillStyle="#c9c7bf",v.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(v){for(var E=v.fl*e,y=v.poly,_=r[v.st]=r[v.st]||new Le,x=y.map(function(Dt){return[i.vx(Dt[0]),i.vz(Dt[1])]}),R=v.st==="hall",T=0;T<x.length;T++){var A=x[T],F=x[(T+1)%x.length],Z=Math.max(.4,Math.hypot(F[0]-A[0],F[1]-A[1])/(R?40:30)),L=R?1:v.fl;_.quad([A[0],0,A[1]],[F[0],0,F[1]],[F[0],E,F[1]],[A[0],E,A[1]],[0,0],[Z,0],[Z,L],[0,L])}if(R){var U=[x[0],x[1],x[5],x[6]],H=function(Dt,re,zt){return[Dt[0]+(re[0]-Dt[0])*zt,Dt[1]+(re[1]-Dt[1])*zt]},k=function(Dt,re,zt){var We=H(H(U[0],U[1],re),H(U[3],U[2],re),Dt);return[We[0],zt,We[1]]};n.poly(x,E-.1,E+1.6,"#d5d4ce","#6f767c"),n.quad(k(.03,.06,E+1.8),k(.97,.06,E+1.8),k(.97,.2,E+1.8),k(.03,.2,E+1.8),"#4d545a"),n.quad(k(.02,.2,E+1.9),k(.98,.2,E+1.9),k(.98,.3,E+1.9),k(.02,.3,E+1.9),"#c3c8ca");for(var P=0;P<=11;P++)n.bar(k(.03+P*.0855,0,E*.35),k(.03+P*.0855,.2,E+2.2),1.5,"#c9cccc");for(var B=1;B<9;B++)n.bar(k(B/9,.32,E+1.8),k(B/9,.98,E+1.8),.5,"#5f666c")}else if(v.st==="yellow"){var J=x[0],W=null,st=[0,1].map(function(Dt){return Math.hypot(x[(Dt+1)%4][0]-x[Dt][0],x[(Dt+1)%4][1]-x[Dt][1])});R&&(x=[x[0],x[1],x[5],x[6]]),v.id==="west"&&(x=x.slice(0,4)),v.id==="ne"&&(x=[x[0],x[1],x[2],x[3]]);var ot=[0,1,2,3].map(function(Dt){return Math.hypot(x[(Dt+1)%4][0]-x[Dt][0],x[(Dt+1)%4][1]-x[Dt][1])}),G=ot[0]+ot[2]>ot[1]+ot[3]?0:1,C=function(Dt){return x[(Dt+G)%4]},X=[(C(0)[0]+C(3)[0])/2,(C(0)[1]+C(3)[1])/2],Q=[(C(1)[0]+C(2)[0])/2,(C(1)[1]+C(2)[1])/2],q=R?7:6,ct=function(Dt,re){return[Dt[0]+(Dt[0]-re[0])*.035,E+.2,Dt[1]+(Dt[1]-re[1])*.035]},dt=[(X[0]+Q[0])/2,(X[1]+Q[1])/2];n.slab(ct(C(0),dt),ct(C(1),dt),[Q[0],E+q,Q[1]],[X[0],E+q,X[1]],.8,l[v.st]),n.slab(ct(C(3),dt),ct(C(2),dt),[Q[0],E+q,Q[1]],[X[0],E+q,X[1]],.8,l[v.st]),n.tri([C(0)[0],E,C(0)[1]],[C(3)[0],E,C(3)[1]],[X[0],E+q,X[1]],"#e8e0c8"),n.tri([C(1)[0],E,C(1)[1]],[C(2)[0],E,C(2)[1]],[Q[0],E+q,Q[1]],"#e8e0c8");for(var pt=1;pt<(R?14:9);pt++){var Rt=pt/(R?14:9),j=function(Dt,re){return[Dt[0]+(re[0]-Dt[0])*Rt,Dt[1]+(re[1]-Dt[1])*Rt]},I=j(C(0),C(1)),V=j(X,Q),w=j(C(3),C(2));n.bar([I[0],E+.5,I[1]],[V[0],E+q+.3,V[1]],.5,R?"#545b61":"#c9a24f"),n.bar([w[0],E+.5,w[1]],[V[0],E+q+.3,V[1]],.5,R?"#545b61":"#c9a24f")}}else if(n.poly(x,E-.1,E+2.2,"#d5d4ce",l[v.st]),v.st==="strip")for(var z=1;z<8;z++){var K=z/8,lt=function(Dt,re){return[Dt[0]+(re[0]-Dt[0])*K,Dt[1]+(re[1]-Dt[1])*K]},gt=lt(x[0],x[1]),xt=lt(x[3],x[2]);n.bar([gt[0],E+3,gt[1]],[xt[0],E+3,xt[1]],2.4,z%2?"#c5cacd":"#737b82")}if(v.st!=="grey"||v.fl>1.5){var Ct=x[0],Pt=x[1],$=(Ct[0]+Pt[0])/2,Ee=(Ct[1]+Pt[1])/2;n.box($-4.5,$+4.5,9.6,10.4,Ee-5,Ee+5,"#4a5158"),n.box($-3,$+3,0,9,Ee-1.2,Ee+1.2,"#33414a")}}),Object.keys(r).forEach(function(v){var E=r[v].mesh(ee("#ffffff",{map:s[v],side:ge}));E.userData={id:c,part:"all"},i.scene.add(E),i.register(c,E)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function p(v,E){var y=xn(i,v,0),_=new ze,x=v.len/2,R=v.wid/2,T=.62,A=E.l||x-4,F=E.w||R-4,Z=E.line||"#f4f4f0";function L(W,st,ot,G,C,X){_.quad([W,C,ot],[st,C,ot],[st,C,G],[W,C,G],X)}function U(W,st,ot,G){L(W,st,ot,G,1,Z)}function H(W,st,ot,G){for(var C=0,X=26;C<X;C++){var Q=ot+(G-ot)*C/X,q=ot+(G-ot)*(C+1)/X,ct=function(dt,pt){return[W+pt*Math.cos(dt),1,pt*Math.sin(dt)]};_.quad(ct(Q,st),ct(q,st),ct(q,st-T),ct(Q,st-T),Z)}}if(L(-x,x,-R,R,.6,E.base),E.inner&&L(-A-8,A+8,-F-6,F+6,.78,E.inner),U(-A,A,-F,-F+T),U(-A,A,F-T,F),U(-A,-A+T,-F,F),U(A-T,A,-F,F),E.foot)U(-T/2,T/2,-F,F),H(0,13.4,0,6.2832),L(-.8,.8,-.8,.8,1.02,Z),H(-A,26,-1.5708,1.5708),H(A,26,1.5708,4.7124),[-1,1].forEach(function(W){[-6.7,6.7].forEach(function(st){_.box(W*A-.3,W*A+.3,.6,9.6,st-.3,st+.3,"#fff"),_.bar([W*A,9.4,st],[W*(A+4.6),.8,st],.4,"#d9dcdc")}),_.box(W*A-.3,W*A+.3,9,9.6,-7,7,"#fff")});else{var k=18.4,P=28.6;U(-A,A,-k,-k+T),U(-A,A,k-T,k),[-P,P].forEach(function(W){U(W-T/2,W+T/2,-k,k)}),U(-P,P,-T/2,T/2),_.box(-.2,.2,.8,4.6,-F-3,F+3,"#33383c"),_.box(-.3,.3,4.4,5,-F-3,F+3,"#fff");var B=new Le;[[-x,-R,x,-R],[x,-R,x,R],[x,R,-x,R],[-x,R,-x,-R]].forEach(function(W){zh(B,[W[0],0,W[1]],[W[2],0,W[3]],13)}),y.add(B.mesh(i.net("#6d8f7a",.45),!1))}var J=_.mesh();y.add(J),J.userData={id:c,part:"all"},i.register(c,J)}p(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),p(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),p(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),d=i.vz(m[1]),S=new ze,f=0;f<28;f++){var g=f/28*6.2832,b=(f+1)/28*6.2832,M=function(v,E,y){return[u+E*Math.cos(v),y,d+E*Math.sin(v)]};S.quad(M(g,17,1.8),M(b,17,1.8),M(b,17,.4),M(g,17,.4),"#ece8df"),S.quad(M(g,17,1.8),M(b,17,1.8),M(b,14.6,1.8),M(g,14.6,1.8),"#f3f0e8"),S.tri(M(g,14.6,1.7),M(b,14.6,1.7),[u,1.7,d],"#7fa655"),(Math.abs(Math.sin(g))>.3||Math.cos(g)>0)&&(S.bar(M(g,40,4.6),M(b,40,4.6),.9,"#f1eee6"),S.bar(M(g,40,.4),M(g,40,4.6),.8,"#e6e2d8"))}i.put(S.mesh())}function Ed(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return de(512,256,function(l,c,h){var p=$n(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var d=0;d<4;d++)for(var S=0;S<4;S++){var f=d*m,g=S*u;if(d===1){l.fillStyle=a[2],l.fillRect(f+6,g,m-12,u),l.fillStyle=a[1],l.fillRect(f+10,g+u*.58,m-20,u*.36);var b=p()<.72;if(l.fillStyle=b?"#7f98a5":"#5a4a41",l.fillRect(f+12,g+6,m-24,u*.5),b){l.fillStyle="#f2f2ee";for(var M=0;M<=4;M++)l.fillRect(f+11+M*(m-24)/4,g+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,g+7,m*.2,u*.42)}}else{var v=d===3?62:48,E=f+(m-v)/2;l.fillStyle="#ffffff",l.fillRect(E-4,g+13,v+8,u-28);var y=l.createLinearGradient(0,g+15,0,g+u-17);y.addColorStop(0,"#a3b8c3"),y.addColorStop(1,"#465965"),l.fillStyle=y,l.fillRect(E,g+17,v,u-36),l.fillStyle="#ffffff",l.fillRect(E+v/2-1.5,g+14,3,u-30),p()<.22&&(l.fillStyle="#eef0ef",l.fillRect(E+v+6,g+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,g+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new ze;o[a.pal]=new Le;for(var c=n[a.pal],h=a.f*e+6,p=a.poly.map(function(K){return[i.vx(K[0]),i.vz(K[1])]}),m=p.length,u=o[a.pal],d=0,S=0;S<m;S++){var f=p[S],g=p[(S+1)%m];d+=f[0]*g[1]-g[0]*f[1]}for(var b=0;b<m;b++){var M=p[b],v=p[(b+1)%m],E=Math.hypot(v[0]-M[0],v[1]-M[1]),y=Math.max(1,Math.round(E/15))/4;E<11?l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],c[0]):u.quad([M[0],6,M[1]],[v[0],6,v[1]],[v[0],h,v[1]],[M[0],h,M[1]],[0,0],[y,0],[y,a.f/4],[0,a.f/4]),l.quad([M[0],0,M[1]],[v[0],0,v[1]],[v[0],6,v[1]],[M[0],6,M[1]],"#a79b8c");var _=(v[1]-M[1])/E*(d>0?1:-1),x=-(v[0]-M[0])/E*(d>0?1:-1);l.slab([M[0]+_*2,h+3.4,M[1]+x*2],[v[0]+_*2,h+3.4,v[1]+x*2],[v[0]-_*1.2,h+3.4,v[1]-x*1.2],[M[0]-_*1.2,h+3.4,M[1]-x*1.2],3.6,c[2]);var R=Math.max(1,Math.round(E/15));if(E>40)for(var T=1;T<R;T+=4){var A=(T+.1)/R,F=(T+.9)/R,Z=function(K,lt){return[M[0]+(v[0]-M[0])*K+_*lt,M[1]+(v[1]-M[1])*K+x*lt]},L=Z(A,0),U=Z(A,3),H=Z(F,3),k=Z(F,0),P=(T+.1)/4,B=(T+.9)/4;u.quad([U[0],6,U[1]],[H[0],6,H[1]],[H[0],h-1,H[1]],[U[0],h-1,U[1]],[P,0],[B,0],[B,a.f/4],[P,a.f/4]),l.quad([L[0],6,L[1]],[U[0],6,U[1]],[U[0],h-1,U[1]],[L[0],h-1,L[1]],c[1]),l.quad([H[0],6,H[1]],[k[0],6,k[1]],[k[0],h-1,k[1]],[H[0],h-1,H[1]],c[1]),l.quad([L[0],h-1,L[1]],[U[0],h-1,U[1]],[H[0],h-1,H[1]],[k[0],h-1,k[1]],"#8d8f8f")}}var J=new li;p.forEach(function(K,lt){lt?J.lineTo(K[0],K[1]):J.moveTo(K[0],K[1])});for(var W=new ur(J),st=W.attributes.position,ot=W.index.array,G=0;G<ot.length;G+=3)l.tri([st.getX(ot[G]),h,st.getY(ot[G])],[st.getX(ot[G+1]),h,st.getY(ot[G+1])],[st.getX(ot[G+2]),h,st.getY(ot[G+2])],"#a6a6a2");for(var C=0;C<m;C++){var X=p[C],Q=p[(C+1)%m],q=Math.hypot(Q[0]-X[0],Q[1]-X[1]);if(!(q<90))for(var ct=-(Q[1]-X[1])/q*(d>0?1:-1),dt=(Q[0]-X[0])/q*(d>0?1:-1),pt=0;pt<Math.round(q/95);pt++){var Rt=(pt+.5)/Math.round(q/95),j=X[0]+(Q[0]-X[0])*Rt+ct*24,I=X[1]+(Q[1]-X[1])*Rt+dt*24;Bh(p,j,I)&&Bh(p,j+10,I+8)&&Bh(p,j-10,I-8)&&l.box(j-8,j+8,h,h+9,I-6,I+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(K){if(K[3]===a.id){var lt=i.vx(K[0]),gt=i.vz(K[1]),xt=Math.cos(K[2]),Ct=Math.sin(K[2]),Pt=function($,Ee){return[lt+xt*$-Ct*Ee,gt+Ct*$+xt*Ee]};l.poly([Pt(3,-5),Pt(9,-5),Pt(9,5),Pt(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([Pt(3,-3.2),Pt(3.4,-3.2),Pt(3.4,3.2),Pt(3,3.2)],0,8.4,"#5a4336"),l.poly([Pt(.5,-5),Pt(9,-5),Pt(9,5),Pt(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var V=[i.put(o[a.pal].mesh(ee("#ffffff",{map:r[a.pal],side:ge,roughness:.85}))),i.put(l.mesh())],w=p.map(function(K){return K[0]}),z=p.map(function(K){return K[1]});i.cityB.push({m:V,o:1,min:[Math.min.apply(0,w)-6,0,Math.min.apply(0,z)-6],max:[Math.max.apply(0,w)+6,h+8,Math.max.apply(0,z)+6]})});var s=new ze;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function Bh(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(N,et){return(et||document).querySelector(N)},e=function(N,et){return Array.prototype.slice.call((et||document).querySelectorAll(N))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=e("[data-gp-obj]"),h=e("[data-gp-filter]"),p=window.matchMedia("(max-width: 767px)"),m=window.matchMedia("(max-width: 1023px)"),u={},d=null,S=null,f="all",g=function(){},b=function(){};c.forEach(function(N){u[N.getAttribute("data-gp-obj")]=N.getAttribute("data-status")||""});var M;try{M=new Wl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{M=null}if(!M||!M.getContext()){i.classList.add("is-nogl"),Ge(null);return}var v=p.matches||(navigator.hardwareConcurrency||8)<=4;M.setPixelRatio(Math.min(window.devicePixelRatio||1,v?1.6:2)),M.outputColorSpace=Nn,M.toneMapping=Aa,M.toneMappingExposure=1,M.shadowMap.enabled=!0,M.shadowMap.type=Lr,M.setClearColor(0,0),M.domElement.className="gp__gl",M.domElement.setAttribute("aria-hidden","true"),r.insertBefore(M.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:M.info,get scene(){return y},get camera(){return x},get controls(){return F},view:function(N,et,rt,nt,ht){var vt=new tt(N,0,et);F.target.copy(vt),x.position.set(N+rt*Math.sin(ht)*Math.sin(nt),rt*Math.cos(ht),et+rt*Math.sin(ht)*Math.cos(nt)),F.update(),ot=!0},tile:function(N,et,rt,nt,ht,vt){M.setPixelRatio(1),M.setSize(ht,vt,!1),Za(),x.aspect=N/et,x.setViewOffset(N,et,rt,nt,ht,vt),x.updateProjectionMatrix(),M.render(y,x);var yt=M.domElement.toDataURL("image/png");return x.clearViewOffset(),x.updateProjectionMatrix(),yt},quality:function(){R.shadow.mapSize.set(8192,8192),R.shadow.map&&R.shadow.map.dispose(),R.shadow.map=null,M.shadowMap.needsUpdate=!0},project:function(N,et){x.aspect=N/et,x.clearViewOffset(),x.updateProjectionMatrix(),y.updateMatrixWorld(!0);var rt={parts:{},pins:{},tags:{},dirs:{}},nt=new tt;function ht(vt){return vt.project(x),[+((vt.x*.5+.5)*N).toFixed(1),+((-vt.y*.5+.5)*et).toFixed(1)]}return Object.keys(B).forEach(function(vt){B[vt].forEach(function(yt){if(!(yt.isInstancedMesh||!yt.geometry||!yt.geometry.attributes.position))for(var At=vt+"|"+(yt.userData.part||vt),Lt=yt.geometry.attributes.position,Zt=rt.parts[At]=rt.parts[At]||[],le=Math.max(1,Math.floor(Lt.count/400)),ce=0;ce<Lt.count;ce+=le)nt.fromBufferAttribute(Lt,ce).applyMatrix4(yt.matrixWorld),Zt.push(ht(nt))})}),Object.keys(J).forEach(function(vt){rt.pins[vt]=ht(J[vt].clone())}),Object.keys(W).forEach(function(vt){rt.tags[vt]=ht(W[vt].clone())}),Object.keys(L.extdir||{}).forEach(function(vt){var yt=L.extdir[vt],At=J.b41.clone(),Lt=J.b41.clone();Lt.x+=yt[0]*400,Lt.z+=yt[1]*400;var Zt=ht(At),le=ht(Lt);rt.dirs[vt]=+Math.atan2(le[1]-Zt[1],le[0]-Zt[0]).toFixed(3)}),rt}});var E=new ue("#e4ebef"),y=new Cr;y.fog=new na(E,4200,10500);var _=new Rs(M);y.environment=_.fromScene(new ql,.04).texture,y.environmentIntensity=.5;var x=new kn(30,1,10,16e3);y.add(new Ma(14543350,6251088,.75));var R=new ys(16772300,2.9);R.position.set(-1250,1150,900),R.castShadow=!0,R.shadow.mapSize.set(v?2048:4096,v?2048:4096);var T=R.shadow.camera;T.left=-2700,T.right=2700,T.top=1500,T.bottom=-1500,T.near=100,T.far=5200,R.shadow.bias=-3e-4,R.shadow.normalBias=2.2,y.add(R),y.add(R.target);var A=new ys(14279922,.95);A.position.set(620,330,-1300),y.add(A);var F=new $l(x,M.domElement);F.enableDamping=!0,F.dampingFactor=.09,F.minDistance=160,F.maxDistance=5200,F.minPolarAngle=.12,F.maxPolarAngle=1.25,F.zoomToCursor=!0,F.zoomSpeed=1.2;var Z=F._updateZoomParameters;F._updateZoomParameters=function(N,et){var rt=this._pointers.length>1;Z.call(this,N-(rt?window.scrollX:0),et-(rt?window.scrollY:0))},M.domElement.style.touchAction="pan-y";var L,U,H,k=1600,P=[],B={},J={},W={},st=e(".gp-tag",i),ot=!0;function G(N,et,rt,nt,ht,vt){return function(yt,At,Lt){var Zt=$n(ht||3);yt.fillStyle=N,yt.fillRect(0,0,At,Lt);for(var le=0;le<rt;le++){var ce=(Zt()-.5)*et;yt.fillStyle="rgba("+(ce>0?"255,255,255,":"0,0,0,")+Math.abs(ce).toFixed(3)+")",yt.fillRect(Zt()*At,Zt()*Lt,nt*(.5+Zt()),nt*(.5+Zt()))}vt&&vt(yt,At,Lt,Zt)}}function C(N,et,rt,nt){return G(N,.12,900,2,9,function(ht,vt,yt){ht.strokeStyle=et,ht.lineWidth=1.5;for(var At=0;At<=yt;At+=nt)ht.beginPath(),ht.moveTo(0,At),ht.lineTo(vt,At),ht.stroke();for(var Lt=0;Lt*nt<yt;Lt++)for(var Zt=Lt%2*rt/2;Zt<=vt;Zt+=rt)ht.beginPath(),ht.moveTo(Zt,Lt*nt),ht.lineTo(Zt,Lt*nt+nt),ht.stroke()})}var X={};function Q(){X.grass=de(256,256,G("#80a458",.2,5e3,2.2,5),1/70,1/70),X.meadow=de(1024,1024,G("#84a259",.15,26e3,2.4,6,function(N,et,rt,nt){for(var ht=0;ht<46;ht++){var vt=nt()*et,yt=nt()*rt,At=60+nt()*190,Lt=nt(),Zt=N.createRadialGradient(vt,yt,0,vt,yt,At),le=Lt<.35?"166,170,98":Lt<.7?"110,146,72":"132,160,84";Zt.addColorStop(0,"rgba("+le+",.5)"),Zt.addColorStop(1,"rgba("+le+",0)");for(var ce=-et;ce<=et;ce+=et)for(var jt=-rt;jt<=rt;jt+=rt)N.save(),N.translate(ce,jt),N.fillStyle=Zt,N.fillRect(vt-At,yt-At,At*2,At*2),N.restore()}}),1,1),X.asphalt=de(256,256,G("#5f6368",.14,6e3,1.6,8),1/60,1/60),X.road=de(256,256,G("#5f6368",.14,6e3,1.6,8),1/60,1/60),X.paving=de(256,256,C("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),X.deck=de(256,256,C("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),X.sand=de(256,256,G("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),X.court=de(256,256,G("#79b356",.07,1500,2,11,function(N,et,rt){N.fillStyle="rgba(255,255,255,.09)";for(var nt=0;nt<et;nt+=64)N.fillRect(nt,0,32,rt)}),1/36,1/36),X.lawn=de(256,256,G("#7ba453",.2,5e3,2,15),1,1),X.pavers=de(256,256,C("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),X.wood=de(256,256,G("#b08a62",.12,2500,2,16,function(N,et,rt){N.fillStyle="rgba(70,45,25,.35)";for(var nt=0;nt<rt;nt+=21)N.fillRect(0,nt,et,2)}),1,1),X.stone=de(256,256,C("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),X.curb=de(32,32,G("#d3cfc6",.06,60,2,21),1,1),X.dirt=de(256,256,G("#bfa980",.18,6e3,2.4,17),1,1),X.dogs=de(256,256,G("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(N){X[N].repeat.set(1,1)}),X.gravel=de(256,256,G("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function q(N){return N-U}function ct(N){return-(N-H)}function dt(N){return N-H}function pt(N){var et=new li;return N.forEach(function(rt,nt){nt?et.lineTo(q(rt[0]),ct(rt[1])):et.moveTo(q(rt[0]),ct(rt[1]))}),et}function Rt(N,et){var rt=pt(N);return(et||[]).forEach(function(nt){var ht=new $i;nt.forEach(function(vt,yt){yt?ht.lineTo(q(vt[0]),ct(vt[1])):ht.moveTo(q(vt[0]),ct(vt[1]))}),rt.holes.push(ht)}),rt}function j(N,et,rt){if(!N.length)return null;var nt=new ur(N);nt.rotateX(-Math.PI/2);var ht=new Se(nt,et);return ht.position.y=rt,ht.receiveShadow=!0,y.add(ht),ht}function I(N,et,rt,nt){var ht=[];N.forEach(function(At){var Lt=q(At[0]),Zt=dt(At[1]),le=q(At[2]),ce=dt(At[3]),jt=le-Lt,Ut=ce-Zt,me=Math.hypot(jt,Ut)||1,Ve=-Ut/me*et/2,He=jt/me*et/2;ht.push(Lt+Ve,rt,Zt+He,le+Ve,rt,ce+He,le-Ve,rt,ce-He,Lt+Ve,rt,Zt+He,le-Ve,rt,ce-He,Lt-Ve,rt,Zt-He)});var vt=new Ke;vt.setAttribute("position",new he(ht,3)),vt.computeVertexNormals();var yt=new Se(vt,nt);return yt.receiveShadow=!0,y.add(yt),yt}var V={},w={},z=null,K=function(){return 0},lt={TX:X,vx:q,vz:dt,lite:v,brick:!v,get scene(){return y},get cx(){return U},get cy(){return H},gy:function(N,et){return K(N,et)},put:function(N){return N&&y.add(N),N},register:function(N,et){Nt(N,et)},anchor:function(N,et,rt,nt){J[N]=new tt(et,rt,nt)},net:function(N,et){return z=z||de(64,64,function(rt){rt.clearRect(0,0,64,64),rt.strokeStyle="#fff",rt.lineWidth=5;for(var nt=0;nt<=64;nt+=32)rt.beginPath(),rt.moveTo(nt,0),rt.lineTo(nt,64),rt.stroke(),rt.beginPath(),rt.moveTo(0,nt),rt.lineTo(64,nt),rt.stroke()},1,1),ee(N,{map:z,transparent:!0,opacity:et,depthWrite:!1,side:ge})},roofTex:function(N){return V[N]=V[N]||(N==="seam"?de(128,128,function(et,rt,nt){et.fillStyle="#ffffff",et.fillRect(0,0,rt,nt);for(var ht=0;ht<rt;ht+=32)et.fillStyle="rgba(0,0,0,.35)",et.fillRect(ht,0,3,nt),et.fillStyle="rgba(255,255,255,.6)",et.fillRect(ht+3,0,2,nt)},1,1):de(256,256,function(et,rt,nt){var ht=$n(4);et.fillStyle="#f4f2ee",et.fillRect(0,0,rt,nt);for(var vt=0;vt<16;vt++)for(var yt=0;yt<12;yt++)et.fillStyle="rgba(0,0,0,"+(ht()*.13).toFixed(3)+")",et.fillRect(yt*21.3+vt%2*10,vt*16,20,15);et.fillStyle="rgba(0,0,0,.16)";for(var At=0;At<nt;At+=16)et.fillRect(0,At,rt,2)},1,1))},numTex:function(N){return w[N]=w[N]||de(256,192,function(et,rt,nt){et.clearRect(0,0,rt,nt),et.font="900 166px Arial, sans-serif",et.textAlign="center",et.textBaseline="middle",et.fillStyle="#7f1226";for(var ht=11;ht>0;ht--)et.fillText(N,rt/2-ht,nt*.53+ht);et.fillStyle="#cf2340",et.fillText(N,rt/2,nt*.53)},1,1,!0)}};function gt(N){L=N,U=N.center[0],H=N.center[1],Uh.aniso=Math.min(8,M.capabilities.getMaxAnisotropy()),K=od(N.tin),R.target.position.set(q(1e3),0,150),R.position.copy(R.target.position).add(new tt(-1050,1450,1e3)),Q(),zt(N),se(N),_e(N),ld(lt,N),hd(lt,N),cd(lt,N),N.water.forEach(function(nt){var ht=j([pt(nt.q)],ee("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),nt.z+1.15);ht.userData={id:nt.id,flat:!0,base:new ue("#2fa6cc")},Nt(nt.id,ht)});var et=N.water[0],rt=new ze;et.q.forEach(function(nt,ht){var vt=et.q[(ht+1)%4];rt.bar([q(nt[0]),et.z+1.1,dt(nt[1])],[q(vt[0]),et.z+1.1,dt(vt[1])],1.6,"#f4f1ea")}),y.add(rt.mesh()),ad(lt,N.houses),xd(lt,N),Md(lt,N),bd(lt,N),Sd(lt,N),Ed(lt,N),md(lt,N),ud(lt,N),fd(lt,N),dd(lt,N),pd(lt,N),gd(lt,N),_d(lt,N),vd(lt,N),Y(N),D(N),Object.keys(N.anchors).forEach(function(nt){var ht=N.anchors[nt];J[nt]=new tt(q(ht[0]),ht[2],dt(ht[1]))}),Object.keys(N.tags).forEach(function(nt){var ht=N.tags[nt];W[nt]=new tt(q(ht[0]),ht[2],dt(ht[1]))})}var xt=null;function Ct(N){var et=xt.wl;if(N<=et[0][1])return et[0][0];for(var rt=1;rt<et.length;rt++)if(N<=et[rt][1]){var nt=(N-et[rt-1][1])/(et[rt][1]-et[rt-1][1]);return et[rt-1][0]+nt*(et[rt][0]-et[rt-1][0])}return et[et.length-1][0]}function Pt(N){var et=xt.H,rt=xt.B,nt=xt.C;if(N<=0)return-et-4-Math.min(-N,300)*.06;if(N<=rt)return-et-4+6*N/rt;if(N<=rt+nt){var ht=(N-rt)/nt;return ht=ht*ht*(3-2*ht),-et+2+(et-2)*ht}return 0}var $=-7e3,Ee=8200,Dt=-4600,re=5600;function zt(N){xt=N.coast;for(var et=xt.B+xt.C,rt=[],nt=Dt;nt<=re;nt+=30)rt.push(nt);var ht=new li;rt.forEach(function(On,br){var Sr=q(Ct(On)+et),sn=-dt(On);br?ht.lineTo(Sr,sn):ht.moveTo(Sr,sn)}),ht.lineTo(q(Ee),-dt(re)),ht.lineTo(q(Ee),-dt(Dt));var vt=X.meadow.clone();vt.repeat.set(1/900,1/900),vt.needsUpdate=!0,j([ht],ee("#ffffff",{map:vt}),-.6);var yt=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],At=[],Lt=[],Zt=[],le=[],ce=new ue,jt=$n(77),Ut=new ue("#e8d6a6"),me=new ue("#c9b78c"),Ve=new ue("#5f8c8a"),He=new ue("#c4a273"),Qe=new ue("#7f8d52"),Mn=new ue("#8aa35b");rt.forEach(function(On){var br=Ct(On),Sr=Math.sin(On/37)*.5+Math.sin(On/13.7+1.3)*.5;yt.forEach(function(sn){var Bs=Pt(sn);if(sn>xt.B&&sn<et&&(Bs+=Sr*2.2*Math.sin(Math.PI*(sn-xt.B)/xt.C)),At.push(q(br+sn),Bs,dt(On)),Zt.push((br+sn)/60,On/60),sn<-60)ce.copy(Ve).lerp(me,Math.max(0,(sn+900)/840)*.6);else if(sn<xt.B*.62)ce.copy(me).lerp(Ut,Math.max(0,(sn+60)/(60+xt.B*.62)));else if(sn<xt.B+4)ce.copy(Ut);else if(sn<et-4){var wd=(sn-xt.B)/xt.C,Td=Math.sin(sn*.9+On*.004)*.5+.5;ce.copy(He).lerp(Qe,wd>.78?.75:.12+.2*Td+(jt()-.5)*.15)}else ce.copy(Mn);Lt.push(ce.r,ce.g,ce.b)})});for(var ie=yt.length,Re=0;Re<rt.length-1;Re++)for(var we=0;we<ie-1;we++){var Ce=Re*ie+we,Ne=Ce+1,Yt=Ce+ie,oe=Yt+1;le.push(Ce,Yt,Ne,Ne,Yt,oe)}var $t=new Ke;if($t.setAttribute("position",new he(At,3)),$t.setAttribute("color",new he(Lt,3)),$t.setAttribute("uv",new he(Zt,2)),$t.setIndex(le),$t.computeVertexNormals(),$t.attributes.normal.getY(0)<0){for(var Ue=0;Ue<le.length;Ue+=3){var fn=le[Ue+1];le[Ue+1]=le[Ue+2],le[Ue+2]=fn}$t.setIndex(le),$t.computeVertexNormals()}X.terr=X.terr||de(256,256,G("#ffffff",.12,6e3,1.8,41),1,1);var bn=new Se($t,ee("#ffffff",{vertexColors:!0,map:X.terr}));bn.receiveShadow=!0,y.add(bn);var dn=de(256,256,function(On,br,Sr){On.fillStyle="#ffffff",On.fillRect(0,0,br,Sr);for(var sn=$n(5),Bs=0;Bs<140;Bs++)On.fillStyle="rgba(255,255,255,"+(.25+sn()*.3)+")",On.globalAlpha=1,On.fillStyle=sn()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",On.fillRect(sn()*br,sn()*Sr,10+sn()*40,1.5+sn()*2)},1/140,1/140),pn=new Ln(14e3,re-Dt);pn.rotateX(-Math.PI/2);for(var Vn=pn.attributes.uv,Fn=0;Fn<Vn.count;Fn++)Vn.setXY(Fn,Vn.getX(Fn)*14e3,Vn.getY(Fn)*(re-Dt));var Qn=new Se(pn,ee("#2a7fb0",{map:dn,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));Qn.position.set(q(Ct(400)-7e3+20),-xt.H-.5,dt((Dt+re)/2)),Qn.renderOrder=2,y.add(Qn);for(var Te=[],ti=xt.B*.58,Rn=Dt;Rn<re;Rn+=30){var Dn=Ct(Rn)+ti,er=Ct(Rn+30)+ti,nc=2.2+Math.sin(Rn/50)*1.2,Xr=-xt.H-.25;Te.push(q(Dn-nc),Xr,dt(Rn),q(er-nc),Xr,dt(Rn+30),q(er+1),Xr,dt(Rn+30),q(Dn-nc),Xr,dt(Rn),q(er+1),Xr,dt(Rn+30),q(Dn+1),Xr,dt(Rn))}var ic=new Ke;ic.setAttribute("position",new he(Te,3)),ic.computeVertexNormals();var kh=new Se(ic,ee("#ffffff",{transparent:!0,opacity:.7,side:ge,depthWrite:!1}));kh.renderOrder=3,y.add(kh)}function We(N){var et={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[N],rt=et.length<2;return de(256,256,G(et[0],.12,4e3,1.6,N.length*7,function(nt,ht,vt,yt){if(rt)for(var At=0;At<(N==="dry"?900:1500);At++){nt.fillStyle=N==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][At%2]:N==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][At%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][At%3];var Lt=1.5+yt()*2.5;nt.fillRect(yt()*ht,yt()*vt,Lt,Lt)}else for(var Zt=0;Zt<vt;Zt+=8)nt.fillStyle=et[1],nt.fillRect(0,Zt,ht,3),nt.fillStyle=et[2],nt.fillRect(0,Zt+4,ht,2);if(N==="yellow"||N==="flower")for(var le=0;le<900;le++)nt.fillStyle=N==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",nt.fillRect(yt()*ht,Math.floor(yt()*vt/8)*8+1,2,2);if(N==="steppe")for(var ce=0;ce<400;ce++)nt.fillStyle=yt()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",nt.fillRect(yt()*ht,yt()*vt,3,3)}),1/150,1/150)}function se(N){var et={};N.fields.forEach(function(nt){nt.c||(et[nt.k]=et[nt.k]||[]).push(pt(nt.o))});var rt={};N.fields.forEach(function(nt){if(!nt.c)return;var ht=rt[nt.k]=rt[nt.k]||{p:[],c:[],u:[]},vt=[[0,.9],[.5,.8],[.8,.35],[1,0]],yt=nt.o.length;function At(le,ce){var jt=nt.o[le%yt],Ut=nt.c[0]+(jt[0]-nt.c[0])*ce[0],me=nt.c[1]+(jt[1]-nt.c[1])*ce[0];ht.p.push(q(Ut),-.4,dt(me)),ht.c.push(1,1,1,ce[1]),ht.u.push(Ut,me)}for(var Lt=0;Lt<yt;Lt++)for(var Zt=0;Zt<3;Zt++)At(Lt+1,vt[Zt+1]),At(Lt,vt[Zt+1]),At(Lt,vt[Zt]),Zt&&(At(Lt+1,vt[Zt]),At(Lt+1,vt[Zt+1]),At(Lt,vt[Zt]))}),Object.keys(rt).forEach(function(nt){for(var ht=rt[nt],vt=new Ke,yt=[],At=0;At<ht.p.length/3;At++)yt.push(0,1,0);vt.setAttribute("position",new he(ht.p,3)),vt.setAttribute("normal",new he(yt,3)),vt.setAttribute("color",new he(ht.c,4)),vt.setAttribute("uv",new he(ht.u,2));var Lt=new Se(vt,ee("#ffffff",{map:We(nt),vertexColors:!0,transparent:!0,depthWrite:!1,side:ge}));Lt.receiveShadow=!0,y.add(Lt)}),Object.keys(et).forEach(function(nt){j(et[nt],ee("#ffffff",{map:We(nt)}),-.25)})}function _e(N){var et=N.descent;if(et){var rt=Ct(et.y),nt=et.x0-rt,ht=et.x1-rt,vt=30,yt=(nt-ht)/vt,At=new Pn(yt+.6,2.2,et.w);At.translate(0,-1.1,0);var Lt=new un(At,ee("#e9e5dc",{roughness:.8}),vt),Zt=new Pn(yt+.6,4.5,1.4);Zt.translate(0,.6,0);for(var le=new un(Zt,ee("#cfcac0"),vt*2),ce=new tn,jt=0;jt<vt;jt++){var Ut=nt-(jt+.5)*yt,me=Pt(Ut)+.9;ce.position.set(q(rt+Ut),me,dt(et.y)),ce.rotation.set(0,0,0),ce.updateMatrix(),Lt.setMatrixAt(jt,ce.matrix),[-1,1].forEach(function(Ve,He){ce.position.set(q(rt+Ut),me,dt(et.y+Ve*(et.w/2+.7))),ce.updateMatrix(),le.setMatrixAt(jt*2+He,ce.matrix)})}Lt.castShadow=Lt.receiveShadow=le.castShadow=!0,y.add(Lt),y.add(le),Nt("sea-descent",Lt),Lt.userData={id:"sea-descent"}}}function Y(N){var et=$n(21);function rt(Yt){for(var oe=[],$t=0;$t<Yt;$t++){var Ue=.5+et()*.32,fn=new _a(Ue,1);fn.deleteAttribute("normal"),fn.deleteAttribute("uv"),fn=jf(fn),fn.translate((et()-.5)*.75,(et()-.35)*.6,(et()-.5)*.75),oe.push(fn)}for(var bn=vr(oe),dn=bn.attributes.position,pn=0;pn<dn.count;pn++){var Vn=dn.getX(pn),Fn=dn.getY(pn),Qn=dn.getZ(pn),Te=1+.09*Math.sin(Vn*9.1+Fn*4.3)*Math.cos(Qn*7.7-Fn*3.1);dn.setXYZ(pn,Vn*Te,Fn*Te,Qn*Te)}return bn.computeVertexNormals(),bn}function nt(){return vr([new hr(.45,.42,8).translate(0,.5,0),new hr(.38,.36,8).translate(0,.68,0),new hr(.28,.3,8).translate(0,.84,0),new hr(.15,.22,7).translate(0,.98,0)])}var ht=N.trees,vt=ht.filter(function(Yt){return!Yt[3]}),yt=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],At=ht.filter(function(Yt){return Yt[3]===1}),Lt=ht.filter(function(Yt){return Yt[3]===2||Yt[3]===4}),Zt=ht.filter(function(Yt){return Yt[3]===3}),le=At.filter(function(Yt,oe){return oe%10>-1}),ce=At.filter(function(Yt,oe){return oe%10<0}),jt=new tn,Ut=new ue,me=new Ki(.5,.75,1,6);me.translate(0,.5,0);var Ve=new un(me,ee("#5a4431"),ht.length-Lt.length),He=new un(rt(5),ee("#ffffff",{roughness:.95}),vt.length),Qe=new un(rt(2),ee("#ffffff",{roughness:.95}),ce.length),Mn=new un(nt(),ee("#ffffff",{roughness:.95,flatShading:!0}),le.length),ie=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],Re=0;vt.forEach(function(Yt,oe){var $t=Yt[2]*1.25,Ue=6+$t*.7;jt.position.set(q(Yt[0]),K(Yt[0],Yt[1]),dt(Yt[1])),jt.rotation.set(0,oe*1.7,0),jt.scale.set($t*.12,Ue,$t*.12),jt.updateMatrix(),Ve.setMatrixAt(Re++,jt.matrix),jt.position.y+=Ue+$t*.7,jt.scale.set($t,$t*1.05,$t),jt.updateMatrix(),He.setMatrixAt(oe,jt.matrix),He.setColorAt(oe,Ut.set(yt[oe*7%yt.length]))}),ce.forEach(function(Yt,oe){var $t=19+Yt[2]*2.3,Ue=6.4+Yt[2]*.6;jt.position.set(q(Yt[0]),K(Yt[0],Yt[1]),dt(Yt[1])),jt.rotation.set(0,oe*2.3,0),jt.scale.set(Ue*.09,$t*.86,Ue*.09),jt.updateMatrix(),Ve.setMatrixAt(Re++,jt.matrix),jt.position.y+=$t-Ue*.5,jt.scale.set(Ue,Ue*.8,Ue),jt.updateMatrix(),Qe.setMatrixAt(oe,jt.matrix),Qe.setColorAt(oe,Ut.set(ie[oe*3%ie.length]))}),le.forEach(function(Yt,oe){var $t=22+Yt[2]*3,Ue=Yt[2]*1.6;jt.position.set(q(Yt[0]),K(Yt[0],Yt[1]),dt(Yt[1])),jt.rotation.set(0,oe*2.1,0),jt.scale.set(Ue*.07,$t*.5,Ue*.07),jt.updateMatrix(),Ve.setMatrixAt(Re++,jt.matrix),jt.position.y+=-$t*.12,jt.scale.set(Ue,$t,Ue),jt.updateMatrix(),Mn.setMatrixAt(oe,jt.matrix),Mn.setColorAt(oe,Ut.set(ie[oe*5%ie.length]))});var we=new un(rt(3),ee("#ffffff",{roughness:1}),Lt.length),Ce=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Lt.forEach(function(Yt,oe){var $t=Yt[2]*1.25;jt.position.set(q(Yt[0]),(Yt[4]===void 0?K(Yt[0],Yt[1]):Yt[4])+$t*.42,dt(Yt[1])),jt.rotation.set(0,oe*1.3,0),jt.scale.set($t,$t*.72,$t),jt.updateMatrix(),we.setMatrixAt(oe,jt.matrix),we.setColorAt(oe,Ut.set(Yt[3]===4?yt[oe%yt.length]:Ce[oe*3%Ce.length]))});var Ne=new un(rt(4),ee("#ffffff",{roughness:.95}),Zt.length);Zt.forEach(function(Yt,oe){var $t=Yt[2]*1.1,Ue=8;jt.position.set(q(Yt[0]),K(Yt[0],Yt[1]),dt(Yt[1])),jt.rotation.set(0,oe*2.7,0),jt.scale.set($t*.1,Ue,$t*.1),jt.updateMatrix(),Ve.setMatrixAt(Re++,jt.matrix),jt.position.y+=Ue+$t*1.9,jt.scale.set($t*.62,$t*2.5,$t*.62),jt.updateMatrix(),Ne.setMatrixAt(oe,jt.matrix),Ne.setColorAt(oe,Ut.set(yt[oe*5%yt.length]))}),[Ve,He,Qe,Mn,we,Ne].forEach(function(Yt){Yt.castShadow=!0,Yt.receiveShadow=!0,y.add(Yt)})}function D(N){if(!N.cars.length)return;function et(ie,Re,we){var Ce=new li;ie.forEach(function(Yt,oe){oe?Ce.lineTo(Yt[0],Yt[1]):Ce.moveTo(Yt[0],Yt[1])});var Ne=new vs(Ce,{depth:Re,bevelEnabled:!!we,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Ne.translate(0,0,-Re/2),Ne}function rt(){var ie=new li;ie.moveTo(-13.2,1.5),[-8.4,8.4].forEach(function(we){for(var Ce=0;Ce<=6;Ce++){var Ne=Math.PI-Ce*Math.PI/6;ie.lineTo(we+3*Math.cos(Ne),1.5+3*Math.sin(Ne))}}),[[13.2,1.5],[13.7,2.8],[13.5,4.5],[12.3,5.5],[6.6,6.3],[-8,6.6],[-12.7,6.4],[-13.6,5.2],[-13.7,2.6]].forEach(function(we){ie.lineTo(we[0],we[1])});var Re=new vs(ie,{depth:9.6,bevelEnabled:!0,bevelThickness:.7,bevelSize:.5,bevelSegments:1});return Re.translate(0,0,-4.8),Re}function nt(ie){var Re=[],we=[],Ce=[],Ne=[],Yt=new ue;ie.forEach(function($t){var Ue=[$t[1][0]-$t[0][0],$t[1][1]-$t[0][1],$t[1][2]-$t[0][2]],fn=[$t[2][0]-$t[0][0],$t[2][1]-$t[0][1],$t[2][2]-$t[0][2]],bn=[Ue[1]*fn[2]-Ue[2]*fn[1],Ue[2]*fn[0]-Ue[0]*fn[2],Ue[0]*fn[1]-Ue[1]*fn[0]],dn=Math.hypot(bn[0],bn[1],bn[2])||1;Yt.set($t[4]||"#ffffff"),[0,1,2,0,2,3].forEach(function(pn){Re.push($t[pn][0],$t[pn][1],$t[pn][2]),we.push(bn[0]/dn,bn[1]/dn,bn[2]/dn),Ce.push(0,0),Ne.push(Yt.r,Yt.g,Yt.b)})});var oe=new Ke;return oe.setAttribute("position",new he(Re,3)),oe.setAttribute("normal",new he(we,3)),oe.setAttribute("uv",new he(Ce,2)),ie[0][4]&&oe.setAttribute("color",new he(Ne,3)),oe}function ht(ie,Re,we,Ce,Ne,Yt,oe,$t){var Ue=[Re,we,Ce],fn=[Re,we,-Ce],bn=[ie,we,-Ce],dn=[ie,we,Ce],pn=[Yt,oe,$t],Vn=[Yt,oe,-$t],Fn=[Ne,oe,-$t],Qn=[Ne,oe,$t];return[[Ue,fn,Vn,pn],[fn,bn,Fn,Vn],[bn,dn,Qn,Fn],[dn,Ue,pn,Qn],[pn,Vn,Fn,Qn]]}function vt(ie,Re,we,Ce,Ne){var Yt=[[ie,6.3,Ne*5.03],[Re,6.3,Ne*5.03],[Ce,9.6,Ne*4.13],[we,9.6,Ne*4.13]];return Ne>0?Yt:[Yt[1],Yt[0],Yt[3],Yt[2]]}var yt=[];[1,-1].forEach(function(ie){yt.push(vt(-9.7,-7.6,-6.2,-5.3,ie),vt(-2.3,-1.6,-2.1,-1.5,ie),vt(6.6,7.2,1.3,1.9,ie))});var At=vr([rt(),nt(ht(-6.3,2,9.5,4.2,-5.9,1.6,9.95,3.9).concat(yt))]),Lt=nt(ht(-9.6,7.1,6.3,4.95,-6.1,1.8,9.6,4.05)),Zt=vr([[-8.4,-4.7],[8.4,-4.7],[-8.4,4.7],[8.4,4.7]].map(function(ie){return new Ki(2.3,2.3,1.7,10).rotateX(Math.PI/2).translate(ie[0],2.3,ie[1]).toNonIndexed()}));function le(ie,Re,we,Ce,Ne,Yt,oe){var $t=[[ie,Re,Ne],[ie,Re,Ce],[ie,we,Ce],[ie,we,Ne],Yt];return oe>0?$t:[$t[1],$t[0],$t[3],$t[2],Yt]}var ce=[le(14.28,3.7,4.7,2.5,4.9,"#fbfbf3",1),le(14.28,3.7,4.7,-4.9,-2.5,"#fbfbf3",1),le(14.28,2.3,3.4,-2.6,2.6,"#23272b",1),le(-14.28,4.4,5.5,2.7,4.9,"#b3211b",-1),le(-14.28,4.4,5.5,-4.9,-2.7,"#b3211b",-1),le(-14.28,3,4,-1.7,1.7,"#eef0f0",-1)];[[-8.4,1],[8.4,1],[-8.4,-1],[8.4,-1]].forEach(function(ie){for(var Re=0;Re<3;Re++){var we=Re*Math.PI/3,Ce=1.35,Ne=ie[1]*5.6,Yt=function($t){return[ie[0]+Ce*Math.cos($t),2.3+Ce*Math.sin($t),Ne]},oe=[[ie[0],2.3,Ne],Yt(we*2),Yt(we*2+Math.PI/3),Yt(we*2+2*Math.PI/3),"#aab0b5"];ce.push(ie[1]>0?oe:[oe[0],oe[3],oe[2],oe[1],oe[4]])}});var jt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],Ut=new un(At,ee("#ffffff",{roughness:.36,metalness:.22}),N.cars.length),me=new un(Lt,ee("#232d35",{roughness:.12,metalness:.45,envMapIntensity:1.2}),N.cars.length),Ve=new un(Zt,ee("#1b1d20"),N.cars.length),He=new un(nt(ce),ee("#ffffff",{vertexColors:!0,roughness:.4}),N.cars.length),Qe=new tn,Mn=new ue;N.cars.forEach(function(ie,Re){Qe.position.set(q(ie[0]),K(ie[0],ie[1])+.4,dt(ie[1])),Qe.rotation.set(0,-ie[2],0),Qe.scale.set(.74,.8,.76);var we=Math.cos(ie[2]),Ce=Math.sin(ie[2]);Qe.rotation.z=Math.atan2(K(ie[0]+we*8,ie[1]+Ce*8)-K(ie[0]-we*8,ie[1]-Ce*8),16),Qe.rotation.order="YXZ",Qe.updateMatrix(),Ut.setMatrixAt(Re,Qe.matrix),me.setMatrixAt(Re,Qe.matrix),Ve.setMatrixAt(Re,Qe.matrix),He.setMatrixAt(Re,Qe.matrix),Ut.setColorAt(Re,Mn.set(jt[ie[3]]))}),[Ut,me,Ve].forEach(function(ie){ie.castShadow=!0,y.add(ie)}),y.add(He)}function mt(N,et){for(var rt=0,nt=0,ht=0,vt=0,yt=N.length;vt<yt;vt++){var At=N[vt],Lt=N[(vt+1)%yt],Zt=At[0]*Lt[1]-Lt[0]*At[1];rt+=Zt,nt+=(At[0]+Lt[0])*Zt,ht+=(At[1]+Lt[1])*Zt}return Math.abs(rt)<1e-6?(nt=N[0][0],ht=N[0][1]):(nt/=3*rt,ht/=3*rt),new tt(q(nt),et,dt(ht))}function Nt(N,et){(B[N]=B[N]||[]).push(et),P.push(et)}var Tt=0,Bt=0,kt=0,Mt=0;function St(){return{w:r.clientWidth,h:r.clientHeight}}function Xt(){var N=St();M.setSize(N.w,N.h,!1),x.aspect=N.w/N.h,wt(),ot=!0}function it(N,et){var rt=St();x.aspect=rt.w/rt.h,N>.5||et>.5?x.setViewOffset(rt.w+N,rt.h+et,N,et,rt.w,rt.h):x.clearViewOffset(),x.zoom=rt.h/(rt.h+(et>.5?et:0)),x.updateProjectionMatrix()}function wt(){it(Tt,kt)}var bt=Yn.degToRad(15.5),Ht=.8,Ot=new tt(Math.sin(Ht)*Math.sin(bt),Math.cos(Ht),Math.sin(Ht)*Math.cos(bt)),Wt=-1400,fe=3560;function Ie(){var N=St(),et=N.w/N.h,rt=Math.tan(Yn.degToRad(x.fov/2)),nt=(fe-Wt)/2,ht=(nt+40)/(rt*et),vt=620/rt;return{target:new tt(q((Wt+fe)/2),0,-40),dist:Math.min(F.maxDistance,Math.max(ht,vt))}}var Ft=new tt(Math.sin(1)*Math.sin(1.22),Math.cos(1),Math.sin(1)*Math.cos(1.22));function pe(){return m.matches?{target:new tt(q(260),0,600-H),dist:p.matches?2900:2500,dir:Ft}:Ie()}function Ae(){var N=pe();Ye(N.target,N.dist,N.dir||Ot)}function Jt(N){F.target.copy(N.target),x.position.copy(N.target).addScaledVector(N.dir||Ot,N.dist),x.lookAt(N.target),F.update(),ot=!0}var Me=null;function Ye(N,et,rt){var nt=rt||x.position.clone().sub(F.target).normalize(),ht={t:F.target.clone(),p:x.position.clone()},vt={t:N.clone(),p:N.clone().addScaledVector(nt,et)};if(n){F.target.copy(vt.t),x.position.copy(vt.p),F.update(),ot=!0;return}Me={from:ht,to:vt,t0:performance.now(),dur:950}}function Ri(N){return N<.5?4*N*N*N:1-Math.pow(-2*N+2,3)/2}function ka(){var N=F.target,et=Yn.clamp(N.x,q(-1900),q(4300)),rt=Yn.clamp(N.z,-1300,1500);if(et!==N.x||rt!==N.z||N.y!==0){var nt=new tt(et-N.x,-N.y,rt-N.z);N.add(nt),x.position.add(nt)}}function Ns(N){var et=new ai;return(B[N]||[]).forEach(function(rt){et.expandByObject(rt)}),et}var Ga={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function Va(N){var et=Ns(N),rt={"sea-descent":[1.35,1,800,-300],sea:[1.15,1.08,760,0]}[N];if(rt&&J[N]){Ye(new tt(J[N].x+rt[3],0,J[N].z),rt[2],new tt(Math.sin(rt[1])*Math.sin(rt[0]),Math.cos(rt[1]),Math.sin(rt[1])*Math.cos(rt[0])));return}if(et.isEmpty()){if(J[N])var nt=Ga[N];Ye(new tt(J[N].x,0,J[N].z),nt?340:520,nt&&new tt(Math.sin(nt[1])*Math.sin(nt[0]),Math.cos(nt[1]),Math.sin(nt[1])*Math.cos(nt[0])));return}var ht=et.getCenter(new tt);ht.y=0;var vt=et.getSize(new tt),yt=Ga[N],At=Yn.clamp(Math.max(vt.x,vt.z)*2.4+(yt?220:260),yt?300:380,1500);Ye(ht,At,yt&&new tt(Math.sin(yt[1])*Math.sin(yt[0]),Math.cos(yt[1]),Math.sin(yt[1])*Math.cos(yt[0])))}function Ha(N){var et=J[N],rt=St(),nt=Bt;if(et){it(nt,Mt),nn.copy(et).project(x);var ht=(nn.x*.5+.5)*rt.w,vt=(-nn.y*.5+.5)*rt.h;wt(),(ht<40||ht>rt.w-nt-40||vt<40||vt>rt.h-Mt-40)&&Ye(new tt(et.x,0,et.z),x.position.distanceTo(F.target))}}function Oi(){if(!p.matches||document.fullscreenElement)return 0;var N=document.querySelector(".header"),et=(N?N.offsetHeight:60)+8,rt=r.getBoundingClientRect(),nt=window.innerHeight-10-s.offsetHeight,ht=rt.top;return Math.min(rt.bottom,nt)-Math.max(ht,et)<Math.min(rt.height,nt-et)-4&&(window.scrollBy({top:ht-et,behavior:n?"auto":"smooth"}),ht=et),Math.max(0,Math.min(rt.height-90,ht+rt.height-nt))}function Us(N){var et=St(),rt=N.map(function(le){return J[le]}).filter(Boolean),nt=new tt(1e9,0,1e9),ht=new tt(-1e9,0,-1e9),vt,yt,At,Lt=m.matches?Ft:Ot;if(!rt.length)return;function Zt(le,ce){return rt.every(function(jt){nn.copy(jt).project(le);var Ut=(nn.x*.5+.5)*et.w,me=(-nn.y*.5+.5)*et.h;return nn.z<1&&Ut>ce&&Ut<et.w-ce&&me>ce&&me<et.h-ce})}if(!Zt(x,24)){for(rt.forEach(function(le){nt.x=Math.min(nt.x,le.x),nt.z=Math.min(nt.z,le.z),ht.x=Math.max(ht.x,le.x),ht.z=Math.max(ht.z,le.z)}),vt=nt.clone().add(ht).multiplyScalar(.5),yt=x.clone(),yt.clearViewOffset(),yt.zoom=1,yt.aspect=et.w/et.h,yt.updateProjectionMatrix(),At=520;At<F.maxDistance&&(yt.position.copy(vt).addScaledVector(Lt,At),yt.lookAt(vt),yt.updateMatrixWorld(),!Zt(yt,62));At*=1.06);Ye(vt,Math.min(At,F.maxDistance),Lt)}}function yr(N){var et=Me?Me.to.t:F.target,rt=Me?Me.to.p:x.position,nt=rt.clone().sub(et);Ye(et.clone(),Yn.clamp(nt.length()*N,F.minDistance,F.maxDistance),nt.normalize())}var Wa=1300,nn=new tt,Fs=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],Hr=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],Bi=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){for(var N=[],et=-168;et<=168;et+=21)for(var rt=-120;rt<=120;rt+=20)N.push([et,rt]);Bi=Bi.concat(N.sort(function(nt,ht){return Math.hypot(nt[0],nt[1])-Math.hypot(ht[0],ht[1])}))})();function Xa(N){var et=N.classList,rt=i.classList;return!et.contains("gp-pin--infra")||et.contains("is-active")||rt.contains("is-detail")||rt.contains("is-infra")}function Ya(N,et){var rt=et.getBoundingClientRect(),nt=[],ht=[];e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(Ut){var me=Ut.getBoundingClientRect();me.width&&nt.push([me.left-rt.left,me.top-rt.top,me.right-rt.left,me.bottom-rt.top])});var vt=nt.length,yt=N.filter(function(Ut){return!Ut.el.classList.contains("gp-pin--ext")&&!Ut.el.classList.contains("is-active")&&Xa(Ut.el)});yt.forEach(function(Ut){Ut.h=Ut.el.offsetHeight});for(var At=0,Lt=!0;At<40&&Lt;At++)Lt=!1,yt.forEach(function(Ut,me){for(var Ve=me+1;Ve<yt.length;Ve++){var He=yt[Ve],Qe=He.x-Ut.x,Mn=He.y-Ut.y,ie=Math.hypot(Qe,Mn)||1,Re=Math.min(Ut.h,He.h)+1-ie;Re<=.4||(Qe*=Re/ie/2,Mn*=Re/ie/2,Ut.x-=Qe,Ut.y-=Mn,He.x+=Qe,He.y+=Mn,Ut.mv=He.mv=1,Lt=!0)}});var Zt=N.filter(function(Ut){return Ut.el.classList.contains("is-active")&&!Ut.el.classList.contains("gp-pin--ext")})[0];if(Zt){var le=Zt.el.offsetWidth/2,ce=Zt.el.offsetHeight/2;yt.forEach(function(Ut){var me=Ut.y-Zt.y;Math.abs(Ut.x-Zt.x)<le+Ut.h/2-3&&Math.abs(me)<ce+Ut.h/2&&(Ut.y=Zt.y+(me<0?-1:1)*(ce+Ut.h/2+2),Ut.mv=1)})}yt.forEach(function(Ut){Ut.mv&&(Ut.el.style.transform="translate3d("+Ut.x.toFixed(1)+"px,"+Ut.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),N.forEach(function(Ut){if(Ut.el.classList.contains("gp-pin--ext")){ht.push(Ut);return}if(Xa(Ut.el)){var me=Ut.el.offsetWidth,Ve=Ut.el.offsetHeight;nt.push([Ut.x-me/2,Ut.y-Ve/2,Ut.x+me/2,Ut.y+Ve/2])}});var jt=function(Ut){return Ut.el.classList.contains("is-active")?0:1};return ht.sort(function(Ut,me){return jt(Ut)-jt(me)||Fs.indexOf(Ut.el.getAttribute("data-gp-open"))-Fs.indexOf(me.el.getAttribute("data-gp-open"))}),ht.forEach(function(Ut){var me=Ut.el;if(!jt(Ut)){me.classList.remove("is-off","is-collapsed");var Ve=me.offsetWidth/2+6,He=me.offsetHeight/2+6,Qe=Math.max(Ve,Math.min(rt.width-Ve,Ut.x)),Mn=Math.max(He,Math.min(rt.height-He,Ut.y));nt.slice(0,vt).forEach(function(Te){Qe-Ve<Te[2]&&Qe+Ve>Te[0]&&Mn-He<Te[3]&&Mn+He>Te[1]&&(Te[2]<rt.width/2&&Te[2]-Te[0]<80?Qe=Te[2]+Ve:Mn=Te[1]<rt.height/2?Te[3]+He:Te[1]-He)}),me.style.transform="translate3d("+Qe.toFixed(1)+"px,"+Mn.toFixed(1)+"px,0) translate(-50%,-50%)",nt.push([Qe-Ve,Mn-He,Qe+Ve,Mn+He]);return}me.classList.contains("is-collapsed")||(me._w=me.offsetWidth,me._h=me.offsetHeight);for(var ie=me._w||120,Re=me._h||36,we=0,Ce=0,Ne=!0,Yt=0;Yt<Hr.length&&Ne;Yt++){we=Hr[Yt][0]*ie,Ce=Hr[Yt][1];var oe=[Ut.x+we-ie/2-3,Ut.y+Ce-Re/2-3,Ut.x+we+ie/2+3,Ut.y+Ce+Re/2+3];Ne=oe[0]<0||oe[1]<0||oe[2]>rt.width||oe[3]>rt.height||nt.some(function(Te){return oe[0]<Te[2]&&oe[2]>Te[0]&&oe[1]<Te[3]&&oe[3]>Te[1]})}var $t=!1,Ue=me.querySelector(".gp-pin__dir")?33:20;if(Ne&&Ut.alts){var fn=function(Te,ti,Rn){return!(Te[0]-ti<0||Te[1]-Rn<0||Te[0]+ti>rt.width||Te[1]+Rn>rt.height||nt.some(function(Dn){return Te[0]-ti<Dn[2]&&Te[0]+ti>Dn[0]&&Te[1]-Rn<Dn[3]&&Te[1]+Rn>Dn[1]}))},bn=Ut.alts().sort(function(Te,ti){return Math.hypot(Te[0]-Ut.x,Te[1]-Ut.y)-Math.hypot(ti[0]-Ut.x,ti[1]-Ut.y)}),dn=bn.filter(function(Te){return fn(Te,ie/2+3,Re/2+3)})[0];Ne=!dn,dn=dn||bn.filter(function(Te){return fn(Te,22,20)})[0],dn?(we=dn[0]-Ut.x,Ce=dn[1]-Ut.y):$t=!0}else if(Ne){we=Ce=0;var pn=function(Te,ti,Rn){var Dn=[Ut.x+Te-Ue,Ut.y+ti-18,Ut.x+Te+Ue,Ut.y+ti+18];return Dn[0]<0||Dn[1]<0||Dn[2]>rt.width||Dn[3]>rt.height||nt.slice(0,Rn).some(function(er){return Dn[0]<er[2]&&Dn[2]>er[0]&&Dn[1]<er[3]&&Dn[3]>er[1]})},Vn=Bi.filter(function(Te){return!pn(Te[0],Te[1],nt.length)})[0];Vn?(we=Vn[0],Ce=Vn[1]):$t=pn(0,0,vt)}if(me.classList.toggle("is-off",$t),!$t){me.classList.contains("is-collapsed")!==Ne&&me.classList.toggle("is-collapsed",Ne),(we||Ce)&&(me.style.transform="translate3d("+(Ut.x+we).toFixed(1)+"px,"+(Ut.y+Ce).toFixed(1)+"px,0) translate(-50%,-50%)");var Fn=Ne?Ue*2-2:ie,Qn=Ne?34:Re;nt.push([Ut.x+we-Fn/2,Ut.y+Ce-Qn/2,Ut.x+we+Fn/2,Ut.y+Ce+Qn/2])}}),nt}var Wr=new tt,tr=new tt;function Za(){var N=Yn.clamp(x.position.distanceTo(F.target)*.045,10,240);Math.abs(N-x.near)>x.near*.1&&(x.near=N,x.updateProjectionMatrix())}function ec(){Za();var N=St(),et=x.position.distanceTo(F.target),rt=null,nt=[];J.b41&&(Wr.copy(J.b41).project(x),rt={x:(Wr.x*.5+.5)*N.w,y:(-Wr.y*.5+.5)*N.h}),i.classList.toggle("is-detail",et<Wa),l.forEach(function(vt){var yt=J[vt.getAttribute("data-gp-open")];if(yt){nn.copy(yt).project(x);var At=(nn.x*.5+.5)*N.w,Lt=(-nn.y*.5+.5)*N.h,Zt=nn.z>1||At<-40||At>N.w+40||Lt<-40||Lt>N.h+40,le=vt.getAttribute("data-gp-open")==="sea"&&L.seaAlt;le&&(Zt=nn.z>1),vt.classList.toggle("is-off",Zt),Zt&&(vt.style.transform="translate3d(-400px,-400px,0)"),Zt||(vt.style.transform="translate3d("+At.toFixed(1)+"px,"+Lt.toFixed(1)+"px,0) translate(-50%,-50%)",vt.classList.contains("is-dim")||nt.push({el:vt,x:At,y:Lt,alts:le?function(){return L.seaAlt.map(function(jt){return nn.set(q(jt[0]),jt[2],dt(jt[1])).project(x),[(nn.x*.5+.5)*N.w,(-nn.y*.5+.5)*N.h,nn.z]}).filter(function(jt){return jt[2]<1})}:null}));var ce=rt&&!Zt&&L.extdir&&L.extdir[vt.getAttribute("data-gp-open")];ce&&(tr.copy(J.b41),tr.x+=ce[0]*400,tr.z+=ce[1]*400,tr.project(x),vt.style.setProperty("--rot",Math.atan2(-tr.y*.5*N.h-rt.y+.5*N.h,(tr.x*.5+.5)*N.w-rt.x).toFixed(3)+"rad"))}});var ht=Ya(nt,r)||[];st.forEach(function(vt){var yt=W[vt.getAttribute("data-tag")];if(yt){nn.copy(yt).project(x);var At=(nn.x*.5+.5)*N.w,Lt=(-nn.y*.5+.5)*N.h,Zt=(vt._w=vt.offsetWidth||vt._w||120)/2+8,le=nn.z>1||At<Zt||At>N.w-Zt||Lt<14||Lt>N.h-14||ht.some(function(ce){return At-Zt<ce[2]&&At+Zt>ce[0]&&Lt-9<ce[3]&&Lt+9>ce[1]});vt.classList.toggle("is-off",le),le||(vt.style.transform="translate3d("+At.toFixed(1)+"px,"+Lt.toFixed(1)+"px,0) translate(-50%,-50%)")}})}var Os=new ue("#25b1ce"),O=new ue("#c9cdc8"),at=new ue(.36,.37,.36);function _t(N){return f==="all"||(u[N]||"").split(" ").indexOf(f)>-1}function ft(){Object.keys(B).forEach(function(N){var et=_t(N),rt=N===S?.42:N===d?.26:0;B[N].forEach(function(nt){(Array.isArray(nt.material)?nt.material:[nt.material]).forEach(function(ht){nt.userData.flat?ht.color.copy(nt.userData.base).lerp(Os,rt?rt+.25:0):ht.emissive.copy(Os).multiplyScalar(rt*.1);var vt=ht.userData.c0=ht.userData.c0||ht.color.clone();if(!nt.userData.flat){if(ht.userData.tr){nt.visible=et;return}ht.color.copy(vt),et||(nt.userData.keep?ht.color.copy(O):(ht.color.multiplyScalar(.3),ht.emissive.add(at)))}}),nt.castShadow=!nt.userData.flat&&!nt.userData.keep})}),l.forEach(function(N){N.classList.toggle("is-dim",!_t(N.getAttribute("data-gp-open")))}),ot=!0}var ut=new Pr,Gt=new It,Qt=null,Vt=null;function Kt(N){var et=M.domElement.getBoundingClientRect();Gt.set((N.clientX-et.left)/et.width*2-1,-((N.clientY-et.top)/et.height)*2+1),ut.setFromCamera(Gt,x);for(var rt=ut.intersectObjects(P,!1),nt=0;nt<rt.length;nt++){var ht=rt[nt].object.userData.id;if(ht&&_t(ht))return ht}return null}M.domElement.addEventListener("pointerdown",function(N){Qt={x:N.clientX,y:N.clientY},Me=null}),M.domElement.addEventListener("pointermove",function(N){N.pointerType!=="mouse"||N.buttons||(Vt=N)}),M.domElement.addEventListener("pointerleave",function(){Vt=null,De(null)}),M.domElement.addEventListener("pointerup",function(N){if(!Qt||Math.hypot(N.clientX-Qt.x,N.clientY-Qt.y)>6){Qt=null;return}Qt=null;var et=Kt(N);et?g(et):p.matches||b()});var ae={},xe=!1;r.addEventListener("pointerdown",function(N){N.button===0&&N.target.closest&&N.target.closest(".gp-pin")&&(ae[N.pointerId]={x:N.clientX,y:N.clientY})}),document.addEventListener("pointermove",function(N){var et=ae[N.pointerId];if(!(!et||Math.hypot(N.clientX-et.x,N.clientY-et.y)<6)){delete ae[N.pointerId],xe=!0;var rt=new PointerEvent("pointerdown",{pointerId:N.pointerId,pointerType:N.pointerType,isPrimary:N.isPrimary,button:0,buttons:1,clientX:N.clientX,clientY:N.clientY,bubbles:!1,cancelable:!0});Object.defineProperty(rt,"pageX",{value:N.pageX}),Object.defineProperty(rt,"pageY",{value:N.pageY}),M.domElement.dispatchEvent(rt)}}),["pointerup","pointercancel"].forEach(function(N){document.addEventListener(N,function(et){delete ae[et.pointerId],xe&&setTimeout(function(){xe=!1},0)})}),M.domElement.addEventListener("dblclick",function(N){var et=M.domElement.getBoundingClientRect(),rt=new tt;Gt.set((N.clientX-et.left)/et.width*2-1,-((N.clientY-et.top)/et.height)*2+1),ut.setFromCamera(Gt,x);var nt=ut.ray.origin,ht=ut.ray.direction;ht.y>-.02||(rt.copy(nt).addScaledVector(ht,-nt.y/ht.y),Ye(rt,Yn.clamp(x.position.distanceTo(F.target)*.55,F.minDistance,F.maxDistance)))});function De(N){N!==d&&(d&&te(d,"is-hover",!1),d=N,N&&te(N,"is-hover",!0),M.domElement.style.cursor=N?"pointer":"",ft())}function te(N,et,rt){c.concat(l).forEach(function(nt){var ht=nt.getAttribute("data-gp-obj")||nt.getAttribute("data-gp-open");ht===N&&nt.classList.toggle(et,rt)})}function Oe(N,et,rt){var nt=M.domElement.getBoundingClientRect();Gt.set((N-nt.left)/nt.width*2-1,-((et-nt.top)/nt.height)*2+1),ut.setFromCamera(Gt,x);var ht=ut.ray.origin,vt=ut.ray.direction,yt=vt.y<-.02?-ht.y/vt.y:1e5;F.zoomSpeed=rt*Yn.clamp(yt/x.position.distanceTo(F.target),.35,1.6)}function on(N){var et=N.touches[0],rt=N.touches[1];Oe((et.clientX+rt.clientX)/2,(et.clientY+rt.clientY)/2,1)}r.addEventListener("touchmove",function(N){N.touches.length===2&&on(N)},{passive:!0,capture:!0});var $e;function Ze(){o.classList.add("is-visible"),clearTimeout($e),$e=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("wheel",function(N){F.enableZoom=!!(N.ctrlKey||N.metaKey),F.enableZoom&&Oe(N.clientX,N.clientY,1.2),F.enableZoom?Me=null:Ze()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(N){(N.ctrlKey||N.metaKey)&&(N.preventDefault(),!(N.target===M.domElement||!N.isTrusted)&&(F.enableZoom=!0,Me=null,M.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:N.deltaX,deltaY:N.deltaY,deltaMode:N.deltaMode,clientX:N.clientX,clientY:N.clientY,ctrlKey:N.ctrlKey,metaKey:N.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1});var Tn=0;r.addEventListener("touchstart",function(N){F.enableZoom=!0,N.touches.length===2&&on(N),N.touches.length===1&&!N.target.closest(".gp-pin")&&Tn++<3&&Ze()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(N){var et=N.key,rt=x.position.distanceTo(F.target)*.12,nt=new tt().subVectors(F.target,x.position).setY(0).normalize(),ht=new tt(-nt.z,0,nt.x),vt=null;if(et==="ArrowUp")vt=nt.multiplyScalar(rt);else if(et==="ArrowDown")vt=nt.multiplyScalar(-rt);else if(et==="ArrowLeft")vt=ht.multiplyScalar(-rt);else if(et==="ArrowRight")vt=ht.multiplyScalar(rt);else if(et==="+"||et==="="){yr(.7),N.preventDefault();return}else if(et==="-"||et==="_"){yr(1.4),N.preventDefault();return}else if(et==="0"){Ae(),N.preventDefault();return}vt&&(N.preventDefault(),Ye(F.target.clone().add(vt),x.position.distanceTo(F.target)))}),t('[data-gp-zoom="in"]',i).addEventListener("click",function(){yr(.65)}),t('[data-gp-zoom="out"]',i).addEventListener("click",function(){yr(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",Ae);var ne=t("[data-gp-fullscreen]",i);ne&&document.fullscreenEnabled&&i.requestFullscreen&&(ne.hidden=!1,ne.addEventListener("click",function(){document.fullscreenElement?document.exitFullscreen():i.requestFullscreen()}),document.addEventListener("fullscreenchange",function(){ne.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function An(){try{return decodeURIComponent(location.hash.slice(1))}catch{return""}}function Ge(N){var et=!1,rt=null;function nt(yt,At){var Lt=c.filter(function(ce){return ce.getAttribute("data-gp-obj")===yt})[0];if(Lt){var Zt=document.activeElement;Zt&&Zt.closest&&Zt.closest(".gp-pin, .gp-obj__btn")&&(rt=Zt),et=!!(At&&At.mouse),S&&te(S,"is-active",!1),S=yt,te(yt,"is-active",!0);var le=t("[data-gp-info]",Lt).cloneNode(!0);le.hidden=!1,le.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(le),s.hidden=!1,s.scrollTop=0,Mt=Math.max(0,Oi()-56),N&&(Bt=p.matches?0:s.offsetWidth+32,N.paint(),At&&At.fly?N.flyTo(yt):N.ensureVisible(yt),setTimeout(N.paint,340)),At&&At.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+yt)}}function ht(){if(!S)return null;te(S,"is-active",!1);var yt=S;S=null;var At=s.contains(document.activeElement)||document.activeElement===document.body,Lt=rt||p.matches&&t('.gp-obj[data-gp-obj="'+yt+'"] .gp-obj__btn');return rt=null,s.hidden=!0,et&&Lt===document.activeElement?Lt.blur():At&&Lt&&Lt.focus({preventScroll:!0}),Bt=Mt=0,N&&(N.paint(),setTimeout(N.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),yt}g=nt,b=ht,t("[data-gp-close]",s).addEventListener("click",ht),document.addEventListener("keydown",function(yt){yt.key==="Escape"&&S&&!document.querySelector("dialog[open]")&&ht()}),l.forEach(function(yt){var At=yt.getAttribute("data-gp-open");yt.addEventListener("click",function(Lt){xe||nt(At,{mouse:Lt.detail>0})}),yt.addEventListener("mouseenter",function(){N&&N.hover(At)}),yt.addEventListener("mouseleave",function(){N&&N.hover(null)})}),c.forEach(function(yt){var At=yt.getAttribute("data-gp-obj");t(".gp-obj__btn",yt).addEventListener("click",function(){nt(At,{fly:!0,focus:p.matches});var Lt=i.getBoundingClientRect().top;!p.matches&&(Lt<0||Lt>window.innerHeight*.5)&&i.scrollIntoView({behavior:n?"auto":"smooth",block:"center"})}),yt.addEventListener("mouseenter",function(){N&&N.hover(At)}),yt.addEventListener("mouseleave",function(){N&&N.hover(null)})}),h.forEach(function(yt){yt.addEventListener("click",function(){f=yt.getAttribute("data-gp-filter"),h.forEach(function(At){var Lt=At===yt;At.classList.toggle("is-active",Lt),At.setAttribute("aria-pressed",String(Lt))}),c.forEach(function(At){At.classList.toggle("is-dim",!_t(At.getAttribute("data-gp-obj")))}),S&&!_t(S)&&ht(),N&&N.paint(),i.classList.toggle("is-infra",f==="infra"),N&&f!=="all"&&f!=="infra"&&!S&&N.fitTo(Object.keys(u).filter(_t)),N&&f==="infra"&&N.overview()})});var vt=An();vt&&u.hasOwnProperty(vt)&&setTimeout(function(){nt(vt,{fly:!0})},400),window.addEventListener("hashchange",function(){var yt=An();yt&&u.hasOwnProperty(yt)?nt(yt,{fly:!0}):yt||ht()}),e(".gp-switch__btn",i).forEach(function(yt){yt.addEventListener("click",function(){yt.hash=S?"#"+S:""})})}var xi=!0;new IntersectionObserver(function(N){xi=N[0].isIntersecting,xi&&(ot=!0)}).observe(i),new ResizeObserver(Xt).observe(r),F.addEventListener("change",function(){ot=!0});var yn=0,Mr=16.7;function fi(N){return n?1:1-Math.pow(1-N,Mr/16.7)}var jn=new Zi,Be=new ai,gn=new tt,Zn=new tt,je=new tt;function _n(){var N=F.target,et=x.position.distanceTo(N),rt=et*Math.tan(Yn.degToRad(x.fov/2))*x.aspect;Zn.set(1,0,0).applyQuaternion(x.quaternion),(lt.cityB||[]).forEach(function(nt){var ht=!1;if(et<1700&&N.z<nt.max[2]-60){Be.min.fromArray(nt.min),Be.max.fromArray(nt.max);for(var vt=-4;vt<=4&&!ht;vt++)if(je.copy(N).addScaledVector(Zn,vt*rt*.2),je.y=12,!Be.containsPoint(je)){jn.origin.copy(x.position),jn.direction.subVectors(je,x.position);var yt=jn.direction.length();jn.direction.normalize(),ht=Be.containsPoint(x.position)||!!jn.intersectBox(Be,gn)&&gn.distanceTo(x.position)<yt}}var At=ht?0:1;Math.abs(nt.o-At)<.01&&nt.o===At||(nt.o=Math.abs(nt.o-At)<.02||n?At:nt.o+(At-nt.o)*fi(.2),nt.m.forEach(function(Lt){var Zt=nt.o<1;Lt.material.transparent!==Zt&&(Lt.material.transparent=Zt,Lt.material.needsUpdate=!0),Lt.material.opacity=nt.o,Lt.material.depthWrite=!Zt,Lt.visible=nt.o>0}),ot=!0)})}function di(N){if(requestAnimationFrame(di),Mr=Math.min(500,N-yn),yn=N,!!xi){if(Me){var et=Math.min(1,(N-Me.t0)/Me.dur),rt=Ri(et);F.target.lerpVectors(Me.from.t,Me.to.t,rt),x.position.lerpVectors(Me.from.p,Me.to.p,rt),et>=1&&(Me=null),ot=!0}Math.abs(kt-Mt)>.5?(kt+=(Mt-kt)*fi(.18),wt(),ot=!0):kt!==Mt&&(kt=Mt,wt(),ot=!0),Math.abs(Tt-Bt)>.5?(Tt+=(Bt-Tt)*fi(.18),wt(),ot=!0):Tt!==Bt&&(Tt=Bt,wt(),ot=!0),F.update()&&(ot=!0),ka(),Vt&&(De(Kt(Vt)),Vt=null),ot&&(ot=!1,_n(),M.render(y,x),ec())}}fetch(i.getAttribute("data-gp-src")).then(function(N){return N.json()}).then(function(N){gt(N),Xt(),Jt(pe()),ft(),i.classList.add("is-ready"),Ge({paint:ft,flyTo:Va,ensureVisible:Ha,fitTo:Us,hover:function(et){De(et)},flyToPoint:function(et,rt,nt){Ye(new tt(et,0,rt),nt)},overview:function(){var et=Ie();Ye(et.target,et.dist,Ot)}}),requestAnimationFrame(di)}).catch(function(){i.classList.add("is-nogl"),Ge(null)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
