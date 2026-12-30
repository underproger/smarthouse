/*! Smart House 3D-генплан. three.js r187 — MIT License, (c) 2010-2025 three.js authors */
(()=>{var Ip=Object.defineProperty;var Pp=(i,t)=>{for(var e in t)Ip(i,e,{get:t[e],enumerable:!0})};var _i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cf=0,wh=1,If=2;var Br=1,Pf=2,Bs=3,xr=0,Bn=1,Me=2,zr=0,zs=1,Th=2,Ah=3,Rh=4,Lf=5;var kr=100,Df=101,Nf=102,Uf=103,Ff=104,Of=200,Bf=201,zf=202,kf=203,Ch=204,Ih=205,Gf=206,Vf=207,Hf=208,Wf=209,Xf=210,Yf=211,Zf=212,Jf=213,Kf=214,$o=0,qo=1,jo=2,bs=3,Qo=4,tl=5,el=6,nl=7,Pl=0,$f=1,qf=2,Ui=0,Ph=1,Lh=2,Dh=3,Ya=4,Nh=5,Uh=6,Fh=7;var Oh=300,Gr=301,ks=302,Ll=303,Dl=304,Ss=1e3,mi=1001,il=1002,In=1003,jf=1004;var Za=1005;var Zn=1006,Nl=1007;var tr=1008;var qn=1009,Bh=1010,zh=1011,Gs=1012,Ul=1013,wi=1014,vi=1015,Ti=1016,Fl=1017,Ol=1018,Vr=1020,kh=35902,Gh=35899,Vh=1021,Hh=1022,Ai=1023,Ki=1026,er=1027,Bl=1028,zl=1029,yr=1030,kl=1031;var Gl=1033,Ja=33776,Ka=33777,$a=33778,qa=33779,Vl=35840,Hl=35841,Wl=35842,Xl=35843,Yl=36196,Zl=37492,Jl=37496,Kl=37488,$l=37489,ja=37490,ql=37491,jl=37808,Ql=37809,tc=37810,ec=37811,nc=37812,ic=37813,rc=37814,sc=37815,ac=37816,oc=37817,lc=37818,cc=37819,hc=37820,uc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,Qa=36285,_c=36286;var ga=2300,rl=2301,Jo=2302,fh=2303,dh=2400,ph=2401,mh=2402;var Qf=3200;var to=0,td=1,nr="",Fn="srgb",_a="srgb-linear",va="linear",je="srgb";var Ko=7680;var ed=519,nd=512,id=513,rd=514,Wh=515,sd=516,ad=517,Xh=518,Yh=519,od=35044;var Zh="300 es",gi=2e3,Es=2001;function Lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=xa("canvas");return i.style.display="block",i}var Ju={},ws=null;function Jh(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function cd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=cd(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=cd(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ua(...i){let t=i.join(" ");t in Ju||(Ju[t]=!0,be(...i))}function hd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var ud={[$o]:$o,[jo]:el,[Qo]:Qo,[bs]:tl,[qo]:qo,[el]:jo,[nl]:nl,[tl]:bs},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ku=1234567,fa=Math.PI/180,Ts=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Kh(i,t){return(i%t+t)%t}function Np(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Up(i,t,e){return i!==t?(e-i)/(t-i):0}function da(i,t,e){return(1-e)*i+e*t}function Fp(i,t,e,n){return da(i,t,1-Math.exp(-e*n))}function Op(i,t=1){return t-Math.abs(Kh(i,t*2)-t)}function Bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gp(i,t){return i+Math.random()*(t-i)}function Vp(i){return i*(.5-Math.random())}function Hp(i){i!==void 0&&(Ku=i);let t=Ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wp(i){return i*fa}function Xp(i){return i*Ts}function Yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jp(i,t,e,n,r){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),m=a((t-n)/2),u=s((n-t)/2),p=a((n-t)/2);switch(r){case"XYX":i.set(o*h,l*d,l*m,o*c);break;case"YZY":i.set(l*m,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*m,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*u,o*h,o*c);break;default:be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dd(i,t){if(t.constructor===Float32Array)return i;let e=qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dn={DEG2RAD:fa,RAD2DEG:Ts,generateUUID:Hr,clamp:Ue,euclideanModulo:Kh,mapLinear:Np,inverseLerp:Up,lerp:da,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:zp,randInt:kp,randFloat:Gp,randFloatSpread:Vp,seededRandom:Hp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:Yp,ceilPowerOfTwo:Zp,floorPowerOfTwo:$h,setQuaternionFromProperEuler:Jp,normalize:dd,denormalize:fd},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],m=s[a+0],u=s[a+1],p=s[a+2],E=s[a+3];if(d!==E||l!==m||c!==u||h!==p){let f=l*m+c*u+h*p+d*E;f<0&&(m=-m,u=-u,p=-p,E=-E,f=-f);let g=1-o;if(f<.9995){let y=Math.acos(f),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+E*o}else{l=l*g+m*o,c=c*g+u*o,h=h*g+p*o,d=d*g+E*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],m=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*m,t[e+1]=l*p+h*m+c*d-o*u,t[e+2]=c*p+h*u+o*m-l*d,t[e+3]=h*p-o*d-l*m-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),m=l(n/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"YXZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"ZXY":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"ZYX":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"YZX":this._x=m*h*d+c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d-m*u*p;break;case"XZY":this._x=m*h*d-c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d+m*u*p;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],m=n+o+d;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*n),h=2*(o*e-s*r),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new rt,$u=new ri,Ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c)}set(t,e,n,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],u=n[5],p=n[8],E=r[0],f=r[3],g=r[6],y=r[1],S=r[4],v=r[7],x=r[2],b=r[5],_=r[8];return s[0]=a*E+o*y+l*x,s[3]=a*f+o*S+l*b,s[6]=a*g+o*v+l*_,s[1]=c*E+h*y+d*x,s[4]=c*f+h*S+d*b,s[7]=c*g+h*v+d*_,s[2]=m*E+u*y+p*x,s[5]=m*f+u*S+p*b,s[8]=m*g+u*v+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,m=o*l-h*s,u=c*s-a*l,p=e*d+n*m+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/p;return t[0]=d*E,t[1]=(r*c-h*n)*E,t[2]=(o*n-r*a)*E,t[3]=m*E,t[4]=(h*e-r*l)*E,t[5]=(r*s-o*e)*E,t[6]=u*E,t[7]=(n*l-c*e)*E,t[8]=(a*e-n*s)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new Ie,qu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===je&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?va:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:t,whitePoint:n,transfer:va,toXYZ:qu,fromXYZ:ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:je,toXYZ:qu,fromXYZ:ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Xe=Kp();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=xa("canvas")),os.width=t.width,os.height=t.height;let r=os.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xc(r[a].image)):s.push(Xc(r[a]))}else s=Xc(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var qp=0,Yc=new rt,Jn=class i extends Si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,r=mi,s=Zn,a=tr,o=Ai,l=qn,c=i.DEFAULT_ANISOTROPY,h=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Hr(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Oh;Jn.DEFAULT_ANISOTROPY=1;var cn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],m=l[1],u=l[5],p=l[9],E=l[2],f=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(d-E)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+E)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,x=(g+1)/2,b=(h+m)/4,_=(d+E)/4,M=(p+f)/4;return S>v&&S>x?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=b/n,s=_/n):v>x?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=b/r,s=M/r):x<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),n=_/s,r=M/s),this.set(n,r,s,e),this}let y=Math.sqrt((f-p)*(f-p)+(d-E)*(d-E)+(m-h)*(m-h));return Math.abs(y)<.001&&(y=1),this.x=(f-p)/y,this.y=(d-E)/y,this.z=(m-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Jn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new As(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ya=class extends Jn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Jn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var nn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,a,o,l,c,h,d,m,u,p,E,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,E,f)}set(t,e,n,r,s,a,o,l,c,h,d,m,u,p,E,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=m,g[3]=u,g[7]=p,g[11]=E,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ls.setFromMatrixColumn(t,0).length(),s=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let m=a*h,u=a*d,p=o*h,E=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=m-E*c,e[9]=-o*l,e[2]=E-m*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*h,u=l*d,p=c*h,E=c*d;e[0]=m+E*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=E+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*h,u=l*d,p=c*h,E=c*d;e[0]=m-E*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=E-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*h,u=a*d,p=o*h,E=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=m*c+E,e[1]=l*d,e[5]=E*c+m,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,u=a*c,p=o*l,E=o*c;e[0]=l*h,e[4]=E-m*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=m-E*d}else if(t.order==="XZY"){let m=a*l,u=a*c,p=o*l,E=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=m*d+E,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=E*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Qp)}lookAt(t,e,n){let r=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),sr.crossVectors(n,ei),sr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),sr.crossVectors(n,ei)),sr.normalize(),wo.crossVectors(ei,sr),r[0]=sr.x,r[4]=wo.x,r[8]=ei.x,r[1]=sr.y,r[5]=wo.y,r[9]=ei.y,r[2]=sr.z,r[6]=wo.z,r[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],u=n[13],p=n[2],E=n[6],f=n[10],g=n[14],y=n[3],S=n[7],v=n[11],x=n[15],b=r[0],_=r[4],M=r[8],P=r[12],T=r[1],C=r[5],G=r[9],q=r[13],R=r[2],U=r[6],X=r[10],k=r[14],N=r[3],z=r[7],tt=r[11],K=r[15];return s[0]=a*b+o*T+l*R+c*N,s[4]=a*_+o*C+l*U+c*z,s[8]=a*M+o*G+l*X+c*tt,s[12]=a*P+o*q+l*k+c*K,s[1]=h*b+d*T+m*R+u*N,s[5]=h*_+d*C+m*U+u*z,s[9]=h*M+d*G+m*X+u*tt,s[13]=h*P+d*q+m*k+u*K,s[2]=p*b+E*T+f*R+g*N,s[6]=p*_+E*C+f*U+g*z,s[10]=p*M+E*G+f*X+g*tt,s[14]=p*P+E*q+f*k+g*K,s[3]=y*b+S*T+v*R+x*N,s[7]=y*_+S*C+v*U+x*z,s[11]=y*M+S*G+v*X+x*tt,s[15]=y*P+S*q+v*k+x*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],m=t[10],u=t[14],p=t[3],E=t[7],f=t[11],g=t[15],y=l*u-c*m,S=o*u-c*d,v=o*m-l*d,x=a*u-c*h,b=a*m-l*h,_=a*d-o*h;return e*(E*y-f*S+g*v)-n*(p*y-f*x+g*b)+r*(p*S-E*x+g*_)-s*(p*v-E*b+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],m=t[10],u=t[11],p=t[12],E=t[13],f=t[14],g=t[15],y=e*o-n*a,S=e*l-r*a,v=e*c-s*a,x=n*l-r*o,b=n*c-s*o,_=r*c-s*l,M=h*E-d*p,P=h*f-m*p,T=h*g-u*p,C=d*f-m*E,G=d*g-u*E,q=m*g-u*f,R=y*q-S*G+v*C+x*T-b*P+_*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*q-l*G+c*C)*U,t[1]=(r*G-n*q-s*C)*U,t[2]=(E*_-f*b+g*x)*U,t[3]=(m*b-d*_-u*x)*U,t[4]=(l*T-a*q-c*P)*U,t[5]=(e*q-r*T+s*P)*U,t[6]=(f*v-p*_-g*S)*U,t[7]=(h*_-m*v+u*S)*U,t[8]=(a*G-o*T+c*M)*U,t[9]=(n*T-e*G-s*M)*U,t[10]=(p*b-E*v+g*y)*U,t[11]=(d*v-h*b-u*y)*U,t[12]=(o*P-a*C-l*M)*U,t[13]=(e*C-n*P+r*M)*U,t[14]=(E*S-p*x-f*y)*U,t[15]=(h*x-d*S+m*y)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,m=s*c,u=s*h,p=s*d,E=a*h,f=a*d,g=o*d,y=l*c,S=l*h,v=l*d,x=n.x,b=n.y,_=n.z;return r[0]=(1-(E+g))*x,r[1]=(u+v)*x,r[2]=(p-S)*x,r[3]=0,r[4]=(u-v)*b,r[5]=(1-(m+g))*b,r[6]=(f+y)*b,r[7]=0,r[8]=(p+S)*_,r[9]=(f-y)*_,r[10]=(1-(m+E))*_,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(r[0],r[1],r[2]).length(),o=ls.set(r[4],r[5],r[6]).length(),l=ls.set(r[8],r[9],r[10]).length();s<0&&(a=-a),yi.copy(this);let c=1/a,h=1/o,d=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,e.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,r,s,a,o=gi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(n-r),m=(e+t)/(e-t),u=(n+r)/(n-r),p,E;if(l)p=s/(a-s),E=a*s/(a-s);else if(o===gi)p=-(a+s)/(a-s),E=-2*a*s/(a-s);else if(o===Es)p=-a/(a-s),E=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-r),m=-(e+t)/(e-t),u=-(n+r)/(n-r),p,E;if(l)p=1/(a-s),E=a/(a-s);else if(o===gi)p=-2/(a-s),E=-(a+s)/(a-s);else if(o===Es)p=-1/(a-s),E=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new rt,yi=new nn,jp=new rt(0,0,0),Qp=new rt(1,1,1),sr=new rt,wo=new rt,ei=new rt,Qu=new nn,tf=new ri,Di=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],m=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,ef=new rt,cs=new ri,Hi=new nn,To=new rt,ra=new rt,em=new rt,nm=new ri,nf=new rt(1,0,0),rf=new rt(0,1,0),sf=new rt(0,0,1),af={type:"added"},im={type:"removed"},hs={type:"childadded",child:null},Zc={type:"childremoved",child:null},rn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Di,n=new ri,r=new rt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ie}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(sf,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ra,To,this.up):Hi.lookAt(To,ra,this.up),this.quaternion.setFromRotationMatrix(Hi),r&&(Hi.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(Hi),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),hs.child=t,this.dispatchEvent(hs),hs.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),m=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new rt(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dr=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let E of t.hand.values()){let f=e.getJointPose(E,n),g=this._getHandJoint(c,E);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],m=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&m>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Xe.workingColorSpace){if(t=Kh(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Jc(a,s,t+1/3),this.g=Jc(a,s,t),this.b=Jc(a,s,t-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(t,e=Fn){function n(s){s!==void 0&&parseFloat(s)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Xe.workingToColorSpace(Vn.copy(this),t),Math.round(Ue(Vn.r*255,0,255))*65536+Math.round(Ue(Vn.g*255,0,255))*256+Math.round(Ue(Vn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,r=Vn.g,s=Vn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Fn){Xe.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,r=Vn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ar),this.setHSL(ar.h+t,ar.s+e,ar.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ar),t.getHSL(Ao);let n=da(ar.h,Ao.h,e),r=da(ar.s,Ao.s,e),s=da(ar.l,Ao.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new de;de.NAMES=pd;var Ma=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new rt,Wi=new rt,Kc=new rt,Xi=new rt,us=new rt,fs=new rt,of=new rt,$c=new rt,qc=new rt,jc=new rt,Qc=new cn,th=new cn,eh=new cn,hr=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Mi.subVectors(t,e),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Mi.subVectors(r,e),Wi.subVectors(n,e),Kc.subVectors(t,e);let a=Mi.dot(Mi),o=Mi.dot(Wi),l=Mi.dot(Kc),c=Wi.dot(Wi),h=Wi.dot(Kc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let m=1/d,u=(c*l-o*h)*m,p=(a*h-o*l)*m;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,r,s,a,o,l){return this.getBarycoord(t,e,n,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,a){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Qc,s.x),a.addScaledVector(th,s.y),a.addScaledVector(eh,s.z),a}static isFrontFacing(t,e,n,r){return Mi.subVectors(n,e),Wi.subVectors(t,e),Mi.cross(Wi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),Mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,o;us.subVectors(r,n),fs.subVectors(s,n),$c.subVectors(t,n);let l=us.dot($c),c=fs.dot($c);if(l<=0&&c<=0)return e.copy(n);qc.subVectors(t,r);let h=us.dot(qc),d=fs.dot(qc);if(h>=0&&d<=h)return e.copy(r);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(us,a);jc.subVectors(t,s);let u=us.dot(jc),p=fs.dot(jc);if(p>=0&&u<=p)return e.copy(s);let E=u*c-l*p;if(E<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(fs,o);let f=h*p-u*d;if(f<=0&&d-h>=0&&u-p>=0)return of.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(of,o);let g=1/(f+E+m);return a=E*g,o=m*g,e.copy(n).addScaledVector(us,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),Co.subVectors(this.max,sa),ds.subVectors(t.a,sa),ps.subVectors(t.b,sa),ms.subVectors(t.c,sa),or.subVectors(ps,ds),lr.subVectors(ms,ps),Cr.subVectors(ds,ms);let e=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Cr.z,Cr.y,or.z,0,-or.x,lr.z,0,-lr.x,Cr.z,0,-Cr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Cr.y,Cr.x,0];return!nh(e,ds,ps,ms,Co)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,ds,ps,ms,Co))?!1:(Io.crossVectors(or,lr),e=[Io.x,Io.y,Io.z],nh(e,ds,ps,ms,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],bi=new rt,Ro=new ai,ds=new rt,ps=new rt,ms=new rt,or=new rt,lr=new rt,Cr=new rt,sa=new rt,Co=new rt,Io=new rt,Ir=new rt;function nh(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ir.fromArray(i,s);let o=r.x*Math.abs(Ir.x)+r.y*Math.abs(Ir.y)+r.z*Math.abs(Ir.z),l=t.dot(Ir),c=e.dot(Ir),h=n.dot(Ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bn=new rt,Po=new Nt,sm=0,ii=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dd(t,this.array)}};var ba=class extends ii{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sa=class extends ii{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends ii{constructor(t,e,n){super(new Float32Array(t),e,n)}},am=new ai,aa=new rt,ih=new rt,ur=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(aa,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(ih)),this.expandByPoint(aa.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},om=0,pi=new nn,rh=new rn,gs=new rt,ni=new ai,oa=new ai,Cn=new rt,Qe=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?Sa:ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(ni.min,oa.min),ni.expandByPoint(Cn),Cn.addVectors(ni.max,oa.max),ni.expandByPoint(Cn)):(ni.expandByPoint(oa.min),ni.expandByPoint(oa.max))}ni.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Cn.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Cn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Cn.add(gs)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new rt,l[P]=new rt;let h=new rt,d=new rt,m=new rt,u=new Nt,p=new Nt,E=new Nt,f=new rt,g=new rt;function y(P,T,C){c[P]=c[T]=c[C]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,T),m.fromBufferAttribute(n,C),u.fromBufferAttribute(s,P),p.fromBufferAttribute(s,T),E.fromBufferAttribute(s,C),d.sub(h),m.sub(h),p.sub(u),E.sub(u);let G=1/(p.x*E.y-E.x*p.y);isFinite(G)&&(f.copy(d).multiplyScalar(E.y).addScaledVector(m,-p.y).multiplyScalar(G),g.copy(m).multiplyScalar(p.x).addScaledVector(d,-E.x).multiplyScalar(G),o[P].add(f),o[T].add(f),o[C].add(f),l[P].add(g),l[T].add(g),l[C].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,T=S.length;P<T;++P){let C=S[P],G=C.start,q=C.count;for(let R=G,U=G+q;R<U;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new rt,x=new rt,b=new rt,_=new rt;function M(P){b.fromBufferAttribute(r,P),_.copy(b);let T=o[P];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),x.crossVectors(_,T);let G=x.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,G)}for(let P=0,T=n.count;P<T;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let r=new rt,s=new rt,a=new rt,o=new rt,l=new rt,c=new rt,h=new rt,d=new rt;if(t)for(let m=0,u=t.count;m<u;m+=3){let p=t.getX(m+0),E=t.getX(m+1),f=t.getX(m+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,E),a.fromBufferAttribute(e,f),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,u=e.count;m<u;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,m=new c.constructor(l.length*h),u=0,p=0;for(let E=0,f=l.length;E<f;E++){o.isInterleavedBufferAttribute?u=l[E]*o.data.stride+o.offset:u=l[E]*h;for(let g=0;g<h;g++)m[p++]=c[u++]}return new ii(m,h,d)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let m=c[h],u=t(m,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let m=0,u=d.length;m<u;m++)h.push(d[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new rt,lm=new rt,cm=new Ie,Yn=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=sh.subVectors(n,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(sh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),r=this.coplanarPoint(sh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,$i=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=zs,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new rt,ah=new rt,Lo=new rt,Do=new rt,Ur=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ah.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(ah);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Lo),o=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-a*a),d,m,u,p;if(h>0)if(d=a*l-o,m=a*o-l,p=s*h,d>=0)if(m>=-p)if(m<=p){let E=1/h;d*=E,m*=E,u=d*(d+a*m+2*o)+m*(a*d+m+2*l)+c}else m=s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m=-s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m<=-p?(d=Math.max(0,-(-a*s+o)),m=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c):m<=p?(d=0,m=Math.min(Math.max(-s,-l),s),u=m*(m+2*l)+c):(d=Math.max(0,-(a*s+o)),m=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+m*(m+2*l)+c);else m=a>0?-s:s,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ah).addScaledVector(Lo,m),u}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),r=Zi.dot(Zi)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),h>=0?(s=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(s=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(o=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,m=t.y-a.y,u=t.z-a.z,p=e.x-a.x,E=e.y-a.y,f=e.z-a.z,g=n.x-a.x,y=n.y-a.y,S=n.z-a.z,v=Math.abs(l),x=Math.abs(c),b=Math.abs(h),_,M,P,T,C,G,q,R,U,X,k,N;if(v>=x&&v>=b?(P=l,G=d,U=p,N=g,l>=0?(_=c,M=h,T=m,C=u,q=E,R=f,X=y,k=S):(_=h,M=c,T=u,C=m,q=f,R=E,X=S,k=y)):x>=b?(P=c,G=m,U=E,N=y,c>=0?(_=h,M=l,T=u,C=d,q=f,R=p,X=S,k=g):(_=l,M=h,T=d,C=u,q=p,R=f,X=g,k=S)):(P=h,G=u,U=f,N=S,h>=0?(_=l,M=c,T=d,C=m,q=p,R=E,X=g,k=y):(_=c,M=l,T=m,C=d,q=E,R=p,X=y,k=g)),P===0)return null;let z=_/P,tt=M/P,K=1/P,at=T-z*G,ft=C-tt*G,W=q-z*U,I=R-tt*U,$=X-z*N,et=k-tt*N,it=$*I-et*W,lt=at*et-ft*$,yt=W*ft-I*at;if(r){if(it<0||lt<0||yt<0)return null}else if((it<0||lt<0||yt<0)&&(it>0||lt>0||yt>0))return null;let ct=it+lt+yt;if(ct===0)return null;let Dt=K*(it*G+lt*U+yt*N);return(ct>0?Dt<0:Dt>0)?null:this.at(Dt/ct,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ll=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lf=new nn,Pr=new Ur,No=new ur,cf=new rt,Uo=new rt,Fo=new rt,Oo=new rt,oh=new rt,Bo=new rt,hf=new rt,zo=new rt,Ce=class extends rn{constructor(t=new Qe,e=new ll){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(oh.fromBufferAttribute(d,t),a?Bo.addScaledVector(oh,h):Bo.addScaledVector(oh.sub(e),h))}e.add(Bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),Pr.copy(t.ray).recast(t.near),!(No.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(No,cf)===null||Pr.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(lf.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(lf),!(n.boundingBox!==null&&Pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,m=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,E=m.length;p<E;p++){let f=m[p],g=a[f.materialIndex],y=Math.max(f.start,u.start),S=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let v=y,x=S;v<x;v+=3){let b=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);r=ko(this,g,t,n,c,h,d,b,_,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),E=Math.min(o.count,u.start+u.count);for(let f=p,g=E;f<g;f+=3){let y=o.getX(f),S=o.getX(f+1),v=o.getX(f+2);r=ko(this,a,t,n,c,h,d,y,S,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,E=m.length;p<E;p++){let f=m[p],g=a[f.materialIndex],y=Math.max(f.start,u.start),S=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let v=y,x=S;v<x;v+=3){let b=v,_=v+1,M=v+2;r=ko(this,g,t,n,c,h,d,b,_,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),E=Math.min(l.count,u.start+u.count);for(let f=p,g=E;f<g;f+=3){let y=f,S=f+1,v=f+2;r=ko(this,a,t,n,c,h,d,y,S,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function um(i,t,e,n,r,s,a,o){let l;if(t.side===Bn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,t.side===xr,o),l===null)return null;zo.copy(o),zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:i}}function ko(i,t,e,n,r,s,a,o,l,c){i.getVertexPosition(o,Uo),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo);let h=um(i,t,e,n,Uo,Fo,Oo,hf);if(h){let d=new rt;hr.getBarycoord(hf,Uo,Fo,Oo,d),r&&(h.uv=hr.getInterpolatedAttribute(r,o,l,c,d,new Nt)),s&&(h.uv1=hr.getInterpolatedAttribute(s,o,l,c,d,new Nt)),a&&(h.normal=hr.getInterpolatedAttribute(a,o,l,c,d,new rt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new rt,materialIndex:0};hr.getNormal(Uo,Fo,Oo,m.normal),h.face=m,h.barycoord=d}return h}var Ea=class extends Jn{constructor(t=null,e=1,n=1,r,s,a,o,l,c=In,h=In,d,m){super(null,a,o,l,c,h,r,s,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends ii{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new nn,uf=new nn,Go=[],ff=new ai,fm=new nn,la=new Ce,ca=new ur,_n=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),ff.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),ca.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),uf.multiplyMatrices(n,_s),la.matrixWorld=uf,la.raycast(t,Go);for(let a=0,o=Go.length;a<o;a++){let l=Go[a];l.instanceId=s,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(r*this.count),r,this.count,Bl,vi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lr=new ur,dm=new Nt(.5,.5),Vo=new rt,fr=class{constructor(t=new Yn,e=new Yn,n=new Yn,r=new Yn,s=new Yn,a=new Yn){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi,n=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],m=s[6],u=s[7],p=s[8],E=s[9],f=s[10],g=s[11],y=s[12],S=s[13],v=s[14],x=s[15];if(r[0].setComponents(c-a,u-h,g-p,x-y).normalize(),r[1].setComponents(c+a,u+h,g+p,x+y).normalize(),r[2].setComponents(c+o,u+d,g+E,x+S).normalize(),r[3].setComponents(c-o,u-d,g-E,x-S).normalize(),n)r[4].setComponents(l,m,f,v).normalize(),r[5].setComponents(c-l,u-m,g-f,x-v).normalize();else if(r[4].setComponents(c-l,u-m,g-f,x-v).normalize(),e===gi)r[5].setComponents(c+l,u+m,g+f,x+v).normalize();else if(e===Es)r[5].setComponents(l,m,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(t){Lr.center.set(0,0,0);let e=dm.distanceTo(t.center);return Lr.radius=.7071067811865476+e,Lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Vo.x=r.normal.x>0?t.max.x:t.min.x,Vo.y=r.normal.y>0?t.max.y:t.min.y,Vo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},df=new nn,cl=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];df.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new fr),n[r].setFromProjectionMatrix(df,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new fr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wa=class extends Jn{constructor(t=[],e=Gr,n,r,s,a,o,l,c,h){super(t,e,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ta=class extends Jn{constructor(t,e,n,r,s,a,o,l,c){super(t,e,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends Jn{constructor(t,e,n=wi,r,s,a,o=In,l=In,c,h=Ki,d=1){if(h!==Ki&&h!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Aa=class extends qi{constructor(t,e=wi,n=Gr,r,s,a=In,o=In,l,c=Ki){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends Qe{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],m=0,u=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,r,a,2),p("x","z","y",1,-1,t,n,-e,r,a,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function p(E,f,g,y,S,v,x,b,_,M,P){let T=v/_,C=x/M,G=v/2,q=x/2,R=b/2,U=_+1,X=M+1,k=0,N=0,z=new rt;for(let tt=0;tt<X;tt++){let K=tt*C-q;for(let at=0;at<U;at++){let ft=at*T-G;z[E]=ft*y,z[f]=K*S,z[g]=R,c.push(z.x,z.y,z.z),z[E]=0,z[f]=0,z[g]=b>0?1:-1,h.push(z.x,z.y,z.z),d.push(at/_),d.push(1-tt/M),k+=1}}for(let tt=0;tt<M;tt++)for(let K=0;K<_;K++){let at=m+K+U*tt,ft=m+K+U*(tt+1),W=m+(K+1)+U*(tt+1),I=m+(K+1)+U*tt;l.push(at,ft,I),l.push(ft,W,I),N+=6}o.addGroup(u,N,P),u+=N,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ji=class i extends Qe{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],m=[],u=[],p=0,E=[],f=n/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(u,2));function y(){let v=new rt,x=new rt,b=0,_=(e-t)/n;for(let M=0;M<=s;M++){let P=[],T=M/s,C=T*(e-t)+t;for(let G=0;G<=r;G++){let q=G/r,R=q*l+o,U=Math.sin(R),X=Math.cos(R);x.x=C*U,x.y=-T*n+f,x.z=C*X,d.push(x.x,x.y,x.z),v.set(U,_,X).normalize(),m.push(v.x,v.y,v.z),u.push(q,1-T),P.push(p++)}E.push(P)}for(let M=0;M<r;M++)for(let P=0;P<s;P++){let T=E[P][M],C=E[P+1][M],G=E[P+1][M+1],q=E[P][M+1];(t>0||P!==0)&&(h.push(T,C,q),b+=3),(e>0||P!==s-1)&&(h.push(C,G,q),b+=3)}c.addGroup(g,b,0),g+=b}function S(v){let x=p,b=new Nt,_=new rt,M=0,P=v===!0?t:e,T=v===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,f*T,0),m.push(0,T,0),u.push(.5,.5),p++;let C=p;for(let G=0;G<=r;G++){let R=G/r*l+o,U=Math.cos(R),X=Math.sin(R);_.x=P*X,_.y=f*T,_.z=P*U,d.push(_.x,_.y,_.z),m.push(0,T,0),b.x=U*.5+.5,b.y=X*.5*T+.5,u.push(b.x,b.y),p++}for(let G=0;G<r;G++){let q=x+G,R=C+G;v===!0?h.push(R,R+1,q):h.push(R+1,R,q),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dr=class i extends ji{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class i extends Qe{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let s=[],a=[];o(r),c(n),h(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new rt,v=new rt,x=new rt;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],v),u(e[b+2],x),l(S,v,x,y)}function l(y,S,v,x){let b=x+1,_=[];for(let M=0;M<=b;M++){_[M]=[];let P=y.clone().lerp(v,M/b),T=S.clone().lerp(v,M/b),C=b-M;for(let G=0;G<=C;G++)G===0&&M===b?_[M][G]=P:_[M][G]=P.clone().lerp(T,G/C)}for(let M=0;M<b;M++)for(let P=0;P<2*(b-M)-1;P++){let T=Math.floor(P/2);P%2===0?(m(_[M][T+1]),m(_[M+1][T]),m(_[M][T])):(m(_[M][T+1]),m(_[M+1][T+1]),m(_[M+1][T]))}}function c(y){let S=new rt;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(y),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){let y=new rt;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];let v=f(y)/2/Math.PI+.5,x=g(y)/Math.PI+.5;a.push(v,1-x)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){let S=a[y+0],v=a[y+2],x=a[y+4],b=Math.max(S,v,x),_=Math.min(S,v,x);b>.9&&_<.1&&(S<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),x<.2&&(a[y+4]+=1))}}function m(y){s.push(y.x,y.y,y.z)}function u(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let y=new rt,S=new rt,v=new rt,x=new rt,b=new Nt,_=new Nt,M=new Nt;for(let P=0,T=0;P<s.length;P+=9,T+=6){y.set(s[P+0],s[P+1],s[P+2]),S.set(s[P+3],s[P+4],s[P+5]),v.set(s[P+6],s[P+7],s[P+8]),b.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),x.copy(y).add(S).add(v).divideScalar(3);let C=f(x);E(b,T+0,y,C),E(_,T+2,S,C),E(M,T+4,v,C)}}function E(y,S,v,x){x<0&&y.x===1&&(a[S]=y.x-1),v.x===0&&v.z===0&&(a[S]=x/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],m=n[r+1]-h,u=(a-h)/m;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new Nt:new rt);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,r=[],s=[],a=[],o=new rt,l=new nn;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new rt)}s[0]=new rt,a[0]=new rt;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),m=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ue(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(Ue(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends oi{constructor(t=0,e=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*d+this.aX,c=m*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Ps{constructor(t,e,n,r,s,a){super(t,e,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function r(s,a,o,l){i=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let m=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;m*=h,u*=h,r(a,o,m,u)},calc:function(s){let a=s*s,o=a*s;return i+t*s+e*a+n*o}}}var pf=new rt,mf=new rt,lh=new jh,ch=new jh,hh=new jh,fl=class extends oi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new rt){let n=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(mf.subVectors(r[0],r[1]).add(r[0]),c=mf);let d=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(pf.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),E=Math.pow(d.distanceToSquared(m),u),f=Math.pow(m.distanceToSquared(h),u);E<1e-4&&(E=1),p<1e-4&&(p=E),f<1e-4&&(f=E),lh.initNonuniformCatmullRom(c.x,d.x,m.x,h.x,p,E,f),ch.initNonuniformCatmullRom(c.y,d.y,m.y,h.y,p,E,f),hh.initNonuniformCatmullRom(c.z,d.z,m.z,h.z,p,E,f)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,d.x,m.x,h.x,this.tension),ch.initCatmullRom(c.y,d.y,m.y,h.y,this.tension),hh.initCatmullRom(c.z,d.z,m.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new rt().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(i,t,e,n,r){let s=(n-t)*.5,a=(r-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*i+e}function pm(i,t){let e=1-i;return e*e*t}function mm(i,t){return 2*(1-i)*i*t}function gm(i,t){return i*i*t}function pa(i,t,e,n){return pm(i,t)+mm(i,e)+gm(i,n)}function _m(i,t){let e=1-i;return e*e*e*t}function vm(i,t){let e=1-i;return 3*e*e*i*t}function xm(i,t){return 3*(1-i)*i*i*t}function ym(i,t){return i*i*i*t}function ma(i,t,e,n,r){return _m(i,t)+vm(i,e)+xm(i,n)+ym(i,r)}var Ca=class extends oi{constructor(t=new Nt,e=new Nt,n=new Nt,r=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Nt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,r.x,s.x,a.x,o.x),ma(t,r.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends oi{constructor(t=new rt,e=new rt,n=new rt,r=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new rt){let n=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ma(t,r.x,s.x,a.x,o.x),ma(t,r.y,s.y,a.y,o.y),ma(t,r.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends oi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends oi{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends oi{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(pa(t,r.x,s.x,a.x),pa(t,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends oi{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,r=this.v0,s=this.v1,a=this.v2;return n.set(pa(t,r.x,s.x,a.x),pa(t,r.y,s.y,a.y),pa(t,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(gf(o,l.x,c.x,h.x,d.x),gf(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Nt().fromArray(r))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:Ca,CubicBezierCurve3:dl,EllipseCurve:Ps,LineCurve:Ia,LineCurve3:pl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:ml,SplineCurve:La}),gl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new gh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Qi=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ia(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Pa(this.currentPoint.clone(),new Nt(t,e),new Nt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,a){let o=new Ca(this.currentPoint.clone(),new Nt(t,e),new Nt(n,r),new Nt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new La(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,r,s,a),this}absarc(t,e,n,r,s,a){return this.absellipse(t,e,n,n,r,s,a),this}ellipse(t,e,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,a,o,l),this}absellipse(t,e,n,r,s,a,o,l){let c=new Ps(t,e,n,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},li=class extends Qi{constructor(t){super(t),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Qi().fromJSON(r))}return this}};function Mm(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=md(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Tm(i,t,s,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let m=e;m<r;m+=e){let u=i[m],p=i[m+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Da(s,a,e,o,l,c,0),a}function md(i,t,e,n,r){let s;if(r===Om(i,t,e,n)>0)for(let a=t;a<e;a+=n)s=_f(a/n|0,i[a],i[a+1],s);else for(let a=e-n;a>=t;a-=n)s=_f(a/n|0,i[a],i[a+1],s);return s&&Ls(s,s.next)&&(Ua(s),s=s.next),s}function Fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||un(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Da(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Pm(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Sm(i,n,r,s):bm(i)){t.push(l.i,i.i,c.i),Ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Em(Fr(i),t),Da(i,t,e,n,r,s,2)):a===2&&wm(i,t,e,n,r,s):Da(Fr(i),t,e,n,r,s,1);break}}}function bm(i){let t=i.prev,e=i,n=i.next;if(un(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(r,s,a),d=Math.min(o,l,c),m=Math.max(r,s,a),u=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=u&&ha(r,o,s,l,a,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sm(i,t,e,n){let r=i.prev,s=i,a=i.next;if(un(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,m=a.y,u=Math.min(o,l,c),p=Math.min(h,d,m),E=Math.max(o,l,c),f=Math.max(h,d,m),g=_h(u,p,t,e,n),y=_h(E,f,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=y;){if(S.x>=u&&S.x<=E&&S.y>=p&&S.y<=f&&S!==r&&S!==a&&ha(o,h,l,d,c,m,S.x,S.y)&&un(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=E&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&ha(o,h,l,d,c,m,v.x,v.y)&&un(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=u&&S.x<=E&&S.y>=p&&S.y<=f&&S!==r&&S!==a&&ha(o,h,l,d,c,m,S.x,S.y)&&un(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=E&&v.y>=p&&v.y<=f&&v!==r&&v!==a&&ha(o,h,l,d,c,m,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Em(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Ls(n,r)&&_d(n,e,e.next,r)&&Na(n,r)&&Na(r,n)&&(t.push(n.i,e.i,r.i),Ua(e),Ua(e.next),e=i=r),e=e.next}while(e!==i);return Fr(e)}function wm(i,t,e,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nm(a,o)){let l=vd(a,o);a=Fr(a,a.next),l=Fr(l,l.next),Da(a,t,e,n,r,s,0),Da(l,t,e,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Tm(i,t,e,n){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*n,l=s<a-1?t[s+1]*n:i.length,c=md(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Dm(c))}r.sort(Am);for(let s=0;s<r.length;s++)e=Rm(r[s],e);return e}function Am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Rm(i,t){let e=Cm(i,t);if(!e)return t;let n=vd(e,i);return Fr(n,n.next),Fr(e,e.next)}function Cm(i,t){let e=t,n=i.x,r=i.y,s=-1/0,a;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gd(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);Na(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Im(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Im(i,t){return un(i.prev,i,t.prev)<0&&un(t.next,i,i.next)<0}function Pm(i,t,e,n){let r=i;do r.z===0&&(r.z=_h(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Lm(r)}function Lm(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gd(i,t,e,n,r,s,a,o){return(r-a)*(t-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(n-o)}function ha(i,t,e,n,r,s,a,o){return!(i===a&&t===o)&&gd(i,t,e,n,r,s,a,o)}function Nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Um(i,t)&&(Na(i,t)&&Na(t,i)&&Fm(i,t)&&(un(i.prev,i,t.prev)||un(i,t.prev,t))||Ls(i,t)&&un(i.prev,i,i.next)>0&&un(t.prev,t,t.next)>0)}function un(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function _d(i,t,e,n){let r=Wo(un(i,t,e)),s=Wo(un(i,t,n)),a=Wo(un(e,n,i)),o=Wo(un(e,n,t));return!!(r!==s&&a!==o||r===0&&Ho(i,e,t)||s===0&&Ho(i,n,t)||a===0&&Ho(e,i,n)||o===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wo(i){return i>0?1:i<0?-1:0}function Um(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Na(i,t){return un(i.prev,i,i.next)<0?un(i,t,i.next)>=0&&un(i,i.prev,t)>=0:un(i,t,i.prev)<0||un(i,i.next,t)<0}function Fm(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vd(i,t){let e=vh(i.i,i.x,i.y),n=vh(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function _f(i,t,e,n){let r=vh(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var xh=class{static triangulate(t,e,n=2){return Mm(t,e,n)}},Li=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];vf(t),xf(n,t);let a=t.length;e.forEach(vf);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,xf(n,e[l]);let o=xh.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ds=class i extends Qe{constructor(t=new li([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(r,3)),this.setAttribute("uv",new ue(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Bm,S,v=!1,x,b,_,M;if(g){S=g.getSpacedPoints(h),v=!0,m=!1;let L=g.isCatmullRomCurve3?g.closed:!1;x=g.computeFrenetFrames(h,L),b=new rt,_=new rt,M=new rt}m||(f=0,u=0,p=0,E=0);let P=o.extractPoints(c),T=P.shape,C=P.holes;if(!Li.isClockWise(T)){T=T.reverse();for(let L=0,O=C.length;L<O;L++){let A=C[L];Li.isClockWise(A)&&(C[L]=A.reverse())}}function q(L){let A=10000000000000001e-36,V=L[0];for(let Q=1;Q<=L.length;Q++){let mt=Q%L.length,vt=L[mt],wt=vt.x-V.x,Ut=vt.y-V.y,Lt=wt*wt+Ut*Ut,j=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(V.x),Math.abs(V.y)),Pe=A*j*j;if(Lt<=Pe){L.splice(mt,1),Q--;continue}V=vt}}q(T),C.forEach(q);let R=C.length,U=T;for(let L=0;L<R;L++){let O=C[L];T=T.concat(O)}function X(L,O,A){return O||Se("ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(O,A)}let k=T.length;function N(L,O,A){let V,Q,mt,vt=L.x-O.x,wt=L.y-O.y,Ut=A.x-L.x,Lt=A.y-L.y,j=vt*vt+wt*wt,Pe=vt*Lt-wt*Ut;if(Math.abs(Pe)>Number.EPSILON){let Gt=Math.sqrt(j),jt=Math.sqrt(Ut*Ut+Lt*Lt),Ot=O.x-wt/Gt,Ze=O.y+vt/Gt,ce=A.x-Lt/jt,xe=A.y+Ut/jt,Y=((ce-Ot)*Lt-(xe-Ze)*Ut)/(vt*Lt-wt*Ut);V=Ot+vt*Y-L.x,Q=Ze+wt*Y-L.y;let D=V*V+Q*Q;if(D<=2)return new Nt(V,Q);mt=Math.sqrt(D/2)}else{let Gt=!1;vt>Number.EPSILON?Ut>Number.EPSILON&&(Gt=!0):vt<-Number.EPSILON?Ut<-Number.EPSILON&&(Gt=!0):Math.sign(wt)===Math.sign(Lt)&&(Gt=!0),Gt?(V=-wt,Q=vt,mt=Math.sqrt(j)):(V=vt,Q=wt,mt=Math.sqrt(j/2))}return new Nt(V/mt,Q/mt)}let z=[];for(let L=0,O=U.length,A=O-1,V=L+1;L<O;L++,A++,V++)A===O&&(A=0),V===O&&(V=0),z[L]=N(U[L],U[A],U[V]);let tt=[],K,at=z.concat();for(let L=0,O=R;L<O;L++){let A=C[L];K=[];for(let V=0,Q=A.length,mt=Q-1,vt=V+1;V<Q;V++,mt++,vt++)mt===Q&&(mt=0),vt===Q&&(vt=0),K[V]=N(A[V],A[mt],A[vt]);tt.push(K),at=at.concat(K)}let ft;if(f===0)ft=Li.triangulateShape(U,C);else{let L=[],O=[];for(let A=0;A<f;A++){let V=A/f,Q=u*Math.cos(V*Math.PI/2),mt=p*Math.sin(V*Math.PI/2)+E;for(let vt=0,wt=U.length;vt<wt;vt++){let Ut=X(U[vt],z[vt],mt);lt(Ut.x,Ut.y,-Q),V===0&&L.push(Ut)}for(let vt=0,wt=R;vt<wt;vt++){let Ut=C[vt];K=tt[vt];let Lt=[];for(let j=0,Pe=Ut.length;j<Pe;j++){let Gt=X(Ut[j],K[j],mt);lt(Gt.x,Gt.y,-Q),V===0&&Lt.push(Gt)}V===0&&O.push(Lt)}}ft=Li.triangulateShape(L,O)}let W=ft.length,I=p+E;for(let L=0;L<k;L++){let O=m?X(T[L],at[L],I):T[L];v?(_.copy(x.normals[0]).multiplyScalar(O.x),b.copy(x.binormals[0]).multiplyScalar(O.y),M.copy(S[0]).add(_).add(b),lt(M.x,M.y,M.z)):lt(O.x,O.y,0)}for(let L=1;L<=h;L++)for(let O=0;O<k;O++){let A=m?X(T[O],at[O],I):T[O];v?(_.copy(x.normals[L]).multiplyScalar(A.x),b.copy(x.binormals[L]).multiplyScalar(A.y),M.copy(S[L]).add(_).add(b),lt(M.x,M.y,M.z)):lt(A.x,A.y,d/h*L)}for(let L=f-1;L>=0;L--){let O=L/f,A=u*Math.cos(O*Math.PI/2),V=p*Math.sin(O*Math.PI/2)+E;for(let Q=0,mt=U.length;Q<mt;Q++){let vt=X(U[Q],z[Q],V);lt(vt.x,vt.y,d+A)}for(let Q=0,mt=C.length;Q<mt;Q++){let vt=C[Q];K=tt[Q];for(let wt=0,Ut=vt.length;wt<Ut;wt++){let Lt=X(vt[wt],K[wt],V);v?lt(Lt.x,Lt.y+S[h-1].y,S[h-1].x+A):lt(Lt.x,Lt.y,d+A)}}}$(),et();function $(){let L=r.length/3;if(m){let O=0,A=k*O;for(let V=0;V<W;V++){let Q=ft[V];yt(Q[2]+A,Q[1]+A,Q[0]+A)}O=h+f*2,A=k*O;for(let V=0;V<W;V++){let Q=ft[V];yt(Q[0]+A,Q[1]+A,Q[2]+A)}}else{for(let O=0;O<W;O++){let A=ft[O];yt(A[2],A[1],A[0])}for(let O=0;O<W;O++){let A=ft[O];yt(A[0]+k*h,A[1]+k*h,A[2]+k*h)}}n.addGroup(L,r.length/3-L,0)}function et(){let L=r.length/3,O=0;it(U,O),O+=U.length;for(let A=0,V=C.length;A<V;A++){let Q=C[A];it(Q,O),O+=Q.length}n.addGroup(L,r.length/3-L,1)}function it(L,O){let A=L.length;for(;--A>=0;){let V=A,Q=A-1;Q<0&&(Q=L.length-1);for(let mt=0,vt=h+f*2;mt<vt;mt++){let wt=k*mt,Ut=k*(mt+1),Lt=O+V+wt,j=O+Q+wt,Pe=O+Q+Ut,Gt=O+V+Ut;ct(Lt,j,Pe,Gt)}}}function lt(L,O,A){l.push(L),l.push(O),l.push(A)}function yt(L,O,A){Dt(L),Dt(O),Dt(A);let V=r.length/3,Q=y.generateTopUV(n,r,V-3,V-2,V-1);J(Q[0]),J(Q[1]),J(Q[2])}function ct(L,O,A,V){Dt(L),Dt(O),Dt(V),Dt(O),Dt(A),Dt(V);let Q=r.length/3,mt=y.generateSideWallUV(n,r,Q-6,Q-3,Q-2,Q-1);J(mt[0]),J(mt[1]),J(mt[3]),J(mt[1]),J(mt[2]),J(mt[3])}function Dt(L){r.push(l[L*3+0]),r.push(l[L*3+1]),r.push(l[L*3+2])}function J(L){s.push(L.x),s.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zm(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new gh[r.type]().fromJSON(r)),new i(n,t.options)}},Bm={generateTopUV:function(i,t,e,n,r){let s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new Nt(s,a),new Nt(o,l),new Nt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],m=t[r*3],u=t[r*3+1],p=t[r*3+2],E=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Nt(a,1-l),new Nt(c,1-d),new Nt(m,1-p),new Nt(E,1-g)]:[new Nt(o,1-l),new Nt(h,1-d),new Nt(u,1-p),new Nt(f,1-g)]}};function zm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fa=class i extends hl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Oa=class i extends Qe{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ue(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new rt,m=new Nt,u=new rt,p=new rt,E=new rt,f=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-f,u.z=g*0,E.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:f=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-f,u.z=g*0,p.copy(u),u.x+=E.x,u.y+=E.y,u.z+=E.z,u.normalize(),l.push(u.x,u.y,u.z),E.copy(p)}for(let y=0;y<=e;y++){let S=n+y*h*r,v=Math.sin(S),x=Math.cos(S);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*v,d.y=t[b].y,d.z=t[b].x*x,a.push(d.x,d.y,d.z),m.x=y/e,m.y=b/(t.length-1),o.push(m.x,m.y);let _=l[3*b+0]*v,M=l[3*b+1],P=l[3*b+0]*x;c.push(_,M,P)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let v=S+y*t.length,x=v,b=v+t.length,_=v+t.length+1,M=v+1;s.push(x,b,M),s.push(_,M,b)}this.setIndex(s),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class i extends Qe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=t/o,m=e/l,u=[],p=[],E=[],f=[];for(let g=0;g<h;g++){let y=g*m-a;for(let S=0;S<c;S++){let v=S*d-s;p.push(v,-y,0),E.push(0,0,1),f.push(S/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,v=y+c*(g+1),x=y+1+c*(g+1),b=y+1+c*g;u.push(S,v,b),u.push(v,x,b)}this.setIndex(u),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(E,3)),this.setAttribute("uv",new ue(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var pr=class i extends Qe{constructor(t=new li([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(s,3)),this.setAttribute("uv",new ue(a,2));function c(h){let d=r.length/3,m=h.extractPoints(e),u=m.shape,p=m.holes;Li.isClockWise(u)===!1&&(u=u.reverse());for(let f=0,g=p.length;f<g;f++){let y=p[f];Li.isClockWise(y)===!0&&(p[f]=y.reverse())}let E=Li.triangulateShape(u,p);for(let f=0,g=p.length;f<g;f++){let y=p[f];u=u.concat(y)}for(let f=0,g=u.length;f<g;f++){let y=u[f];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let f=0,g=E.length;f<g;f++){let y=E[f],S=y[0]+d,v=y[1]+d,x=y[2]+d;n.push(S,v,x),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return km(e,t)}static fromJSON(t,e){let n=[];for(let r=0,s=t.shapes.length;r<s;r++){let a=e[t.shapes[r]];n.push(a)}return new i(n,t.curveSegments)}};function km(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}function Wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(yf(r))r.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(yf(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Wr(i[e]);for(let r in n)t[r]=n[r]}return t}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var xd={clone:Wr,merge:Hn},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wr(t.uniforms),this.uniformsGroups=Gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(r.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(r.value);break;case"m4":this.uniforms[n].value=new nn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_l=class extends Ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mr=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ba=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends gr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:s=t,o=2*e-n;break;case mh:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,l=2*n-e;break;case mh:a=1,l=n+r[1]-r[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,u=this._weightNext,p=(n-e)/(r-e),E=p*p,f=E*p,g=-m*f+2*m*E-m*p,y=(1+m)*f+(-1.5-2*m)*E+(-.5+m)*p+1,S=(-1-u)*f+(1.5+u)*E+.5*p,v=u*f-u*E;for(let x=0;x!==o;++x)s[x]=g*a[h+x]+y*a[c+x]+S*a[l+x]+v*a[d+x];return s}},Ml=class extends gr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(r-e),d=1-h;for(let m=0;m!==o;++m)s[m]=a[c+m]*d+a[l+m]*h;return s}},bl=class extends gr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends gr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(r-e),E=1-p;for(let f=0;f!==o;++f)s[f]=a[c+f]*E+a[l+f]*p;return s}let m=o*2,u=t-1;for(let p=0;p!==o;++p){let E=a[c+p],f=a[l+p],g=u*m+p*2,y=d[g],S=d[g+1],v=t*m+p*2,x=h[v],b=h[v+1],_=Xm(n,e,y,x,r);s[p]=yd(_,E,S,b,f)}return s}};function yd(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Wm(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Xm(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let o=yd(s,t,e,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Wm(s,t,e,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ci=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Xo(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Xo(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Xo(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&Dp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Jo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*n,m=d-n,u=d+n;for(let p=0;p!==n;++p){let E=e[d+p];if(E!==e[m+p]||E!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,m=a*n;for(let u=0;u!==n;++u)e[m+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Xo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=rl;var _r=class extends ci{constructor(t,e,n){super(t,e,n)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=ga;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};El.prototype.ValueTypeName="color";var wl=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};wl.prototype.ValueTypeName="number";var Tl=class extends gr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(s,0,a,c-o,a,c,l);return s}},za=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends ci{constructor(t,e,n){super(t,e,n)}};vr.prototype.ValueTypeName="string";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=ga;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends ci{constructor(t,e,n,r){super(t,e,n,r)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new nn,Sf=new rt,Ef=new rt,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new rt,Zo=new ri,Pi=new rt,Va=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Zo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Yo,Zo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cr=new rt,wf=new Nt,Tf=new Nt,On=class extends Va{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,wf,Tf),e.subVectors(Tf,wf)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yh=class extends Ga{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Ha=class extends Ns{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Wa=class extends Va{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mh=class extends Ga{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=-90,ys=1,Fs=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(xs,ys,t,e);r.layers=this.layers,this.add(r);let s=new On(xs,ys,t,e);s.layers=this.layers,this.add(s);let a=new On(xs,ys,t,e);a.layers=this.layers,this.add(a);let o=new On(xs,ys,t,e);o.layers=this.layers,this.add(o);let l=new On(xs,ys,t,e);l.layers=this.layers,this.add(l);let c=new On(xs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,m,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Il=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",Ym=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",Zm="[^"+tu.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",eu),Km=/(WCOD+)?/.source.replace("WCOD",Zm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),jm=new RegExp("^"+Jm+Km+$m+qm+"$"),Qm=["material","materials","bones","map"],bh=class{constructor(t,e,n){let r=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Qm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=bh;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fx=new Float32Array(1);var Af=new nn,Or=class{constructor(t,e,n=0,r=1/0){this.ray=new Ur(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(Rf),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Sh(t[r],this,n,e);return n.sort(Rf),n}};function Rf(i,t){return i.distance-t.distance}function Sh(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Sh(s[a],t,e,!0)}}var Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Eh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var Xa=class extends Si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function nu(i,t,e,n){let r=t0(n);switch(e){case Vh:return i*t;case Bl:return i*t/r.components*r.byteLength;case zl:return i*t/r.components*r.byteLength;case yr:return i*t*2/r.components*r.byteLength;case kl:return i*t*2/r.components*r.byteLength;case Hh:return i*t*3/r.components*r.byteLength;case Ai:return i*t*4/r.components*r.byteLength;case Gl:return i*t*4/r.components*r.byteLength;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Xl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Wl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case Zl:case Kl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jl:case ja:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fc:case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case qn:case Bh:return{byteLength:1,components:1};case Gs:case zh:case Ti:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case wi:case Ul:case vi:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hd(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function o0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let m=0;for(let u=1;u<d.length;u++){let p=d[m],E=d[u];E.start<=p.start+p.count+1?p.count=Math.max(p.count,E.start+E.count-p.start):(++m,d[m]=E)}d.length=m+1;for(let u=0,p=d.length;u<p;u++){let E=d[u];i.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:_0,begin_vertex:v0,beginnormal_vertex:x0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:I0,common:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:G0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:Q0,envmap_vertex:H0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:q0,lights_pars_begin:j0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:rg,lights_physical_pars_fragment:sg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:_g,metalnessmap_fragment:vg,metalnessmap_pars_fragment:xg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:Eg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:Yg,skinbase_vertex:Zg,skinning_pars_vertex:Jg,skinning_vertex:Kg,skinnormal_vertex:$g,specularmap_fragment:qg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:r1,uv_vertex:s1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:_1,equirect_frag:v1,linedashed_vert:x1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:S1,meshlambert_frag:E1,meshmatcap_vert:w1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:U1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:z1,sprite_frag:k1},ie={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Oi={basic:{uniforms:Hn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Hn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Hn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Hn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Hn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new de(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Hn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Hn([ie.points,ie.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Hn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Hn([ie.common,ie.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Hn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Hn([ie.sprite,ie.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Hn([ie.common,ie.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Hn([ie.lights,ie.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Oi.physical={uniforms:Hn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var vc={r:0,b:0,g:0},G1=new nn,Wd=new Ie;Wd.set(-1,0,0,0,1,0,0,0,1);function V1(i,t,e,n,r,s){let a=new de(0),o=r===!0?0:1,l,c,h=null,d=0,m=null;function u(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let v=y.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(y){let S=!1,v=u(y);v===null?f(a,o):v&&v.isColor&&(f(v,1),S=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(y,S){let v=u(S);v&&v.isCubeTexture?(c===void 0&&(c=new Ce(new Pn(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Wr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wd),c.material.toneMapped=Xe.getTransfer(v.colorSpace)!==je,(h!==v||d!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ce(new Ln(2,2),new Ni({name:"BackgroundMaterial",uniforms:Wr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(v.colorSpace)!==je,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,S){y.getRGB(vc,Qh(i)),e.buffers.color.setClear(vc.r,vc.g,vc.b,S,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:p,addToRenderList:E,dispose:g}}function H1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,a=!1;function o(C,G,q,R,U){let X=!1,k=d(C,R,q,G);s!==k&&(s=k,c(s.object)),X=u(C,R,q,U),X&&p(C,R,q,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(C,G,q,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,G,q,R){let U=R.wireframe===!0,X=n[G.id];X===void 0&&(X={},n[G.id]=X);let k=C.isInstancedMesh===!0?C.id:0,N=X[k];N===void 0&&(N={},X[k]=N);let z=N[q.id];z===void 0&&(z={},N[q.id]=z);let tt=z[U];return tt===void 0&&(tt=m(l()),z[U]=tt),tt}function m(C){let G=[],q=[],R=[];for(let U=0;U<e;U++)G[U]=0,q[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:q,attributeDivisors:R,object:C,attributes:{},index:null}}function u(C,G,q,R){let U=s.attributes,X=G.attributes,k=0,N=q.getAttributes();for(let z in N)if(N[z].location>=0){let K=U[z],at=X[z];if(at===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(at=C.instanceColor)),K===void 0||K.attribute!==at||at&&K.data!==at.data)return!0;k++}return s.attributesNum!==k||s.index!==R}function p(C,G,q,R){let U={},X=G.attributes,k=0,N=q.getAttributes();for(let z in N)if(N[z].location>=0){let K=X[z];K===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let at={};at.attribute=K,K&&K.data&&(at.data=K.data),U[z]=at,k++}s.attributes=U,s.attributesNum=k,s.index=R}function E(){let C=s.newAttributes;for(let G=0,q=C.length;G<q;G++)C[G]=0}function f(C){g(C,0)}function g(C,G){let q=s.newAttributes,R=s.enabledAttributes,U=s.attributeDivisors;q[C]=1,R[C]===0&&(i.enableVertexAttribArray(C),R[C]=1),U[C]!==G&&(i.vertexAttribDivisor(C,G),U[C]=G)}function y(){let C=s.newAttributes,G=s.enabledAttributes;for(let q=0,R=G.length;q<R;q++)G[q]!==C[q]&&(i.disableVertexAttribArray(q),G[q]=0)}function S(C,G,q,R,U,X,k){k===!0?i.vertexAttribIPointer(C,G,q,U,X):i.vertexAttribPointer(C,G,q,R,U,X)}function v(C,G,q,R){E();let U=R.attributes,X=q.getAttributes(),k=G.defaultAttributeValues;for(let N in X){let z=X[N];if(z.location>=0){let tt=U[N];if(tt===void 0&&(N==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),N==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){let K=tt.normalized,at=tt.itemSize,ft=t.get(tt);if(ft===void 0)continue;let W=ft.buffer,I=ft.type,$=ft.bytesPerElement,et=I===i.INT||I===i.UNSIGNED_INT||tt.gpuType===Ul;if(tt.isInterleavedBufferAttribute){let it=tt.data,lt=it.isInterleavedBuffer===!0?it.stride:it.itemSize,yt=tt.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)g(z.location+ct,it.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ct=0;ct<z.locationSize;ct++)f(z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ct=0;ct<z.locationSize;ct++)S(z.location+ct,at/z.locationSize,I,K,lt*$,(yt+at/z.locationSize*ct)*$,et)}else{if(tt.isInstancedBufferAttribute){for(let it=0;it<z.locationSize;it++)g(z.location+it,tt.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let it=0;it<z.locationSize;it++)f(z.location+it);i.bindBuffer(i.ARRAY_BUFFER,W);for(let it=0;it<z.locationSize;it++)S(z.location+it,at/z.locationSize,I,K,at*$,at/z.locationSize*it*$,et)}}else if(k!==void 0){let K=k[N];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(z.location,K);break;case 3:i.vertexAttrib3fv(z.location,K);break;case 4:i.vertexAttrib4fv(z.location,K);break;default:i.vertexAttrib1fv(z.location,K)}}}}y()}function x(){P();for(let C in n){let G=n[C];for(let q in G){let R=G[q];for(let U in R){let X=R[U];for(let k in X)h(X[k].object),delete X[k];delete R[U]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let G=n[C.id];for(let q in G){let R=G[q];for(let U in R){let X=R[U];for(let k in X)h(X[k].object),delete X[k];delete R[U]}}delete n[C.id]}function _(C){for(let G in n){let q=n[G];for(let R in q){let U=q[R];if(U[C.id]===void 0)continue;let X=U[C.id];for(let k in X)h(X[k].object),delete X[k];delete U[C.id]}}}function M(C){for(let G in n){let q=n[G],R=C.isInstancedMesh===!0?C.id:0,U=q[R];if(U!==void 0){for(let X in U){let k=U[X];for(let N in k)h(k[N].object),delete k[N];delete U[X]}delete q[R],Object.keys(q).length===0&&delete n[G]}}}function P(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:E,enableAttribute:f,disableUnusedAttributes:y}}function W1(i,t,e){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let u=0;u<h;u++)m+=c[u];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function X1(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==qn&&_!==vi&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:E,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:x,samples:b}}function Y1(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Yn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let u=d.length!==0||m||n!==0||r;return r=m,n=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){e=h(d,m,0)},this.setState=function(d,m,u){let p=d.clippingPlanes,E=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!f)s?h(null):c();else{let y=s?0:n,S=y*4,v=g.clippingState||null;l.value=v,v=h(p,m,S,u);for(let x=0;x!==S;++x)v[x]=e[x];g.clippingState=v,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,m,u,p){let E=d!==null?d.length:0,f=null;if(E!==0){if(f=l.value,p!==!0||f===null){let g=u+E*4,y=m.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,v=u;S!==E;++S,v+=4)a.copy(d[S]).applyMatrix4(y,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,f}}var io=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:zr});s.uniforms.tEquirect.value=e;let a=new Ce(r,s),o=e.minFilter;return e.minFilter===tr&&(e.minFilter=Zn),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},bd=256,Z1=3,J1=20,Xd=256,Yd=16,K1=3,$1=new rt,q1=new de,Hs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Ce(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:o=$1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,m=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,E=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(t.background=l.getClearColor(q1));let f=new Fs(n,r,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=m,l.autoClearDepth=u,l.autoClearStencil=p,t.background=E,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,$h(t))}_fromTexture(t,e){t.mapping===Gr||t.mapping===ks?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sd(t,!1,!1),n=Math.log2(t)-Z1;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gr||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j1(),this._integrationMaterial=Q1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-K1)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t_());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function Sd(i,t,e){return new io(i,{minFilter:tr,generateMipmaps:t,type:Ti,colorSpace:_a,depthBuffer:e})}function ro(i,t,e){return new Ni({name:i,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:Bn,blending:zr,depthTest:!1,depthWrite:!1})}function j1(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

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
	`)}function Q1(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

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
	`)}function t_(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J1}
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
	`)}function Ed(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wd(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e_(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,u=!1){return m==null?null:u?a(m):s(m)}function s(m){if(m&&m.isTexture){let u=m.mapping;if(u===Ll||u===Dl)if(t.has(m)){let p=t.get(m).texture;return o(p,m.mapping)}else{let p=m.image;if(p&&p.height>0){let E=new io(p.height);return E.fromEquirectangularTexture(i,m),t.set(m,E),m.addEventListener("dispose",c),o(E.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let u=m.mapping,p=u===Ll||u===Dl,E=u===Gr||u===ks;if(p||E){let f=e.get(m),g=f!==void 0?f.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Hs(i)),f=p?n.fromEquirectangular(m,f):n.fromCubemap(m,f),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),f.texture;if(f!==void 0)return f.texture;{let y=m.image;return p&&y&&y.height>0||E&&y&&l(y)?(n===null&&(n=new Hs(i)),f=p?n.fromEquirectangular(m):n.fromCubemap(m),f.texture.pmremVersion=m.pmremVersion,e.set(m,f),m.addEventListener("dispose",h),f.texture):null}}}return m}function o(m,u){return u===Ll?m.mapping=Gr:u===Dl&&(m.mapping=ks),m}function l(m){let u=0,p=6;for(let E=0;E<p;E++)m[E]!==void 0&&u++;return u===p}function c(m){let u=m.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(m){let u=m.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function n_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&ua("WebGLRenderer: "+n+" extension not supported."),r}}}function i_(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let E=s.get(p);E&&(t.remove(E),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,E){return r[E.id]!==void 0||(E.addEventListener("dispose",o),r[E.id]=new WeakRef(E),a.register(E,E.id,E),e.memory.geometries++),E}function h(p){let E=p.attributes;for(let f in E)t.update(E[f],i.ARRAY_BUFFER)}function d(p){let E=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let y=E!==null?E.array.length:f.array.length/3-1,S=f.count>=65535?Sa:ba,v=new S(Math.ceil(y/3)*6,1),x=v.array;if(E!==null){let _=E.array;g=E.version;for(let M=0,P=0;M<y;M+=3){let T=_[M+0],C=_[M+1],G=_[M+2];x[P++]=T,x[P++]=C,x[P++]=C,x[P++]=G,x[P++]=G,x[P++]=T}}else{g=f.version;for(let _=0,M=0;_<y;_+=3){let P=_+0,T=_+1,C=_+2;x[M++]=P,x[M++]=T,x[M++]=T,x[M++]=C,x[M++]=C,x[M++]=P}}v.version=g;let b=s.get(p);b&&t.remove(b),s.set(p,v)}function m(p){let E=s.get(p);if(E){let f=p.index;f!==null&&E.version<f.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let E=r[p].deref();E!==void 0&&l(E)}}return{get:c,update:h,getWireframeAttribute:m,dispose:u}}function r_(i,t,e){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),e.update(m,n,1)}function c(d,m,u){u!==0&&(i.drawElementsInstanced(n,m,s,d*a,u),e.update(m,n,u))}function h(d,m,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,u);let E=0;for(let f=0;f<u;f++)E+=m[f];e.update(E,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:Se("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function a_(i,t,e){let n=new WeakMap,r=new cn;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,m=n.get(o);if(m===void 0||m.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};m!==void 0&&m.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),E===!0&&(S=3);let v=o.attributes.position.count*S,x=1;v>t.maxTextureSize&&(x=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*x*4*d),_=new ya(b,v,x,d);_.type=vi,_.needsUpdate=!0;let M=S*4;for(let T=0;T<d;T++){let C=f[T],G=g[T],q=y[T],R=v*x*4*T;for(let U=0;U<C.count;U++){let X=U*M;u===!0&&(r.fromBufferAttribute(C,U),b[R+X+0]=r.x,b[R+X+1]=r.y,b[R+X+2]=r.z,b[R+X+3]=0),p===!0&&(r.fromBufferAttribute(G,U),b[R+X+4]=r.x,b[R+X+5]=r.y,b[R+X+6]=r.z,b[R+X+7]=0),E===!0&&(r.fromBufferAttribute(q,U),b[R+X+8]=r.x,b[R+X+9]=r.y,b[R+X+10]=r.z,b[R+X+11]=q.itemSize===4?r.w:1)}}m={count:d,texture:_,size:new Nt(v,x)},n.set(o,m),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let E=0;E<c.length;E++)u+=c[E];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function o_(i,t,e,n,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,m=t.get(c,d);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return m}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var l_={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function c_(i,t,e,n,r,s){let a=new si(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qe;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ce(h,d),u=new Wa(-1,1,1,-1,0,1),p=null,E=null,f=!1,g,y=null,S=[],v=!1;this.setSize=function(x,b){a.setSize(x,b),o!==null&&o.setSize(x,b),l!==null&&l.setSize(x,b);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(x,b)}},this.setEffects=function(x){S=x,v=S.length>0&&S[0].isRenderPass===!0;let b=a.width,_=a.height;S.length>0&&o===null&&(o=new si(b,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new si(b,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new qi(b,_),s===!0&&(c.format=er,c.type=Vr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){let T=S[P];T.setSize&&T.setSize(b,_),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(x,b){if(f||x.toneMapping===Ui&&S.length===0)return!1;if(y=b,b!==null){let _=b.width,M=b.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return v===!1&&x.setRenderTarget(a),g=x.toneMapping,x.toneMapping=Ui,!0},this.hasRenderPass=function(){return v},this.end=function(x,b){x.toneMapping=g,f=!0;let _=a,M=o;for(let P=0;P<S.length;P++){let T=S[P];T.enabled!==!1&&(T.render(x,M,_,b),T.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(p!==x.outputColorSpace||E!==x.toneMapping){p=x.outputColorSpace,E=x.toneMapping,d.defines={},Xe.getTransfer(p)===je&&(d.defines.SRGB_TRANSFER="");let P=l_[E];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,x.setRenderTarget(y),x.render(m,u),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Zd=new Jn,Jd=new qi(1,1),Kd=new Aa(1),$d=new ya,qd=new ol,jd=new wa,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mc(i,t){let e=Ad[t];e===void 0&&(e=new Int32Array(t),Ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),An(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),An(e,n)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),An(e,n)}}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function M_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function bc(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function w_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=bc(Jd):s=Zd,e.setTexture2D(t||s,r)}function T_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||qd,r)}function A_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=bc(Kd):s=jd,e.setTextureCube(t||s,r)}function R_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||$d,r)}function C_(i){switch(i){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function I_(i,t){i.uniform1fv(this.addr,t)}function P_(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function L_(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function D_(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function N_(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U_(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function F_(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O_(i,t){i.uniform1iv(this.addr,t)}function B_(i,t){i.uniform2iv(this.addr,t)}function z_(i,t){i.uniform3iv(this.addr,t)}function k_(i,t){i.uniform4iv(this.addr,t)}function G_(i,t){i.uniform1uiv(this.addr,t)}function V_(i,t){i.uniform2uiv(this.addr,t)}function H_(i,t){i.uniform3uiv(this.addr,t)}function W_(i,t){i.uniform4uiv(this.addr,t)}function X_(i,t,e){let n=this.cache,r=t.length,s=Mc(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=bc(Jd):a=Zd;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function Y_(i,t,e){let n=this.cache,r=t.length,s=Mc(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||qd,s[a])}function Z_(i,t,e){let n=this.cache,r=t.length,s=Mc(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bc(Kd):a=jd;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function J_(i,t,e){let n=this.cache,r=t.length,s=Mc(e,r);Tn(n,s)||(i.uniform1iv(this.addr,s),An(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||$d,s[a])}function K_(i){switch(i){case 5126:return I_;case 35664:return P_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return k_;case 5125:return G_;case 36294:return V_;case 36295:return H_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function Pd(i,t){i.seq.push(t),i.map[t.id]=t}function $_(i,t,e){let n=i.name,r=n.length;for(iu.lastIndex=0;;){let s=iu.exec(n),a=iu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Pd(e,c===void 0?new su(o,i,t):new au(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ou(o),Pd(e,d)),e=d}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$_(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};function Ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q_=37297,j_=0;function Q_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dd=new Ie;function tv(i){Xe._getMatrix(Dd,Xe.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Q_(i.getShaderSource(t),o)}else return s}function ev(i,t){let e=tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nv={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Ya]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Nh]:"Custom"};function iv(i,t){let e=nv[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xc=new rt;function rv(){Xe.getLuminanceCoefficients(xc);let i=xc.x.toFixed(4),t=xc.y.toFixed(4),e=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function av(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function no(i){return i!==""}function Ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(lv,cv)}function cv(i,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lu(e)}var hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(hv,uv)}function uv(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var fv={[Br]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function dv(i){return fv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pv={[ks]:"ENVMAP_MODE_REFRACTION"};function mv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gv={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[qf]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gv[i.combine]||"ENVMAP_BLENDING_NONE"}function vv(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mv(e),d=_v(e),m=sv(e),u=av(s),p=r.createProgram(),E,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(no).join(`
`),E.length>0&&(E+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(no).join(`
`),f.length>0&&(f+=`
`)):(E=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),f=[Bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Be.tonemapping_pars_fragment:"",e.toneMapping!==Ui?iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,ev("linearToOutputTexel",e.outputColorSpace),rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),a=lu(a),a=Ud(a,e),a=Fd(a,e),o=lu(o),o=Ud(o,e),o=Fd(o,e),a=Od(a),o=Od(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,E=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,f=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+E+a,S=g+f+o,v=Ld(r,r.VERTEX_SHADER,y),x=Ld(r,r.FRAGMENT_SHADER,S);r.attachShader(p,v),r.attachShader(p,x),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(p)||"",G=r.getShaderInfoLog(v)||"",q=r.getShaderInfoLog(x)||"",R=C.trim(),U=G.trim(),X=q.trim(),k=!0,N=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,v,x);else{let z=Nd(r,v,"vertex"),tt=Nd(r,x,"fragment");Se("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+z+`
`+tt)}else R!==""?be("WebGLProgram: Program Info Log:",R):(U===""||X==="")&&(N=!1);N&&(T.diagnostics={runnable:k,programLog:R,vertexShader:{log:U,prefix:E},fragmentShader:{log:X,prefix:f}})}r.deleteShader(v),r.deleteShader(x),_=new Vs(r,p),M=ov(r,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,q_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=x,this}var xv=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=xv++,this.code=t,this.usedTimes=0}};function yv(i){return i===yr||i===ja||i===Qa}function Mv(i,t,e,n,r,s){let a=new Rs,o=new cu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,P,T,C,G){let q=T.fog,R=C.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||U,X),N=m[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&be("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let tt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,K=tt!==void 0?tt.length:0,at=0;R.morphAttributes.position!==void 0&&(at=1),R.morphAttributes.normal!==void 0&&(at=2),R.morphAttributes.color!==void 0&&(at=3);let ft,W,I,$;if(N){let Qt=Oi[N];ft=Qt.vertexShader,W=Qt.fragmentShader}else{ft=_.vertexShader,W=_.fragmentShader;let Qt=o.getVertexShaderStage(_),We=o.getFragmentShaderStage(_);o.update(_,Qt,We),I=Qt.id,$=We.id}let et=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),lt=C.isInstancedMesh===!0,yt=C.isBatchedMesh===!0,ct=!!_.map,Dt=!!_.matcap,J=!!k,L=J&&k.isPMREMTexture===!0,O=!!_.aoMap,A=!!_.lightMap,V=!!_.bumpMap&&_.wireframe===!1,Q=!!_.normalMap,mt=!!_.displacementMap,vt=!!_.emissiveMap,wt=!!_.metalnessMap,Ut=!!_.roughnessMap,Lt=_.anisotropy>0,j=_.clearcoat>0,Pe=_.diffuseRoughness>0,Gt=_.dispersion>0,jt=_.retroreflectivity>0,Ot=_.iridescence>0,Ze=_.sheen>0,ce=_.transmission>0,xe=Lt&&!!_.anisotropyMap,Y=j&&!!_.clearcoatMap,D=j&&!!_.clearcoatNormalMap,gt=j&&!!_.clearcoatRoughnessMap,Bt=Pe&&!!_.diffuseRoughnessMap,Rt=Ot&&!!_.iridescenceMap,Yt=Ot&&!!_.iridescenceThicknessMap,$t=Ze&&!!_.sheenColorMap,Et=Ze&&!!_.sheenRoughnessMap,At=!!_.specularMap,Wt=!!_.specularColorMap,st=!!_.specularIntensityMap,bt=ce&&!!_.transmissionMap,Mt=ce&&!!_.thicknessMap,Vt=!!_.gradientMap,Ft=!!_.alphaMap,Xt=_.alphaTest>0,fe=!!_.alphaHash,Le=!!_.extensions,zt=Ui;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(zt=i.toneMapping);let ge=L?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,De={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:W,defines:_.defines,customVertexShaderID:I,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:yt,batchingColor:yt&&C._colorsTexture!==null,instancing:lt,instancingColor:lt&&C.instanceColor!==null,instancingMorph:lt&&C.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ct,matcap:Dt,envMap:J,envMapMode:J&&k.mapping,envMapPMREM:L,envMapMaxLod:L?ge.length-1:null,envMapSize:L?ge[0].width:null,aoMap:O,lightMap:A,bumpMap:V,normalMap:Q,displacementMap:mt,emissiveMap:vt,normalMapObjectSpace:Q&&_.normalMapType===td,normalMapTangentSpace:Q&&_.normalMapType===to,packedNormalMap:Q&&_.normalMapType===to&&yv(_.normalMap.format),metalnessMap:wt,roughnessMap:Ut,anisotropy:Lt,anisotropyMap:xe,clearcoat:j,clearcoatMap:Y,clearcoatNormalMap:D,clearcoatRoughnessMap:gt,diffuseRoughness:Pe,diffuseRoughnessMap:Bt,dispersion:Gt,retroreflection:jt,iridescence:Ot,iridescenceMap:Rt,iridescenceThicknessMap:Yt,sheen:Ze,sheenColorMap:$t,sheenRoughnessMap:Et,specularMap:At,specularColorMap:Wt,specularIntensityMap:st,transmission:ce,transmissionMap:bt,thicknessMap:Mt,gradientMap:Vt,opaque:_.transparent===!1&&_.blending===zs&&_.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Xt,alphaHash:fe,combine:_.combine,mapUv:ct&&u(_.map.channel),aoMapUv:O&&u(_.aoMap.channel),lightMapUv:A&&u(_.lightMap.channel),bumpMapUv:V&&u(_.bumpMap.channel),normalMapUv:Q&&u(_.normalMap.channel),displacementMapUv:mt&&u(_.displacementMap.channel),emissiveMapUv:vt&&u(_.emissiveMap.channel),metalnessMapUv:wt&&u(_.metalnessMap.channel),roughnessMapUv:Ut&&u(_.roughnessMap.channel),anisotropyMapUv:xe&&u(_.anisotropyMap.channel),clearcoatMapUv:Y&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:D&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Bt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:Rt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:Et&&u(_.sheenRoughnessMap.channel),specularMapUv:At&&u(_.specularMap.channel),specularColorMapUv:Wt&&u(_.specularColorMap.channel),specularIntensityMapUv:st&&u(_.specularIntensityMap.channel),transmissionMapUv:bt&&u(_.transmissionMap.channel),thicknessMapUv:Mt&&u(_.thicknessMap.channel),alphaMapUv:Ft&&u(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Q||Lt),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(ct||Ft),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Q===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:it,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:at,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:G.filter(Qt=>Qt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:ct&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===je,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Me,flipSided:_.side===Bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function E(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(f(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function f(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let M=m[_.type],P;if(M){let T=Oi[M];P=xd.clone(T.uniforms)}else P=_.uniforms;return P}function S(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new vv(i,M,_,r),c.push(P),h.set(M,P)),P}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function x(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:E,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:x,programs:c,dispose:b}}function bv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(m){let u=0;return m.isInstancedMesh&&(u+=2),m.isSkinnedMesh&&(u+=1),u}function o(m,u,p,E,f,g){let y=i[t];return y===void 0?(y={id:m.id,object:m,geometry:u,material:p,materialVariant:a(m),groupOrder:E,renderOrder:m.renderOrder,z:f,group:g},i[t]=y):(y.id=m.id,y.object=m,y.geometry=u,y.material=p,y.materialVariant=a(m),y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=f,y.group=g),t++,y}function l(m,u,p,E,f,g,y){y.reversedDepth===!0&&(f=-f);let S=o(m,u,p,E,f,g);p.transmission>0?n.push(S):p.transparent===!0?r.push(S):e.push(S)}function c(m,u,p,E,f,g){let y=o(m,u,p,E,f,g);p.transmission>0?n.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function h(m,u){e.length>1&&e.sort(m||Sv),n.length>1&&n.sort(u||zd),r.length>1&&r.sort(u||zd)}function d(){for(let m=t,u=i.length;m<u;m++){let p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function Ev(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new kd,i.set(n,[a])):r>=s.length?(a=new kd,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new de};break;case"SpotLight":e={position:new rt,direction:new rt,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function Tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Av=0;function Rv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){let t=new wv,e=Tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new rt);let r=new rt,s=new nn,a=new nn;function o(c){let h=0,d=0,m=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let u=0,p=0,E=0,f=0,g=0,y=0,S=0,v=0,x=0,b=0,_=0,M=0,P=0,T=0;c.sort(Rv);for(let G=0,q=c.length;G<q;G++){let R=c[G],U=R.color,X=R.intensity,k=R.distance,N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===yr?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*X,d+=U.g*X,m+=U.b*X;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],X);T++}else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,K=e.get(R);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=N;let at=tt.getViewportCount();for(let ft=0;ft<at;ft++)n.sunShadowMatrix[E+ft]=tt.getMatrix(ft),n.sunShadowCascade[E+ft]=tt._cascadeData[ft];E+=at,p++}n.sun[u]=z,u++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,K=e.get(R);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=z,f++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(U).multiplyScalar(X),z.distance=k,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[y]=z;let tt=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,tt.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[y]=tt.matrix,R.castShadow){let K=e.get(R);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=N,_++}y++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(U).multiplyScalar(X),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=z,S++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let tt=R.shadow,K=e.get(R);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,K.shadowCameraNear=tt.camera.near,K.shadowCameraFar=tt.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(X),z.groundColor.copy(R.groundColor).multiplyScalar(X),n.hemi[v]=z,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=m;let C=n.hash;(C.sunLength!==u||C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==x||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=f,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,C.sunLength=u,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=x,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=T,n.version=Av++)}function l(c,h){let d=0,m=0,u=0,p=0,E=0,f=0,g=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let x=n.sun[d];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let x=n.directional[m];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),m++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let x=n.rectArea[E];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),E++}else if(v.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let x=n.hemi[f];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let t=new Cv(i),e=[],n=[],r=[];function s(d){h.camera=d,e.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),r.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iv(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Gd(i),t.set(r,[o])):s>=a.length?(o=new Gd(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],Nv=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],Vd=new nn,eo=new rt,ru=new rt;function Uv(i,t,e){let n=new fr,r=new Nt,s=new Nt,a=new cn,o=new vl,l=new xl,c={},h=e.maxTextureSize,d={[xr]:Bn,[Bn]:xr,[Me]:Me},m=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),u=m.clone();u.defines.HORIZONTAL_PASS=1;let p=new Qe;p.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Ce(p,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let g=this.type;this.render=function(b,_,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Pf&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let P=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),G=i.state;G.setBlending(zr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=g!==this.type;q&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=b.length;R<U;R++){let X=b[R],k=X.shadow;if(k===void 0){be("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let N=k.getFrameExtents();r.multiply(N),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/N.x),r.x=s.x*N.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/N.y),r.y=s.y*N.y,k.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=z,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Bs){if(X.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new si(r.x,r.y,{format:yr,type:Ti,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new qi(r.x,r.y,vi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Ki,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In}else X.isPointLight?(k.map=new io(r.x),k.map.depthTexture=new Aa(r.x,wi)):(k.map=new si(r.x,r.y),k.map.depthTexture=new qi(r.x,r.y,wi)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Ki,this.type===Br?(k.map.depthTexture.compareFunction=z?Xh:Wh,k.map.depthTexture.minFilter=Zn,k.map.depthTexture.magFilter=Zn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,M);let K=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let at=0;at<tt;at++){let ft=k.getCamera(at);if(X.isPointLight){let W=k.camera,I=k.matrix,$=X.distance||W.far;$!==W.far&&(W.far=$,W.updateProjectionMatrix()),eo.setFromMatrixPosition(X.matrixWorld),W.position.copy(eo),ru.copy(W.position),ru.add(Dv[at]),W.up.copy(Nv[at]),W.lookAt(ru),W.updateMatrixWorld(),I.makeTranslation(-eo.x,-eo.y,-eo.z),Vd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vd,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,at),i.clear();else{at===0&&(i.setRenderTarget(k.map),i.clear());let W=k.getViewport(at);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),G.viewport(a)}n=k.getFrustum(at),v(_,M,ft,X,K,this.type)}k.isPointLightShadow!==!0&&this.type===Bs&&y(k,M),k.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(P,T,C)};function y(b,_){let M=t.update(E);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new si(r.x,r.y,{format:yr,type:Ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),m.uniforms.shadow_pass.value=b.map.depthTexture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,M,m,E,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,M,u,E,null)}function S(b,_,M,P){let T=null,C=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=T.uuid,q=_.uuid,R=c[G];R===void 0&&(R={},c[G]=R);let U=R[q];U===void 0&&(U=T.clone(),R[q]=U,_.addEventListener("dispose",x)),T=U}if(T.visible=_.visible,T.wireframe=_.wireframe,P===Bs?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let G=i.properties.get(T);G.light=M}return T}function v(b,_,M,P,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Bs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let R=t.update(b),U=b.material;if(Array.isArray(U)){let X=R.groups;for(let k=0,N=X.length;k<N;k++){let z=X[k],tt=U[z.materialIndex];if(tt&&tt.visible){let K=S(b,tt,P,C);b.onBeforeShadow(i,b,_,M,R,K,z),i.renderBufferDirect(M,null,R,K,b,z),b.onAfterShadow(i,b,_,M,R,K,z)}}}else if(U.visible){let X=S(b,U,P,C);b.onBeforeShadow(i,b,_,M,R,X,null),i.renderBufferDirect(M,null,R,X,b,null),b.onAfterShadow(i,b,_,M,R,X,null)}}let q=b.children;for(let R=0,U=q.length;R<U;R++)v(q[R],_,M,P,T,C)}function x(b){b.target.removeEventListener("dispose",x);for(let M in c){let P=c[M],T=b.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Fv(i,t){function e(){let st=!1,bt=new cn,Mt=null,Vt=new cn(0,0,0,0);return{setMask:function(Ft){Mt!==Ft&&!st&&(i.colorMask(Ft,Ft,Ft,Ft),Mt=Ft)},setLocked:function(Ft){st=Ft},setClear:function(Ft,Xt,fe,Le,zt){zt===!0&&(Ft*=Le,Xt*=Le,fe*=Le),bt.set(Ft,Xt,fe,Le),Vt.equals(bt)===!1&&(i.clearColor(Ft,Xt,fe,Le),Vt.copy(bt))},reset:function(){st=!1,Mt=null,Vt.set(-1,0,0,0)}}}function n(){let st=!1,bt=!1,Mt=null,Vt=null,Ft=null;return{setReversed:function(Xt){if(bt!==Xt){let fe=t.get("EXT_clip_control");Xt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),bt=Xt;let Le=Ft;Ft=null,this.setClear(Le)}},getReversed:function(){return bt},setTest:function(Xt){Xt?it(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Xt){Mt!==Xt&&!st&&(i.depthMask(Xt),Mt=Xt)},setFunc:function(Xt){if(bt&&(Xt=ud[Xt]),Vt!==Xt){switch(Xt){case $o:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=Xt}},setLocked:function(Xt){st=Xt},setClear:function(Xt){Ft!==Xt&&(Ft=Xt,bt&&(Xt=1-Xt),i.clearDepth(Xt))},reset:function(){st=!1,Mt=null,Vt=null,Ft=null,bt=!1}}}function r(){let st=!1,bt=null,Mt=null,Vt=null,Ft=null,Xt=null,fe=null,Le=null,zt=null;return{setTest:function(ge){st||(ge?it(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ge){bt!==ge&&!st&&(i.stencilMask(ge),bt=ge)},setFunc:function(ge,De,Qt){(Mt!==ge||Vt!==De||Ft!==Qt)&&(i.stencilFunc(ge,De,Qt),Mt=ge,Vt=De,Ft=Qt)},setOp:function(ge,De,Qt){(Xt!==ge||fe!==De||Le!==Qt)&&(i.stencilOp(ge,De,Qt),Xt=ge,fe=De,Le=Qt)},setLocked:function(ge){st=ge},setClear:function(ge){zt!==ge&&(i.clearStencil(ge),zt=ge)},reset:function(){st=!1,bt=null,Mt=null,Vt=null,Ft=null,Xt=null,fe=null,Le=null,zt=null}}}let s=new e,a=new n,o=new r,l={},c=new WeakMap,h={},d={},m={},u=new WeakMap,p=[],E=null,f=!1,g=null,y=null,S=null,v=null,x=null,b=null,_=null,M=new de(0,0,0),P=0,T=!1,C=null,G=null,q=null,R=null,U=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,N=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=N>=2);let tt=null,K={},at=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),W=new cn().fromArray(at),I=new cn().fromArray(ft);function $(st,bt,Mt,Vt){let Ft=new Uint8Array(4),Xt=i.createTexture();i.bindTexture(st,Xt),i.texParameteri(st,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(st,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<Mt;fe++)st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(bt+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Xt}let et={};et[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(bs),V(!1),Q(wh),it(i.CULL_FACE),O(zr);function it(st){h[st]!==!0&&(i.enable(st),h[st]=!0)}function lt(st){h[st]!==!1&&(i.disable(st),h[st]=!1)}function yt(st,bt){return m[st]!==bt?(i.bindFramebuffer(st,bt),m[st]=bt,st===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=bt),st===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function ct(st,bt){let Mt=p,Vt=!1;if(st){Mt=u.get(bt),Mt===void 0&&(Mt=[],u.set(bt,Mt));let Ft=st.textures;if(Mt.length!==Ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Xt=0,fe=Ft.length;Xt<fe;Xt++)Mt[Xt]=i.COLOR_ATTACHMENT0+Xt;Mt.length=Ft.length,Vt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Mt)}function Dt(st){return E!==st?(i.useProgram(st),E=st,!0):!1}let J={[kr]:i.FUNC_ADD,[Df]:i.FUNC_SUBTRACT,[Nf]:i.FUNC_REVERSE_SUBTRACT};J[Uf]=i.MIN,J[Ff]=i.MAX;let L={[Of]:i.ZERO,[Bf]:i.ONE,[zf]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Vf]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(st,bt,Mt,Vt,Ft,Xt,fe,Le,zt,ge){if(st===zr){f===!0&&(lt(i.BLEND),f=!1);return}if(f===!1&&(it(i.BLEND),f=!0),st!==Lf){if(st!==g||ge!==T){if((y!==kr||x!==kr)&&(i.blendEquation(i.FUNC_ADD),y=kr,x=kr),ge)switch(st){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",st);break}else switch(st){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",st);break}S=null,v=null,b=null,_=null,M.set(0,0,0),P=0,g=st,T=ge}return}Ft=Ft||bt,Xt=Xt||Mt,fe=fe||Vt,(bt!==y||Ft!==x)&&(i.blendEquationSeparate(J[bt],J[Ft]),y=bt,x=Ft),(Mt!==S||Vt!==v||Xt!==b||fe!==_)&&(i.blendFuncSeparate(L[Mt],L[Vt],L[Xt],L[fe]),S=Mt,v=Vt,b=Xt,_=fe),(Le.equals(M)===!1||zt!==P)&&(i.blendColor(Le.r,Le.g,Le.b,zt),M.copy(Le),P=zt),g=st,T=!1}function A(st,bt){st.side===Me?lt(i.CULL_FACE):it(i.CULL_FACE);let Mt=st.side===Bn;bt&&(Mt=!Mt),V(Mt),st.blending===zs&&st.transparent===!1?O(zr):O(st.blending,st.blendEquation,st.blendSrc,st.blendDst,st.blendEquationAlpha,st.blendSrcAlpha,st.blendDstAlpha,st.blendColor,st.blendAlpha,st.premultipliedAlpha),a.setFunc(st.depthFunc),a.setTest(st.depthTest),a.setMask(st.depthWrite),s.setMask(st.colorWrite);let Vt=st.stencilWrite;o.setTest(Vt),Vt&&(o.setMask(st.stencilWriteMask),o.setFunc(st.stencilFunc,st.stencilRef,st.stencilFuncMask),o.setOp(st.stencilFail,st.stencilZFail,st.stencilZPass)),vt(st.polygonOffset,st.polygonOffsetFactor,st.polygonOffsetUnits),st.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(st){C!==st&&(st?i.frontFace(i.CW):i.frontFace(i.CCW),C=st)}function Q(st){st!==Cf?(it(i.CULL_FACE),st!==G&&(st===wh?i.cullFace(i.BACK):st===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),G=st}function mt(st){st!==q&&(k&&i.lineWidth(st),q=st)}function vt(st,bt,Mt){st?(it(i.POLYGON_OFFSET_FILL),(R!==bt||U!==Mt)&&(R=bt,U=Mt,a.getReversed()&&(bt=-bt,Mt=-Mt),i.polygonOffset(bt,Mt))):lt(i.POLYGON_OFFSET_FILL)}function wt(st){st?it(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Ut(st){st===void 0&&(st=i.TEXTURE0+X-1),tt!==st&&(i.activeTexture(st),tt=st)}function Lt(st,bt,Mt){Mt===void 0&&(tt===null?Mt=i.TEXTURE0+X-1:Mt=tt);let Vt=K[Mt];Vt===void 0&&(Vt={type:void 0,texture:void 0},K[Mt]=Vt),(Vt.type!==st||Vt.texture!==bt)&&(tt!==Mt&&(i.activeTexture(Mt),tt=Mt),i.bindTexture(st,bt||et[st]),Vt.type=st,Vt.texture=bt)}function j(){let st=K[tt];st!==void 0&&st.type!==void 0&&(i.bindTexture(st.type,null),st.type=void 0,st.texture=void 0)}function Pe(){try{i.compressedTexImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function jt(){try{i.texSubImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function xe(){try{i.texStorage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function Y(){try{i.texStorage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function D(){try{i.texImage2D(...arguments)}catch(st){Se("WebGLState:",st)}}function gt(){try{i.texImage3D(...arguments)}catch(st){Se("WebGLState:",st)}}function Bt(st){return d[st]!==void 0?d[st]:i.getParameter(st)}function Rt(st,bt){d[st]!==bt&&(i.pixelStorei(st,bt),d[st]=bt)}function Yt(st){W.equals(st)===!1&&(i.scissor(st.x,st.y,st.z,st.w),W.copy(st))}function $t(st){I.equals(st)===!1&&(i.viewport(st.x,st.y,st.z,st.w),I.copy(st))}function Et(st,bt){let Mt=c.get(bt);Mt===void 0&&(Mt=new WeakMap,c.set(bt,Mt));let Vt=Mt.get(st);Vt===void 0&&(Vt=i.getUniformBlockIndex(bt,st.name),i.uniformBlockBinding(bt,Vt,Vt),Mt.set(st,Vt))}function At(st,bt,Mt){let Ft=c.get(bt).get(st);l[Ft]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Mt),l[Ft]=Mt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,K={},m={},l={},u=new WeakMap,p=[],E=null,f=!1,g=null,y=null,S=null,v=null,x=null,b=null,_=null,M=new de(0,0,0),P=0,T=!1,C=null,G=null,q=null,R=null,U=null,W.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:it,disable:lt,bindFramebuffer:yt,drawBuffers:ct,useProgram:Dt,setBlending:O,setMaterial:A,setFlipSided:V,setCullFace:Q,setLineWidth:mt,setPolygonOffset:vt,setScissorTest:wt,activeTexture:Ut,bindTexture:Lt,unbindTexture:j,compressedTexImage2D:Pe,compressedTexImage3D:Gt,texImage2D:D,texImage3D:gt,pixelStorei:Rt,getParameter:Bt,updateUBOMapping:Et,uniformBlockBinding:At,texStorage2D:xe,texStorage3D:Y,texSubImage2D:jt,texSubImage3D:Ot,compressedTexSubImage2D:Ze,compressedTexSubImage3D:ce,scissor:Yt,viewport:$t,reset:Wt}}function Ov(i,t,e,n,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,d=new Set,m,u=new WeakMap,p=new Set,E=new FinalizationRegistry(Y=>p.delete(Y)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,D){return f?new OffscreenCanvas(Y,D):xa("canvas")}function y(Y,D,gt){let Bt=1,Rt=xe(Y);if((Rt.width>gt||Rt.height>gt)&&(Bt=gt/Math.max(Rt.width,Rt.height)),Bt<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Yt=Math.floor(Bt*Rt.width),$t=Math.floor(Bt*Rt.height);m===void 0&&(m=g(Yt,$t));let Et=D?g(Yt,$t):m;return Et.width=Yt,Et.height=$t,Et.getContext("2d").drawImage(Y,0,0,Yt,$t),be("WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+Yt+"x"+$t+")."),Et}else return"data"in Y&&be("WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),Y;return Y}function S(Y){return Y.generateMipmaps}function v(Y){i.generateMipmap(Y)}function x(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(Y,D,gt,Bt,Rt,Yt=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let $t;Bt&&($t=t.get("EXT_texture_norm16"),$t||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=D;if(D===i.RED&&(gt===i.FLOAT&&(Et=i.R32F),gt===i.HALF_FLOAT&&(Et=i.R16F),gt===i.UNSIGNED_BYTE&&(Et=i.R8),gt===i.UNSIGNED_SHORT&&$t&&(Et=$t.R16_EXT),gt===i.SHORT&&$t&&(Et=$t.R16_SNORM_EXT)),D===i.RED_INTEGER&&(gt===i.UNSIGNED_BYTE&&(Et=i.R8UI),gt===i.UNSIGNED_SHORT&&(Et=i.R16UI),gt===i.UNSIGNED_INT&&(Et=i.R32UI),gt===i.BYTE&&(Et=i.R8I),gt===i.SHORT&&(Et=i.R16I),gt===i.INT&&(Et=i.R32I)),D===i.RG&&(gt===i.FLOAT&&(Et=i.RG32F),gt===i.HALF_FLOAT&&(Et=i.RG16F),gt===i.UNSIGNED_BYTE&&(Et=i.RG8),gt===i.UNSIGNED_SHORT&&$t&&(Et=$t.RG16_EXT),gt===i.SHORT&&$t&&(Et=$t.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(gt===i.UNSIGNED_BYTE&&(Et=i.RG8UI),gt===i.UNSIGNED_SHORT&&(Et=i.RG16UI),gt===i.UNSIGNED_INT&&(Et=i.RG32UI),gt===i.BYTE&&(Et=i.RG8I),gt===i.SHORT&&(Et=i.RG16I),gt===i.INT&&(Et=i.RG32I)),D===i.RGB_INTEGER&&(gt===i.UNSIGNED_BYTE&&(Et=i.RGB8UI),gt===i.UNSIGNED_SHORT&&(Et=i.RGB16UI),gt===i.UNSIGNED_INT&&(Et=i.RGB32UI),gt===i.BYTE&&(Et=i.RGB8I),gt===i.SHORT&&(Et=i.RGB16I),gt===i.INT&&(Et=i.RGB32I)),D===i.RGBA_INTEGER&&(gt===i.UNSIGNED_BYTE&&(Et=i.RGBA8UI),gt===i.UNSIGNED_SHORT&&(Et=i.RGBA16UI),gt===i.UNSIGNED_INT&&(Et=i.RGBA32UI),gt===i.BYTE&&(Et=i.RGBA8I),gt===i.SHORT&&(Et=i.RGBA16I),gt===i.INT&&(Et=i.RGBA32I)),D===i.RGB&&(gt===i.UNSIGNED_SHORT&&$t&&(Et=$t.RGB16_EXT),gt===i.SHORT&&$t&&(Et=$t.RGB16_SNORM_EXT),gt===i.UNSIGNED_INT_5_9_9_9_REV&&(Et=i.RGB9_E5),gt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Et=i.R11F_G11F_B10F)),D===i.RGBA){let At=Yt?va:Xe.getTransfer(Rt);gt===i.FLOAT&&(Et=i.RGBA32F),gt===i.HALF_FLOAT&&(Et=i.RGBA16F),gt===i.UNSIGNED_BYTE&&(Et=At===je?i.SRGB8_ALPHA8:i.RGBA8),gt===i.UNSIGNED_SHORT&&$t&&(Et=$t.RGBA16_EXT),gt===i.SHORT&&$t&&(Et=$t.RGBA16_SNORM_EXT),gt===i.UNSIGNED_SHORT_4_4_4_4&&(Et=i.RGBA4),gt===i.UNSIGNED_SHORT_5_5_5_1&&(Et=i.RGB5_A1)}return(Et===i.R16F||Et===i.R32F||Et===i.RG16F||Et===i.RG32F||Et===i.RGBA16F||Et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function _(Y,D){let gt;return Y?D===null||D===wi||D===Vr?gt=i.DEPTH24_STENCIL8:D===vi?gt=i.DEPTH32F_STENCIL8:D===Gs&&(gt=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===wi||D===Vr?gt=i.DEPTH_COMPONENT24:D===vi?gt=i.DEPTH_COMPONENT32F:D===Gs&&(gt=i.DEPTH_COMPONENT16),gt}function M(Y,D){return S(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==In&&Y.minFilter!==Zn?Math.log2(Math.max(D.width,D.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?D.mipmaps.length:1}function P(Y){let D=new WeakRef(Y);n.get(Y).__ref=D,p.add(D),E.register(Y,D,D)}function T(Y){let D=n.get(Y).__ref;D!==void 0&&(p.delete(D),E.unregister(D))}function C(Y){q(Y.target)}function G(Y){R(Y.target)}function q(Y){Y.removeEventListener("dispose",C),T(Y),X(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&d.delete(Y)}function R(Y){Y.removeEventListener("dispose",G),T(Y),N(Y)}function U(){for(let Y of p){let D=Y.deref();D!==void 0&&(D.isRenderTarget===!0?R(D):q(D))}p.clear(),d.clear()}function X(Y){let D=n.get(Y);if(D.__webglInit===void 0)return;let gt=Y.source,Bt=u.get(gt);if(Bt){let Rt=Bt[D.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&k(Y),Object.keys(Bt).length===0&&u.delete(gt)}n.remove(Y)}function k(Y){let D=n.get(Y);i.deleteTexture(D.__webglTexture);let gt=Y.source,Bt=u.get(gt);delete Bt[D.__cacheKey],a.memory.textures--}function N(Y){let D=n.get(Y);D.__depthDisposeCallback&&D.__depthDisposeCallback();let gt=Y.depthTexture;if(gt&&gt.renderTarget===Y&&q(gt),Y.isWebGLCubeRenderTarget)for(let Rt=0;Rt<6;Rt++){if(Array.isArray(D.__webglFramebuffer[Rt]))for(let Yt=0;Yt<D.__webglFramebuffer[Rt].length;Yt++)i.deleteFramebuffer(D.__webglFramebuffer[Rt][Yt]);else i.deleteFramebuffer(D.__webglFramebuffer[Rt]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[Rt])}else{if(Array.isArray(D.__webglFramebuffer))for(let Rt=0;Rt<D.__webglFramebuffer.length;Rt++)i.deleteFramebuffer(D.__webglFramebuffer[Rt]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Rt=0;Rt<D.__webglColorRenderbuffer.length;Rt++)D.__webglColorRenderbuffer[Rt]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[Rt]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Bt=Y.textures;for(let Rt=0,Yt=Bt.length;Rt<Yt;Rt++){let $t=n.get(Bt[Rt]);$t.__webglTexture&&(i.deleteTexture($t.__webglTexture),a.memory.textures--),n.remove(Bt[Rt])}n.remove(Y)}let z=0;function tt(){z=0}function K(){return z}function at(Y){z=Y}function ft(){let Y=z;return Y>=r.maxTextures&&be("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,Y}function W(Y){let D=[];return D.push(Y.wrapS),D.push(Y.wrapT),D.push(Y.wrapR||0),D.push(Y.magFilter),D.push(Y.minFilter),D.push(Y.anisotropy),D.push(Y.internalFormat),D.push(Y.format),D.push(Y.type),D.push(Y.generateMipmaps),D.push(Y.mipmapsAutoUpdate),D.push(Y.premultiplyAlpha),D.push(Y.flipY),D.push(Y.unpackAlignment),D.push(Y.colorSpace),D.join()}function I(Y,D){let gt=n.get(Y);if(Y.isVideoTexture&&Ze(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&gt.__version!==Y.version){let Bt=Y.image;if(Bt===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Bt.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{A(gt,Y,D);return}}else Y.isExternalTexture&&(gt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture,i.TEXTURE0+D)}function $(Y,D){let gt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&gt.__version!==Y.version){A(gt,Y,D);return}else Y.isExternalTexture&&(gt.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,gt.__webglTexture,i.TEXTURE0+D)}function et(Y,D){let gt=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&gt.__version!==Y.version){A(gt,Y,D);return}e.bindTexture(i.TEXTURE_3D,gt.__webglTexture,i.TEXTURE0+D)}function it(Y,D){let gt=n.get(Y);if(Y.version>0&&gt.__version!==Y.version){V(gt,Y,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture,i.TEXTURE0+D)}let lt={[Ss]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},yt={[In]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[Za]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Nl]:i.LINEAR_MIPMAP_NEAREST,[tr]:i.LINEAR_MIPMAP_LINEAR},ct={[nd]:i.NEVER,[Yh]:i.ALWAYS,[id]:i.LESS,[Wh]:i.LEQUAL,[rd]:i.EQUAL,[Xh]:i.GEQUAL,[sd]:i.GREATER,[ad]:i.NOTEQUAL};function Dt(Y,D){if(D.type===vi&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Zn||D.magFilter===Nl||D.magFilter===Za||D.magFilter===tr||D.minFilter===Zn||D.minFilter===Nl||D.minFilter===Za||D.minFilter===tr)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,lt[D.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,lt[D.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,lt[D.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,yt[D.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,yt[D.minFilter]),D.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,ct[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===In||D.minFilter!==Za&&D.minFilter!==tr||D.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function J(Y,D){let gt=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,D.addEventListener("dispose",C),P(D));let Bt=D.source,Rt=u.get(Bt);Rt===void 0&&(Rt={},u.set(Bt,Rt));let Yt=W(D);if(Yt!==Y.__cacheKey){Rt[Yt]===void 0&&(Rt[Yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,gt=!0),Rt[Yt].usedTimes++;let $t=Rt[Y.__cacheKey];$t!==void 0&&(Rt[Y.__cacheKey].usedTimes--,$t.usedTimes===0&&k(D)),Y.__cacheKey=Yt,Y.__webglTexture=Rt[Yt].texture}return gt}function L(Y,D,gt){return Math.floor(Math.floor(Y/gt)/D)}function O(Y,D,gt,Bt){let Yt=Y.updateRanges;if(Yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,gt,Bt,D.data);else{Yt.sort((st,bt)=>st.start-bt.start);let $t=0;for(let st=1;st<Yt.length;st++){let bt=Yt[$t],Mt=Yt[st],Vt=bt.start+bt.count,Ft=L(Mt.start,D.width,4),Xt=L(bt.start,D.width,4);Mt.start<=Vt+1&&Ft===Xt&&L(Mt.start+Mt.count-1,D.width,4)===Ft?bt.count=Math.max(bt.count,Mt.start+Mt.count-bt.start):(++$t,Yt[$t]=Mt)}Yt.length=$t+1;let Et=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),Wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let st=0,bt=Yt.length;st<bt;st++){let Mt=Yt[st],Vt=Math.floor(Mt.start/4),Ft=Math.ceil(Mt.count/4),Xt=Vt%D.width,fe=Math.floor(Vt/D.width),Le=Ft,zt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,fe),e.texSubImage2D(i.TEXTURE_2D,0,Xt,fe,Le,zt,gt,Bt,D.data)}Y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function A(Y,D,gt){let Bt=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Bt=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Bt=i.TEXTURE_3D);let Rt=J(Y,D),Yt=D.source;e.bindTexture(Bt,Y.__webglTexture,i.TEXTURE0+gt);let $t=n.get(Yt);if(Yt.version!==$t.__version||Rt===!0){if(e.activeTexture(i.TEXTURE0+gt),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let zt=Xe.getPrimaries(Xe.workingColorSpace),ge=D.colorSpace===nr?null:Xe.getPrimaries(D.colorSpace),De=D.colorSpace===nr||zt===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let At=y(D.image,!1,r.maxTextureSize);At=ce(D,At);let Wt=s.convert(D.format,D.colorSpace),st=s.convert(D.type),bt=b(D.internalFormat,Wt,st,D.normalized,D.colorSpace,D.isVideoTexture);Dt(Bt,D);let Mt,Vt=D.mipmaps,Ft=D.isVideoTexture!==!0,Xt=$t.__version===void 0||Rt===!0,fe=Yt.dataReady,Le=M(D,At);if(D.isDepthTexture)bt=_(D.format===er,D.type),Xt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,bt,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,bt,At.width,At.height,0,Wt,st,null));else if(D.isDataTexture)if(Vt.length>0){Ft&&Xt&&e.texStorage2D(i.TEXTURE_2D,Le,bt,Vt[0].width,Vt[0].height);for(let zt=0,ge=Vt.length;zt<ge;zt++)Mt=Vt[zt],Ft?fe&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Mt.width,Mt.height,Wt,st,Mt.data):e.texImage2D(i.TEXTURE_2D,zt,bt,Mt.width,Mt.height,0,Wt,st,Mt.data);D.generateMipmaps=!1}else Ft?(Xt&&e.texStorage2D(i.TEXTURE_2D,Le,bt,At.width,At.height),fe&&O(D,At,Wt,st)):e.texImage2D(i.TEXTURE_2D,0,bt,At.width,At.height,0,Wt,st,At.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ft&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Le,bt,Vt[0].width,Vt[0].height,At.depth);for(let zt=0,ge=Vt.length;zt<ge;zt++)if(Mt=Vt[zt],D.format!==Ai)if(Wt!==null)if(Ft){if(fe)if(D.layerUpdates.size>0){let De=nu(Mt.width,Mt.height,D.format,D.type);for(let Qt of D.layerUpdates){let We=Mt.data.subarray(Qt*De/Mt.data.BYTES_PER_ELEMENT,(Qt+1)*De/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,Qt,Mt.width,Mt.height,1,Wt,We)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Mt.width,Mt.height,At.depth,Wt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,bt,Mt.width,Mt.height,At.depth,0,Mt.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?fe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Mt.width,Mt.height,At.depth,Wt,st,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,bt,Mt.width,Mt.height,At.depth,0,Wt,st,Mt.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Ft&&Xt&&e.texStorage2D(i.TEXTURE_2D,Le,bt,Vt[0].width,Vt[0].height);for(let zt=0,ge=Vt.length;zt<ge;zt++)Mt=Vt[zt],D.format!==Ai?Wt!==null?Ft?fe&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,Mt.width,Mt.height,Wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,bt,Mt.width,Mt.height,0,Mt.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?fe&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Mt.width,Mt.height,Wt,st,Mt.data):e.texImage2D(i.TEXTURE_2D,zt,bt,Mt.width,Mt.height,0,Wt,st,Mt.data)}else if(D.isDataArrayTexture)if(Ft){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Le,bt,At.width,At.height,At.depth),fe)if(D.layerUpdates.size>0){let zt=nu(At.width,At.height,D.format,D.type);for(let ge of D.layerUpdates){let De=At.data.subarray(ge*zt/At.data.BYTES_PER_ELEMENT,(ge+1)*zt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,At.width,At.height,1,Wt,st,De)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Wt,st,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,At.width,At.height,At.depth,0,Wt,st,At.data);else if(D.isData3DTexture)Ft?(Xt&&e.texStorage3D(i.TEXTURE_3D,Le,bt,At.width,At.height,At.depth),fe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Wt,st,At.data)):e.texImage3D(i.TEXTURE_3D,0,bt,At.width,At.height,At.depth,0,Wt,st,At.data);else if(D.isFramebufferTexture){if(Xt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Le,bt,At.width,At.height);else{let zt=At.width,ge=At.height;for(let De=0;De<Le;De++)e.texImage2D(i.TEXTURE_2D,De,bt,zt,ge,0,Wt,st,null),zt>>=1,ge>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let zt=i.canvas;if(zt.hasAttribute("layoutsubtree")||zt.setAttribute("layoutsubtree","true"),At.parentNode!==zt){zt.appendChild(At),d.add(D),zt.onpaint=ge=>{let De=ge.changedElements;for(let Qt of d)De.includes(Qt.image)&&(Qt.needsUpdate=!0)},zt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,At);else{let De=i.RGBA,Qt=i.RGBA,We=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,Qt,We,At)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Vt.length>0){if(Ft&&Xt){let zt=xe(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Le,bt,zt.width,zt.height)}for(let zt=0,ge=Vt.length;zt<ge;zt++)Mt=Vt[zt],Ft?fe&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Wt,st,Mt):e.texImage2D(i.TEXTURE_2D,zt,bt,Wt,st,Mt);D.generateMipmaps=!1}else if(Ft){if(Xt){let zt=xe(At);e.texStorage2D(i.TEXTURE_2D,Le,bt,zt.width,zt.height)}fe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,st,At)}else e.texImage2D(i.TEXTURE_2D,0,bt,Wt,st,At);S(D)&&D.mipmapsAutoUpdate===!0&&v(Bt),$t.__version=Yt.version,D.onUpdate&&D.onUpdate(D)}Y.__version=D.version}function V(Y,D,gt){if(D.image.length!==6)return;let Bt=J(Y,D),Rt=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+gt);let Yt=n.get(Rt);if(Rt.version!==Yt.__version||Bt===!0){e.activeTexture(i.TEXTURE0+gt);let $t=Xe.getPrimaries(Xe.workingColorSpace),Et=D.colorSpace===nr?null:Xe.getPrimaries(D.colorSpace),At=D.colorSpace===nr||$t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Wt=D.isCompressedTexture||D.image[0].isCompressedTexture,st=D.image[0]&&D.image[0].isDataTexture,bt=[];for(let Qt=0;Qt<6;Qt++)!Wt&&!st?bt[Qt]=y(D.image[Qt],!0,r.maxCubemapSize):bt[Qt]=st?D.image[Qt].image:D.image[Qt],bt[Qt]=ce(D,bt[Qt]);let Mt=bt[0],Vt=s.convert(D.format,D.colorSpace),Ft=s.convert(D.type),Xt=b(D.internalFormat,Vt,Ft,D.normalized,D.colorSpace),fe=D.isVideoTexture!==!0,Le=Yt.__version===void 0||Bt===!0,zt=Rt.dataReady,ge=M(D,Mt);Dt(i.TEXTURE_CUBE_MAP,D);let De;if(D.isDepthTexture){if(Xt=_(D.format===er,D.type),Le)if(fe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Xt,Mt.width,Mt.height);else for(let Qt=0;Qt<6;Qt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,Xt,Mt.width,Mt.height,0,Vt,Ft,null)}else if(Wt){fe&&Le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Xt,Mt.width,Mt.height);for(let Qt=0;Qt<6;Qt++){De=bt[Qt].mipmaps;for(let We=0;We<De.length;We++){let vn=De[We];D.format!==Ai?Vt!==null?fe?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We,0,0,vn.width,vn.height,Vt,vn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We,Xt,vn.width,vn.height,0,vn.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We,0,0,vn.width,vn.height,Vt,Ft,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We,Xt,vn.width,vn.height,0,Vt,Ft,vn.data)}}}else{if(De=D.mipmaps,fe&&Le){De.length>0&&ge++;let Qt=xe(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Xt,Qt.width,Qt.height)}for(let Qt=0;Qt<6;Qt++)if(st){fe?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,0,0,bt[Qt].width,bt[Qt].height,Vt,Ft,bt[Qt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,Xt,bt[Qt].width,bt[Qt].height,0,Vt,Ft,bt[Qt].data);for(let We=0;We<De.length;We++){let fi=De[We].image[Qt].image;fe?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We+1,0,0,fi.width,fi.height,Vt,Ft,fi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We+1,Xt,fi.width,fi.height,0,Vt,Ft,fi.data)}}else{fe?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,0,0,Vt,Ft,bt[Qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,0,Xt,Vt,Ft,bt[Qt]);for(let We=0;We<De.length;We++){let vn=De[We];fe?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We+1,0,0,Vt,Ft,vn.image[Qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qt,We+1,Xt,Vt,Ft,vn.image[Qt])}}}S(D)&&D.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Yt.__version=Rt.version,D.onUpdate&&D.onUpdate(D)}Y.__version=D.version}function Q(Y,D,gt,Bt,Rt,Yt){let $t=s.convert(gt.format,gt.colorSpace),Et=s.convert(gt.type),At=b(gt.internalFormat,$t,Et,gt.normalized,gt.colorSpace),Wt=n.get(D),st=n.get(gt);if(st.__renderTarget=D,!Wt.__hasExternalTextures){let bt=Math.max(1,D.width>>Yt),Mt=Math.max(1,D.height>>Yt);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,Yt,At,bt,Mt,D.depth,0,$t,Et,null):e.texImage2D(Rt,Yt,At,bt,Mt,0,$t,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),Ot(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Bt,Rt,st.__webglTexture,0,jt(D)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Bt,Rt,st.__webglTexture,Yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(Y,D,gt){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),D.depthBuffer){let Bt=D.depthTexture,Rt=Bt&&Bt.isDepthTexture?Bt.type:null,Yt=_(D.stencilBuffer,Rt),$t=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(D)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(D),Yt,D.width,D.height):gt?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(D),Yt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,Y)}else{let Bt=D.textures;for(let Rt=0;Rt<Bt.length;Rt++){let Yt=Bt[Rt],$t=s.convert(Yt.format,Yt.colorSpace),Et=s.convert(Yt.type),At=b(Yt.internalFormat,$t,Et,Yt.normalized,Yt.colorSpace);Ot(D)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(D),At,D.width,D.height):gt?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(D),At,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,At,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(Y,D,gt){let Bt=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Rt=n.get(D.depthTexture);Rt.__renderTarget=D;let Yt=Bt?D.depthTexture.image[0]:D.depthTexture.image;(!Rt.__webglTexture||Yt.width!==D.width||Yt.height!==D.height)&&(Yt.width=D.width,Yt.height=D.height,D.depthTexture.needsUpdate=!0),Bt?it(D.depthTexture,0):I(D.depthTexture,0);let $t=Rt.__webglTexture,Et=jt(D),At=Bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+gt:i.TEXTURE_2D,Wt=D.depthTexture.format===er?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===Ki)Ot(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,At,$t,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,At,$t,0);else if(D.depthTexture.format===er)Ot(D)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,At,$t,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,Wt,At,$t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(Y){let D=n.get(Y),gt=Y.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==Y.depthTexture){let Bt=Y.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Bt){let Rt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Bt.removeEventListener("dispose",Rt)};Bt.addEventListener("dispose",Rt),D.__depthDisposeCallback=Rt}D.__boundDepthTexture=Bt}if(Y.depthTexture&&!D.__autoAllocateDepthBuffer)if(gt)for(let Bt=0;Bt<6;Bt++)vt(D.__webglFramebuffer[Bt],Y,Bt);else Y.texture.mipmaps.length>0?vt(D.__webglFramebuffer[0],Y,0):vt(D.__webglFramebuffer,Y,0);else if(gt){D.__webglDepthbuffer=[];for(let Bt=0;Bt<6;Bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Bt]),D.__webglDepthbuffer[Bt]===void 0)D.__webglDepthbuffer[Bt]=i.createRenderbuffer(),mt(D.__webglDepthbuffer[Bt],Y,!1);else{let Rt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=D.__webglDepthbuffer[Bt];i.bindRenderbuffer(i.RENDERBUFFER,Yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Yt)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),mt(D.__webglDepthbuffer,Y,!1);else{let Rt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Yt=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,Yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(Y,D,gt){let Bt=n.get(Y);D!==void 0&&Q(Bt.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),gt!==void 0&&wt(Y)}function Lt(Y){let D=Y.texture,gt=n.get(Y),Bt=n.get(D);Y.addEventListener("dispose",G),P(Y);let Rt=Y.textures,Yt=Y.isWebGLCubeRenderTarget===!0,$t=Rt.length>1;if($t||(Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture()),Bt.__version=D.version,a.memory.textures++),Yt){gt.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(D.mipmaps.length>0){gt.__webglFramebuffer[Et]=[];for(let At=0;At<D.mipmaps.length;At++)gt.__webglFramebuffer[Et][At]=i.createFramebuffer()}else gt.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(D.mipmaps.length>0){gt.__webglFramebuffer=[];for(let Et=0;Et<D.mipmaps.length;Et++)gt.__webglFramebuffer[Et]=i.createFramebuffer()}else gt.__webglFramebuffer=i.createFramebuffer();if($t)for(let Et=0,At=Rt.length;Et<At;Et++){let Wt=n.get(Rt[Et]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&Ot(Y)===!1){gt.__webglMultisampledFramebuffer=i.createFramebuffer(),gt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer);for(let Et=0;Et<Rt.length;Et++){let At=Rt[Et];gt.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,gt.__webglColorRenderbuffer[Et]);let Wt=s.convert(At.format,At.colorSpace),st=s.convert(At.type),bt=b(At.internalFormat,Wt,st,At.normalized,At.colorSpace,Y.isXRRenderTarget===!0),Mt=jt(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,bt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,gt.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(gt.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(gt.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Yt){e.bindTexture(i.TEXTURE_CUBE_MAP,Bt.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,D);for(let Et=0;Et<6;Et++)if(D.mipmaps.length>0)for(let At=0;At<D.mipmaps.length;At++)Q(gt.__webglFramebuffer[Et][At],Y,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,At);else Q(gt.__webglFramebuffer[Et],Y,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);S(D)?v(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if($t){for(let Et=0,At=Rt.length;Et<At;Et++){let Wt=Rt[Et],st=n.get(Wt),bt=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(bt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,st.__webglTexture),Dt(bt,Wt),Q(gt.__webglFramebuffer,Y,Wt,i.COLOR_ATTACHMENT0+Et,bt,0),S(Wt)&&v(bt)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Et=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,Bt.__webglTexture),Dt(Et,D),D.mipmaps.length>0)for(let At=0;At<D.mipmaps.length;At++)Q(gt.__webglFramebuffer[At],Y,D,i.COLOR_ATTACHMENT0,Et,At);else Q(gt.__webglFramebuffer,Y,D,i.COLOR_ATTACHMENT0,Et,0);S(D)?v(Et):D.mipmaps.length>0&&i.texParameteri(Et,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&wt(Y)}function j(Y){let D=Y.textures;for(let gt=0,Bt=D.length;gt<Bt;gt++){let Rt=D[gt];if(S(Rt)&&Rt.mipmapsAutoUpdate===!0){let Yt=x(Y),$t=n.get(Rt).__webglTexture;e.bindTexture(Yt,$t),v(Yt),e.unbindTexture()}}}let Pe=[];function Gt(Y){if(Y.samples>0){if(Ot(Y)===!1){let D=Y.textures,gt=Y.width,Bt=Y.height,Rt=i.COLOR_BUFFER_BIT,Yt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(Y),Et=D.length>1;if(Et)for(let Wt=0;Wt<D.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Wt=0;Wt<D.length;Wt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Wt]);let st=n.get(D[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,gt,Bt,0,0,gt,Bt,Rt,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+Wt),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&Pe.push(Yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Wt=0;Wt<D.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Wt]);let st=n.get(D[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let D=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function jt(Y){return Math.min(r.maxSamples,Y.samples)}function Ot(Y){let D=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ze(Y){let D=a.render.frame;h.get(Y)!==D&&(h.set(Y,D),Y.update())}function ce(Y,D){let gt=Y.colorSpace,Bt=Y.format,Rt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||gt!==_a&&gt!==nr&&(Xe.getTransfer(gt)===je?(Bt!==Ai||Rt!==qn)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",gt)),D}function xe(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=tt,this.getTextureUnits=K,this.setTextureUnits=at,this.setTexture2D=I,this.setTexture2DArray=$,this.setTexture3D=et,this.setTextureCube=it,this.rebindTextures=Ut,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Ot,this.dispose=U}function Bv(i,t){function e(n,r=nr){let s,a=Xe.getTransfer(r);if(n===qn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===zh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Ai)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===yr)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Ja||n===Ka||n===$a||n===qa)if(a===je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===ja||n===ql)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Yl||n===Zl)return a===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jl)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return s.COMPRESSED_R11_EAC;if(n===$l)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return s.COMPRESSED_RG11_EAC;if(n===ql)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jl)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===dc||n===pc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fc)return a===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===Qa||n===_c)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===mc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ni({vertexShader:zv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Si{constructor(t,e){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,m=null,u=null,p=null,E=typeof XRWebGLBinding<"u",f=new uu,g={},y=e.getContextAttributes(),S=null,v=null,x=[],b=[],_=new Nt,M=null,P=null,T=new On;T.viewport=new cn;let C=new On;C.viewport=new cn;let G=[T,C],q=new Il,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let I=x[W];return I===void 0&&(I=new Cs,x[W]=I),I.getTargetRaySpace()},this.getControllerGrip=function(W){let I=x[W];return I===void 0&&(I=new Cs,x[W]=I),I.getGripSpace()},this.getHand=function(W){let I=x[W];return I===void 0&&(I=new Cs,x[W]=I),I.getHandSpace()};function X(W){let I=b.indexOf(W.inputSource);if(I===-1)return;let $=x[I];$!==void 0&&($.update(W.inputSource,W.frame,c||a),$.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",N);for(let W=0;W<x.length;W++){let I=b[W];I!==null&&(b[W]=null,x[W].disconnect(I))}R=null,U=null,f.reset();for(let W in g)delete g[W];if(t.setRenderTarget(S),u=null,m=null,d=null,r=null,v=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return m!==null?m:u},this.getBinding=function(){return d===null&&E&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,et=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=y.stencil?er:Ki,et=y.stencil?Vr:wi);let lt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};d=this.getBinding(),m=d.createProjectionLayer(lt),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new si(m.textureWidth,m.textureHeight,{format:Ai,type:qn,depthTexture:new qi(m.textureWidth,m.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,$),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new si(u.framebufferWidth,u.framebufferHeight,{format:Ai,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ft.setContext(r),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function N(W){for(let I=0;I<W.removed.length;I++){let $=W.removed[I],et=b.indexOf($);et>=0&&(b[et]=null,x[et].disconnect($))}for(let I=0;I<W.added.length;I++){let $=W.added[I],et=b.indexOf($);if(et===-1){for(let lt=0;lt<x.length;lt++)if(lt>=b.length){b.push($),et=lt;break}else if(b[lt]===null){b[lt]=$,et=lt;break}if(et===-1)break}let it=x[et];it&&it.connect($)}}function z(W,I){I===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(I.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let I=W.near,$=W.far;f.texture!==null&&(f.depthNear>0&&(I=f.depthNear),f.depthFar>0&&($=f.depthFar)),q.near=C.near=T.near=I,q.far=C.far=T.far=$,(R!==q.near||U!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),R=q.near,U=q.far),q.layers.mask=W.layers.mask|6,T.layers.mask=q.layers.mask&-5,C.layers.mask=q.layers.mask&-3;let et=W.parent,it=q.cameras;z(q,et);for(let lt=0;lt<it.length;lt++)z(it[lt],et);q.projectionMatrix.copy(T.projectionMatrix),q.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),tt(W,q,et)};function tt(W,I,$){$===null?W.matrix.copy(I.matrixWorld):(W.matrix.copy($.matrixWorld),W.matrix.invert(),W.matrix.multiply(I.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ts*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(m===null&&u===null))return l},this.setFoveation=function(W){l=W,m!==null&&(m.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(q)},this.getCameraTexture=function(W){return g[W]};let K=null;function at(W,I){if(h=I.getViewerPose(c||a),p=I,h!==null){let $=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let et=!1;$.length!==q.cameras.length&&(q.cameras.length=0,et=!0);for(let ct=0;ct<$.length;ct++){let Dt=$[ct],J=null;if(u!==null)J=u.getViewport(Dt);else{let O=d.getViewSubImage(m,Dt);J=O.viewport,ct===0&&(t.setRenderTargetTextures(v,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(v))}let L=G[ct];L===void 0&&(L=new On,L.layers.enable(ct),L.viewport=new cn,G[ct]=L),L.matrix.fromArray(Dt.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(Dt.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(J.x,J.y,J.width,J.height),ct===0&&(q.matrix.copy(L.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),et===!0&&q.cameras.push(L)}let it=r.enabledFeatures;if(it&&it.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){d=n.getBinding();let ct=d.getDepthInformation($[0]);ct&&ct.isValid&&ct.texture&&f.init(ct,r.renderState)}if(it&&it.includes("camera-access")&&E){t.state.unbindTexture(),d=n.getBinding();for(let ct=0;ct<$.length;ct++){let Dt=$[ct].camera;if(Dt){let J=g[Dt];J||(J=new Ra,g[Dt]=J);let L=d.getCameraImage(Dt);J.sourceTexture=L}}}}for(let $=0;$<x.length;$++){let et=b[$],it=x[$];et!==null&&it!==void 0&&it.update(et,I,c||a)}K&&K(W,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}let ft=new Hd;ft.setAnimationLoop(at),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},Gv=new nn,Qd=new Ie;Qd.set(-1,0,0,0,1,0,0,0,1);function Vv(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Qh(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,y,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),d(f,g)):g.isMeshPhongMaterial?(s(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),m(f,g),g.isMeshPhysicalMaterial&&u(f,g,v)):g.isMeshMatcapMaterial?(s(f,g),p(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),E(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,y,S):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Bn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Bn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,v=y.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Qd),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,y,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*y,f.scale.value=S*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function m(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function u(f,g,y){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Bn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function E(f,g){let y=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Hv(i,t,e,n){let r={},s={};function a(y,S){let v=S.program;n.uniformBlockBinding(y,v,r[y.id])}function o(y,S){let v=r[y.id];v===void 0&&(p(y),v=l(y),r[y.id]=v,y.addEventListener("dispose",f));let x=S.program;n.updateUBOMapping(y,x);let b=t.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function l(y){let S=i.createBuffer(),v=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,x),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=r[y.id],v=y.uniforms,x=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,_=v.length;b<_;b++){let M=v[b];if(Array.isArray(M))for(let P=0,T=M.length;P<T;P++)h(M[P],b,P,x);else h(M,b,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,x){if(m(y,S,v,x)===!0){let b=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let T=_[P],C=E(T,!0);d(T,y.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function m(y,S,v,x){let b=y.value,_=S+"_"+v;if(Array.isArray(b)){x[_]===void 0&&(x[_]=[]);let M=x[_],P=!1;for(let T=0;T<b.length;T++)u(b[T],M,T)===!0&&(P=!0);return P}return u(b,x,_)}function u(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let x=S[v];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(x.equals(y)===!1)return x.copy(y),!0}}return!1}function p(y){let S=y.uniforms,v=0,x=16;for(let _=0,M=S.length;_<M;_++){let P=Array.isArray(S[_])?S[_]:[S[_]];for(let T=0,C=P.length;T<C;T++){let G=P[T],q=Array.isArray(G.value)?G.value:[G.value],R=Array.isArray(S[_])||Array.isArray(G.value),U=v;for(let k=0,N=q.length;k<N;k++){let z=q[k],tt=E(z,R),K=v%x,at=K%tt.boundary,ft=K+at;v+=at,ft!==0&&x-ft<tt.storage&&(v+=x-ft),k===0&&(U=v),v+=tt.storage}let X=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new X((v-U)/Float32Array.BYTES_PER_ELEMENT),G.__offset=U}}let b=v%x;return b>0&&(v+=x-b),y.__size=v,y.__cache={},this}function E(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):be("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(y){let S=y.target;S.removeEventListener("dispose",f),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let y in r)i.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:g}}var Wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Xv(){return Fi===null&&(Fi=new Ea(Wv,16,16,yr,Ti),Fi.name="DFG_LUT",Fi.minFilter=Zn,Fi.magFilter=Zn,Fi.wrapS=mi,Fi.wrapT=mi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var yc=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:u=qn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let E=u,f=new Set([Gl,kl,zl]),g=new Set([qn,wi,Gs,Vr,Fl,Ol]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},x=null,b=null,_=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,G=null,q=null,R=null,U=null;this._outputColorSpace=Fn;let X=0,k=0,N=null,z=-1,tt=null,K=new cn,at=new cn,ft=null,W=new de(0),I=0,$=e.width,et=e.height,it=1,lt=null,yt=null,ct=new cn(0,0,$,et),Dt=new cn(0,0,$,et),J=!1,L=new fr,O=new cl,A=!1,V=!1,Q=new nn,mt=new rt,vt=new cn,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Lt(){return N===null?it:1}let j=n;function Pe(F,ot){return e.getContext(F,ot)}let Gt,jt,Ot,Ze,ce,xe,Y,D,gt,Bt,Rt,Yt,$t,Et,At,Wt,st,bt,Mt,Vt,Ft,Xt,fe;try{let F={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",De,!1),e.addEventListener("webglcontextcreationerror",Qt,!1),j===null){let ot="webgl2";if(j=Pe(ot,F),j===null)throw Pe(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(F){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",Qt,!1),Se("WebGLRenderer: "+F.message),F}function Le(){Gt=new n_(j),Gt.init(),Ft=new Bv(j,Gt),jt=new X1(j,Gt,t,Ft),Ot=new Fv(j,Gt),jt.reversedDepthBuffer&&m&&Ot.buffers.depth.setReversed(!0),q=j.createFramebuffer(),R=j.createFramebuffer(),U=j.createFramebuffer(),Ze=new s_(j),ce=new bv,xe=new Ov(j,Gt,Ot,ce,jt,Ft,Ze),Y=new e_(T),D=new o0(j),Xt=new H1(j,D),gt=new i_(j,D,Ze,Xt),Bt=new o_(j,gt,D,Xt,Ze),bt=new a_(j,jt,xe),At=new Y1(ce),Rt=new Mv(T,Y,Gt,jt,Xt,At),Yt=new Vv(T,ce),$t=new Ev,Et=new Iv(Gt),st=new V1(T,Y,Ot,Bt,p,l),Wt=new Uv(T,Bt,jt),fe=new Hv(j,Ze,jt,Ot),Mt=new W1(j,Gt,Ze),Vt=new r_(j,Gt,Ze),Ze.programs=Rt.programs,T.capabilities=jt,T.extensions=Gt,T.properties=ce,T.renderLists=$t,T.shadowMap=Wt,T.state=Ot,T.info=Ze}E!==qn&&(P=new c_(E,e.width,e.height,o,r,s));let zt=new fu(T,j);this.xr=zt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let F=Gt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Gt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(F){F!==void 0&&(it=F,this.setSize($,et,!1))},this.getSize=function(F){return F.set($,et)},this.setSize=function(F,ot,xt=!0){if(zt.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}$=F,et=ot,e.width=Math.floor(F*it),e.height=Math.floor(ot*it),xt===!0&&(e.style.width=F+"px",e.style.height=ot+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,F,ot)},this.getDrawingBufferSize=function(F){return F.set($*it,et*it).floor()},this.setDrawingBufferSize=function(F,ot,xt){$=F,et=ot,it=xt,e.width=Math.floor(F*xt),e.height=Math.floor(ot*xt),this.setViewport(0,0,F,ot)},this.setEffects=function(F){if(E===qn){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let ot=0;ot<F.length;ot++)if(F[ot].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(K)},this.getViewport=function(F){return F.copy(ct)},this.setViewport=function(F,ot,xt,pt){F.isVector4?ct.set(F.x,F.y,F.z,F.w):ct.set(F,ot,xt,pt),Ot.viewport(K.copy(ct).multiplyScalar(Lt()).round())},this.getScissor=function(F){return F.copy(Dt)},this.setScissor=function(F,ot,xt,pt){F.isVector4?Dt.set(F.x,F.y,F.z,F.w):Dt.set(F,ot,xt,pt),Ot.scissor(at.copy(Dt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(F){Ot.setScissorTest(J=F)},this.setOpaqueSort=function(F){lt=F},this.setTransparentSort=function(F){yt=F},this.getClearColor=function(F){return F.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(F=!0,ot=!0,xt=!0){let pt=0;if(F){let _t=!1;if(N!==null){let qt=N.texture.format;_t=f.has(qt)}if(_t){let qt=N.texture.type,oe=g.has(qt),Jt=st.getClearColor(),ee=st.getClearAlpha(),he=Jt.r,Ee=Jt.g,ze=Jt.b;oe?(y[0]=he,y[1]=Ee,y[2]=ze,y[3]=ee,j.clearBufferuiv(j.COLOR,0,y)):(S[0]=he,S[1]=Ee,S[2]=ze,S[3]=ee,j.clearBufferiv(j.COLOR,0,S))}else pt|=j.COLOR_BUFFER_BIT}ot&&(pt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(pt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pt!==0&&j.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),G=F},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",De,!1),e.removeEventListener("webglcontextcreationerror",Qt,!1),st.dispose(),$t.dispose(),Et.dispose(),xe.dispose(),ce.dispose(),Y.dispose(),Bt.dispose(),gt.dispose(),Xt.dispose(),fe.dispose(),Rt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",$r),zt.removeEventListener("sessionend",ao),ki.stop()};function ge(F){F.preventDefault(),Jh("WebGLRenderer: Context Lost."),C=!0}function De(){Jh("WebGLRenderer: Context Restored."),C=!1;let F=Ze.autoReset,ot=Wt.enabled,xt=Wt.autoUpdate,pt=Wt.needsUpdate,_t=Wt.type;Le(),Ze.autoReset=F,Wt.enabled=ot,Wt.autoUpdate=xt,Wt.needsUpdate=pt,Wt.type=_t}function Qt(F){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function We(F){let ot=F.target;ot.removeEventListener("dispose",We),vn(ot)}function vn(F){fi(F),ce.remove(F)}function fi(F){let ot=ce.get(F).programs;ot!==void 0&&(ot.forEach(function(xt){Rt.releaseProgram(xt)}),F.isShaderMaterial&&Rt.releaseShaderCache(F))}this.renderBufferDirect=function(F,ot,xt,pt,_t,qt){ot===null&&(ot=wt);let oe=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,Jt=oo(F,ot,xt,pt,_t);Ot.setMaterial(pt,oe);let ee=xt.index,he=1;if(pt.wireframe===!0){if(ee=gt.getWireframeAttribute(xt),ee===void 0)return;he=2}let Ee=xt.drawRange,ze=xt.attributes.position,se=Ee.start*he,ke=(Ee.start+Ee.count)*he;qt!==null&&(se=Math.max(se,qt.start*he),ke=Math.min(ke,(qt.start+qt.count)*he)),ee!==null?(se=Math.max(se,0),ke=Math.min(ke,ee.count)):ze!=null&&(se=Math.max(se,0),ke=Math.min(ke,ze.count));let pn=ke-se;if(pn<0||pn===1/0)return;Xt.setup(_t,pt,Jt,xt,ee);let en,Ke=Mt;if(ee!==null&&(en=D.get(ee),Ke=Vt,Ke.setIndex(en)),_t.isMesh)pt.wireframe===!0?(Ot.setLineWidth(pt.wireframeLinewidth*Lt()),Ke.setMode(j.LINES)):Ke.setMode(j.TRIANGLES);else if(_t.isLine){let xn=pt.linewidth;xn===void 0&&(xn=1),Ot.setLineWidth(xn*Lt()),_t.isLineSegments?Ke.setMode(j.LINES):_t.isLineLoop?Ke.setMode(j.LINE_LOOP):Ke.setMode(j.LINE_STRIP)}else _t.isPoints?Ke.setMode(j.POINTS):_t.isSprite&&Ke.setMode(j.TRIANGLES);if(_t.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Ke.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let xn=_t._multiDrawStarts,le=_t._multiDrawCounts,we=_t._multiDrawCount,Ye=ee?D.get(ee).bytesPerElement:1,xi=ce.get(pt).currentProgram.getUniforms();for(let Mn=0;Mn<we;Mn++)xi.setValue(j,"_gl_DrawID",Mn),Ke.render(xn[Mn]/Ye,le[Mn])}else if(_t.isInstancedMesh)Ke.renderInstances(se,pn,_t.count);else if(xt.isInstancedBufferGeometry){let xn=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,le=Math.min(xt.instanceCount,xn);Ke.renderInstances(se,pn,le)}else Ke.render(se,pn)};function zi(F,ot,xt,pt){G!==null&&F.isNodeMaterial&&G.setObject(pt,F),A===!0&&At.setState(F,xt,!1),F.transparent===!0&&F.side===Me&&F.forceSinglePass===!1?(F.side=Bn,F.needsUpdate=!0,Ri(F,ot,pt),F.side=xr,F.needsUpdate=!0,Ri(F,ot,pt),F.side=Me):Ri(F,ot,pt)}this.compile=function(F,ot,xt=null){xt===null&&(xt=F),G!==null&&G.renderStart(F,ot,xt),b=Et.get(xt),b.init(ot),M.push(b),xt.traverseVisible(function(_t){_t.isLight&&_t.layers.test(ot.layers)&&(b.pushLight(_t),_t.castShadow&&b.pushShadow(_t))}),F!==xt&&F.traverseVisible(function(_t){_t.isLight&&_t.layers.test(ot.layers)&&(b.pushLight(_t),_t.castShadow&&b.pushShadow(_t))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),V=this.localClippingEnabled,A=At.init(this.clippingPlanes,V),A===!0&&At.setGlobalState(this.clippingPlanes,ot),G!==null&&Wt.render(b.state.shadowsArray,xt,ot);let pt=new Set;return F.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let qt=_t.material;if(qt)if(Array.isArray(qt))for(let oe=0;oe<qt.length;oe++){let Jt=qt[oe];zi(Jt,xt,ot,_t),pt.add(Jt)}else zi(qt,xt,ot,_t),pt.add(qt)}),b=M.pop(),G!==null&&G.renderEnd(),pt},this.compileAsync=function(F,ot,xt=null){let pt=this.compile(F,ot,xt);return new Promise(_t=>{function qt(){if(pt.forEach(function(oe){let ee=ce.get(oe).currentProgram;(ee===void 0||ee.isReady())&&pt.delete(oe)}),pt.size===0){_t(F);return}setTimeout(qt,10)}Gt.get("KHR_parallel_shader_compile")!==null?qt():setTimeout(qt,10)})};let Kr=null;function so(F){Kr&&Kr(F)}function $r(){ki.stop()}function ao(){ki.start()}let ki=new Hd;ki.setAnimationLoop(so),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(F){Kr=F,zt.setAnimationLoop(F),F===null?ki.stop():ki.start()},zt.addEventListener("sessionstart",$r),zt.addEventListener("sessionend",ao),this.render=function(F,ot){if(ot!==void 0&&ot.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;G!==null&&G.renderStart(F,ot);let xt=zt.enabled===!0&&zt.isPresenting===!0,pt=P!==null&&(N===null||xt)&&P.begin(T,N);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(ot),ot=zt.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,ot,N),b=Et.get(F,M.length),b.init(ot),b.state.textureUnits=xe.getTextureUnits(),M.push(b),Q.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ot.isArrayCamera?O.setFromArrayCamera(ot):L.setFromProjectionMatrix(Q,gi,ot.reversedDepth),V=this.localClippingEnabled,A=At.init(this.clippingPlanes,V),x=$t.get(F,_.length),x.init(),_.push(x),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let oe=T.xr.getDepthSensingMesh();oe!==null&&qr(oe,ot,-1/0,T.sortObjects)}qr(F,ot,0,T.sortObjects),x.finish(),G!==null&&G.updateLights(b.state.lightsArray),T.sortObjects===!0&&x.sort(lt,yt),Ut=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,Ut&&st.addToRenderList(x,F),this.info.autoReset===!0&&this.info.reset(),A===!0&&At.beginShadows();let _t=b.state.shadowsArray;if(Wt.render(_t,F,ot),A===!0&&At.endShadows(),(pt&&P.hasRenderPass())===!1){let oe=x.opaque,Jt=x.transmissive;if(b.setupLights(),ot.isArrayCamera){let ee=ot.cameras;if(Jt.length>0)for(let he=0,Ee=ee.length;he<Ee;he++){let ze=ee[he];Ks(oe,Jt,F,ze)}Ut&&st.render(F);for(let he=0,Ee=ee.length;he<Ee;he++){let ze=ee[he];Sr(x,F,ze,ze.viewport)}}else Jt.length>0&&Ks(oe,Jt,F,ot),Ut&&st.render(F),Sr(x,F,ot)}N!==null&&k===0&&(xe.updateMultisampleRenderTarget(N),xe.updateRenderTargetMipmap(N)),pt&&P.end(T),F.isScene===!0&&F.onAfterRender(T,F,ot),Xt.resetDefaultState(),z=-1,tt=null,M.pop(),M.length>0?(b=M[M.length-1],xe.setTextureUnits(b.state.textureUnits),A===!0&&At.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?x=_[_.length-1]:x=null,G!==null&&G.renderEnd()};function qr(F,ot,xt,pt){if(F.visible===!1)return;if(F.layers.test(ot.layers)){if(F.isGroup)xt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ot);else if(F.isLight)b.pushLight(F),F.castShadow&&b.pushShadow(F);else if(F.isSprite){let oe=ot.isArrayCamera?O:L;if(!F.frustumCulled||F.intersectsFrustum(oe)){pt&&vt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Q);let Jt=Bt.update(F),ee=F.material;ee.visible&&x.push(F,Jt,ee,xt,vt.z,null,ot)}}else if(F.isMesh||F.isLine||F.isPoints){let oe=ot.isArrayCamera?O:L;if(!F.frustumCulled||F.intersectsFrustum(oe)){let Jt=Bt.update(F),ee=F.material;if(pt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),vt.copy(F.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),vt.copy(Jt.boundingSphere.center)),vt.applyMatrix4(F.matrixWorld).applyMatrix4(Q)),Array.isArray(ee)){let he=Jt.groups;for(let Ee=0,ze=he.length;Ee<ze;Ee++){let se=he[Ee],ke=ee[se.materialIndex];ke&&ke.visible&&x.push(F,Jt,ke,xt,vt.z,se,ot)}}else ee.visible&&x.push(F,Jt,ee,xt,vt.z,null,ot)}}}let qt=F.children;for(let oe=0,Jt=qt.length;oe<Jt;oe++)qr(qt[oe],ot,xt,pt)}function Sr(F,ot,xt,pt){let{opaque:_t,transmissive:qt,transparent:oe}=F;b.setupLightsView(xt),A===!0&&At.setGlobalState(T.clippingPlanes,xt),pt&&Ot.viewport(K.copy(pt)),_t.length>0&&Er(_t,ot,xt),qt.length>0&&Er(qt,ot,xt),oe.length>0&&Er(oe,ot,xt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Ks(F,ot,xt,pt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[pt.id]===void 0){let se=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[pt.id]=new si(1,1,{generateMipmaps:!0,type:se?Ti:qn,minFilter:tr,samples:Math.max(4,jt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let qt=b.state.transmissionRenderTarget[pt.id],oe=pt.viewport||K;qt.setSize(oe.z*T.transmissionResolutionScale,oe.w*T.transmissionResolutionScale);let Jt=T.getRenderTarget(),ee=T.getActiveCubeFace(),he=T.getActiveMipmapLevel();T.setRenderTarget(qt),T.getClearColor(W),I=T.getClearAlpha(),I<1&&T.setClearColor(16777215,.5),T.clear(),Ut&&st.render(xt);let Ee=T.toneMapping;T.toneMapping=Ui;let ze=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),b.setupLightsView(pt),A===!0&&At.setGlobalState(T.clippingPlanes,pt),Er(F,xt,pt),xe.updateMultisampleRenderTarget(qt),xe.updateRenderTargetMipmap(qt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ke=0,pn=ot.length;ke<pn;ke++){let en=ot[ke],{object:Ke,geometry:xn,material:le,group:we}=en;if(le.side===Me&&Ke.layers.test(pt.layers)){let Ye=le.side;le.side=Bn,le.needsUpdate=!0,$s(Ke,xt,pt,xn,le,we),le.side=Ye,le.needsUpdate=!0,se=!0}}se===!0&&(xe.updateMultisampleRenderTarget(qt),xe.updateRenderTargetMipmap(qt))}T.setRenderTarget(Jt,ee,he),T.setClearColor(W,I),ze!==void 0&&(pt.viewport=ze),T.toneMapping=Ee}function Er(F,ot,xt){let pt=ot.isScene===!0?ot.overrideMaterial:null;for(let _t=0,qt=F.length;_t<qt;_t++){let oe=F[_t],{object:Jt,geometry:ee,group:he}=oe,Ee=oe.material;Ee.allowOverride===!0&&pt!==null&&(Ee=pt),Jt.layers.test(xt.layers)&&$s(Jt,ot,xt,ee,Ee,he)}}function $s(F,ot,xt,pt,_t,qt){G!==null&&_t.isNodeMaterial&&G.setObject(F,_t),F.onBeforeRender(T,ot,xt,pt,_t,qt),F.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),_t.onBeforeRender(T,ot,xt,pt,F,qt),_t.transparent===!0&&_t.side===Me&&_t.forceSinglePass===!1?(_t.side=Bn,_t.needsUpdate=!0,T.renderBufferDirect(xt,ot,pt,_t,F,qt),_t.side=xr,_t.needsUpdate=!0,T.renderBufferDirect(xt,ot,pt,_t,F,qt),_t.side=Me):T.renderBufferDirect(xt,ot,pt,_t,F,qt),F.onAfterRender(T,ot,xt,pt,_t,qt)}function qs(F){let ot=0;for(let xt of F)xt.texture!==null&&ot++;return ot}function Ri(F,ot,xt){ot.isScene!==!0&&(ot=wt);let pt=ce.get(F),_t=b.state.lights,qt=b.state.shadowsArray,oe=_t.state.version,Jt=Rt.getParameters(F,_t.state,qt,ot,xt,b.state.lightProbeGridArray),ee=Rt.getProgramCacheKey(Jt),he=pt.programs;pt.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?ot.environment:null,pt.fog=ot.fog;let Ee=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;pt.envMap=Y.get(F.envMap||pt.environment,Ee),pt.envMapRotation=pt.environment!==null&&F.envMap===null?ot.environmentRotation:F.envMapRotation,he===void 0&&(F.addEventListener("dispose",We),he=new Map,pt.programs=he,pt.programVariants=new Map);let ze=he.get(ee);if(ze!==void 0){if(pt.currentProgram===ze&&pt.lightsStateVersion===oe)return ta(F,Jt),ze}else Jt.uniforms=Rt.getUniforms(F),G!==null&&F.isNodeMaterial&&G.build(F,xt,Jt),F.onBeforeCompile(Jt,T),ze=Rt.acquireProgram(Jt,ee),he.set(ee,ze),pt.uniforms=Jt.uniforms;let se=pt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(se.clippingPlanes=At.uniform),ta(F,Jt),pt.needsLights=lo(F),pt.lightsStateVersion=oe,pt.needsLights&&(se.ambientLightColor.value=_t.state.ambient,se.lightProbe.value=_t.state.probe,se.sunLights.value=_t.state.sun,se.sunLightShadows.value=_t.state.sunShadow,se.directionalLights.value=_t.state.directional,se.directionalLightShadows.value=_t.state.directionalShadow,se.spotLights.value=_t.state.spot,se.spotLightShadows.value=_t.state.spotShadow,se.rectAreaLights.value=_t.state.rectArea,se.ltc_1.value=_t.state.rectAreaLTC1,se.ltc_2.value=_t.state.rectAreaLTC2,se.pointLights.value=_t.state.point,se.pointLightShadows.value=_t.state.pointShadow,se.hemisphereLights.value=_t.state.hemi,se.sunShadowMatrix.value=_t.state.sunShadowMatrix,se.sunShadowCascade.value=_t.state.sunShadowCascade,se.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,se.spotLightMatrix.value=_t.state.spotLightMatrix,se.spotLightMap.value=_t.state.spotLightMap,se.pointShadowMatrix.value=_t.state.pointShadowMatrix),pt.numLightProbeGrids=qs(b.state.lightProbeGridArray),pt.currentProgram=ze,pt.uniformsList=null,ze}function js(F,ot,xt,pt,_t){let qt=ce.get(F),oe=qt.currentProgram.id+","+pt+","+_t,Jt=qt.programVariants.get(oe);return Jt===void 0?(Jt=Ri(F,ot,xt),qt.programVariants.set(oe,Jt)):(qt.currentProgram=Jt,qt.uniformsList=null,qt.outputColorSpace=pt,qt.toneMapping=_t),Jt}function Qs(F){if(F.uniformsList===null){let ot=F.currentProgram.getUniforms();F.uniformsList=Vs.seqWithValue(ot.seq,F.uniforms)}return F.uniformsList}function ta(F,ot){let xt=ce.get(F);xt.outputColorSpace=ot.outputColorSpace,xt.batching=ot.batching,xt.batchingColor=ot.batchingColor,xt.instancing=ot.instancing,xt.instancingColor=ot.instancingColor,xt.instancingMorph=ot.instancingMorph,xt.skinning=ot.skinning,xt.morphTargets=ot.morphTargets,xt.morphNormals=ot.morphNormals,xt.morphColors=ot.morphColors,xt.morphTargetsCount=ot.morphTargetsCount,xt.numClippingPlanes=ot.numClippingPlanes,xt.numIntersection=ot.numClipIntersection,xt.vertexAlphas=ot.vertexAlphas,xt.vertexTangents=ot.vertexTangents,xt.toneMapping=ot.toneMapping}function oo(F,ot,xt,pt,_t){ot.isScene!==!0&&(ot=wt),xe.resetTextureUnits();let qt=ot.fog,oe=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial?ot.environment:null,Jt=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Xe.workingColorSpace,ee=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial&&!pt.envMap||pt.isMeshPhongMaterial&&!pt.envMap,he=Y.get(pt.envMap||oe,ee),Ee=pt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,ze=!!xt.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),se=!!xt.morphAttributes.position,ke=!!xt.morphAttributes.normal,pn=!!xt.morphAttributes.color,en=Ui;pt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(en=T.toneMapping);let Ke=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,xn=Ke!==void 0?Ke.length:0,le=ce.get(pt),we=b.state.lights;if(A===!0&&(V===!0||F!==tt)){let $e=F===tt&&pt.id===z;At.setState(pt,F,$e)}let Ye=!1,xi=!1;pt.version===le.__version?le.needsLights&&le.lightsStateVersion!==we.state.version||_t.isBatchedMesh&&le.batching===!1||!_t.isBatchedMesh&&le.batching===!0||_t.isBatchedMesh&&le.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&le.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&le.instancing===!1||!_t.isInstancedMesh&&le.instancing===!0||_t.isSkinnedMesh&&le.skinning===!1||!_t.isSkinnedMesh&&le.skinning===!0||_t.isInstancedMesh&&le.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&le.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&le.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&le.instancingMorph===!1&&_t.morphTexture!==null||le.envMap!==he||pt.fog===!0&&le.fog!==qt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==At.numPlanes||le.numIntersection!==At.numIntersection)||le.vertexAlphas!==Ee||le.vertexTangents!==ze||le.morphTargets!==se||le.morphNormals!==ke||le.morphColors!==pn||le.morphTargetsCount!==xn||le.numLightProbeGrids!==qs(b.state.lightProbeGridArray)?Ye=!0:(le.outputColorSpace!==Jt||le.toneMapping!==en)&&(xi=!0):(Ye=!0,le.__version=pt.version);let Mn=le.currentProgram;(Ye===!0||xi===!0)&&(Mn=xi===!0?js(pt,ot,_t,Jt,en):Ri(pt,ot,_t),G&&pt.isNodeMaterial&&G.onUpdateProgram(pt,Mn,le));let wr=!1,zn=!1,Ci=!1,Ge=Mn.getUniforms(),En=le.uniforms;if(Ot.useProgram(Mn.program)&&(wr=!0,zn=!0,Ci=!0),pt.id!==z&&(z=pt.id,zn=!0),wr||tt!==F){Ot.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Ge.setValue(j,"projectionMatrix",F.projectionMatrix),Ge.setValue(j,"viewMatrix",F.matrixWorldInverse);let mn=Ge.map.cameraPosition;mn!==void 0&&mn.setValue(j,mt.setFromMatrixPosition(F.matrixWorld)),jt.logarithmicDepthBuffer&&Ge.setValue(j,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&Ge.setValue(j,"isOrthographic",F.isOrthographicCamera===!0),tt!==F&&(tt=F,zn=!0,Ci=!0)}if(le.needsLights&&(we.state.sunShadowMap.length>0&&Ge.setValue(j,"sunShadowMap",we.state.sunShadowMap,xe),we.state.directionalShadowMap.length>0&&Ge.setValue(j,"directionalShadowMap",we.state.directionalShadowMap,xe),we.state.spotShadowMap.length>0&&Ge.setValue(j,"spotShadowMap",we.state.spotShadowMap,xe),we.state.pointShadowMap.length>0&&Ge.setValue(j,"pointShadowMap",we.state.pointShadowMap,xe)),_t.isSkinnedMesh){Ge.setOptional(j,_t,"bindMatrix"),Ge.setOptional(j,_t,"bindMatrixInverse");let $e=_t.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ge.setValue(j,"boneTexture",$e.boneTexture,xe))}_t.isBatchedMesh&&(Ge.setOptional(j,_t,"batchingTexture"),Ge.setValue(j,"batchingTexture",_t._matricesTexture,xe),Ge.setOptional(j,_t,"batchingIdTexture"),Ge.setValue(j,"batchingIdTexture",_t._indirectTexture,xe),Ge.setOptional(j,_t,"batchingColorTexture"),_t._colorsTexture!==null&&Ge.setValue(j,"batchingColorTexture",_t._colorsTexture,xe));let Nn=xt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&bt.update(_t,xt,Mn),(zn||le.receiveShadow!==_t.receiveShadow)&&(le.receiveShadow=_t.receiveShadow,Ge.setValue(j,"receiveShadow",_t.receiveShadow)),(pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial)&&pt.envMap===null&&ot.environment!==null&&(En.envMapIntensity.value=ot.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=Xv()),zn){if(Ge.setValue(j,"toneMappingExposure",T.toneMappingExposure),le.needsLights&&tn(En,Ci),qt&&pt.fog===!0&&Yt.refreshFogUniforms(En,qt),Yt.refreshMaterialUniforms(En,pt,it,et,b.state.transmissionRenderTarget[F.id]),le.needsLights&&le.numLightProbeGrids>0){let $e=v,mn=0;for(let Wn of b.state.lightProbeGridArray)Wn.texture!==null&&($e.textures[mn]=Wn.texture,$e.min[mn]=Wn.boundingBox.min,$e.max[mn]=Wn.boundingBox.max,$e.resolution[mn]=Wn.resolution,mn++);for(let Wn in $e)$e[Wn].length=mn;En.probesSH.value=$e.textures,En.probesMin.value=$e.min,En.probesMax.value=$e.max,En.probesResolution.value=$e.resolution}Vs.upload(j,Qs(le),En,xe)}if(pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Vs.upload(j,Qs(le),En,xe),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&Ge.setValue(j,"center",_t.center),Ge.setValue(j,"modelViewMatrix",_t.modelViewMatrix),Ge.setValue(j,"normalMatrix",_t.normalMatrix),Ge.setValue(j,"modelMatrix",_t.matrixWorld),pt.uniformsGroups!==void 0){let $e=pt.uniformsGroups;for(let mn=0,Wn=$e.length;mn<Wn;mn++){let ho=$e[mn];fe.update(ho,Mn),fe.bind(ho,Mn)}}return Mn}function tn(F,ot){F.ambientLightColor.needsUpdate=ot,F.lightProbe.needsUpdate=ot,F.sunLights.needsUpdate=ot,F.sunLightShadows.needsUpdate=ot,F.directionalLights.needsUpdate=ot,F.directionalLightShadows.needsUpdate=ot,F.pointLights.needsUpdate=ot,F.pointLightShadows.needsUpdate=ot,F.spotLights.needsUpdate=ot,F.spotLightShadows.needsUpdate=ot,F.rectAreaLights.needsUpdate=ot,F.hemisphereLights.needsUpdate=ot}function lo(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(F,ot,xt){let pt=ce.get(F);pt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),ce.get(F.texture).__webglTexture=ot,ce.get(F.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:xt,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ot){let xt=ce.get(F);xt.__webglFramebuffer=ot,xt.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(F,ot=0,xt=0){N=F,X=ot,k=xt;let pt=null,_t=!1,qt=!1;if(F){let Jt=ce.get(F);if(Jt.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(j.FRAMEBUFFER,Jt.__webglFramebuffer),K.copy(F.viewport),at.copy(F.scissor),ft=F.scissorTest,Ot.viewport(K),Ot.scissor(at),Ot.setScissorTest(ft),z=-1;return}else if(Jt.__webglFramebuffer===void 0)xe.setupRenderTarget(F);else if(Jt.__hasExternalTextures)xe.rebindTextures(F,ce.get(F.texture).__webglTexture,ce.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Ee=F.depthTexture;if(Jt.__boundDepthTexture!==Ee){if(Ee!==null&&ce.has(Ee)&&(F.width!==Ee.image.width||F.height!==Ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(F)}}let ee=F.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(qt=!0);let he=ce.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(he[ot])?pt=he[ot][xt]:pt=he[ot],_t=!0):F.samples>0&&xe.useMultisampledRTT(F)===!1?pt=ce.get(F).__webglMultisampledFramebuffer:Array.isArray(he)?pt=he[xt]:pt=he,K.copy(F.viewport),at.copy(F.scissor),ft=F.scissorTest}else K.copy(ct).multiplyScalar(it).floor(),at.copy(Dt).multiplyScalar(it).floor(),ft=J;if(xt!==0&&(pt=q),Ot.bindFramebuffer(j.FRAMEBUFFER,pt)&&Ot.drawBuffers(F,pt),Ot.viewport(K),Ot.scissor(at),Ot.setScissorTest(ft),_t){let Jt=ce.get(F.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Jt.__webglTexture,xt)}else if(qt){let Jt=ot;for(let ee=0;ee<F.textures.length;ee++){let he=ce.get(F.textures[ee]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+ee,he.__webglTexture,xt,Jt)}}else if(F!==null&&xt!==0){let Jt=ce.get(F.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Jt.__webglTexture,xt)}z=-1};function co(F){let ot=ce.get(F);return(ot.__readFormat!==F.format||ot.__readType!==F.type)&&(ot.__readFormat=F.format,ot.__readType=F.type,ot.__formatReadable=jt.textureFormatReadable(F.format),ot.__typeReadable=jt.textureTypeReadable(F.type)),ot}this.readRenderTargetPixels=function(F,ot,xt,pt,_t,qt,oe,Jt=0){if(!(F&&F.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ee=ce.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&oe!==void 0&&(ee=ee[oe],Array.isArray(ee)&&(ee=ee[0])),ee){Ot.bindFramebuffer(j.FRAMEBUFFER,ee);try{let he=F.textures[Jt],Ee=he.format,ze=he.type;F.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Jt);let se=co(he);if(se.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=F.width-pt&&xt>=0&&xt<=F.height-_t&&j.readPixels(ot,xt,pt,_t,Ft.convert(Ee),Ft.convert(ze),qt)}finally{let he=N!==null?ce.get(N).__webglFramebuffer:null;Ot.bindFramebuffer(j.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(F,ot,xt,pt,_t,qt,oe,Jt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ee=ce.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&oe!==void 0&&(ee=ee[oe],Array.isArray(ee)&&(ee=ee[0])),ee)if(ot>=0&&ot<=F.width-pt&&xt>=0&&xt<=F.height-_t){Ot.bindFramebuffer(j.FRAMEBUFFER,ee);let he=F.textures[Jt],Ee=he.format,ze=he.type;F.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Jt);let se=co(he);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ke),j.bufferData(j.PIXEL_PACK_BUFFER,qt.byteLength,j.STREAM_READ),j.readPixels(ot,xt,pt,_t,Ft.convert(Ee),Ft.convert(ze),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let pn=N!==null?ce.get(N).__webglFramebuffer:null;Ot.bindFramebuffer(j.FRAMEBUFFER,pn);let en=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await hd(j,en,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ke),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,qt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(ke),j.deleteSync(en),qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ot=null,xt=0){let pt=Math.pow(2,-xt),_t=Math.floor(F.image.width*pt),qt=Math.floor(F.image.height*pt),oe=ot!==null?ot.x:0,Jt=ot!==null?ot.y:0;xe.setTexture2D(F,0),j.copyTexSubImage2D(j.TEXTURE_2D,xt,0,0,oe,Jt,_t,qt),Ot.unbindTexture()},this.copyTextureToTexture=function(F,ot,xt=null,pt=null,_t=0,qt=0){let oe,Jt,ee,he,Ee,ze,se,ke,pn,en=F.isCompressedTexture?F.mipmaps[qt]:F.image;if(xt!==null)oe=xt.max.x-xt.min.x,Jt=xt.max.y-xt.min.y,ee=xt.isBox3?xt.max.z-xt.min.z:1,he=xt.min.x,Ee=xt.min.y,ze=xt.isBox3?xt.min.z:0;else{let Ge=Math.pow(2,-_t);oe=Math.floor(en.width*Ge),Jt=Math.floor(en.height*Ge),F.isDataArrayTexture?ee=en.depth:F.isData3DTexture?ee=Math.floor(en.depth*Ge):ee=1,he=0,Ee=0,ze=0}pt!==null?(se=pt.x,ke=pt.y,pn=pt.z):(se=0,ke=0,pn=0);let Ke=Ft.convert(ot.format),xn=Ft.convert(ot.type),le;ot.isData3DTexture?(xe.setTexture3D(ot,0),le=j.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(xe.setTexture2DArray(ot,0),le=j.TEXTURE_2D_ARRAY):(xe.setTexture2D(ot,0),le=j.TEXTURE_2D),Ot.activeTexture(j.TEXTURE0),Ot.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,ot.flipY),Ot.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),Ot.pixelStorei(j.UNPACK_ALIGNMENT,ot.unpackAlignment);let we=Ot.getParameter(j.UNPACK_ROW_LENGTH),Ye=Ot.getParameter(j.UNPACK_IMAGE_HEIGHT),xi=Ot.getParameter(j.UNPACK_SKIP_PIXELS),Mn=Ot.getParameter(j.UNPACK_SKIP_ROWS),wr=Ot.getParameter(j.UNPACK_SKIP_IMAGES);Ot.pixelStorei(j.UNPACK_ROW_LENGTH,en.width),Ot.pixelStorei(j.UNPACK_IMAGE_HEIGHT,en.height),Ot.pixelStorei(j.UNPACK_SKIP_PIXELS,he),Ot.pixelStorei(j.UNPACK_SKIP_ROWS,Ee),Ot.pixelStorei(j.UNPACK_SKIP_IMAGES,ze);let zn=F.isDataArrayTexture||F.isData3DTexture,Ci=ot.isDataArrayTexture||ot.isData3DTexture;if(F.isDepthTexture){let Ge=ce.get(F),En=ce.get(ot),Nn=ce.get(Ge.__renderTarget),$e=ce.get(En.__renderTarget);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let mn=0;mn<ee;mn++)zn&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ce.get(F).__webglTexture,_t,ze+mn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ce.get(ot).__webglTexture,qt,pn+mn)),j.blitFramebuffer(he,Ee,he+oe,Ee+Jt,se,ke,se+oe,ke+Jt,j.DEPTH_BUFFER_BIT,j.NEAREST);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(_t!==0||F.isRenderTargetTexture||ce.has(F)){let Ge=ce.get(F),En=ce.get(ot);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,R),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,U);for(let Nn=0;Nn<ee;Nn++)zn?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ge.__webglTexture,_t,ze+Nn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ge.__webglTexture,_t),Ci?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,En.__webglTexture,qt,pn+Nn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,En.__webglTexture,qt),_t!==0?j.blitFramebuffer(he,Ee,he+oe,Ee+Jt,se,ke,se+oe,ke+Jt,j.COLOR_BUFFER_BIT,j.NEAREST):Ci?j.copyTexSubImage3D(le,qt,se,ke,pn+Nn,he,Ee,oe,Jt):j.copyTexSubImage2D(le,qt,se,ke,he,Ee,oe,Jt);Ot.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Ci?F.isDataTexture||F.isData3DTexture?j.texSubImage3D(le,qt,se,ke,pn,oe,Jt,ee,Ke,xn,en.data):ot.isCompressedArrayTexture?j.compressedTexSubImage3D(le,qt,se,ke,pn,oe,Jt,ee,Ke,en.data):j.texSubImage3D(le,qt,se,ke,pn,oe,Jt,ee,Ke,xn,en):F.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,qt,se,ke,oe,Jt,Ke,xn,en.data):F.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,qt,se,ke,en.width,en.height,Ke,en.data):j.texSubImage2D(j.TEXTURE_2D,qt,se,ke,oe,Jt,Ke,xn,en);Ot.pixelStorei(j.UNPACK_ROW_LENGTH,we),Ot.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ye),Ot.pixelStorei(j.UNPACK_SKIP_PIXELS,xi),Ot.pixelStorei(j.UNPACK_SKIP_ROWS,Mn),Ot.pixelStorei(j.UNPACK_SKIP_IMAGES,wr),qt===0&&ot.generateMipmaps===!0&&ot.mipmapsAutoUpdate===!0&&j.generateMipmap(le),Ot.unbindTexture()},this.initRenderTarget=function(F){ce.get(F).__webglFramebuffer===void 0&&xe.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?xe.setTextureCube(F,0):F.isData3DTexture?xe.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?xe.setTexture2DArray(F,0):xe.setTexture2D(F,0),Ot.unbindTexture()},this.resetState=function(){X=0,k=0,N=null,Ot.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var tp={type:"change"},pu={type:"start"},np={type:"end"},Sc=new Ur,ep=new Yn,Yv=Math.cos(70*Dn.DEG2RAD),Rn=new rt,jn=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},du=1e-6,Ec=class extends Xa{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new rt,this.cursor=new rt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new rt,this._lastQuaternion=new ri,this._lastTargetPosition=new rt,this._quat=new ri().setFromUnitVectors(t.up,new rt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new rt,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new rt,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jv.bind(this),this._onPointerDown=Zv.bind(this),this._onPointerUp=Kv.bind(this),this._onContextMenu=nx.bind(this),this._onMouseWheel=jv.bind(this),this._onKeyDown=Qv.bind(this),this._onTouchStart=tx.bind(this),this._onTouchMove=ex.bind(this),this._onMouseDown=$v.bind(this),this._onMouseMove=qv.bind(this),this._interceptControlDown=ix.bind(this),this._interceptControlUp=rx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tp),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Rn.copy(e).sub(this.target),Rn.applyQuaternion(this._quat),this._spherical.setFromVector3(Rn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=jn:n>Math.PI&&(n-=jn),r<-Math.PI?r+=jn:r>Math.PI&&(r-=jn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Rn.setFromSpherical(this._spherical),Rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Rn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new rt(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new rt(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<Yv?this.object.lookAt(this.target):(ep.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(ep,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>du||8*(1-this._lastQuaternion.dot(this.object.quaternion))>du||this._lastTargetPosition.distanceToSquared(this.target)>du?(this.dispatchEvent(tp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?jn/60*this.autoRotateSpeed*t:jn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Rn.setFromMatrixColumn(e,0),Rn.multiplyScalar(-t),this._panOffset.add(Rn)}_panUp(t,e){this.screenSpacePanning===!0?Rn.setFromMatrixColumn(e,1):(Rn.setFromMatrixColumn(e,0),Rn.crossVectors(this.object.up,Rn)),Rn.multiplyScalar(t),this._panOffset.add(Rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Rn.copy(r).sub(this.target);let s=Rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=t-n.left,s=e-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/e.clientHeight),this._rotateUp(jn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-jn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(n,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),r=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(jn*this._rotateDelta.x/e.clientHeight),this._rotateUp(jn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,r=t.pageY-e.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Jv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Kv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(np),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $v(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Je.DOLLY;break;case _i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}break;case _i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(pu)}function qv(i){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function jv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(i.preventDefault(),this.dispatchEvent(pu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(np))}function Qv(i){this.enabled!==!1&&this._handleKeyDown(i)}function tx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(i),this.state=Je.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(i),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Je.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(pu)}function ex(i){switch(this._trackPointer(i),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Je.NONE}}function nx(i){this.enabled!==!1&&i.preventDefault()}function ix(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mu=new Yn,wc=new Or,Xs=new Nt,gu=new rt,Tc=class extends Ec{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:_i.PAN,MIDDLE:_i.DOLLY,RIGHT:_i.ROTATE},this.touches={ONE:Ei.PAN,TWO:Ei.DOLLY_ROTATE},this._panWorldStart=new rt}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;mu.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Xs.x=(t.clientX-n.left)/n.width*2-1,Xs.y=-((t.clientY-n.top)/n.height)*2+1,wc.setFromCamera(Xs,this.object),wc.ray.intersectPlane(mu,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Xs.x=(t.clientX-n.left)/n.width*2-1,Xs.y=-((t.clientY-n.top)/n.height)*2+1,wc.setFromCamera(Xs,this.object),wc.ray.intersectPlane(mu,gu)&&(gu.sub(this._panWorldStart),this._panOffset.copy(gu).negate(),this.update())}};var Ac=class extends Nr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Pn;t.deleteAttribute("uv");let e=new mr({side:Bn}),n=new mr,r=new Ha(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ce(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new _n(t,n,6),o=new rn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ce(t,Ys(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ce(t,Ys(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ce(t,Ys(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ce(t,Ys(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let m=new Ce(t,Ys(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let u=new Ce(t,Ys(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ys(i){return new Ba({color:0,emissive:16777215,emissiveIntensity:i})}function Mr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],m=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let m=0;m<i.length;++m){let u=i[m].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=i[m].attributes.position.count}l.setIndex(d)}for(let h in s){let d=ip(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<d;++m){let u=[];for(let E=0;E<a[h].length;++E)u.push(a[h][E][m]);let p=ip(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function ip(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ii(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let m=0,u=h.count;m<u;m++)for(let p=0;p<e;p++){let E=h.getComponent(m,p);o.setComponent(m+d,p,E)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}function sp(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count,a=0,o=Object.keys(i.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],m=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),E=m*p;for(let g=0;g<s;g++){let y=n?n.getX(g):g,S="";for(let v=0,x=o.length;v<x;v++){let b=o[v],_=i.getAttribute(b),M=_.itemSize;for(let P=0;P<M;P++)S+=`${Math.trunc(_[d[P]](y)*p+E)},`}S in e?h.push(e[S]):(l.push(y),e[S]=a,h.push(a),a++)}let f=i.clone();for(let g in i.attributes)f.setAttribute(g,rp(i.attributes[g],l,c));for(let g in i.morphAttributes)f.morphAttributes[g]=i.morphAttributes[g].map(y=>rp(y,l,c));return f.setIndex(h),f}function rp(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,r=n?i.data:i,s=n?r.stride:i.itemSize,a=n?e.get(r):void 0;if(a===void 0){let l=new r.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[t[c]*s+h];a=n?new r.constructor(l,s,r.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(r.usage),n&&e.set(r,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var yu={aniso:8,scene:null};function Qn(i){var t=i;return function(){return t=t*16807%2147483647,(t-1)/2147483646}}function me(i,t,e,n,r,s){var a=document.createElement("canvas");a.width=i,a.height=t,e(a.getContext("2d"),i,t);var o=new Ta(a);return o.colorSpace=Fn,o.anisotropy=yu.aniso,o.wrapS=o.wrapT=s?mi:Ss,o.repeat.set(n||1,r||1),o}function re(i,t){var e=new mr(Object.assign({color:i,roughness:.9,metalness:0},t||{}));return e.userData.tr=!!e.transparent,e}function xu(i,t){return[i[0]-t[0],i[1]-t[1],i[2]-t[2]]}function lp(i,t,e){var n=xu(t,i),r=xu(e,i),s=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]],a=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/a,s[1]/a,s[2]/a]}var Rc=new de;function He(){this.p=[],this.n=[],this.c=[]}He.prototype={tri:function(i,t,e,n){var r=lp(i,t,e);Rc.set(n);for(var s of[i,t,e])this.p.push(s[0],s[1],s[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Rc.r,Rc.g,Rc.b);return this},quad:function(i,t,e,n,r){return this.tri(i,t,e,r),this.tri(i,e,n,r)},box:function(i,t,e,n,r,s,a,o){var l=[i,e,r],c=[t,e,r],h=[t,e,s],d=[i,e,s],m=[i,n,r],u=[t,n,r],p=[t,n,s],E=[i,n,s];return this.quad(d,h,p,E,a),this.quad(c,l,m,u,a),this.quad(h,c,u,p,a),this.quad(l,d,E,m,a),this.quad(E,p,u,m,o||a),this.quad(l,c,h,d,a)},slab:function(i,t,e,n,r,s,a){var o=function(c){return[c[0],c[1]-r,c[2]]},l=a||s;return this.quad(i,t,e,n,s),this.quad(o(n),o(e),o(t),o(i),l),this.quad(o(i),o(t),t,i,l),this.quad(o(t),o(e),e,t,l),this.quad(o(e),o(n),n,e,l),this.quad(o(n),o(i),i,n,l)},skirt:function(i,t,e,n,r,s){var a=function(o){return[o[0],o[1]-r,o[2]]};return this.quad(a(n),a(e),a(t),a(i),s),this.quad(a(i),a(t),t,i,s),this.quad(a(t),a(e),e,t,s),this.quad(a(e),a(n),n,e,s),this.quad(a(n),a(i),i,n,s)},poly:function(i,t,e,n,r){for(var s=i.length,a=0;a<s;a++){var o=i[a],l=i[(a+1)%s];this.quad([o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]],n)}for(var c=1;c<s-1;c++)this.tri([i[0][0],e,i[0][1]],[i[c][0],e,i[c][1]],[i[c+1][0],e,i[c+1][1]],r||n);return this},cyl:function(i,t,e,n,r,s,a,o){o=o||8;for(var l=0;l<o;l++){var c=l/o*6.2832,h=(l+1)/o*6.2832;this.quad([i+e*Math.cos(c),r,t+e*Math.sin(c)],[i+e*Math.cos(h),r,t+e*Math.sin(h)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],[i+n*Math.cos(c),s,t+n*Math.sin(c)],a),this.tri([i,s,t],[i+n*Math.cos(c),s,t+n*Math.sin(c)],[i+n*Math.cos(h),s,t+n*Math.sin(h)],a)}return this},bar:function(i,t,e,n){var r=xu(t,i),s=Math.hypot(r[0],r[1],r[2])||1,a=[r[0]/s,r[1]/s,r[2]/s],o=Math.abs(a[1])>.9?[1,0,0]:[0,1,0],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(l[0],l[1],l[2]);l=l.map(function(m){return m/c*e/2});var h=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],d=function(m,u,p){return[m[0]+l[0]*u+h[0]*p,m[1]+l[1]*u+h[1]*p,m[2]+l[2]*u+h[2]*p]};return this.quad(d(i,-1,-1),d(i,1,-1),d(t,1,-1),d(t,-1,-1),n),this.quad(d(i,1,-1),d(i,1,1),d(t,1,1),d(t,1,-1),n),this.quad(d(i,1,1),d(i,-1,1),d(t,-1,1),d(t,1,1),n),this.quad(d(i,-1,1),d(i,-1,-1),d(t,-1,-1),d(t,-1,1),n)},mesh:function(i){if(!this.p.length)return null;var t=new Qe;t.setAttribute("position",new ue(this.p,3)),t.setAttribute("normal",new ue(this.n,3)),t.setAttribute("color",new ue(this.c,3));var e=new Ce(t,re("#ffffff",Object.assign({vertexColors:!0,side:Me,roughness:.82},i||{})));return e.castShadow=e.receiveShadow=!0,e}};function Fe(){this.p=[],this.n=[],this.u=[]}Fe.prototype={tri:function(i,t,e,n,r,s){var a=lp(i,t,e);return[i,t,e].forEach(function(o){this.p.push(o[0],o[1],o[2]),this.n.push(a[0],a[1],a[2])},this),this.u.push(n[0],n[1],r[0],r[1],s[0],s[1]),this},quad:function(i,t,e,n,r,s,a,o){return this.tri(i,t,e,r,s,a),this.tri(i,e,n,r,a,o)},mesh:function(i,t){if(!this.p.length)return null;var e=new Qe;e.setAttribute("position",new ue(this.p,3)),e.setAttribute("normal",new ue(this.n,3)),e.setAttribute("uv",new ue(this.u,2));var n=new Ce(e,i);return n.castShadow=t!==!1,n.receiveShadow=!0,n}};var _u=null,ap={};function Zs(i){return _u=_u||me(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,0,e,5),t.fillRect(0,n-7,e,3);for(var r=5;r<e;r+=16)t.fillRect(r,0,3,n)},1,1),ap[i]=ap[i]||re(i,{map:_u,transparent:!0,depthWrite:!1,side:Me,roughness:.6})}var vu=null,op={};function Mu(i){return vu=vu||me(64,64,function(t,e,n){t.clearRect(0,0,e,n),t.fillStyle="#fff",t.fillRect(0,22,e,5),t.fillRect(0,47,e,5);for(var r=1;r<e;r+=16)t.beginPath(),t.moveTo(r,n),t.lineTo(r,9),t.lineTo(r+5,0),t.lineTo(r+10,9),t.lineTo(r+10,n),t.fill()},1,1),op[i]=op[i]||re(i,{map:vu,transparent:!0,alphaTest:.35,side:Me,roughness:.8})}function sn(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/4;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,1],[0,1])}var St=13,fn="#f1efea";var Xr="#38342f",ui="#c4680f",Ic="#c4232a";function ti(i,t,e,n,r,s){var a=i.createLinearGradient(0,e,0,e+r);s===4?(a.addColorStop(0,"#a3a9ac"),a.addColorStop(.5,"#6b7276"),a.addColorStop(1,"#474d51")):s===3?(a.addColorStop(0,"#5d544b"),a.addColorStop(.5,"#38322d"),a.addColorStop(1,"#28231f")):s===2?(a.addColorStop(0,"#7a7166"),a.addColorStop(.45,"#4c443b"),a.addColorStop(1,"#332c26")):s?(a.addColorStop(0,"#4c5a63"),a.addColorStop(.5,"#272d32"),a.addColorStop(1,"#1c2125")):(a.addColorStop(0,"#a5bac6"),a.addColorStop(.45,"#5b7180"),a.addColorStop(1,"#33424c")),i.fillStyle=a,i.fillRect(t,e,n,r),i.fillStyle="rgba(255,255,255,.16)",i.beginPath(),i.moveTo(t,e+r*.75),i.lineTo(t+n*.55,e),i.lineTo(t+n*.8,e),i.lineTo(t,e+r),i.fill()}function Bi(i,t,e,n){this.S=n,this.L=i,this.H=t,this.top=e,this.c=document.createElement("canvas"),this.c.width=Math.round(i*n),this.c.height=Math.round((t+e)*n),this.g=this.c.getContext("2d")}Bi.prototype={x:function(i){return i*this.S},y:function(i){return(this.H+this.top-i)*this.S},rect:function(i,t,e,n,r){this.g.fillStyle=r,this.g.fillRect(this.x(i),this.y(n),(t-i)*this.S,(n-e)*this.S)},opening:function(i,t,e,n){var r=this.S,s=this.g,a=n.frame,o,l,c,h=this;function d(U,X,k,N){ti(s,h.x(U),h.y(N),(X-U)*r,(N-k)*r,n.dark)}function m(U,X,k,N,z){h.rect(U,X,k,N,z)}if(i==="d"){o=n.w||7.4,l=e+.5,c=10.2,m(t-o/2-.35,t+o/2+.35,l-.2,l+c+.35,a);var u=o*.4;d(t-o/2,t-o/2+u-.2,l+2.6,l+8),d(t-o/2,t-o/2+u-.2,l+8.35,l+c),m(t-o/2+.3,t-o/2+u-.5,l+.4,l+2.2,n.dark?"#2a2f33":"#dfe3e4"),d(t-o/2+u+.1,t+o/2,l+.1,l+8),d(t-o/2+u+.1,t+o/2,l+8.35,l+c)}else if(i==="a"){o=n.w||8.2,l=e+.6,c=10.4,m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.4,a);var p=o*.38,E=n.flip?t+o/2-p:t-o/2,f=n.flip?t-o/2:t-o/2+p+.45;d(E,E+p,l+2.7,l+7.7),d(E,E+p,l+8.15,l+c),d(E,E+p,l+.2,l+2.3),d(f,f+o-p-.45,l+.2,l+2.3),d(f,f+o-p-.45,l+2.7,l+c)}else if(i==="v"){o=n.w||10.8,l=e+.6,c=10.2,m(t-o/2-.4,t+o/2+.4,l+c,l+c+1,"#3a342e"),m(t-o/2-.4,t+o/2+.4,l-.2,l+c+.3,a);for(var g=0;g<3;g++){var y=t-o/2+g*o/3+(g?.22:0),S=t-o/2+(g+1)*o/3-(g<2?.22:0);d(y,S,l+.2,l+2.3),d(y,S,l+2.7,l+c)}}else if(i==="e"){o=n.w||9.8,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var v=o*.36,x=t-v/2-.35,b=t+v/2+.35;d(t-o/2,x,l+.2,l+3.1),d(t-o/2,x,l+3.6,l+c),d(b,t+o/2,l+.2,l+3.1),d(b,t+o/2,l+3.6,l+c),d(t-v/2+.3,t+v/2-.3,l+.4,l+3.1),d(t-v/2+.3,t+v/2-.3,l+3.6,l+8.2),d(t-v/2+.3,t+v/2-.3,l+8.8,l+c-.2)}else if(i==="h"){o=n.w||7.2,l=e+.5,c=n.hh||10.4,m(t-o/2-.3,t+o/2+.3,l-.2,l+c+.3,a);var _=o*.46,M=n.flip?t+o/2-_:t-o/2,P=n.flip?t-o/2:t-o/2+_+.4,T=o-_-.4;d(M+.35,M+_-.35,l+.4,l+3.1),d(M+.35,M+_-.35,l+3.6,l+8.2),d(M+.35,M+_-.35,l+8.8,l+c-.2),d(P,P+T,l+.2,l+3.1),d(P,P+T,l+3.6,l+c)}else if(i==="t"){o=n.w||4.8,m(t-o/2-.3,t+o/2+.3,n.y0-.3,n.y1+.3,a);var C=n.md;C?(d(t-o/2,t+o/2,C+.2,n.y1),n.two?(d(t-o/2,t-.18,n.y0,C-.2),d(t+.18,t+o/2,n.y0,C-.2)):d(t-o/2,t+o/2,n.y0,C-.2)):(d(t-o/2,t-.18,n.y0,n.y1),d(t+.18,t+o/2,n.y0,n.y1))}else if(i==="w")o=n.w||6,m(t-o/2-.35,t+o/2+.35,e+3.6,e+10.6,a),d(t-o/2,t-.2,e+4,e+10.2),d(t+.2,t+o/2,e+4,e+10.2);else if(i==="c"){o=n.w||8.4,m(t-o/2-.4,t+o/2+.4,e+.6,e+11.6,a);for(var G=0;G<3;G++){var q=t-o/2+G*o/3+.18,R=q+o/3-.36;d(q,R,e+1,e+3.6),d(q,R,e+3.95,e+9),d(q,R,e+9.35,e+11.2)}}else i==="s"&&(o=n.w||4.6,m(t-o/2-.35,t+o/2+.35,e+1.4,e+11.2,a),d(t-o/2,t-.15,e+1.8,e+8),d(t+.15,t+o/2,e+1.8,e+8),d(t-o/2,t-.15,e+8.35,e+10.8),d(t+.15,t+o/2,e+8.35,e+10.8))},door:function(i,t,e){var n=e.w||6.4,r=e.h||9.8;this.rect(i-n/2-.9,i+n/2+.9,t,t+r+.9,e.portal||"#ffffff"),this.rect(i-n/2,i+n/2,t,t+r,e.col||"#2b2e31");var s=this.S;ti(this.g,this.x(i-n/2+.6),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),ti(this.g,this.x(i+.3),this.y(t+r*.78),(n/2-.9)*s,r*.6*s,!0),ti(this.g,this.x(i-n/2+.6),this.y(t+r-.4),(n-1.2)*s,r*.15*s,!0),this.rect(i-.25,i+.25,t,t+r*.8,"#d8d8d6"),this.rect(i+.6,i+1,t+r*.36,t+r*.5,"#e6e6e4")},stripes:function(i,t,e,n,r,s,a){this.rect(i,t,e,n,r);for(var o=e;o<n;o+=a)this.rect(i,t,o,Math.min(n,o+a*.5),s)},ivy:function(i,t,e,n,r){var s=Qn(r||7),a=this.g,o=(t-i)*(n-e)*3;this.rect(i,t,e,n,"#3f6d2c");for(var l=0;l<o;l++)a.fillStyle=["#2f5a22","#4f8235","#64993f","#39662a"][l%4],a.beginPath(),a.arc(this.x(i+s()*(t-i)),this.y(e+s()*(n-e)),(.35+s()*.5)*this.S,0,7),a.fill()},tex:function(){var i=this.c;return me(i.width,i.height,function(t){t.drawImage(i,0,0)},1,1,!0)}};var Yr="#332b2c";function br(i,t,e,n){var r=i.lite?5:7.4,s=e.len,a=e.wid,o=n.floors*St,l=new He,c={},h=new rn,d=[];h.position.set(i.vx(e.c[0]),e.z,i.vz(e.c[1])),h.rotation.y=-e.ang,i.scene.add(h);var m={S:r,L:s,W:a,H:o,sol:l,id:t,group:h,zs:a/2,zy:-a/2};return m.add=function(u){return u?(u.userData=Object.assign({id:i.obj||t,part:t},u.userData),h.add(u),d.push(u),i.register(i.obj||t,u),u):null},m.rail=function(u){return c[u]=c[u]||new Fe},m.sideU=function(u,p){return(u>0?p-.5:.5-p)*s},m.side=function(u,p,E,f){var g=new Bi(s,o,f||0,r);E(g);var y=null,S=new Fe,v=o+(f||0),x={P:g,T:S,uv:function(b,_){return[b/s,_/v]},q:function(b,_,M,P,T){var C=function(q){return u>0?q-s/2:s/2-q},G=p+(u>0?T||0:-(T||0));S.quad([C(b),M,G],[C(_),M,G],[C(_),P,G],[C(b),P,G],x.uv(b,M),x.uv(_,M),x.uv(_,P),x.uv(b,P))},t:function(b,_,M,P){var T=function(G){return u>0?G-s/2:s/2-G},C=p+(u>0?P:-P);S.tri([T(b[0]),b[1],C],[T(_[0]),_[1],C],[T(M[0]),M[1],C],x.uv(b[0],b[1]),x.uv(_[0],_[1]),x.uv(M[0],M[1]))},done:function(b){m.add(S.mesh(re("#ffffff",Object.assign({map:g.tex(),side:Me,roughness:.7},b||{}))))}};return x},m.balcony=function(u,p,E,f,g,y,S,v){v=v||{};var x=u>0?p-s/2:s/2-p,b=u*a/2,_=u*(a/2+g),M=m.rail(S||n.rail||"#2f3133");l.box(x-f/2,x+f/2,E-1.3,E,Math.min(b,_),Math.max(b,_),y),sn(M,[x-f/2,E,_-u*.2],[x+f/2,E,_-u*.2],4.7),v.open||(sn(M,[x-f/2,E,b],[x-f/2,E,_],4.7),sn(M,[x+f/2,E,b],[x+f/2,E,_],4.7))},m.fin=function(u,p,E,f,g,y,S){var v=u>0?p-s/2:s/2-p,x=u*a/2,b=u*(a/2+g);S=S||.9,l.box(v-S/2,v+S/2,E,f,Math.min(x,b),Math.max(x,b),y)},m.entrance=function(u,p,E,f){f=f||{};var g=u>0?p-s/2:s/2-p,y=u*a/2,S=f.d||7,v=f.w||12,x=function(_){return y+u*_},b=function(_,M,P,T,C,G,q,R){l.box(_,M,P,T,Math.min(x(C),x(G)),Math.max(x(C),x(G)),q,R)};b(g-v/2,g+v/2,E+11.2,E+12.1,0,S,f.canopy||"#2f3235"),f.posts&&(b(g-v/2,g-v/2+.7,E,E+11.2,S-.8,S,f.posts),b(g+v/2-.7,g+v/2,E,E+11.2,S-.8,S,f.posts)),b(g-v/2-1,g+v/2+1,E,E+1.1,0,S+.6,"#c9c5bc","#d9d5cc"),b(g-v/2-1,g+v/2+1,E,E+.55,S+.6,S+2.2,"#bdb9b0","#cfcbc2"),f.side&&(b(g-v/2-.2,g-v/2+.8,E,E+12,0,1.6,f.side),b(g+v/2-.8,g+v/2+.2,E,E+12,0,1.6,f.side))},m.roof=function(u){var p=u.x0===void 0?-s/2:u.x0,E=u.x1===void 0?s/2:u.x1,f=u.ov===void 0?3:u.ov,g=u.E||o,y=u.rh,S=1.1,v=new Fe,x=a/2,b=y/x,_=g-f*b+.9,M=g+y+.9,P=p-(u.end0||0),T=E+(u.end1||0);function C(G,q,R,U,X,k){var N=Math.hypot(q[0]-G[0],q[1]-G[1],q[2]-G[2]),z=Math.hypot(U[0]-G[0],U[1]-G[1],U[2]-G[2]);k=k||[[0,0],[N/10,0],[N/10,z/10],[0,z/10]],v.quad(G,q,R,U,k[0],k[1],k[2],k[3]),l.skirt(G,q,R,U,S,X||u.edge||"#5b5550")}[1,-1].forEach(function(G){var q=(u.gables||[]).filter(function(N){return N.sd===G}).sort(function(N,z){return N.x-z.x}),R=[P];q.forEach(function(N){N.kn!==void 0&&R.push(N.x-N.hw-.2,N.x+N.hw+.2)}),R.push(T);for(var U=0;U+1<R.length;U++){var X=U%2?x-.6:x+f,k=U%2?g+.6*b+.9:_;R[U+1]-R[U]>.3&&C([R[U],k,G*X],[R[U+1],k,G*X],[R[U+1],M,0],[R[U],M,0]),!(U%2)&&u.gutter&&l.box(R[U],R[U+1],_-1.5,_-.4,Math.min(G*(x+f),G*(x+f+.8)),Math.max(G*(x+f),G*(x+f+.8)),u.gutter)}q.forEach(function(N){var z=N.kn||0,tt=N.h,K=N.dy||0,at=N.eo||3.2,ft=G*(x+5),W=tt/N.hw,I=Math.min(M,g+K+z+tt+1.5),$=g+K+z,et=I-W*(N.hw+at),it=function(yt){return G*Math.max(0,(M-yt)/b-.5)},lt=Math.hypot(N.hw+at,I-et)/10;$>g&&[-1,1].forEach(function(yt){var ct=N.x+yt*N.hw,Dt=Math.max(0,x-($-g)/b);l.tri([ct,g,G*x],[ct,$,G*x],[ct,$,G*Dt],N.col||"#46474a")}),[-1,1].forEach(function(yt){var ct=it(et),Dt=it(I),J=N.x+yt*(N.hw+at);C([J,et,ft],[N.x,I,ft],[N.x,I,Dt],[J,et,ct],N.edge,[[0,0],[0,lt],[Math.abs(ft-Dt)/10,lt],[Math.abs(ft-ct)/10,0]])})})}),m.add(v.mesh(re(u.color,{map:i.roofTex(u.tex||"tile"),side:Me,roughness:u.rough||.85,metalness:u.metal||0})))},m.end=function(u,p){var E=u*s/2,f=p.E||o,g=p.rh||0,y=p.y0===void 0?-e.z:p.y0,S=a/2,v=g/S,x=p.par?2:0;if(l.quad([E,y,S],[E,y,-S],[E,f+x,-S],[E,f+x,S],p.col),g&&l.tri([E,f+x,-S],[E,f+g+x,0],[E,f+x,S],p.col),p.plinth){var b=E+u*.15;l.quad([b,y,S],[b,y,-S],[b,p.ph||8,-S],[b,p.ph||8,S],p.plinth)}p.num&&m.num(p.num,E+u*.5,f-(p.ny||6),p.nz===void 0?S-9:p.nz,u,p.ns),p.par&&[-1,1].forEach(function(_){var M=S+(p.pe===void 0?1.4:p.pe),P=f+x-(M-S)*v;l.slab([E-u*1.5,P,_*M],[E+u*.02,P,_*M],[E+u*.02,f+g+x,0],[E-u*1.5,f+g+x,0],3.4,p.col),l.slab([E-u*1.8,P+.75,_*(M+.2)],[E+u*.5,P+.75,_*(M+.2)],[E+u*.5,f+g+x+.75,0],[E-u*1.8,f+g+x+.75,0],.75,p.par)})},m.num=function(u,p,E,f,g,y){y=y||1;var S=new Ce(new Ln(11.6*y,8.7*y),re("#ffffff",{map:i.numTex(u),transparent:!0,side:Me}));S.position.set(p,E,f),S.rotation.y=g*Math.PI/2,S.castShadow=!1,S.userData.keep=1,m.add(S)},m.chimney=function(u,p,E,f,g,y,S){var v=(n.rh||14)/(a/2),x=o+(n.rh||14)-Math.abs(p)*v;if(l.box(u-E/2,u+E/2,x-6,x+g,p-f/2,p+f/2,y),l.box(u-E/2-.5,u+E/2+.5,x+g,x+g+.9,p-f/2-.5,p+f/2+.5,S||"#3a3634"),i.brick&&y==="#8a5a48")for(var b=-E/2+.8;b<E/2;b+=1.6)l.box(u+b-.2,u+b+.2,x-5,x+g,p-f/2-.12,p+f/2+.12,"#5d3b30")},m.terraces=function(u,p,E,f){f=f||{};var g=f.y||0,y=u*a/2,S=function(v,x,b,_,M,P,T,C){var G=y+u*M,q=y+u*P;l.box(Math.min(v,x),Math.max(v,x),b,_,Math.min(G,q),Math.max(G,q),T,C)};p.forEach(function(v){var x=m.sideU(u,v[0]),b=m.sideU(u,v[1]),_=Math.max(1,Math.round(Math.abs(b-x)/(f.step||16)));S(x,b,g,g+.9,0,f.deck||5,"#b9b2a6",f.deckC||"#cdbfa8"),f.grass&&S(x,b,g,g+.85,f.deck||5,E,"#6d9a4a","#79a854");for(var M=0;M<=_;M++){var P=x+(b-x)*M/_;S(P-.35,P+.35,g,g+(f.ph||5),0,f.pd||E,f.part||"#e9e7e2")}f.hedge&&S(x,b,g,g+f.hedge,E-2.8,E,"#47702f","#5a8a3a"),f.front&&sn(m.rail(f.front),[x,g+.8,y+u*E],[b,g+.8,y+u*E],f.fh||4.6)})},m.cage=function(u,p,E,f){var g=u*s/2,y="#34373a",S=function(_){return g+u*_},v=function(_,M,P,T,C,G){l.box(Math.min(S(_),S(M)),Math.max(S(_),S(M)),P,T,C,G,y)};[-1.1,1.1].forEach(function(_){v(1,1.35,E,f,p+_-.16,p+_+.16)});for(var x=E+1;x<f;x+=1.5)v(1.05,1.25,x,x+.22,p-1.1,p+1.1);for(var b=E+8;b<=f;b+=3.4)v(1,4,b,b+.3,p-1.7,p-1.45),v(1,4,b,b+.3,p+1.45,p+1.7),v(3.8,4.05,b,b+.3,p-1.7,p+1.7);[-1.6,0,1.6].forEach(function(_){v(3.8,4.05,E+8,f,p+_-.12,p+_+.12)})},m.fire=function(u,p,E,f,g){var y=u*s/2,S="#2b2e32",v=function(R){return y+u*R},x=6.4,b=3.1,_=function(R,U,X,k,N,z){l.box(Math.min(v(R),v(U)),Math.max(v(R),v(U)),X,k,Math.min(N,z),Math.max(N,z),S)},M=function(R,U,X,k,N,z,tt){l.bar([v(R),U,X],[v(k),N,z],tt,S)};function P(R,U,X,k,N,z){z=z===void 0?N:z,[2.4,4.6].forEach(function($){M(R,N+$,U,X,z+$,k,.3)});for(var tt=0,K=Math.max(1,Math.round(Math.hypot(X-R,k-U)/5));tt<=K;tt++){var at=tt/K,ft=R+(X-R)*at,W=U+(k-U)*at,I=N+(z-N)*at;M(ft,I,W,ft,I+4.7,W,.32)}}function T(R,U){M(.2,U-6,R,x-.5,U-.4,R,.5)}if(f.length<2){_(.2,x,f[0]-.5,f[0],p,E),P(x,p,x,E,f[0]),P(.3,p,x,p,f[0]),P(.3,E,x,E,f[0]),T(p+1,f[0]),T(E-1,f[0]);return}var C=g>0?p:E,G=g>0?E:p,q=G>C?1:-1;f.forEach(function(R,U){if(!U){_(.2,x,R-.5,R,C-q*1,C+q*8.5),P(x,C-q,x,C+q*4.5,R),P(.3,C-q,x,C-q,R),P(.3,C+q*8.5,b,C+q*8.5,R),T(C,R),T(C+q*7.5,R);return}_(.2,b,R-.5,R,C,G),_(b,x,R-.5,R,G-q*9,G),P(x,G-q*9,x,G,R),P(.3,G,x,G,R),P(b,C+q*6,b,G-q*9,R),T(G-q,R),T(G-q*8,R),U<f.length-1?(_(b,x,R-.5,R,C,C+q*5.5),P(x,C,x,C+q*5,R),P(.3,C,x,C,R),T(C+q,R)):P(.3,C,b,C,R);for(var X=f[U-1],k=C+q*5.2,N=G-q*9,z=9,tt=0;tt<z;tt++){var K=(tt+.5)/z,at=k+(N-k)*K,ft=X+(R-X)*K;_(b+.3,x-.2,ft,ft+.3,at-.8,at+.8)}[b+.25,x-.15].forEach(function(W){M(W,X,k,W,R,N,.5)}),P(x-.15,k,x-.15,N,X,R)})},m.pit=function(u,p,E,f,g){var y=u*s/2,S=function(M){return y+u*M},v=f-E,x=new Fe,b=me(Math.round(v*7),Math.round(p*7),function(M,P,T){M.fillStyle="#2f3132",M.fillRect(0,0,P,T),g.forEach(function(C){for(var G=Math.max(4,Math.round(Math.abs(C[1]-C[0])/1.7)),q=C[1]>C[0]?1:-1,R=Math.abs(C[1]-C[0])/G,U=0;U<G;U++){var X=1-U/G,k=Math.round(62+118*X),N=C[0]-E+q*U*R;M.fillStyle="rgb("+k+","+Math.round(k*.97)+","+Math.round(k*.92)+")",M.fillRect(Math.min(N,N+q*R)*7,0,R*7+1,T),M.fillStyle="rgba(0,0,0,.35)",M.fillRect((q>0?N+R-.3:N-R)*7,0,2,T)}})},1,1,!0);x.quad([S(.1),.66,E],[S(.1),.66,f],[S(p),.66,f],[S(p),.66,E],[0,0],[1,0],[1,1],[0,1]),m.add(x.mesh(re("#ffffff",{map:b,side:Me}),!1)),l.box(Math.min(S(p),S(p+.8)),Math.max(S(p),S(p+.8)),0,1.3,E,f,"#a7a299","#b9b4aa");var _=m.rail("#2b2e32");sn(_,[S(p+.4),1.2,E],[S(p+.4),1.2,f],4.4),[E,f].forEach(function(M){g.some(function(P){return Math.abs(P[0]-M)<4})||(l.box(Math.min(S(0),S(p)),Math.max(S(0),S(p)),0,1.3,M-.4,M+.4,"#a7a299"),sn(_,[S(.2),1.2,M],[S(p+.4),1.2,M],4.4))})},m.stack=function(u,p,E,f,g,y,S,v){var x=a/2,b=n.rh,_=p*(E-g/2),M=p*(E+g/2),P=o+b*(1-(E+g/2)/x)-1,T=o+b+y;if(l.box(u-f/2,u+f/2,P,T,Math.min(_,M),Math.max(_,M),S),l.box(u-f/2-.5,u+f/2+.5,T,T+.8,Math.min(_,M)-.5,Math.max(_,M)+.5,v||"#26262a"),n.plank)for(var C=_;Math.abs(C-_)<g;C+=p*1.5)[-1,1].forEach(function(q){l.box(u+q*f/2-.12,u+q*f/2+.12,P,T,Math.min(C,C+p*.5),Math.max(C,C+p*.5),n.plank)});if(n.plank)for(var G=-f/2+.4;G<f/2;G+=1.3)[_,M].forEach(function(q){l.box(u+G,u+G+.5,P,T,q-.12,q+.12,n.plank)})},m.party=function(u,p,E){var f=a/2,g=n.rh,y=2.4,S=g/f;[-1,1].forEach(function(v){l.slab([u-p/2,o-y*S+1.9,v*(f+y)],[u+p/2,o-y*S+1.9,v*(f+y)],[u+p/2,o+g+2.1,0],[u-p/2,o+g+2.1,0],1.6,E)})},m.strip=function(u,p,E,f,g,y,S){var v=(p+E)/2,x=u>0?p-s/2:s/2-p,b=u>0?E-s/2:s/2-E,_=u*a/2,M=u*(a/2+g);l.box(Math.min(x,b),Math.max(x,b),f-1.3,f,Math.min(_,M),Math.max(_,M),y);var P=m.rail(S||n.rail||"#2f3133");sn(P,[x,f,M-u*.2],[b,f,M-u*.2],4.7),[x,b].forEach(function(T){sn(P,[T,f,_],[T,f,M],4.7)})},m.boards=function(u,p,E,f,g,y){var S=m.sideU(u,p),v=m.sideU(u,E),x=u*(a/2+f);if(S>v){var b=S;S=v,v=b}l.box(S,v,g,g+1.4,x-.5,x+.5,"#3b3a3c"),[1.9,3,4.1,5.2].forEach(function(T){l.box(S,v,g+T,g+T+.75,x-.2,x+.2,y)});for(var _=0,M=Math.max(1,Math.round((v-S)/9));_<=M;_++){var P=S+(v-S)*_/M;l.box(P-.3,P+.3,g,g+6.2,x-.4,x+.4,y)}},m.done=function(){return m.add(l.mesh()),Object.keys(c).forEach(function(u){var p=c[u].mesh(Zs(u),!1);p.receiveShadow=!1,p.userData.keep=1,m.add(p)}),{group:h,meshes:d,top:o+(n.rh||14)}},m}function Zr(i,t,e){var n=i.g,r=e.H,s=e.hw,a=e.kn,o=e.gh,l=e.fr,c=function(h){return r+a+o*(1-Math.abs(h)/s)-(e.gap||1.5)};i.rect(t-s,t+s,r,r+a,e.col),n.fillStyle=e.col,n.beginPath(),n.moveTo(i.x(t-s),i.y(r+a)),n.lineTo(i.x(t),i.y(r+a+o)),n.lineTo(i.x(t+s),i.y(r+a)),n.fill(),(e.win||[[-5.2,6.2,1],[5.2,6.2,1],[-e.hw*.56,7.4,0],[e.hw*.56,7.4,0]]).forEach(function(h){var d=t+h[0]-h[1]/2,m=t+h[0]+h[1]/2,u=Math.min(c(d-t),r+17),p=Math.min(c(m-t),r+17),E=r+(h[2]?.7:1.4);function f(S){n.beginPath(),n.moveTo(i.x(d+S),i.y(E+S)),n.lineTo(i.x(m-S),i.y(E+S)),n.lineTo(i.x(m-S),i.y(p-S)),n.lineTo(i.x(d+S),i.y(u-S)),n.closePath()}f(0),n.fillStyle=l,n.fill(),n.save(),f(.45),n.clip(),ti(n,i.x(d),i.y(Math.max(u,p)),h[1]*i.S,(Math.max(u,p)-E)*i.S,e.dark),n.restore();var g=t+h[0]+(h[2]?h[0]<0?.4:-.4:0),y=Math.min(u,p)-1.6;i.rect(g-.22,g+.22,E,h[2]?Math.min(y,r+9.6):y+1.4,l),y>r+8&&i.rect(d,m,Math.min(y,r+9.4),Math.min(y,r+9.4)+.45,l),i.rect(d,m,r+3.9,r+4.3,l)}),e.acc&&i.rect(t-1.1,t+1.1,r-.5,r+a+o,e.acc)}function Jr(i,t,e,n){i.q(t-e.hw,t+e.hw,e.H,e.H+e.kn,n),i.t([t-e.hw,e.H+e.kn],[t+e.hw,e.H+e.kn],[t,e.H+e.kn+e.gh],n)}function Js(i,t,e,n){return{H:i,hw:29.6,kn:4.8,gh:12.4,col:e||Xr,acc:t||ui,fr:n||"#f4f4f2",dark:2,win:[[-4.9,6.4,1],[4.9,6.4,1],[-15.8,7.6,0],[15.8,7.6,0]]}}function sx(i,t,e){var n=br(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.046,.112,.18,.248,.318,.386,.456,.54,.607,.676,.745,.811,.886,.952],o={1:1,5:1,8:1,12:1},l=n.side(1,n.zs,function(u){u.rect(0,r,0,s,Xr);var p=a.map(function(E,f){return[f?(a[f-1]+E)/2:0,f<13?(E+a[f+1])/2:1]});a.forEach(function(E,f){o[f]||u.rect(p[f][0]*r,p[f][1]*r,St,St*4,fn),(f===6||f===7)&&u.rect(p[f][0]*r,p[f][1]*r,St*2,St*3,ui)}),a.forEach(function(E,f){for(var g=0;g<5;g++)(g||f>2)&&u.opening("d",E*r,g*St,{frame:"#f4f4f2",dark:2})})});l.q(0,r,0,s,0),l.done(),a.forEach(function(u,p){for(var E=1;E<5;E++)E===1&&p<3||n.balcony(1,u*r,E*St+.6,12.6,o[p]?4:5.4,o[p]?"#4b4744":p===3||p===10?ui:"#ece9e4")}),[1,5,8,12].forEach(function(u){[-1,1].forEach(function(p){n.fin(1,a[u]*r+p*6.8,u===1?St:0,s,2.6,"#38342f",1.4)})}),bu(n,i,-r/2-4,Cc(r),0,12.6,n.zs-1,n.zs+9,{fascia:"#3a3532",fh:3,mull:9,glass:3}),sn(n.rail("#2f3133"),[-r/2-3.6,12.6,n.zs+8.6],[Cc(r),12.6,n.zs+8.6],4.7),sn(n.rail("#2f3133"),[Cc(r),12.6,n.zs],[Cc(r),12.6,n.zs+8.6],4.7),n.terraces(1,[[.222,1]],9.5,{part:"#8f8b86",ph:5,pd:9.5,step:15.6,grass:1,deck:5});var c=[.043,.118,.194,.269,.34,.409,.473,.563,.624,.688,.756,.824,.893,.96],h=[.265,.76],d=n.side(-1,n.zy,function(u){u.rect(0,r,0,s,Xr),u.rect(0,r,St,St*4,fn),c.forEach(function(p,E){for(var f=E===3||E===10,g=0;g<5;g++)f?g&&u.opening("t",p*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:g*St+1,y1:g*St+11,md:g*St+4.6,two:1}):u.opening("d",p*r,g*St,{frame:"#f4f4f2",dark:2});f&&u.door(p*r,0,{portal:"#ffffff"})}),h.forEach(function(p){Zr(u,p*r,Js(s))})},18);d.q(0,r,0,s,0),h.forEach(function(u){Jr(d,u*r,Js(s),.2),n.balcony(-1,u*r,s+.4,23,6,ui),n.fin(-1,u*r,s,s+11,5.8,ui,1.4)}),d.done(),c.forEach(function(u,p){if(p===3||p===10){n.entrance(-1,u*r,0,{canopy:"#3a3532",side:"#ffffff",w:10});return}for(var E=1;E<5;E++)n.balcony(-1,u*r,E*St+.6,12.6,5.4,p===2||p===4?ui:p>10?"#ece9e4":"#4b4744")}),n.terraces(-1,[[.01,.232],[.306,.72],[.792,.99]],9,{part:"#d9d6d0",front:"#2f3133",step:15.4,deck:9,deckC:"#d3ccbf"}),n.roof({rh:17.8,ov:4,color:Yr,edge:"#2c2527",end0:.5,end1:.5,gables:h.map(function(u){return{sd:-1,x:n.sideU(-1,u),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Xr}})}),[-1,1].forEach(function(u){n.end(u,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:12.4,num:"43",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4})}),fp(n,1,-4,26);var m=r/2+2;return n.sol.box(m,m+.9,0,10.4,n.zs+1,n.zs+17,"#3a3633"),n.sol.box(m+.85,m+1.1,0,8.6,n.zs+4,n.zs+9.4,"#b9a58e"),n.sol.box(m+1.05,m+1.2,8.9,9.7,n.zs+11,n.zs+14.4,"#e0a02c"),n.sol.box(m-2,m,0,10.4,n.zs+1,n.zs+1.8,"#3a3633"),[[-.435,9,9],[-.31,13,16],[-.185,11,13],[-.115,8,8],[-.005,9,9],[.07,10,12],[.2,12,14],[.325,13,16],[.44,9,9]].forEach(function(u,p){n.stack(u[0]*r,1,u[1],2.8,u[2],3.8,"#453430","#2d211e"),p%3!==1&&n.stack(u[0]*r+4.6,1,u[1]-3,2.8,u[2]*.55,4.6,"#453430","#2d211e"),n.stack(u[0]*r+1.5,-1,9,2.8,p%2?9:6,3.8,"#453430","#2d211e")}),n.done()}function Cc(i){return-i/2+.212*i}function bu(i,t,e,n,r,s,a,o,l){var c=n-e,h=s-r,d=i.S,m=o>a?1:-1,u=function(g){return me(Math.max(64,Math.round(g*d)),Math.round(h*d),function(y,S,v){y.fillStyle=l.fascia,y.fillRect(0,0,S,v);var x=l.fh*d;ti(y,0,x,S,v-x-.7*d,l.glass||!0),y.fillStyle=l.frame||"#26282b";for(var b=0;b<=g;b+=l.mull)y.fillRect(b*d-d*.25,x,d*.5,v);y.fillRect(0,x+(v-x)*.24,S,d*.35),y.fillRect(0,v-.8*d,S,d),l.draw&&g>40&&l.draw(y,d,g,h)},1,1,!0)},p=new Fe;p.quad([e,r,o],[n,r,o],[n,s,o],[e,s,o],[0,0],[1,0],[1,1],[0,1]),i.add(p.mesh(re("#ffffff",{map:u(c),roughness:.35,metalness:.15,side:Me})));var E=new Fe,f=Math.abs(o-a);[e,n].forEach(function(g){E.quad([g,r,a],[g,r,o],[g,s,o],[g,s,a],[0,0],[1,0],[1,1],[0,1])}),i.add(E.mesh(re("#ffffff",{map:u(f),roughness:.35,metalness:.15,side:Me}))),i.sol.quad([e,s,a],[n,s,a],[n,s,o],[e,s,o],l.roof||"#5a5450")}function ax(i,t,e){var n=br(i,t,e,{rail:"#57514c",floors:5,rh:17.8,plank:"#6f5342"}),r=n.L,s=n.H,a=[.027,.075,.127,.173,.217,.262,.309,.357,.408,.457,.501,.547,.598,.642,.704,.744,.788,.831,.876,.924,.971],o={3:1,10:1,17:1},l={2:1,4:1,9:1,11:1,16:1,18:1},c=[.173,.501,.831],h=n.side(1,n.zs,function(f){f.rect(0,r,0,s,Xr),f.rect(0,r,St,St*4,fn),a.forEach(function(g,y){for(var S=0;S<5;S++)o[y]?S&&f.opening("t",g*r,0,{frame:"#f4f4f2",dark:2,w:5.4,y0:S*St+1,y1:S*St+11,md:S*St+4.6,two:1}):f.opening("d",g*r,S*St,{frame:"#f4f4f2",dark:2,w:7});o[y]&&f.door(g*r,0,{portal:"#ffffff"})}),c.forEach(function(g){Zr(f,g*r,Js(s,"#9a5a2c"))})},18);h.q(0,r,0,s,0),c.forEach(function(f){Jr(h,f*r,Js(s),.2),n.balcony(1,f*r,s+.4,23,6,ui),n.fin(1,f*r,s,s+11,5.8,"#a8622c",1.4)}),h.done(),a.forEach(function(f,g){if(o[g]){n.entrance(1,f*r,0,{canopy:"#ffffff",side:"#ffffff",w:10});return}for(var y=1;y<5;y++)n.balcony(1,f*r,y*St+.6,12.4,5.4,l[g]?ui:y===4&&g<3?"#ece9e4":"#4b4744")}),n.terraces(1,[[.005,.15],[.196,.478],[.524,.808],[.854,.995]],7.5,{part:"#6b6662",front:"#2f3133",step:15.4,deck:7.5,deckC:"#cfc8bb",ph:4.6});var d="t d p d t d p d t d p d t".split(" "),m=[];d.forEach(function(f){for(var g=f==="t"?3:f==="p"?2:1,y=0;y<g;y++)m.push([f,y])});var u=m.length,p=r/u,E=n.side(-1,n.zy,function(f){f.rect(0,r,0,s,Xr),m.forEach(function(g,y){g[0]!=="d"&&f.rect(y*p,(y+1)*p,St,St*4,fn),g[0]==="p"&&f.rect(y*p,(y+1)*p,St*2,St*3,ui)}),m.forEach(function(g,y){for(var S=0;S<5;S++)f.opening("d",(y+.5)*p,S*St,{frame:"#f4f4f2",dark:2,w:7})})});return E.q(0,r,0,s,0),E.done(),m.forEach(function(f,g){for(var y=1;y<5;y++)n.balcony(-1,(g+.5)*p,y*St+.6,11.8,f[0]==="d"?4:5.4,f[0]==="d"?"#4b4744":f[0]==="t"&&f[1]===1?ui:"#ece9e4");f[0]==="d"&&[0,1].forEach(function(S){n.fin(-1,(g+S)*p,0,s,2.6,"#38342f",1.3)})}),n.terraces(-1,[[.004,.996]],10,{part:"#d9d6d0",step:p,deck:6,grass:1,ph:5}),n.roof({rh:17.8,ov:4,color:Yr,edge:"#2c2527",end0:.5,end1:.5,gables:c.map(function(f){return{sd:1,x:n.sideU(1,f),hw:29.6,h:12.4,kn:4.8,edge:"#3a2826",col:Xr}})}),[-1,1].forEach(function(f){n.end(f,{col:"#e9e8e6",rh:17.8,plinth:"#38342f",ph:St,num:"45",par:"#352b2b",ny:9,nz:n.W/2-6.4,ns:.74,pe:4}),mx(n,f),fp(n,f,-6,26)}),[-.46,-.36,-.27,-.17,-.09,0,.08,.16,.25,.36,.46].forEach(function(f,g){var y=g%3?15:9;n.stack(f*r,-1,y/2+4,2.8,y,3.8,"#453430","#2d211e"),g%2&&n.stack(f*r+4.6,-1,6,2.8,8,4.6,"#453430","#2d211e"),[1,5,9].includes(g)||n.stack(f*r+2,1,7,2.8,7,3.8,"#453430","#2d211e")}),n.done()}function ox(i,t,e){var n=80,r=-(e.wid/2-n/2),s=Math.cos(e.ang),a=Math.sin(e.ang),o=Object.assign({},e,{wid:n,c:[e.c[0]-a*r,e.c[1]+s*r]}),l=19,c=br(i,t,o,{floors:4,rh:15.4}),h=c.L;c.group.position.y+=0;var d=c.H,m=d-2.4,u="#5a4a3c";c.group.position.y=o.z+l,o.z=e.z+l;var p="#e6e3de",E="#77716b",f="#b9652a",g=[[.047,"a"],[.1155,"v"],[.18,"a"],[.2507,"a"],[.318,"a"],[.3927,"v"],[.4637,"b"],[.531,"a"],[.6056,"v"],[.676,"b"],[.7465,"a"],[.8197,"a"],[.886,"v"],[.956,"a"]];function y(N,z,tt){var K=z[1];N.opening(K==="v"?"v":"a",z[0]*h,tt*St,{frame:p,dark:2,flip:K==="b"})}var S=c.side(1,c.zs,function(N){N.rect(0,h,0,d,fn),N.rect(.7144*h,.779*h,St,St*3,f),g.forEach(function(z){for(var tt=0;tt<4;tt++)y(N,z,tt)})});S.q(0,h,0,d,0),S.done();function v(N,z,tt){for(var K=0;K<4;K++){for(var at=K*St+.6,ft=0;ft+1<z.length;ft++)c.balcony(N,(z[ft]+z[ft+1])/2*h,at,(z[ft+1]-z[ft])*h,5.4,K&&tt[ft]?ui:"#f1efea",E,{open:1});[z[0],z[z.length-1]].forEach(function(I,$){var et=I*h+($?-.15:.15),it=N>0?et-h/2:h/2-et;sn(c.rail(E),[it,at,N*n/2],[it,at,N*(n/2+5.4)],4.7)})}for(var W=1;W+1<z.length;W++)c.fin(N,z[W]*h,0,d,5.2,"#f1efea",.9)}v(1,[.002,.0704,.1448,.21],[]),v(1,[.2158,.28],[1]),v(1,[.2885,.352,.4254,.4946],[1,1,1]),v(1,[.5014,.569,.644,.707],[1,1,1]),v(1,[.7144,.779],[1]),v(1,[.787,.8524,.9268,.998],[1,1,1]),c.fin(1,.498*h,St,St*3+.6,5.6,f,1.3),c.fin(1,.7144*h,St,St*3,5.2,f,.8),c.fin(1,.779*h,St,St*3,5.2,f,.8);var x=[[.0465,"b"],[.1175,"v"],[.195,"a"],[.272,"s"],[.339,"a"],[.401,"v"],[.471,"a"],[.543,"b"],[.611,"v"],[.679,"b"],[.735,"s"],[.817,"b"],[.895,"v"],[.966,"a"]],b=[.292,.72],_=c.side(-1,c.zy,function(N){N.rect(0,h,0,d,fn),[[.2423,.295],[.7207,.772]].forEach(function(z){N.rect(z[0]*h,z[1]*h,0,d,"#b9bbbd")}),[[.069,.154],[.859,.931]].forEach(function(z){N.stripes(z[0]*h,z[1]*h,0,d,u,"#443829",1.4)}),x.forEach(function(z){for(var tt=0;tt<4;tt++)if(z[1]==="s"){var K=z[0]*h,at=tt*St+1.6;N.rect(K-2.9,K+2.9,at,at+7.6,p),ti(N.g,N.x(K-2.5),N.y(at+7.2),2.3*N.S,6.8*N.S,2),ti(N.g,N.x(K+.2),N.y(at+7.2),2.3*N.S,6.8*N.S,2)}else y(N,z,tt)}),b.forEach(function(z){Zr(N,z*h,Js(m,ui,fn,p))})},18);_.q(0,h,0,d,0),b.forEach(function(N){Jr(_,N*h,Js(m),.2),c.balcony(-1,N*h,m+.4,31,6.4,"#f1efea",E),c.fin(-1,N*h,m,m+13,6,ui,1.4)}),_.done(),v(-1,[.002,.069,.154,.2355],[0,1,0]),v(-1,[.295,.3655,.4364,.507],[]),v(-1,[.511,.579,.651,.7207],[]),v(-1,[.774,.859,.931,.998],[0,1,0]),c.fin(-1,.509*h,0,St*3+.6,5.8,"#e0a02c",1.3),c.roof({rh:15.4,ov:4.5,color:Yr,edge:"#2c2527",end0:.5,end1:.5,gables:b.map(function(N){return{sd:-1,x:c.sideU(-1,N),hw:29.6,h:12.4,kn:4.8,dy:-2.4,edge:"#3a2826",col:fn}})}),[-1,1].forEach(function(N){c.end(N,{col:"#eceae6",rh:15.4,num:"41",par:"#352b2b",ny:7.5,nz:c.W/2-6.4,ns:.74,pe:4.4})}),[[-.445,3],[-.32,3],[-.195,2],[-.05,1],[.07,1],[.2,2],[.325,3],[.45,3]].forEach(function(N){for(var z=0;z<N[1];z++)c.chimney(N[0]*h+(z-1)*1.2,11-z*6.4,3.3,3.5,5.4-(z===1?1.4:0),"#453430","#2d211e");N[1]>1&&c.chimney(N[0]*h+5,5,3.3,3.5,5,"#453430","#2d211e")});var M=me(Math.round(h*c.S),Math.round(l*c.S),function(N,z,tt){var K={S:c.S,H:l,top:0,g:N,x:Bi.prototype.x,y:Bi.prototype.y,rect:Bi.prototype.rect,door:Bi.prototype.door};K.rect(0,h,0,l,"#857c74");function at(W,I){K.rect(W*h-I/2-.4,W*h+I/2+.4,5.6,13.4,p),ti(N,K.x(W*h-I/2),K.y(13),I*c.S,7*c.S,2),K.rect(W*h-.2,W*h+.2,5.6,13.4,p)}[[.055,.11],[.405,.445],[.86,.9]].forEach(function(W){K.rect(W[0]*h,W[1]*h,5,14,"#eeece7")}),[[.475,.54],[.93,.985]].forEach(function(W){K.rect(W[0]*h,W[1]*h,5,14,"#e6a22e")}),[.05,.115,.4,.46,.56,.64,.85,.915].forEach(function(W){at(W,6)}),K.rect(.15*h,.192*h,0,15.2,"#6b523c");for(var ft=1;ft<15;ft+=1.1)K.rect(.15*h,.192*h,ft,ft+.16,"#523d2c");K.rect(.192*h,.199*h,0,15.2,"#7c3a2c"),K.rect(.199*h,.238*h,0,15.2,"#e6a22e"),K.rect(.715*h,.775*h,0,15.2,"#e6a22e"),K.door(.171*h,0,{portal:"#d9d6d1",h:10.4,w:5}),K.door(.219*h,0,{portal:"#d9d6d1",h:11,w:5.6}),K.door(.25*h,0,{portal:"#857c74",h:10,w:4}),K.door(.665*h,0,{portal:"#857c74",h:10,w:4}),K.door(.745*h,0,{portal:"#d9d6d1",h:11})},1,1,!0),P=new Fe;P.quad([h/2,-l,c.zy],[-h/2,-l,c.zy],[-h/2,0,c.zy],[h/2,0,c.zy],[0,0],[1,0],[1,1],[0,1]),c.add(P.mesh(re("#ffffff",{map:M,side:Me}))),[[.206,23],[.712,35]].forEach(function(N){var z=h/2-N[0]*h,tt=z-N[1]/2,K=z+N[1]/2,at=c.zy,ft=at-10.4,W=-l+15.2,I="#f4f2ee",$=function(it,lt,yt,ct,Dt,J,L,O){c.sol.box(it,lt,yt,ct,Math.min(Dt,J),Math.max(Dt,J),L,O)};$(tt,K,W,W+1.3,ft,ft+1,I),$(tt,K,W,W+1.3,at-.8,at,I),$(tt,tt+1,W,W+1.3,at,ft,I),$(K-1,K,W,W+1.3,at,ft,I);for(var et=tt+1.4;et<K-1.4;et+=1.5)$(et,et+.7,W+.3,W+.9,at-.8,ft+1,"#4a4440");$(tt,tt+1.1,-l,W,ft,ft+1.1,I),$(tt-1,K+1,-l,-l+.7,at,ft-.6,"#c9c5bc","#d9d5cc")});var T=c.zs+e.wid-n,C=-l,G=24,q=me(2048,Math.round(G*2048/h),function(N,z,tt){var K=z/h,at=function($){return tt-$*K};N.fillStyle="#62564b",N.fillRect(0,0,z,tt),N.fillStyle="#4b423a";for(var ft=0;ft<z;ft+=15*K)N.fillRect(ft,0,2,tt);N.fillRect(0,at(18.6),z,2),ti(N,0,at(13.4),z,12.6*K,3),N.fillStyle="#3f3833";for(var W=0;W<=26;W++)N.fillRect(W*z/26-2,at(13.4),W%4?4:16,13.4*K);N.fillRect(0,at(13.6),z,5),N.fillRect(0,at(10.6),z,3);function I($,et){N.fillStyle="#93693f",N.fillRect($*z,at(13.4),(et-$)*z,13.4*K),N.fillStyle="rgba(50,30,15,.35)";for(var it=0;it<13;it+=1)N.fillRect($*z,at(it),(et-$)*z,2)}N.fillStyle="#4b423a",N.fillRect(0,at(2.2),.81*z,2.2*K),I(.283,.362),[.2,.445].forEach(function($){I($-.021,$+.021),N.fillStyle="#2d2824",N.fillRect(($-.021)*z,at(13.4),.042*z,3*K),N.fillRect(($-.012)*z,at(10.4),.024*z,10.4*K),ti(N,($-.0095)*z,at(9.6),.019*z,9.2*K,3),N.fillStyle="#d7dadb",N.fillRect(($-.008)*z,at(6.2),3,3*K),N.font="700 "+2*K+"px Arial, sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText("\u21166",$*z,at(12))}),N.strokeStyle="#cfd3d4",N.lineWidth=3,N.strokeRect(.862*z,at(10),.093*z,10*K),N.fillStyle="#cfd3d4",[.893,.924].forEach(function($){N.fillRect($*z-1,at(13),3,13*K)}),N.fillStyle="#f4f4f2",N.font="700 "+4.6*K+"px Arial, sans-serif",N.textAlign="right",N.textBaseline="middle",N.fillText("\u041C\u0410\u0420\u041A\u0415\u0422",z*.985,at(18.8))},1,1,!0),R=new Fe,U=me(1024,192,function(N,z,tt){var K=tt/G;N.fillStyle="#62564b",N.fillRect(0,0,z,tt),ti(N,0,tt-13.4*K,z,12.6*K,3),N.fillStyle="#3f3833";for(var at=0;at<=8;at++)N.fillRect(at*z/8-4,tt-13.4*K,8,tt);N.fillRect(0,tt-13.6*K,z,5)},1,1,!0);R.quad([-h/2,C,T],[h/2,C,T],[h/2,C+G,T],[-h/2,C+G,T],[0,0],[1,0],[1,1],[0,1]),c.add(R.mesh(re("#ffffff",{map:q,roughness:.4,metalness:.1,side:Me})));var X=new Fe;[-1,1].forEach(function(N){X.quad([N*h/2,C,c.zs-1],[N*h/2,C,T],[N*h/2,C+G,T],[N*h/2,C+G,c.zs-1],[0,0],[1,0],[1,1],[0,1])}),c.add(X.mesh(re("#ffffff",{map:U,roughness:.4,metalness:.1,side:Me}))),c.sol.quad([-h/2,C+G-4,c.zs],[h/2,C+G-4,c.zs],[h/2,C+G-4,T],[-h/2,C+G-4,T],"#5d534b"),c.sol.box(-h/2,h/2,C+G-4,C+G,T-1.4,T-.1,"#6b5f54"),[-1,1].forEach(function(N){c.sol.box(N*h/2-.7,N*h/2+.7,C+G-4,C+G,c.zs,T-.1,"#6b5f54")}),c.sol.box(h/2-44,h/2,C+G-1,C+G+8,T-14,T-.6,"#4d443c"),[[-60,20],[-20,26],[30,18]].forEach(function(N){c.sol.box(N[0],N[0]+14,C+G-4,C+G+1.5,c.zs+N[1],c.zs+N[1]+8,"#a7abad")});var k=new Ce(new Ln(37,14.4),re("#ffffff",{map:me(740,288,function(N,z,tt){N.clearRect(0,0,z,tt),N.font="italic 900 262px Arial, sans-serif",N.textAlign="center",N.textBaseline="middle",N.lineJoin="miter",N.lineWidth=14,N.fillStyle=N.strokeStyle="#8f1109";for(var K=18;K>0;K-=2)N.fillText("\u0410\u0422\u0411",z/2+K,tt*.53+K*.5),N.strokeText("\u0410\u0422\u0411",z/2+K,tt*.53+K*.5);N.fillStyle=N.strokeStyle="#ee2418",N.fillText("\u0410\u0422\u0411",z/2-4,tt*.53),N.strokeText("\u0410\u0422\u0411",z/2-4,tt*.53)},1,1,!0),transparent:!0,emissive:"#5a0c08",emissiveIntensity:.35}));return k.position.set(h/2-20,C+G+5,T+.5),k.userData.keep=1,c.add(k),[.2-.5,.445-.5].forEach(function(N){c.sol.box(N*h-5.4,N*h+5.4,C,C+.7,T,T+4.4,"#cbc6bc","#d8d3c9"),c.sol.box(N*h-7,N*h+7,C+13.5,C+14.2,T,T+6,"#9a7046","#4b423a")}),c.sol.box(.36*h,.456*h,C,C+.6,T,T+5,"#cbc6bc","#d8d3c9"),c.sol.box(h/2,h/2+5,C+13.5,C+14.2,T-34,T-21,"#9a7046","#4b423a"),c.sol.box(h/2+.02,h/2+.3,C,C+13.4,T-32,T-23,"#93693f"),c.sol.box(h/2+.2,h/2+.45,C,C+10,T-30,T-25,"#2d2824"),c.done()}var lx={frame:"#f7f7f5",dark:4};function yn(i){return Object.assign({},lx,i)}function cx(i,t,e,n,r,s){var a=t-n/2,o=i.g;i.rect(a-.35,a+n+.35,e-.3,e+r+.3,s),[[0,.255],[.275,.495],[.505,.725],[.745,1]].forEach(function(l,c){var h=a+l[0]*n,d=a+l[1]*n,m=e+r*.3,u=c===1||c===2;[[e,m-.22],u?[m+.22,e+r*.84]:[m+.22,e+r],u?[e+r*.87,e+r]:null].forEach(function(p){p&&ti(o,i.x(h+(u?.3:0)),i.y(p[1]),(d-h-(u?.6:0))*i.S,(p[1]-p[0])*i.S,4)})})}function hx(i,t,e){var n=16.4,r=br(i,t,e,{floors:4,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d=17.4,m=30.4,u=3.8,p=a+16.4,E="#f1efea",f=-s/2,g=13.2,y=16.5,S=21,v="#434b55",x=[["e",.1717,1],["h",.2275],["r",.2875],["h",.3425],["c",.3976],["h",.458,1],["h",.53,1],["c",.595],["h",.6655],["r",.7325],["h",.8037],["e",.866,1],["c",.953]];function b(I,$){for(var et=0;et<4;et++)I.opening("e",$*s,et*St+.3,yn({w:8.8,hh:10.6}))}function _(I,$){I.rect($-(m-d)/2,$+(m-d)/2,0,p,fn);for(var et=0;et<5;et++)I.opening("e",$,et*St+(et===4?1.4:.3),yn({w:7.6,hh:10.6}));I.rect($+5.2,$+5.7,0,p-2,"#dcdad5")}var M=r.side(1,r.zs,function(I){I.rect(0,s,0,a,fn),[[.1435,.2],[.431,.4915],[.5,.5625],[.835,.912]].forEach(function(et){I.rect(et[0]*s,et[1]*s,St*3,a,h),I.rect(et[0]*s,et[1]*s,0,St-1,h)}),x.forEach(function(et){var it=et[1]*s;if(et[0]==="r")for(var lt=1;lt<4;lt++)I.rect(it-6.6,it+6.6,lt*St,lt*St+12.2,Ic)}),I.rect(.7705*s,.7785*s,St*2,a,"#e8c420"),x.forEach(function(et){if(et[0]==="c")return b(I,et[1]);for(var it=0;it<4;it++)I.opening(et[0]==="h"&&it?"h":"e",et[1]*s,it*St,yn({w:et[0]==="h"&&it?7.4:9.2}))});for(var $=0;$<4;$++)I.opening("h",d-4.4,$*St,yn({w:6.8,flip:1}));_(I,(d+m)/2)},17);M.q(m-.1,s,0,a,0),M.q(7,d+.1,0,a,0),M.q(d,m,0,p,u),x.forEach(function(I){var $=I[1]*s;I[0]==="c"&&(M.q($-7,$+7,0,a-1.2,2.6),r.sol.box($-s/2-7,$-s/2+7,0,a-1.25,r.zs,r.zs+2.55,fn))}),[[.137,.2525],[.254,.3145],[.316,.3655],[.43,.4925],[.4985,.561],[.629,.6985],[.7,.7655],[.767,.92]].forEach(function(I){for(var $=1;$<4;$++)r.strip(1,I[0]*s,I[1]*s,$*St+.5,5.2,E)}),M.done();var P=-s/2+.373*s,T=-s/2+.562*s;bu(r,i,f-g,P,-13,-.05,r.zs-1,r.zs+y,{fascia:"#1f2124",fh:2.9,mull:7,roof:"#bcb7ad",draw:function(I,$,et){[[.27,5],[.58,5],[.83,5]].forEach(function(it){["#7a5bb0","#2f9bd8","#d42a30","#f0b23a"].forEach(function(lt,yt){I.fillStyle=lt,I.fillRect((it[0]*et+yt*4)*$,1.1*$,3.6*$,.7*$)})}),I.fillStyle="#e02a2e",I.font="900 "+2.7*$+"px Arial",I.textBaseline="middle",I.fillText("\u041A\u041E\u041F\u0406\u0419\u041A\u0410",4*$,1.5*$),I.fillStyle="#e9ecee",[30,33.6].forEach(function(it){I.fillRect(it*$,4*$,.3*$,9*$)}),[[44,"#d9a13a"],[50,"#e9ecee"],[56,"#c9482e"],[70,"#7fd4ee"]].forEach(function(it){I.fillStyle=it[1],I.fillRect(it[0]*$,6*$,3*$,4*$)})}}),r.sol.quad([f-g,-.02,r.zy],[f+1,-.02,r.zy],[f+1,-.02,r.zs],[f-g,-.02,r.zs],"#bcb7ad"),r.sol.box(f-g+.1,f+2,-e.z,-.05,r.zy+.3,r.zs,"#43474d"),[[[f-g+.4,r.zy+.4],[f-g+.4,r.zs+y-.4]],[[f-g+.4,r.zs+y-.4],[P,r.zs+y-.4]],[[f-g+.4,r.zy+.4],[f-2,r.zy+.4]]].forEach(function(I){sn(r.rail("#2f3133"),[I[0][0],0,I[0][1]],[I[1][0],0,I[1][1]],4.7)});var C=f-g-.08,G=me(Math.round((l+y)*r.S),Math.round(13*r.S),function(I,$,et){var it={S:r.S,g:I,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(ct){return(13-ct)*this.S}},lt=l/2;it.rect(0,l+y,0,13,"#43474d"),it.rect(0,l+y,12,13,"#2c2f34"),it.rect(lt-33,lt-17,0,10.6,"#30343a"),it.rect(lt-32,lt-17.8,0,10,"#1b1d20"),it.rect(lt-32,lt-17.8,7,10,"#3c4148");for(var yt=7.4;yt<10;yt+=.7)it.rect(lt-32,lt-17.8,yt,yt+.15,"#2c3036");[[lt-7,8,11.6,6.6],[lt-7,.8,7.6,6.6],[lt+19,7.4,11.6,5.4],[lt+33,7.4,11.4,5]].forEach(function(ct){it.rect(ct[0],ct[0]+ct[3],ct[1],ct[2],"#d9dcdc"),I.fillStyle="#5d6368",I.beginPath(),I.arc(it.x(ct[0]+ct[3]*.4),it.y((ct[1]+ct[2])/2),Math.min(ct[2]-ct[1],ct[3])*.36*it.S,0,7),I.fill()})},1,1,!0),q=new Fe;q.quad([C,-13,r.zy],[C,-13,r.zs+y],[C,0,r.zs+y],[C,0,r.zy],[0,0],[1,0],[1,1],[0,1]),r.add(q.mesh(re("#ffffff",{map:G,side:Me}))),bu(r,i,P,T,-13,4.2,r.zs-1,r.zs+y+2.4,{fascia:"#dcc592",fh:6.4,mull:6.6,roof:"#c9b283",draw:function(I,$,et){I.strokeStyle="rgba(120,95,50,.35)",I.lineWidth=Math.max(1,.1*$);for(var it=0;it<et;it+=4.4)I.beginPath(),I.moveTo(it*$,0),I.lineTo(it*$,6.4*$),I.stroke();I.beginPath(),I.moveTo(0,3.2*$),I.lineTo(et*$,3.2*$),I.stroke(),I.fillStyle="#1b1d20",I.fillRect(6*$,1.6*$,15*$,3*$),I.fillRect(27*$,1.6*$,12.6*$,3*$),I.fillStyle="#fff",I.font="900 "+2.2*$+"px Arial",I.textAlign="center",I.textBaseline="middle",I.fillText("\u041A\u0410\u0412\u2019\u042F\u0420\u041D\u042F",13.5*$,3.2*$),I.fillText("\u0421\u041F\u041E\u0420\u0422\u0417\u0410\u041B",33.3*$,3.2*$,11.6*$),I.fillStyle="#e8d9b0";for(var lt=7;lt<10;lt+=.9)I.fillRect(1.2*$,lt*$,(et-14)*$,.42*$);I.fillStyle="#efb51e",I.fillRect((et-6.6)*$,7*$,5.4*$,9.6*$),I.fillStyle="#f7f3e6",I.fillRect((et-6.2)*$,7.4*$,4.6*$,1.7*$)}});var R=r.zs+y,U=P-27;r.sol.slab([U,-2.6,R],[P,-2.6,R],[P,-4.2,R+9],[U,-4.2,R+9],.5,"#eadfc8");for(var X=U;X<P-.1;X+=1.8)r.sol.box(X,X+1.5,-5.4,-4.2,R+8.8,R+9,X%3.6<1.8?"#f3ead7":"#dccfb2");[U+.4,(U+P)/2,P-.6].forEach(function(I){r.sol.box(I-.3,I+.3,-13,-4.4,R+8.2,R+8.8,"#8a7a5e"),r.sol.box(I-1.3,I+1.3,-11,-5,R+8,R+8.3,"#d9c6bd")}),r.terraces(1,[[.6,.985]],15,{part:"#e4e1db",step:15,deck:7,ph:4.6,front:"#2f3133"});var k=[["c",.03],["e",.085],["h",.158],["t",.232],["h",.307,1],["c",.388],["h",.459,1],["h",.537],["c",.603],["h",.665],["t",.735],["h",.804,1],["e",.838]],N=[.232,.735],z={H:o,hw:25,kn:6.6,gh:11.2,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},tt=r.side(-1,r.zy,function(I){I.rect(0,s,0,a,fn),[[.424,.4975],[.5025,.572]].forEach(function(et){I.rect(et[0]*s,et[1]*s,St*3,a,h),I.rect(et[0]*s,et[1]*s,0,St-1,h)}),N.forEach(function(et){var it=et*s;I.rect(it-25,it+25,St*3,a,h),I.rect(it-6,it+6,St*.95,a,Ic),I.rect(it-8.6,it+8.6,0,St*.95,"#fbfbfa"),Zr(I,it,z)}),k.forEach(function(et){var it=et[1]*s;if(et[0]==="c")return b(I,et[1]);if(et[0]==="t")up(I,it,4),I.door(it,0,{portal:"#ffffff",w:6.4});else for(var lt=0;lt<4;lt++)I.opening(et[0],it,lt*St,yn({w:et[0]==="h"?7.4:9.6,flip:et[2]}))});for(var $=0;$<4;$++)I.opening("h",s-d+4.4,$*St,yn({w:6.8}));_(I,s-(d+m)/2)},19);tt.q(0,s-m+.1,0,a,0),tt.q(s-d-.1,s-7,0,a,0),tt.q(s-m,s-d,0,p,u),N.forEach(function(I){Jr(tt,I*s,z,.2),r.strip(-1,I*s-11.3,I*s+11.3,o+.4,5.6,E),r.entrance(-1,I*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),k.forEach(function(I){var $=I[1]*s,et=s/2-$;I[0]==="c"&&(tt.q($-7,$+7,0,a-1.2,2.6),r.sol.box(et-7,et+7,0,a-1.25,r.zy-2.55,r.zy,fn))}),[[.0625,.121],[.1225,.2],[.264,.354],[.4225,.491],[.509,.57],[.635,.703],[.767,.8525]].forEach(function(I){for(var $=1;$<4;$++)r.strip(-1,I[0]*s,I[1]*s,$*St+.5,5.2,E)}),tt.done(),r.terraces(-1,[[.004,.19],[.274,.693],[.777,.85]],9,{part:"#e4e1db",step:15,deck:9,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var K=me(Math.round(S*2*12),Math.round((a+4)*12),function(I,$,et){var it={S:12,g:I,x:Bi.prototype.x,rect:Bi.prototype.rect,y:function(lt){return(a+4-lt)*this.S}};it.rect(0,S*2,0,a+4,fn),[-1,1].forEach(function(lt){for(var yt=0;yt<4;yt++)cx(it,S+lt*11.4,yt*St+.7,14,11.2,c)})},1,1,!0),at=new Fe;at.quad([f-.05,0,-S],[f-.05,0,S],[f-.05,a+4,S],[f-.05,a+4,-S],[0,0],[1,0],[1,1],[0,1]),r.add(at.mesh(re("#ffffff",{map:K,side:Me}))),r.sol.box(f,f+d,0,a+4,-S,S,fn,"#8d9092"),r.sol.box(f+d,f+m,0,p,r.zy-u+.05,r.zs+u-.05,fn,"#8d9092"),r.sol.box(f+d-.3,f+m+.3,p,p+.6,r.zy-u-.3,r.zs+u+.3,"#3a3d42","#8d9092"),[-1,1].forEach(function(I){var $=function(mt,vt){return[Math.min(I*mt,I*vt),Math.max(I*mt,I*vt)]},et=$(S-.2,l/2-.05),it=$(S,l/2+4.6);r.sol.box(f+7,f+d+.2,0,a-1.4,et[0],et[1],fn);for(var lt=1;lt<4;lt++)r.sol.box(f-2.2,f+d,lt*St-1.2,lt*St,it[0],it[1],"#f4f3f0"),sn(r.rail("#2f3133"),[f-2,lt*St,I*S],[f-2,lt*St,I*(l/2+4.4)],4.7),sn(r.rail("#2f3133"),[f-2,lt*St,I*(l/2+4.4)],[f+d,lt*St,I*(l/2+4.4)],4.7);r.sol.box(f-2.2,f+d,a-1.6,a+4.8,it[0],it[1],"#f4f3f0","#9a9d9f"),r.sol.box(f-2.5,f+d,a+4.8,a+5.2,it[0]-.2,it[1]+.2,"#5b5f64");var yt=3.1,ct=18.3,Dt=St*3-1.4,J=a+15.3,L=f-3,O=function(mt,vt,wt,Ut,Lt,j,Pe){var Gt=$(Lt,j);r.sol.box(mt,vt,wt,Ut,Gt[0],Gt[1],Pe)};O(L,f,Dt,a+4,yt,yt+1.5,v),O(L,f,Dt,a+4,ct-1.5,ct,v),O(L,f,Dt,Dt+1.5,yt,ct,v),O(L,f+4,a+4,J,yt,yt+1.5,v),O(L,f+4,a+4,J,ct-1.5,ct,v),O(L,f+4,J-1.4,J,yt,ct,v),O(f-1.1,f-.1,a-.8,a+5,yt+1.4,ct-1.4,"#3d444d"),O(f-2.4,f-1.6,a+.2,J-1.4,(yt+ct)/2-.35,(yt+ct)/2+.35,v);for(var A=a-.4;A<J-1.8;A+=1.18)O(f-2.3,f-1.4,A,A+.42,yt+1.4,ct-1.4,"#4a525c");r.sol.bar([f-1.8,J-1.6,I*(I>0,ct-2)],[f+3.4,a+4.4,I*(ct-5)],.7,v),O(f+4,f+d,J-1.4,J,yt,yt+1.2,v),O(f+4,f+d,J-1.4,J,ct-1.2,ct,v);for(var V=f+1.2;V<f+d-.6;V+=1.5)O(V,V+.55,J-1,J-.35,yt+1,ct-1,"#4a525c");for(var Q=a+5;Q<J-1.6;Q+=1.3)O(f+d-5.4,f+d,Q,Q+.45,ct-.9,ct-.5,"#4a525c")}),r.sol.box(f-1.1,f+2,St+.3,St*3-1.4,-4.3,4.3,"#cf2a22"),r.sol.box(f-1.1,f+3.6,St*3-1.4,a+13,-3.1,3.1,"#cf2a22"),r.sol.box(f-1.4,f+3.9,a+13,a+13.5,-3.1,3.1,"#5b5f64"),r.sol.box(f+1,s/2,-e.z,0,r.zy+.3,r.zs-.3,"#3a3e42"),r.roof({x0:f+m,rh:n,ov:3.6,color:Yr,edge:"#2c2527",gutter:"#e9e9e6",end1:0,tex:"tile",gables:N.map(function(I){return{sd:-1,x:r.sideU(-1,I),hw:25,h:11.2,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(1,{col:"#eeece8",rh:n,num:"31",par:"#33302f",nz:21,pe:3.4}),r.cage(1,-13,St*1.2,a+16),r.fire(1,-18,-8,[St*1.2]),r.num("31",f-2.8,a+2,l/2-3,-1);var ft=n/(l/2),W=function(I,$,et,it,lt){for(var yt=Math.round(($-I)/6.4),ct=0;ct<yt;ct++){var Dt=I+($-I)*ct/yt+.12,J=I+($-I)*(ct+1)/yt-.12,L=[Dt,a+n-lt*ft+1.9,et*lt],O=[J,a+n-lt*ft+1.9,et*lt],A=[J,a+n-it*ft+1.9,et*it],V=[Dt,a+n-it*ft+1.9,et*it];et>0?r.sol.slab(L,O,A,V,.5,ct%2?"#2a3a56":"#263450","#c9ced2"):r.sol.slab(V,A,O,L,.5,ct%2?"#2a3a56":"#263450","#c9ced2")}};return W(f+m+22,f+m+66,1,24,38),W(f+m+72,f+m+104,1,24,38),W(-s/2+.53*s,-s/2+.64*s,1,24,38),W(-s/2+.66*s,s/2-8,1,24,38),W(s*.024,s*.108,-1,15,33),W(-s*.104,-s*.026,-1,15,33),W(s*.398,s*.485,-1,12,33),r.party(0,4.4,"#4a3833"),[[-.31,9,10,0,5.5],[-.268,12,14,1,5.5],[-.16,11,13,1,5.5],[-.098,10,9,0,4.5],[-.002,10,11,0,6],[.065,7,4,0,6.5],[.176,11,13,1,7],[.291,12,15,1,8],[.41,10,12,1,5.5]].forEach(function(I){r.stack(I[0]*s,1,I[1],2.8,I[2],I[4],"#46322d","#2d211e"),I[3]&&r.stack(I[0]*s+4.4,1,I[1]-2,2.8,I[2]*.7,I[4]+.5,"#46322d","#2d211e"),r.stack(I[0]*s+2,-1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function up(i,t,e){for(var n=e-1;n>0;n--){var r=n*St;n===e-1?i.opening("t",t,0,yn({y0:r+.6,y1:r+10.8,md:r+5.8})):n>1?i.opening("t",t,0,yn({y0:r+.7,y1:r+11.2,md:r+6,two:1})):i.opening("t",t,0,yn({y0:r+1.2,y1:r+7}))}}function ux(i,t,e){var n=15,r=br(i,t,e,{floors:3,rh:n}),s=r.L,a=r.H,o=a-2,l=r.W,c="#f7f7f5",h="#454a52",d="#f1efea",m;function u(v,x){for(var b=0;b<3;b++)v.opening("e",x*s,b*St+.3,yn({w:8.8,hh:10.6}))}var p=[["c",.045],["e",.108],["h",.176],["t",.255],["h",.334,1],["c",.405],["h",.467,1],["h",.533],["c",.595],["h",.666],["t",.745],["h",.824,1],["e",.892],["c",.955]],E=[.255,.745],f={H:o,hw:25,kn:6.6,gh:10.4,col:h,fr:c,dark:4,win:[[-5.1,6,1],[5.1,6,1],[-16.6,7.6,0],[16.6,7.6,0]]},g=r.side(1,r.zs,function(v){v.rect(0,s,0,a,fn),[[.437,.4975],[.5025,.563]].forEach(function(x){v.rect(x[0]*s,x[1]*s,St*2,a,h),v.rect(x[0]*s,x[1]*s,0,St-1,h)}),E.forEach(function(x){var b=x*s;v.rect(b-25,b+25,St*2,a,h),v.rect(b-6,b+6,St*.95,a,Ic),v.rect(b-8.6,b+8.6,0,St*.95,"#fbfbfa"),Zr(v,b,f)}),p.forEach(function(x){var b=x[1]*s;if(x[0]==="c")return u(v,x[1]);if(x[0]==="t")up(v,b,3),v.door(b,0,{portal:"#ffffff",w:6.4});else for(var _=0;_<3;_++)v.opening(x[0],b,_*St,yn({w:x[0]==="h"?7.4:9.6,flip:x[2]}))})},18);g.q(0,s,0,a,0),E.forEach(function(v){Jr(g,v*s,f,.2),r.strip(1,v*s-11.3,v*s+11.3,o+.4,5.6,d),r.entrance(1,v*s,0,{canopy:"#2f3235",w:10,side:"#ffffff"})}),p.forEach(function(v){var x=v[1]*s;v[0]==="c"&&(g.q(x-7,x+7,0,a-1.2,2.6),r.sol.box(x-s/2-7,x-s/2+7,0,a-1.25,r.zs,r.zs+2.55,fn))}),[[.081,.14],[.142,.22],[.29,.369],[.44,.4975],[.5025,.56],[.631,.71],[.78,.858],[.86,.919]].forEach(function(v){for(var x=1;x<3;x++)r.strip(1,v[0]*s,v[1]*s,x*St+.5,5.2,d)}),g.done(),r.terraces(1,[[.325,.702],[.788,.985]],18,{part:"#e4e1db",step:15,deck:8,grass:1,ph:4.2,front:"#2f3133",deckC:"#cfc8bb"});var y=[["c",.045],["e",.115,1],["h",.182],["r",.25],["h",.318],["c",.385],["h",.452,1],["h",.548,1],["c",.615],["h",.682],["r",.75],["h",.818],["e",.885,1],["c",.955]],S=r.side(-1,r.zy,function(v){v.rect(0,s,0,a,fn),[[.083,.147],[.424,.48],[.52,.576],[.853,.917]].forEach(function(x){v.rect(x[0]*s,x[1]*s,St*2,a,h),v.rect(x[0]*s,x[1]*s,0,St-1,h)}),y.forEach(function(x){var b=x[1]*s;if(x[0]==="r")for(var _=1;_<3;_++)v.rect(b-6.6,b+6.6,_*St,_*St+12.2,Ic)}),y.forEach(function(x){if(x[0]==="c")return u(v,x[1]);for(var b=0;b<3;b++)v.opening(x[0]==="h"&&b?"h":"e",x[1]*s,b*St,yn({w:x[0]==="h"&&b?7.4:9.2}))})});return S.q(0,s,0,a,0),y.forEach(function(v){var x=v[1]*s,b=s/2-x;v[0]==="c"&&(S.q(x-7,x+7,0,a-1.2,2.6),r.sol.box(b-7,b+7,0,a-1.25,r.zy-2.55,r.zy,fn))}),[[.081,.148],[.15,.214],[.216,.284],[.286,.35],[.42,.484],[.516,.58],[.65,.714],[.716,.784],[.786,.85],[.852,.919]].forEach(function(v){for(var x=1;x<3;x++)r.strip(-1,v[0]*s,v[1]*s,x*St+.5,5.2,d)}),S.done(),r.terraces(-1,[[.004,.496],[.504,.996]],12,{part:"#e4e1db",step:25,deck:12,ph:4.4,front:"#2f3133",deckC:"#cfc8bb"}),r.roof({rh:n,ov:3.6,color:Yr,edge:"#2c2527",gutter:"#e9e9e6",tex:"tile",gables:E.map(function(v){return{sd:1,x:r.sideU(1,v),hw:25,h:10.4,kn:6.6,dy:-2,edge:"#2a2423",col:h}})}),r.end(-1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:21,pe:3.4}),r.end(1,{col:"#eeece8",rh:n,num:"37",par:"#33302f",nz:-14,pe:3.4}),r.party(0,4.4,"#4a3833"),[[-.43,9,11,0],[-.33,11,14,1],[-.14,11,13,1],[-.05,9,9,0],[.09,10,11,0],[.18,11,14,1],[.34,11,14,1],[.44,9,11,0]].forEach(function(v){r.stack(v[0]*s,-1,v[1],3,v[2],7,"#46322d","#2d211e"),v[3]&&r.stack(v[0]*s+4.4,-1,v[1]-3,3,v[2]*.6,8,"#46322d","#2d211e"),Math.abs(Math.abs(v[0])-.245)>.1&&r.stack(v[0]*s+2,1,9,3,8,6,"#46322d","#2d211e")}),r.done()}function fx(i,t,e){var n=br(i,t,e,{floors:3,rh:15}),r=n.L,s=n.H,a=s-2.4,o="#f7f7f5",l="#3f444c",c="#e7dcc3",h="#f1ece1",d="#cb2418",m=14,u=r/m;function p(b,_){_.forEach(function(M){for(var P=1;P<3;P++)n.strip(b,M[0]*u+.3,M[1]*u-.3,P*St+.5,5.4,h);for(var T=Math.ceil(M[0]+.5);T<M[1];T++)n.fin(b,T*u,0,St*2+5.2,5.2,h,.8)})}var E={0:1,6:1,7:1,13:1},f=n.side(1,n.zs,function(b){b.rect(0,r,0,s,c),[0,6,7,13].forEach(function(C){b.rect(C*u,(C+1)*u,St*2,s,l),b.rect(C*u,(C+1)*u,0,St-.8,l)}),[3,10].forEach(function(C){b.rect((C+.06)*u,(C+.94)*u,St,St*2-.9,d),b.rect((C+.06)*u,(C+.94)*u,St*2,s,d)}),b.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f");for(var _=0;_<m;_++)for(var M=0;M<3;M++){var P=E[_]||(_===3||_===10)&&M;b.opening(P?"h":"e",(_+.5)*u,M*St,yn({w:P?7.4:9.6,flip:_>6}))}b.rect(11.5*u-5.2,11.5*u+5.2,.5,11.4,"#f3f4f2");for(var T=1.2;T<11;T+=.9)b.rect(11.5*u-4.9,11.5*u+4.9,T,T+.14,"#cfd2d2")});f.q(0,r,0,s,0),f.done(),[1,2,5,6,8,12,13].forEach(function(b){var _=b*u-r/2,M=n.zs+5.1;n.sol.bar([_,St*2+5,M],[_,s-1.1,M],.34,"#26282c"),n.sol.bar([_,s-1.3,M],[_,s-1.3,n.zs],.34,"#26282c")});var g=new Fe;sn(g,[6*u-r/2+.6,.9,n.zs+8],[7*u-r/2-.9,.9,n.zs+8],4.6),sn(g,[7*u-r/2+.9,.9,n.zs+8],[8*u-r/2-.6,.9,n.zs+8],4.6);var y=g.mesh(Mu("#ffffff"),!0);y.userData.keep=1,n.add(y),p(1,[[-.12,3],[3,4],[4,6.92],[7.08,10],[10,11],[11,14.12]]),n.terraces(1,[[.055,.99]],26,{part:"#e4e1db",step:15,deck:7,pd:8,ph:4.8});var S=[3.5/14,10.5/14],v={H:a,hw:24,kn:6,gh:10.8,col:l,fr:o,dark:4,win:[[-5.2,6.4,1],[5.2,6.4,1],[-16,7.4,0],[16,7.4,0]]},x=n.side(-1,n.zy,function(b){b.rect(0,r,0,s,c),[0,6,7,13].forEach(function(T){b.rect(T*u,(T+1)*u,St*2,s,l)}),[6,7].forEach(function(T){b.rect(T*u,(T+1)*u,0,St-.8,l)}),b.rect(7*u-.5,7*u+.5,0,s,"#6b1f1f"),S.forEach(function(T){var C=T*r;b.rect(C-24,C+24,St*2,s,l),Zr(b,C,v),b.rect(C-7.3,C+7.3,0,a,d),b.rect(C-2.9,C+2.9,St,a,c),b.opening("t",C,0,yn({w:4.4,y0:St*2-1.4,y1:St*2+9.6,md:St*2+2.6,two:1})),b.opening("t",C,0,yn({w:4.8,y0:St+.8,y1:St+7})),b.door(C,0,{portal:"#33363a",col:"#26292c",w:7})});for(var _=0;_<m;_++)if(!(_===3||_===10))for(var M={0:1,2:1,4:1,6:1,7:1,9:1,11:1,13:1}[_],P=0;P<3;P++)b.opening(M?"h":"e",(_+.5)*u,P*St,yn({w:M?7.4:9.6,flip:_%2}))},19);return x.q(0,r,0,s,0),S.forEach(function(b){Jr(x,b*r,v,.2),n.strip(-1,b*r-11,b*r+11,a+.4,6,h),n.entrance(-1,b*r,0,{canopy:"#26292c",w:13,d:7})}),x.done(),p(-1,[[-.1,3],[4,6.92],[7.08,10],[11,14.1]]),n.terraces(-1,[[.004,.205],[.295,.705],[.795,.996]],11,{part:"#e4e1db",step:15,deck:7.5,ph:4.2,front:"#2f3133",hedge:4,deckC:"#cfc8bb"}),n.roof({rh:15,ov:4,color:Yr,edge:"#2c2527",gutter:"#f0f0ed",end0:.5,end1:.5,gables:S.map(function(b){return{sd:-1,x:n.sideU(-1,b),hw:24,h:10.8,kn:6,dy:-2.4,edge:"#3a2826",col:l}})}),[-1,1].forEach(function(b){n.end(b,{col:"#e4dac4",rh:15,num:"33",par:"#2c2d33",nz:30,pe:3.6}),n.cage(b,-3.5,St*1.25,s+16),n.fire(b,-9,-1,[St*1.25])}),n.pit(-1,9.5,-38,-2,[[-38,-10]]),n.party(0,2.6,"#3b3031"),[[-.36,9,8,3],[-.335,9,8,3.4],[-.255,12,16,7],[-.15,9,8,4.6],[-.13,9,8,5],[.105,5,3.2,6],[.232,12,15,7.6],[.365,12,15,6.6]].forEach(function(b){n.stack(b[0]*r,1,b[1],3,b[2],b[3],"#3b3031","#292122")}),n.stack(-.022*r,1,5,6.4,7,4.4,"#3b3031","#292122"),[[-.42,7,8,2.4],[-.2,9,10,3.4],[-.075,8,9,4],[.045,7,8,2.6],[.16,9,9,3.4],[.43,8,9,2.6]].forEach(function(b){n.stack(b[0]*r,-1,b[1],3,b[2],b[3],"#3b3031","#292122")}),n.done()}function dx(i,t,e){var n=br(i,t,e,{floors:3,rh:14}),r=n.L,s=n.H,a=s-1.4,o="#f7f7f5",l="#77767a",c="#837d7b",h="#b8474a",d="#3f302b",m="#3b3e42",u="#2b2d30",p=[["h",.031],["e",.085],["e",.148],["g",.206],["e",.267],["e",.33],["m",.4],["m",.475],["e",.547],["e",.62],["g",.69],["e",.765],["e",.845],["h",.93]];function E(b,_,M,P){b.stripes(_,M,P*St+.2,(P+1)*St-(P===2?0:.8),d,"#2f231f",1)}var f=n.side(1,n.zs,function(b){b.rect(0,r,0,s,fn),[.206,.69].forEach(function(_){b.rect(_*r-6.4,_*r+6.4,0,St*2,l),b.rect(_*r-6.4,_*r+6.4,St*2,s,h)}),b.rect(.362*r,.513*r,0,St,"#5a5a5e"),b.rect(.362*r,.513*r,St,St*2,h),b.rect(.362*r,.513*r,St*2,s,l),b.rect(.4365*r-.5,.4365*r+.5,0,s,"#3c3f45"),[.1165,.2985,.5835,.805].forEach(function(_,M){b.rect(_*r-1.9,_*r+1.9,St,St*2,h),(M===1||M===2)&&b.rect(_*r-1.9,_*r+1.9,St*2,s,l)}),E(b,.031*r-6.4,.031*r-3.9,2),E(b,.4*r+3.9,.4*r+6.6,2),E(b,.475*r-6.6,.475*r-3.9,2),E(b,.93*r+3.9,.93*r+7.6,2),E(b,.93*r-7.4,.93*r-3.9,1),p.forEach(function(_,M){for(var P=0;P<3;P++)b.opening(_[0]==="e"||!P?"e":"h",_[1]*r,P*St,yn({w:_[0]==="e"?9.8:P?7.2:8.6,flip:M>6&&M%2}))})});f.q(0,r,0,s,0),f.done(),p.forEach(function(b){for(var _=b[0]==="e"?5.9:4.7,M=1;M<3;M++)n.strip(1,b[1]*r-_,b[1]*r+_,M*St+.4,3,m,u)}),n.terraces(1,[[.05,.99]],27,{part:"#d9d6d0",step:15,deck:7,pd:8,ph:4.8});var g=[["b",.03],["e",.1],["n",.188],["t",.26],["n",.326],["e",.403],["b",.475],["b",.564],["e",.634],["n",.701],["t",.765],["n",.828],["e",.902],["b",.966]],y=[.26,.765],S={H:a,hw:22,kn:1,gh:13.8,gap:1.8,col:c,fr:o,dark:4,win:[[-6.4,5.6,1],[6.4,5.6,1]]},v=n.side(-1,n.zy,function(b){b.rect(0,r,0,s,fn),b.rect(.442*r,.597*r,0,St-.6,d),b.rect(.505*r,.535*r,St*2,s,c),b.rect(.52*r-.6,.52*r+.6,0,s,"#4a4a4e"),y.forEach(function(_){b.rect(_*r-22,_*r+22,0,s,c),Zr(b,_*r,S)}),g.forEach(function(_){if(_[0]==="n"){var M=_[1]*r,P=_[1]<.23||_[1]>.6&&_[1]<.74?-1:1;b.rect(M-6,M+6,St,St*2-.4,h),b.stripes(M-6,M+6,0,St-.8,d,"#2f231f",1)}_[0]==="e"&&b.rect(_[1]*r-5.2,_[1]*r+5.2,St*2-2,St*2-.3,h)}),[[0,1],[6,-1],[7,1],[13,-1]].forEach(function(_){var M=g[_[0]][1]*r,P=_[1]>0;E(b,P?M-6.4:M+3.9,P?M-3.9:M+6.4,2),E(b,P?M+3.9:M-6.4,P?M+6.4:M-3.9,1)}),g.forEach(function(_,M){var P=_[1]*r;if(_[0]==="t")b.opening("t",P,0,yn({w:5.4,y0:25.6,y1:33.6,md:31})),b.opening("t",P,0,yn({w:5.4,y0:20.2,y1:23.8})),b.opening("t",P,0,yn({w:5.4,y0:13.4,y1:18.8})),b.door(P,0,{portal:"#5b5855",col:"#1f2225",w:6.4});else for(var T=0;T<3;T++)b.opening(_[0]==="e"||!T?"e":"h",P,T*St,yn({w:_[0]==="e"?9.8:T?7.2:8.6,flip:M%2}))})},19);v.q(0,r,0,s,0),y.forEach(function(b){Jr(v,b*r,S,.2),[-6.4,6.4].forEach(function(_){n.strip(-1,b*r+_-4,b*r+_+4,a+.4,3,m,u)}),n.entrance(-1,b*r,0,{canopy:"#26282b",w:9.5})}),g.forEach(function(b){if(b[0]!=="t")for(var _=b[0]==="e"?5.9:4.7,M=1;M<3;M++)n.strip(-1,b[1]*r-_,b[1]*r+_,M*St+.4,3,m,u)}),v.done(),n.terraces(-1,[[.004,.228],[.292,.733],[.797,.996]],10,{part:"#4b3d37",step:15,deck:10,ph:4.4,deckC:"#cfc8bb"}),[[.004,.228],[.292,.733],[.797,.996]].forEach(function(b){n.boards(-1,b[0],b[1],10,0,"#4a3a33")}),n.roof({rh:14,ov:3.6,color:Yr,edge:"#2c2527",end0:.5,end1:.5,gables:y.map(function(b){return{sd:-1,x:n.sideU(-1,b),hw:22,h:13.8,kn:1,dy:-1.4,eo:2.8,edge:"#3a2826",col:c}})}),[-1,1].forEach(function(b){n.end(b,{col:"#ebe8e1",rh:14,num:"35",par:"#26272d",nz:b<0?27:-14,pe:3.2}),n.fire(b,-13,17,[7,17.5,29.5],b<0?1:-1),n.cage(b,b<0?-9.5:13.5,29.5,s+15)}),n.pit(-1,9.5,-37.6,37.6,[[-37.6,-10],[37.6,10]]),n.pit(1,8,-36,6,[[-36,-14]]);var x=new Ce(new Ln(8.4,6),re("#ffffff",{map:me(224,160,function(b,_,M){b.fillStyle="#2b2e32",b.fillRect(0,0,_,M),b.fillStyle="#f7f7f5",b.fillRect(6,6,_-12,M-12),b.strokeStyle="#a02034",b.lineWidth=5,b.beginPath(),b.moveTo(24,62),b.lineTo(78,26),b.lineTo(200,26),b.lineTo(200,108),b.stroke(),b.fillStyle="#a02034",b.font="700 46px Arial, sans-serif",b.textAlign="center",b.textBaseline="middle",b.fillText("Smart",106,62),b.font="700 24px Arial, sans-serif",b.fillText("HOUSE",108,94),b.fillStyle="#26282b",b.font="700 25px Arial, sans-serif",b.fillText("\u0412\u0456\u0434\u0434\u0456\u043B \u043F\u0440\u043E\u0434\u0430\u0436\u0443",_/2,132)},1,1,!0),side:Me}));return x.position.set(-r/2-.7,12,32),x.rotation.y=-Math.PI/2,x.userData.keep=1,n.add(x),n.sol.box(-r/2-.6,-r/2,8.9,15.1,27.7,36.3,"#2b2e32"),n.party(-.0635*r,2.6,"#3b3031"),[[-.379,10,9,4.5,3.4],[-.275,12,15,7.4,3.2],[-.164,11,11,7.6,3.2],[-.037,9,7,7,3.2],[.089,8,5,9.4,3.2],[.224,8,5,10,3.2],[.367,11,12,10,3.2]].forEach(function(b){n.stack(b[0]*r,1,b[1],b[4],b[2],b[3],"#3b3031","#292122")}),[-.35,-.128,-.017,.099,.326].forEach(function(b){n.stack(b*r,-1,11,3.2,12,1.8,"#3b3031","#292122")}),n.done()}var cp={br:["#93705c","#573a2b"],rd:["#c0563e","#46342d"],cr:["#e2d2b4","#574232"],or:["#cf6433","#42302a"]},hp=[{t:"open",pil:"br",up:"br",rec:"br"},{t:"half",pil:"br",up:"br",rec:"br"},{t:"glass",pil:"br",up:"br",rec:"rd",wall:"#dfd0b8",gar:"#4c3428",side:"#dfd0b8",low:"#dfd0b8"},{t:"siding",pil:"rd",up:"",rec:"rd",wall:"#ece3d3",side:"#ece3d3",low:"#e0603f"},{t:"glass",pil:"cr",up:"cr",rec:"or",side:"#d8703a",low:"#d8733c",sash:1},{t:"open",pil:"br",up:"br",rec:"rd"},{t:"half",pil:"br",up:"br",rec:"br"}];function hi(i,t,e,n,r,s,a,o){o=o||{};var l=o.fr||"#f7f7f5",c=(e-t)/s,h=o.ws,d=t;i.rect(t-.4,e+.4,n-.4,r+.4,l);for(var m=0;m<s;m++){for(var u=h?(e-t)*h[m]:c,p=d+.2,E=d+u-.2,f=[n].concat(o.lo?[o.lo]:[],a?[a]:[],[r]),g=0;g+1<f.length;g++)ti(i.g,i.x(p),i.y(f[g+1]-(g+2<f.length?.2:0)),(E-p)*i.S,(f[g+1]-f[g]-(g?.2:0)-(g+2<f.length?.2:0))*i.S,o.dark);d+=u}}function px(i,t,e){var n=br(i,t,e,{floors:30/St,rh:10}),r=n.L,s=7,a=r/s,o=n.sol,l=14.5,c=31,h=37,d="#f2efe8",m="#573628",u="#4c3025",p=n.zy,E=p+6.65,f=p-1.6,g=function(L){return r/2-L};function y(L,O,A,V,Q,mt){mt&&L.stripes(O,A,V,Q,cp[mt][0],cp[mt][1],1.74)}function S(L,O,A,V,Q,mt,vt,wt){o.box(Math.min(g(L),g(O)),Math.max(g(L),g(O)),A,V,Math.min(Q,mt),Math.max(Q,mt),vt,wt)}var v=n.side(1,n.zs,function(L){L.rect(0,r,0,h,d);for(var O=0;O<s;O++){var A=(O+.5)*a;y(L,A-11.8,A+11.8,l,h,"br"),hi(L,A-9.5,A-.55,l+.6,l+11.6,2,l+8.9),hi(L,A+.55,A+9.5,l+.6,l+11.6,2,l+8.9),L.rect(A-.55,A+.55,l+.2,l+12,"#f7f7f5"),hi(L,A-9.5,A+9.5,.9,12,4,9.1),L.rect(O*a+1,O*a+1.55,0,c,"#d9d5ca")}},7);v.q(0,r,0,c+.6,0);for(var x=0;x<s;x++){var b=(x+.5)*a;v.t([b-11.8,c+.4],[b+11.8,c+.4],[b,36.3],.06)}var _=n.side(-1,p,function(L){L.rect(0,r,0,h,d),hp.forEach(function(O,A){var V=A*a,Q=O.t==="open"||O.t==="half",mt=Q?19:26.4,vt=V+27.6,wt=Math.min(V+32.5,r),Ut=O.wall||d,Lt;for(y(L,vt,wt,1.4,c+2,O.rec),hi(L,vt+.6,wt-.6,6,12.6,1,10.3),hi(L,vt+.6,wt-.6,21,27.8,1,25.3),L.rect(V+mt,wt,0,1.4,"#4b362c"),L.rect(V+2.6,V+mt,0,l,Ut),L.rect(V+2.6,V+mt,0,1.4,"#4b362c"),y(L,V+2.6,V+5.9,1.4,l,O.pil),(O.t!=="glass"||!O.sash)&&y(L,V+17,V+19,1.4,l,O.pil),L.rect(V+5.7,V+17.2,0,13.4,"#f6f6f4"),L.rect(V+6,V+17,13.1,l,"#e2dfd7"),O.gar&&L.rect(V+7.6,V+16.2,0,11.6,O.gar),Lt=.7;Lt<12.6;Lt+=.74)L.rect(V+(O.gar?7.6:6.2),V+(O.gar?16.2:16.7),Lt,Lt+.13,O.gar?"#3a2620":"#c9cdce");if(Q?(L.rect(V+21.9,V+26.3,.9,11.4,"#f2efe8"),L.rect(V+22.3,V+25.9,.9,11,"#4a2d22"),L.rect(V+23,V+25.2,6.6,10.2,"#5f3d2e")):hi(L,V+20.9,V+24.9,6,12.6,1,10.3),O.up&&y(L,V+2.6,V+5.6,l,c,O.up),O.t==="open")y(L,V+5.6,V+8.6,l,c,"br"),hi(L,V+9.2,V+17,l+.8,28.2,3,25.2),y(L,V+17.6,V+21.6,l,c,"br"),hi(L,V+22.6,V+25,l+2,28.2,1,25.2);else if(O.t==="half")hi(L,V+7.6,V+16.2,16.4,28.2,2,25),y(L,V+18.6,V+22.8,l,c,"br"),hi(L,V+23.4,V+25.4,l+.8,27,1,24.4);else if(L.rect(V+5.6,V+25.6,l,c,Ut),O.sash?hi(L,V+6.5,V+16.6,18.8,29.4,3,26.3,{ws:[.29,.42,.29]}):hi(L,V+6.5,V+16.2,15.6,29.4,3,26.3,{lo:19.6}),L.rect(V+17.6,V+25.6,l,19.9,O.low),O.t==="siding")for(L.rect(V+17.6,V+25.6,19.9,c,u),Lt=20.8;Lt<c;Lt+=.95)L.rect(V+17.6,V+25.6,Lt,Lt+.12,"#38221a");else O.sash&&L.rect(V+17,V+18.7,19.9,c,u),hi(L,V+19,V+24.9,20.3,29.4,2,26.3)})},7);function M(L,O,A,V,Q,mt,vt){_.T.quad([g(L),V,O],[g(L),V,A],[g(L),Q,A],[g(L),Q,O],_.uv(mt,V),_.uv(vt,V),_.uv(vt,Q),_.uv(mt,Q))}_.q(0,r,0,33.6,p-E);var P=new Fe,T="#3d3c3c",C="#f3f0ea";function G(L,O,A,V,Q,mt,vt){[-1,1].forEach(function(wt){var Ut=[L+wt*O,Q,A],Lt=[L,V,A],j=[L,V,mt],Pe=[L+wt*O,Q,vt],Gt=Math.hypot(O,V-Q)/10;P.quad(Ut,Lt,j,Pe,[0,0],[0,Gt],[Math.abs(A-mt)/10,Gt],[Math.abs(A-vt)/10,0]),o.skirt(Ut,Lt,j,Pe,1.55,C),o.bar([Ut[0],Ut[1]+.02,A],[Lt[0],Lt[1]+.02,A],.55,T)})}hp.forEach(function(L,O){var A=O*a,V=L.t==="open"||L.t==="half",Q=V?19:26.4,mt=L.t==="open"?0:L.t==="half"?18.6:25.6,vt=L.wall||d;if(_.q(A+2.6,A+Q,0,l,0),_.q(A+2.6,A+5.6,l,c+.6,0),M(A+2.6,E,p,0,c+.6,A+2.7,A+5.4),V?M(A+Q,E,p,0,l,A+17.2,A+18.8):(o.quad([g(A+Q),0,E],[g(A+Q),0,p],[g(A+Q),l,p],[g(A+Q),l,E],L.side),S(A+Q-.1,A+Q+.22,.9,11.2,E+-1.2,p+1.2,"#24262b")),S(A+5.6,A+25.6,l-.7,l,f,E,"#e6e2d9"),mt&&(_.q(A+5.6,A+mt,l,c+.4,1.6),o.quad([g(A+5.6),l,p],[g(A+5.6),l,f],[g(A+5.6),c,f],[g(A+5.6),c,p],vt),L.t==="half"?o.quad([g(A+mt),l,E],[g(A+mt),l,f],[g(A+mt),c,f],[g(A+mt),c,E],d):M(A+mt,E,f,l,c+.4,A+(L.t==="siding"?17.8:18.9),A+25.4)),V){var wt=L.t==="open"?15.4:18.6;S(A+wt,A+25.6,l,19.8,f,f+.8,d),S(A+24.8,A+25.6,l,19.8,f,E,d),L.t==="open"&&(S(A+5.6,A+wt,l,l+1.1,f,f+.8,d),[16.4,17.4,18.4,19.4].forEach(function(j){S(A+5.6,A+wt,j,j+.5,f+.1,f+.4,"#3d2a22"),S(A+5.6,A+5.9,j,j+.5,f,E,"#3d2a22")}),[5.7,9,12.2,15].forEach(function(j){S(A+j,A+j+.4,l+1,19.9,f,f+.5,"#3d2a22")}))}S(A+4.7,A+26.5,30.1,31.2,f-1,f,m),S(A+25.6,A+26.5,30.1,31.2,f,E,m),V&&S(A+5.6,A+25.6,30.4,31,f,E,"#4a3125"),[4.7,25.6].forEach(function(j){S(A+j,A+j+.9,13.3,31.2,f-1,f-.1,m)}),S(A+25.6,A+26.5,13.3,14.2,f-1,f+4.6,m);var Ut=g(A+12),Lt=f-3.1;G(Ut,11.6,Lt,37,32,-18.8,-29),o.tri([Ut-11,31,f+.5],[Ut+11,31,f+.5],[Ut,36,f+.5],"#efebe1"),[-1,1].forEach(function(j){o.box(Math.min(Ut+j*11.6,Ut+j*7.4),Math.max(Ut+j*11.6,Ut+j*7.4),31,31.9,Lt,f+.5,C)}),S(A+Q,Math.min(A+33,r),0,.55,E,p,"#bcb6aa","#cbc5b9"),L.sash&&S(A+26.4,A+32.9,13.5,14.2,p-.5,p+.3,m),V?S(A+19.4,A+27.2,0,.9,E,E-4.4,"#b7b3aa","#c6c2b8"):(S(A+26.4,A+31.4,0,.9,E,p+.4,"#8d8a84","#bdb9b0"),S(A+26.4,A+30,0,.45,p+.4,p-1.4,"#8d8a84","#bdb9b0"),[1.8,3.2,4.6].forEach(function(j){o.bar([g(A+31.2),j+.9,E-1],[g(A+31.2),j+.9,p+.6],.3,"#2c2c2e")}))}),_.done(),v.done();for(var q=0;q<s;q++)(function(L){var O=n.zs,A=O+6,V="#38302b",Q,mt;for(o.box(L-11.8,L+11.8,l-1.7,l,O,A,"#f4f1ea"),o.box(L-12,L+12,l-2.6,l-1.7,A-.7,A+.2,m),Q=-1;Q<2;Q+=2)o.box(L+Q*11.6-.4,L+Q*11.6+.4,l-2.6,l-1.7,O,A,m),o.box(L+Q*11.6-.5,L+Q*11.6+.5,l-2.6,c+.9,A-.7,A+.3,m),o.box(L+Q*11.6-.35,L+Q*11.6+.35,29,30,O,A,m),o.box(L+Q*11.6-.35,L+Q*11.6+.35,l+4.3,l+5,O,A,"#6b4433");o.box(L-11.6,L+11.6,29,30.1,A-.6,A+.2,m),o.box(L-11.6,L+11.6,l+4.3,l+5,A-.5,A+.1,"#6b4433"),[.8,1.5,2.2,2.9,3.6].forEach(function(vt){o.bar([L-11.6,l+vt,A-.2],[L+11.6,l+vt,A-.2],.16,V),[-1,1].forEach(function(wt){o.bar([L+wt*11.6,l+vt,O],[L+wt*11.6,l+vt,A],.16,V)})}),[-7,-2.4,2.4,7].forEach(function(vt){o.box(L+vt-.18,L+vt+.18,l,l+4.4,A-.4,A,V)}),G(L,13.1,A+1.6,37,31.7,4.6,31.4)})(-r/2+(q+.5)*a);var R=-r/2-2.2,U=r/2+2.2,X=40.4,k=-12,N=8.2/16.4,z=9.1/45.6;function tt(L,O,A,V,Q){var mt=X-Math.abs(A-k)*(V>0?z:N),vt=[L,mt,A],wt=[O,mt,A],Ut=[O,X,k],Lt=[L,X,k],j=Math.hypot(X-mt,k-A)/10;P.quad(vt,wt,Ut,Lt,[L/10,0],[O/10,0],[O/10,j],[L/10,j]),Q&&(o.skirt(vt,wt,Ut,Lt,1.2,C),o.box(L,O,mt-1.4,mt-.3,Math.min(A,A+V*.8),Math.max(A,A+V*.8),"#eceae4"))}tt(R,U,-28.4,-1,1),o.box(-r/2,r/2,31,31.4,-28.4,E,"#f3f0ea");for(var K=0;K<=s;K++){var at=K?-r/2+(K-.5)*a+13:R,ft=K<s?-r/2+(K+.5)*a-13:U;tt(at,ft,33.6,1,1),o.box(at,ft,30.6,31,n.zs,33.6,"#f3f0ea"),K<s&&tt(ft,ft+26,n.zs-.3,1)}n.add(P.mesh(re("#4a4a4e",{map:i.roofTex("tile"),side:Me}))),[-1,1].forEach(function(L){for(var O=L*r/2,A=[[0,E],[0,n.zs],[31,n.zs],[X-1,k],[33.4,E]],V=1;V<4;V++)o.tri([O,A[0][0],A[0][1]],[O,A[V][0],A[V][1]],[O,A[V+1][0],A[V+1][1]],"#f1eee7")});function W(L,O,A,V,Q,mt,vt){vt=vt||1.4,o.box(L-vt,L+vt,V,Q,O,A,"#f1eee6"),o.box(L-vt-.45,L+vt+.45,Q,Q+.5,O-.45,A+.45,"#4b4441");for(var wt=0;wt<mt;wt++){var Ut=O+(A-O)*(wt+.5)/mt,Lt=Math.min(.5,(A-O)/mt*.32);[-1,1].forEach(function(j){o.quad([L+j*(vt+.05),Q-2.3,Ut-Lt],[L+j*(vt+.05),Q-2.3,Ut+Lt],[L+j*(vt+.05),Q-.6,Ut+Lt],[L+j*(vt+.05),Q-.6,Ut-Lt],"#3b3735")})}}for(var I=0;I<s;I++){var $=-r/2+I*a+(I?.3:1.9);W($,-11.8,2.2,34,51,7),W($,6.6,11,32,50.6,3),W($,21.6,25.2,30,43.4,1),W(-r/2+(I+1)*a-17.6,-9.6,-6.2,34,51.2,1)}W(r/2-1.9,21.6,25.2,30,43.4,1);for(var et=0;et<s;et++){var it=et*a+25.2;[[0,2.4],[3.4,2.4]].forEach(function(L){var O=N,A=-21,V=-17.4,Q=function(mt){return 32.2+(mt+28.4)*O+.35};o.quad([g(it+L[0]),Q(A),A],[g(it+L[0]+L[1]),Q(A),A],[g(it+L[0]+L[1]),Q(V),V],[g(it+L[0]),Q(V),V],"#a9bcc6")})}for(var lt=n.zs+31,yt=new Fe,ct=0;ct<=s;ct++)sn(yt,[-r/2+ct*a,0,n.zs+5],[-r/2+ct*a,0,lt],4.8);sn(yt,[-r/2,0,lt],[r/2,0,lt],4.8);var Dt=yt.mesh(Mu("#ffffff"),!0);Dt.userData.keep=1,n.add(Dt),o.box(-r/2,r/2,0,.9,n.zs,n.zs+9,"#c9bda6","#cdbfa8");function J(L,O){o.box(L-.2,L+.2,.6,10.6,O-.2,O+.2,"#8a8780");for(var A=4.6,V=[[L-A,9,O-A],[L+A,9,O-A],[L+A,9,O+A],[L-A,9,O+A]],Q=0;Q<4;Q++)o.tri(V[Q],V[(Q+1)%4],[L,11.4,O],"#f8f6f1");o.box(L-1.8,L+1.8,3,3.3,O-1.8,O+1.8,"#b98f62")}return J(-r/2+5.5*a-3,n.zs+20),J(-r/2+3.5*a+4,n.zs+21),o.box(-r/2+2.12*a,-r/2+2.88*a,0,1,n.zs+12,n.zs+27,"#a97f55","#bd9266"),J(-r/2+2.5*a,n.zs+20),n.done()}function mx(i,t){var e=i.L,n=i.W,r=me(96,128,function(d,m,u){var p=Qn(17);d.fillStyle="#77726c",d.fillRect(0,0,m,u);for(var E=0;E<150;E++)d.fillStyle=["#a29b91","#8f8981","#b8b1a6","#6a655f","#99938a"][E%5],d.beginPath(),d.ellipse(p()*m,p()*u,5+p()*6,3.5+p()*4,p()*3,0,7),d.fill()},1,1),s=new Fe,a=t*e/2-t*2.6,o=t*e/2+t*.25,l=n/2-.2,c=n/2+9,h=12.4;[[[o,l],[o,c],.8],[[o,c],[a,c],.3],[[a,c],[a,l],.8]].forEach(function(d){s.quad([d[0][0],0,d[0][1]],[d[1][0],0,d[1][1]],[d[1][0],h,d[1][1]],[d[0][0],h,d[0][1]],[0,0],[d[2],0],[d[2],1],[0,1])}),i.add(s.mesh(re("#ffffff",{map:r,side:Me}))),i.sol.box(Math.min(a,o)-.3,Math.max(a,o)+.3,h,h+.7,l,c+.3,"#5f5a54")}function fp(i,t,e,n){var r=t*i.L/2,s=function(o){return r+t*o};i.sol.slab([s(.3),5,e],[s(.3),5,n],[s(7),2.4,n],[s(7),2.4,e],.35,"#26303a","#3d444b");for(var a=e;a<=n+.1;a+=(n-e)/6)i.sol.bar([s(.3),5.2,a],[s(7),2.6,a],.35,"#4a5058");[e,n].forEach(function(o){i.sol.box(Math.min(s(.3),s(7)),Math.max(s(.3),s(7)),0,2.2,o-.3,o+.3,"#55504b")}),i.sol.box(Math.min(s(6.7),s(7.2)),Math.max(s(6.7),s(7.2)),0,2.2,e,n,"#55504b")}function dp(i,t,e){var n={b31:hx,b33:fx,b35:dx,b37:ux,b21:px,b41:ox,b43:sx,b45:ax};Object.keys(n).forEach(function(r){if(!(e&&r!==e)){i.obj=r;var s=n[r](i,r,Object.assign({},t[r])),a=s.group;i.anchor(r,a.position.x,a.position.y+s.top+6,a.position.z)}}),i.obj=null}var Pc={};Pp(Pc,{buses:()=>Tx,city:()=>Nx,fades:()=>vx,fences:()=>xx,furniture:()=>Ex,hedges:()=>yx,layers:()=>gx,makeGround:()=>Eu,mall:()=>Lx,marks:()=>_x,passages:()=>bx,port:()=>Dx,site43:()=>Rx,stairs:()=>Sx,stops:()=>wx,thujas:()=>Mx,yard:()=>Ax});function Eu(i){var t=i.v,e={},n=40;return i.t.forEach(function(r){for(var s=t[r[0]],a=t[r[1]],o=t[r[2]],l=Math.floor(Math.min(s[0],a[0],o[0])/n),c=Math.floor(Math.max(s[0],a[0],o[0])/n),h=Math.floor(Math.min(s[1],a[1],o[1])/n),d=Math.floor(Math.max(s[1],a[1],o[1])/n),m=l;m<=c;m++)for(var u=h;u<=d;u++)(e[m+","+u]=e[m+","+u]||[]).push(r)}),function(r,s){var a=e[Math.floor(r/n)+","+Math.floor(s/n)];if(!a)return 0;for(var o=0;o<a.length;o++){var l=t[a[o][0]],c=t[a[o][1]],h=t[a[o][2]],d=(c[1]-h[1])*(l[0]-h[0])+(h[0]-c[0])*(l[1]-h[1]);if(d){var m=((c[1]-h[1])*(r-h[0])+(h[0]-c[0])*(s-h[1]))/d,u=((h[1]-l[1])*(r-h[0])+(l[0]-h[0])*(s-h[1]))/d;if(m>=-1e-6&&u>=-1e-6&&m+u<=1.000001)return m*l[2]+u*c[2]+(1-m-u)*h[2]}}return 0}}function gx(i,t){var e={grass2:["meadow",.0011111111111111111],city:["meadow",.0011111111111111111],port:["meadow",.0011111111111111111],lawn:["lawn",.014285714285714285],asphalt:["asphalt",.016666666666666666],road:["road",.016666666666666666],paving:["paving",.038461538461538464],deck:["deck",.027777777777777776],sand:["sand",.025],court:["court",.027777777777777776],wood:["wood",.03333333333333333],stone:["stone",.041666666666666664],dogs:["dogs",.016666666666666666],pavers:["pavers",.045454545454545456],dirt:["dirt",.014285714285714285],curb:["curb",.025]};t.layers.forEach(function(n){var r=[],s=[],a=e[n.m][1];if(n.p.forEach(function(d){var m=new li;d.o.forEach(function(x,b){b?m.lineTo(x[0],x[1]):m.moveTo(x[0],x[1])}),d.h.forEach(function(x){var b=new Qi;x.forEach(function(_,M){M?b.lineTo(_[0],_[1]):b.moveTo(_[0],_[1])}),m.holes.push(b)});var u=null;d.z&&(u={},d.o.forEach(function(x,b){u[Math.round(x[0]*10)+","+Math.round(x[1]*10)]=d.z[b]}),(d.zh||[]).forEach(function(x,b){x.forEach(function(_,M){u[Math.round(d.h[b][M][0]*10)+","+Math.round(d.h[b][M][1]*10)]=_})}));for(var p=new pr(m),E=p.attributes.position,f=p.index.array,g=0;g<f.length;g++){var y=g-g%3+2-g%3,S=E.getX(f[y]),v=E.getY(f[y]);r.push(i.vx(S),(u&&u[Math.round(S*10)+","+Math.round(v*10)]||0)+n.dy,i.vz(v)),e[n.m][0]==="meadow"?s.push((S-i.cx)*a,-(v-i.cy)*a):s.push(S*a,v*a)}}),!!r.length){for(var o=new Float32Array(r.length),l=1;l<o.length;l+=3)o[l]=1;var c=new Qe;c.setAttribute("position",new ue(r,3)),c.setAttribute("normal",new ue(o,3)),c.setAttribute("uv",new ue(s,2));var h=new Ce(c,re("#ffffff",{map:i.TX[e[n.m][0]]}));h.receiveShadow=!0,i.scene.add(h),n.id&&(h.userData={id:n.id,flat:!0,base:new de("#ffffff")},i.register(n.id,h))}})}function _x(i,t){(t.lines.dis||[]).forEach(function(s){var a=new Qe,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.58,i.vz(c[1])]});a.setAttribute("position",new ue([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ue([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Ce(a,re("#74bcae",{side:Me}));l.receiveShadow=!0,i.scene.add(l)}),(t.lines.ev||[]).forEach(function(s){var a=new Qe,o=s.map(function(c){return[i.vx(c[0]),i.gy(c[0],c[1])+.72,i.vz(c[1])]});a.setAttribute("position",new ue([].concat(o[0],o[2],o[1],o[0],o[3],o[2]),3)),a.setAttribute("normal",new ue([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));var l=new Ce(a,re("#46b7ab",{side:Me}));l.receiveShadow=!0,i.scene.add(l)});var e=null;(t.lines.evic||[]).forEach(function(s){e=e||re("#ffffff",{map:me(256,192,function(o){o.clearRect(0,0,256,192),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=13,o.lineCap=o.lineJoin="round",o.beginPath(),o.moveTo(40,112),o.lineTo(40,82),o.quadraticCurveTo(42,70,58,66),o.lineTo(82,34),o.quadraticCurveTo(88,26,100,26),o.lineTo(156,26),o.quadraticCurveTo(166,26,172,34),o.lineTo(196,66),o.quadraticCurveTo(216,70,216,86),o.lineTo(216,112),o.closePath(),o.stroke(),[78,178].forEach(function(l){o.beginPath(),o.arc(l,114,17,0,7),o.fill()}),o.beginPath(),o.moveTo(138,40),o.lineTo(108,76),o.lineTo(126,76),o.lineTo(118,102),o.lineTo(150,64),o.lineTo(131,64),o.closePath(),o.fill(),o.lineWidth=9,o.beginPath(),o.moveTo(40,100),o.bezierCurveTo(6,100,14,164,60,164),o.lineTo(108,164),o.stroke(),o.fillRect(108,148,34,32),o.fillRect(142,153,16,6),o.fillRect(142,169,16,6)},1,1,!0),transparent:!0,depthWrite:!1});var a=new Ce(new Ln(9.2,6.9),e);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.86,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});var n=null;(t.lines.wheel||[]).forEach(function(s){n=n||re("#ffffff",{map:me(128,128,function(o){o.clearRect(0,0,128,128),o.strokeStyle=o.fillStyle="#ffffff",o.lineWidth=9,o.lineCap=o.lineJoin="round",o.beginPath(),o.arc(50,18,10,0,7),o.fill(),o.beginPath(),o.moveTo(51,34),o.lineTo(54,66),o.lineTo(86,66),o.lineTo(99,101),o.lineTo(112,96),o.stroke(),o.beginPath(),o.moveTo(53,48),o.lineTo(80,48),o.stroke(),o.beginPath(),o.arc(56,84,32,.12*Math.PI,1.32*Math.PI),o.stroke()},1,1,!0),transparent:!0,depthWrite:!1});var a=new Ce(new Ln(8,8),n);a.rotation.order="YXZ",a.rotation.set(-Math.PI/2,-s[2],0),a.position.set(i.vx(s[0]),i.gy(s[0],s[1])+.74,i.vz(s[1])),a.receiveShadow=!0,i.scene.add(a)});function r(s,a,o,l){var c=[],h=[];s.forEach(function(u){var p=u[2]-u[0],E=u[3]-u[1],f=Math.hypot(p,E)||1,g=-E/f*a/2,y=p/f*a/2,S=i.gy(u[0],u[1])+o,v=i.gy(u[2],u[3])+o,x=[i.vx(u[0]+g),S,i.vz(u[1]+y)],b=[i.vx(u[2]+g),v,i.vz(u[3]+y)],_=[i.vx(u[2]-g),v,i.vz(u[3]-y)],M=[i.vx(u[0]-g),S,i.vz(u[1]-y)];[x,b,_,x,_,M].forEach(function(P){c.push(P[0],P[1],P[2]),h.push(0,1,0)})});var d=new Qe;d.setAttribute("position",new ue(c,3)),d.setAttribute("normal",new ue(h,3));var m=new Ce(d,re(l));m.receiveShadow=!0,i.scene.add(m)}r(t.lines.dash,.9,.55,"#f1f1ec"),r(t.lines.stall,.55,.62,"#f2f2ee"),r(t.lines.cross,2.4,.56,"#f4f4f0")}function vx(i,t){(t.fades||[]).forEach(function(e){var n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],s=Math.hypot(n,r),a=n/s,o=r/s,l=14;function c(h,d,m,u,p){for(var E=[],f=[],g=[],y=[],S=0;S<l;S++){var v=[[S,h],[S,d],[S+1,d],[S,h],[S+1,d],[S+1,h]].map(function(_){var M=_[0]/l,P=e.a[0]+a*s*M-o*_[1],T=e.a[1]+o*s*M+a*_[1];return[i.vx(P),i.gy(P,T)+p,i.vz(T),1-M*M*(3-2*M),P*u,T*u]});v.forEach(function(_){E.push(_[0],_[1],_[2]),f.push(1,1,1,_[3]),g.push(_[4],_[5]),y.push(0,1,0)})}var x=new Qe;x.setAttribute("position",new ue(E,3)),x.setAttribute("normal",new ue(y,3)),x.setAttribute("color",new ue(f,4)),x.setAttribute("uv",new ue(g,2));var b=new Ce(x,re("#ffffff",{map:m,vertexColors:!0,transparent:!0,depthWrite:!1,side:Me}));b.receiveShadow=!0,i.scene.add(b)}c(-e.w,e.w,e.k==="dirt"?i.TX.dirt:i.TX.road,1/60,.32),e.s&&(c(e.w,e.w+e.s,i.TX.paving,1/26,.42),c(-e.w-e.s,-e.w,i.TX.paving,1/26,.42))})}function xx(i,t){var e={lot:[6.5,"#8a8f86"],slat:[8,"#5f8a45"],priv:[7,"#4b4037"],pool:[5,"#3f6b3a"],metal:[7,"#5d7d8e"],mesh:[8.4,"#1d6b41"]},n=new He,r={},s=new Fe,a=me(64,64,function(h){h.fillStyle="#7da65f",h.fillRect(0,0,64,64),h.fillStyle="#4d7536";for(var d=0;d<64;d+=10)h.fillRect(0,d,64,3);h.fillRect(0,0,4,64)},1,1),o=new Fe;t.fences.forEach(function(h){if(h[4]==="stone"){var d=i.vx(h[0]),m=i.vz(h[1]),u=i.vx(h[2]),p=i.vz(h[3]),E=Math.hypot(u-d,p-m),f=Math.max(1,Math.round(E/10.5)),g=i.gy(h[0],h[1]),y=-(p-m)/E*.7,S=(u-d)/E*.7,v=function(Dt,J,L,O){n.slab([d+y*L,Dt+J,m+S*L],[u+y*L,Dt+J,p+S*L],[u-y*L,Dt+J,p-S*L],[d-y*L,Dt+J,m-S*L],J,O)};v(g-1,11.6,1,"#918a80");for(var x=0;x<6;x++)v(g+1.1+x*1.6,.22,1.08,"#766f66");v(g+10.6,.6,1.5,"#6f6961");for(var b=0;b<=f;b++){var _=d+(u-d)*b/f,M=m+(p-m)*b/f;n.box(_-1.15,_+1.15,g-1,g+12,M-1.15,M+1.15,"#857e74"),n.box(_-1.7,_+1.7,g+12,g+12.8,M-1.7,M+1.7,"#6b655d")}return}if(h[4]==="lime"||h[4]==="gate"){for(var P=Math.hypot(h[2]-h[0],h[3]-h[1]),T=h[4]==="gate"?1:Math.max(1,Math.round(P/17)),C=-(h[3]-h[1])/P*.6,G=(h[2]-h[0])/P*.6,q=function(Dt,J,L){var O=h[0]+(h[2]-h[0])*Dt,A=h[1]+(h[3]-h[1])*Dt;return[i.vx(O+C*J),i.gy(O,A)+L,i.vz(A+G*J)]},R=function(Dt,J,L,O,A,V,Q){n.slab(q(Dt,A,L),q(J,A,L),q(J,-A,L),q(Dt,-A,L),O,V,Q)},U=0;U<T;U++){var X=U/T,k=(U+1)/T;h[4]==="gate"?(R(X,k,7.4,6.9,.45,"#7a4e37","#74492f"),[2.2,3.9,5.6].forEach(function(Dt){R(X,k,Dt,.14,.52,"#4d2f20")})):(R(X,k,6.4,7.4,1,"#e8dfcd","#dcc598"),R(X,k,6.9,.5,1.45,"#eee7d9"),R(X,k,3.2,.12,1.03,"#c2a97b"))}for(var N=0;N<=T;N++){var z=q(N/T,0,0),tt=1.25;n.box(z[0]-tt,z[0]+tt,z[1]-1,z[1]+8,z[2]-tt,z[2]+tt,"#dac294"),n.box(z[0]-tt-.4,z[0]+tt+.4,z[1]+8,z[1]+8.5,z[2]-tt-.4,z[2]+tt+.4,"#eee7d9"),[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]].forEach(function(Dt){var J=tt+.2;n.tri([z[0]+Dt[0]*J,z[1]+8.5,z[2]+Dt[1]*J],[z[0]+Dt[2]*J,z[1]+8.5,z[2]+Dt[3]*J],[z[0],z[1]+9.5,z[2]],"#e3dac9")})}return}for(var K=e[h[4]],at=Math.hypot(h[2]-h[0],h[3]-h[1]),ft=Math.max(1,Math.ceil(at/(h[4]==="mesh"?11.4:16))),W=[],I=0;I<=ft;I++){var $=h[0]+(h[2]-h[0])*I/ft,et=h[1]+(h[3]-h[1])*I/ft;W.push([i.vx($),i.gy($,et),i.vz(et)])}for(var it=0;it<ft;it++){var lt=W[it],yt=W[it+1];h[4]==="slat"?o.quad(lt,yt,[yt[0],yt[1]+K[0],yt[2]],[lt[0],lt[1]+K[0],lt[2]],[0,0],[1,0],[1,1],[0,1]):sn(h[4]==="mesh"?s:r[K[1]]=r[K[1]]||new Fe,lt,yt,K[0]);var ct=h[4]==="mesh"?.5:.35;n.box(lt[0]-ct,lt[0]+ct,lt[1],lt[1]+K[0]+.5,lt[2]-ct,lt[2]+ct,K[1]),h[4]==="mesh"&&it===ft-1&&n.box(yt[0]-ct,yt[0]+ct,yt[1],yt[1]+K[0]+.5,yt[2]-ct,yt[2]+ct,K[1])}});var l=me(128,128,function(h){h.clearRect(0,0,128,128),h.fillStyle="rgba(255,255,255,.95)";for(var d=2;d<128;d+=9.14)h.fillRect(d,0,2.6,128);for(var m=1;m<128;m+=21)h.fillRect(0,m,128,m<2||m>100?5:3)},1,1),c=s.mesh(re("#2b8a57",{map:l,transparent:!0,depthWrite:!1,side:Me,roughness:.6}),!1);c&&(c.receiveShadow=!1,i.put(c)),(t.wickets||[]).forEach(function(h){var d=e.priv[1],m=Math.hypot(h[2]-h[0],h[3]-h[1]),u=Math.atan2(h[3]-h[1],h[2]-h[0])+h[4]*.7,p=i.gy(h[0],h[1]),E=[i.vx(h[0]),p+.3,i.vz(h[1])],f=[E[0]+Math.cos(u)*(m-.8),p+.3,E[2]+Math.sin(u)*(m-.8)];[[h[0],h[1]],[h[2],h[3]]].forEach(function(g){n.box(i.vx(g[0])-.55,i.vx(g[0])+.55,i.gy(g[0],g[1]),i.gy(g[0],g[1])+8.6,i.vz(g[1])-.55,i.vz(g[1])+.55,d)}),sn(r[d]=r[d]||new Fe,E,f,6.6),n.bar([E[0],p+6.9,E[2]],[f[0],p+6.9,f[2]],.45,d),n.bar([E[0],p+.5,E[2]],[f[0],p+.5,f[2]],.45,d),n.bar([f[0],p+.3,f[2]],[f[0],p+7,f[2]],.45,d)}),i.put(o.mesh(re("#ffffff",{map:a,side:Me}))),Object.keys(r).forEach(function(h){var d=r[h].mesh(Zs(h),!1);d.receiveShadow=!1,i.put(d)}),i.put(n.mesh())}function yx(i,t){var e=new He,n=Qn(9),r=me(128,128,function(a){a.fillStyle="#4d7a33",a.fillRect(0,0,128,128);for(var o=0;o<1500;o++)a.fillStyle=["#3b6427","#5f9040","#6fa04a","#456f2d"][o%4],a.fillRect(n()*128,n()*128,3,3)},1,1),s=new Fe;t.hedges.forEach(function(a){for(var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=Math.max(1,Math.round(o/9)),c=(a[2]-a[0])/o,h=(a[3]-a[1])/o,d=a[4]/2,m=0;m<l;m++){var u=m*o/l,p=(m+1)*o/l,E=a[5]*(.94+n()*.12),f=function(M,P){var T=a[0]+c*M-h*P,C=a[1]+h*M+c*P;return[i.vx(T),i.gy(a[0]+c*M,a[1]+h*M),i.vz(C)]},g=f(u,-d),y=f(p,-d),S=f(p,d),v=f(u,d),x=function(M){return[M[0],M[1]+E,M[2]]},b=(p-u)/7,_=E/7;s.quad(v,S,x(S),x(v),[0,0],[b,0],[b,_],[0,_]),s.quad(y,g,x(g),x(y),[0,0],[b,0],[b,_],[0,_]),s.quad(x(v),x(S),x(y),x(g),[0,0],[b,0],[b,d/3.5],[0,d/3.5]),s.quad(g,v,x(v),x(g),[0,0],[.6,0],[.6,_],[0,_]),s.quad(S,y,x(y),x(S),[0,0],[.6,0],[.6,_],[0,_])}}),i.put(s.mesh(re("#ffffff",{map:r,side:Me})))}function Mx(i,t){var e=t.thuja||[],n=[[0,0],[.72,.03],[1,.22],[.94,.5],[.62,.8],[.26,.95],[0,1]].map(function(c){return new Nt(c[0],c[1])}),r=new Oa(n,7),s=new _n(r,re("#ffffff",{roughness:1,flatShading:!0}),e.length),a=new rn,o=new de,l=[["#47743a","#3d6832","#527f42"],["#53705c","#47634f","#5f7c67"]];e.forEach(function(c,h){a.position.set(i.vx(c[0]),i.gy(c[0],c[1])+.4,i.vz(c[1])),a.rotation.set(0,h*1.9,0),a.scale.set(c[3],c[2],c[3]),a.updateMatrix(),s.setMatrixAt(h,a.matrix),s.setColorAt(h,o.set(l[c[4]||0][h%3]))}),s.castShadow=s.receiveShadow=!0,i.scene.add(s)}function bx(i,t){for(var e=t.gap33,n=Sn(i,e,e.z),r=new He,s="#3a4038",a=-7.6,o=5.6,l=11.4,c=(a+o)/2,h=(o-a)/2,d=function(k,N){return[c-h*Math.cos(k),2.6+(l-2.6)*Math.sin(k),N]},m=Qn(5),u=-19;u<=-3;u+=3.2){r.bar([a,.4,u],[a,2.6,u],.35,s),r.bar([o,.4,u],[o,2.6,u],.35,s);for(var p=0;p<8;p++)r.bar(d(p*Math.PI/8,u),d((p+1)*Math.PI/8,u),.35,s)}for(var E=0;E<=8;E+=1){var f=d(E*Math.PI/8,-19),g=d(E*Math.PI/8,-3);r.bar(f,g,.22,s)}for(var y=0;y<74;y++)for(var S=m()*m()*1.9+(y%3?0:1.1),v=-19.4+m()*16.8,x=d(S,v),b=.7+m()*1.1,_=["#5f8a3e","#4c7431","#6b9044"][y%3],M=x[1]+.35,P=b*.9,T=0;T<6;T++){var C=T/6*6.2832+y,G=(T+1)/6*6.2832+y;r.tri([x[0],M+.9,v],[x[0]+P*Math.cos(C),M-.2,v+P*Math.sin(C)],[x[0]+P*Math.cos(G),M-.2,v+P*Math.sin(G)],_),r.tri([x[0],M-.9,v],[x[0]+P*Math.cos(C),M-.2,v+P*Math.sin(C)],[x[0]+P*Math.cos(G),M-.2,v+P*Math.sin(G)],_)}dn(i,n,r.mesh());var q=me(320,160,function(k){k.clearRect(0,0,320,160);for(var N=0;N<26;N++)for(var z=8+N*12+m()*8,tt=160,K=10+Math.floor(m()*26),at=0;at<K;at++)k.fillStyle=["#5d7f3f","#7a5a3c","#486a30","#86643f"][(N+at)%4],k.beginPath(),k.arc(z,tt,2.4+m()*2.8,0,7),k.fill(),z+=(m()-.5)*8,tt-=3.4+m()*2},1,1,!0),R=new Fe,U=-e.w/2+.35;R.quad([U,.5,34],[U,.5,-6],[U,15,-6],[U,15,34],[0,0],[1,0],[1,1],[0,1]);var X=R.mesh(re("#ffffff",{map:q,transparent:!0,alphaTest:.4,side:Me}),!1);dn(i,n,X)}function Sx(i,t){var e=new He,n=new Fe,r="#26292d";t.stairs.forEach(function(a){var o=[a[0],a[1]],l=[a[2],a[3]],c=a[4]/2,h=a[5],d=a[6],m=a[7]||"s",u=Math.hypot(l[0]-o[0],l[1]-o[1]),p=Math.max(6,Math.round((h-d)/.72)),E=(l[0]-o[0])/u,f=(l[1]-o[1])/u,g=m==="t"?["#d6c8a9","#a9977a"]:["#ecebe7","#b4b2ad"],y=m==="t"?2.7:m==="w"?.35:m==="r"?1.5:1.1,S=c-(m==="t"?y:0);function v(W,I,$){return[i.vx(o[0]+E*W-f*I),$,i.vz(o[1]+f*W+E*I)]}function x(W){return h+(d-h)*W/u+.7}for(var b=0;b<p;b++){var _=u*b/p,M=u*(b+1)/p,P=x(_),T=x(M);e.quad(v(_,-S,P),v(M,-S,P),v(M,S,P),v(_,S,P),g[0]),e.quad(v(M,-S,P),v(M,-S,T-.1),v(M,S,T-.1),v(M,S,P),g[1])}if(m==="r"){var C=Qn(77),G=["#a59c8e","#8f877b","#b8b0a2","#9a9082","#857d72","#aea696"],q=Math.round(u/1.9);[-1,1].forEach(function(W){for(var I=0;I<q;I++){var $=u*I/q,et=u*(I+1)/q,it=x($)+1.5+C()*.35,lt=x(et)+1.5+C()*.35,yt=W*S,ct=W*(S+y),Dt=G[Math.floor(C()*6)],J=G[Math.floor(C()*6)],L=G[Math.floor(C()*6)],O=(it+x($)-1)/2;e.quad(v($,yt,it),v(et,yt,lt),v(et,ct,lt),v($,ct,it),L),[[yt,Dt,J],[ct,J,Dt]].forEach(function(A){e.quad(v($,A[0],O),v(et,A[0],O+lt-it),v(et,A[0],lt),v($,A[0],it),A[1]),e.quad(v($,A[0],it-7),v(et,A[0],lt-7),v(et,A[0],O+lt-it),v($,A[0],O),A[2])}),I===q-1&&e.quad(v(et,yt,lt-6),v(et,ct,lt-6),v(et,ct,lt),v(et,yt,lt),J),I||e.quad(v($,yt,it-6),v($,ct,it-6),v($,ct,it),v($,yt,it),Dt)}});var R=h+.5;[-1,1].forEach(function(W){var I=v(-1.2,W*(S+.8),0);e.box(I[0]-1.25,I[0]+1.25,R-1,R+11,I[2]-1.25,I[2]+1.25,"#5d6166","#777b80")});var U=v(-1.2,-S+.5,R+.5),X=v(-1.2,S-.5,R+.5);sn(n,U,X,8.4),[0,8.6].forEach(function(W){e.bar([U[0],U[1]+W,U[2]],[X[0],X[1]+W,X[2]],.5,"#1f5a40")});return}[-1,1].forEach(function(W){var I=W*S,$=W*(S+y),et=m==="t"?1:m==="w"?.1:1.4,it=v(-.6,I,h+.7+et),lt=v(u+.4,I,d+.7+et),yt=v(u+.4,$,d+.7+et),ct=v(-.6,$,h+.7+et),Dt=m==="t"?"#efe9db":"#efeeea";e.quad(it,lt,yt,ct,Dt),[[it,lt],[ct,yt]].forEach(function(J){e.quad([J[0][0],J[0][1]-5,J[0][2]],[J[1][0],J[1][1]-5,J[1][2]],J[1],J[0],Dt)}),e.quad([lt[0],lt[1]-5,lt[2]],[yt[0],yt[1]-5,yt[2]],yt,lt,Dt)});function k(W,I){var $=v(0,W,h+5.5),et=v(u,W,d+5.5);e.bar($,et,.5,r),I&&e.bar([$[0],$[1]-2.2,$[2]],[et[0],et[1]-2.2,et[2]],.3,r);for(var it=0;it<=5;it++){var lt=v(u*it/5,W,0),yt=x(u*it/5)-.6;e.box(lt[0]-.25,lt[0]+.25,yt,yt+5.4,lt[2]-.25,lt[2]+.25,r)}}if(m==="t"){k(0,0);var N=u+2.4,z=d+.5;[1.5,2.7,3.9,5].forEach(function(W){e.bar(v(N,-c+.6,z+W),v(N,c-.6,z+W),W>4?.5:.3,r)}),[-c+.6,0,c-.6].forEach(function(W){var I=v(N,W,0);e.box(I[0]-.28,I[0]+.28,z,z+5.2,I[2]-.28,I[2]+.28,r)})}else k(-c+.5,1),k(c-.5,1);if(m==="w"){var tt="#1f5a40",K=h+.7,at=v(-1.6,-c-.4,K),ft=v(-1.6,c+.4,K);[at,ft].forEach(function(W){e.box(W[0]-.4,W[0]+.4,K-1,K+10.4,W[2]-.4,W[2]+.4,tt)}),e.bar([at[0],K+10,at[2]],[ft[0],K+10,ft[2]],.7,tt),e.bar([at[0],K+5,at[2]],[ft[0],K+5,ft[2]],.35,tt),sn(n,[at[0],K+.4,at[2]],[ft[0],K+.4,ft[2]],9.2)}});var s=n.mesh(Zs("#1f5a40"),!1);s&&(s.receiveShadow=!1,i.put(s)),t.walls.forEach(function(a){var o=Math.hypot(a[2]-a[0],a[3]-a[1]),l=-(a[3]-a[1])/o*.8,c=(a[2]-a[0])/o*.8,h=[[a[0]+l,a[1]+c,0],[a[2]+l,a[3]+c,1],[a[2]-l,a[3]-c,1],[a[0]-l,a[1]-c,0]],d=function(u){return[i.vx(u[0]),u[2]&&a.length>6?a[6]:a[5],i.vz(u[1])]},m=function(u){return[i.vx(u[0]),a[4],i.vz(u[1])]};h.forEach(function(u,p){var E=h[(p+1)%4];e.quad(m(u),m(E),d(E),d(u),"#a8a196")}),e.quad(d(h[0]),d(h[1]),d(h[2]),d(h[3]),"#cfcac1")}),t.barriers.forEach(function(a){var o=i.gy(a[0],a[1]),l=i.vx(a[0]),c=i.vz(a[1]),h=Math.cos(a[2]),d=Math.sin(a[2]);e.box(l-1.3,l+1.3,o,o+5,c-1.3,c+1.3,"#d8dadb");for(var m=Math.round(a[3]/4),u=a[3]/m,p=0;p<m;p++)e.bar([l+h*p*u,o+4.4,c+d*p*u],[l+h*(p+1)*u,o+4.4,c+d*(p+1)*u],.7,p%2?"#d0312d":"#ffffff");e.box(l+h*a[3]-.7,l+h*a[3]+.7,i.gy(a[0]+h*a[3],a[1]+d*a[3]),o+4.2,c+d*a[3]-.7,c+d*a[3]+.7,"#d8dadb")}),i.put(e.mesh())}function Ex(i,t){(t.chargers||[]).forEach(function(o){var l=Sn(i,{c:o,ang:o[2]},i.gy(o[0],o[1])+.5),c=new He,h="#23282c";c.box(-1.1,1.1,0,.5,-.95,.95,"#9da2a5"),c.box(-.95,.95,.5,10.4,-.6,.6,h,"#3a4147"),c.box(-1.12,-.93,.5,10.4,-.62,.62,"#c9ced1"),c.box(-.7,.75,8.9,9.9,.58,.72,"#2fd0c0"),c.box(-.55,1.25,5.4,8.6,-.75,1.05,"#3b434a","#4b545b"),[6,7,8].forEach(function(d,m){c.box(.9,1.5,d-.25,d+.25,1,1.35,"#dfe3e5");var u=[m-1,.12,2.6+m*.5];c.bar([1.2,d-.1,1.3],[.9+(m-1)*.5,2.2,1.9],.26,"#111417"),c.bar([.9+(m-1)*.5,2.2,1.9],[u[0]*1.6,u[1],u[2]],.26,"#111417"),c.bar([u[0]*1.6,u[1],u[2]],[u[0]*3.4,u[1],u[2]+.8],.26,"#111417")}),dn(i,l,c.mesh())});var e=new rn,n=Mr([new ji(.35,.5,30,6).translate(0,15,0),new Pn(6,.5,.6).translate(0,30,2.4).rotateY(0),new Pn(1.6,.5,3.4).translate(0,29.8,4.2)]),r=new _n(n,re("#8d9398",{metalness:.4,roughness:.5}),t.lamps.length);t.lamps.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1]),i.vz(o[1])),e.rotation.set(0,-o[2],0),e.scale.setScalar(o[2]?1:.6),e.updateMatrix(),r.setMatrixAt(l,e.matrix)}),r.castShadow=!0,i.scene.add(r),e.scale.setScalar(1);var s=Mr([new Pn(8,.5,2.2).translate(0,2.1,0),new Pn(8,2,.4).translate(0,3.4,-1.1),new Pn(.6,2,2).translate(-3,1,0),new Pn(.6,2,2).translate(3,1,0)]),a=new _n(s,re("#8a5f3d"),t.benches.length);t.benches.forEach(function(o,l){e.position.set(i.vx(o[0]),i.gy(o[0],o[1])+.8,i.vz(o[1])),e.rotation.set(0,-o[2],0),e.updateMatrix(),a.setMatrixAt(l,e.matrix)}),a.castShadow=!0,i.scene.add(a)}function wx(i,t){(t.stops||[]).forEach(function(e,n){var r=Sn(i,{c:e,ang:e[2]},0),s=new He,a=new Fe;s.box(-9,9,.4,1,-3.4,3,"#cfcac0","#d9d4ca"),s.box(-9.4,9.4,11,11.8,-3.8,4.4,"#2f3a42","#46535c"),[[-8.6,-3],[8.6,-3],[-8.6,2.6],[8.6,2.6],[0,-3]].forEach(function(l){s.box(l[0]-.3,l[0]+.3,1,11,l[1]-.3,l[1]+.3,"#3a454d")}),s.box(-6,6,3,3.6,-2.4,-.4,"#9a6a44"),[-5,5].forEach(function(l){s.box(l-.3,l+.3,1,3,-2,-.8,"#3a454d")}),[[-8.6,-3,8.6,-3],[-8.6,-3,-8.6,2.4],[8.6,-3,8.6,2.4]].forEach(function(l){a.quad([l[0],1.6,l[1]],[l[2],1.6,l[3]],[l[2],10.4,l[3]],[l[0],10.4,l[1]],[0,0],[1,0],[1,1],[0,1])});var o=a.mesh(re("#a9cbd8",{transparent:!0,opacity:.42,side:Me,depthWrite:!1,roughness:.1}),!1);r.add(o),s.box(12.7,13.1,0,14,2.4,2.8,"#8d9398"),s.box(11,14.8,10.6,14.4,2.3,2.9,"#1f6fd0"),s.box(11.9,13.9,11.4,13.6,2.2,3,"#ffffff"),dn(i,r,s.mesh(),n?null:"bus-stop")})}function Tx(i,t){(t.buses||[]).forEach(function(e){var n=Sn(i,{c:e,ang:e[2]},0),r=new He,s=25,a=5.6,o=me(512,128,function(c,h,d){c.fillStyle="#f4f7f8",c.fillRect(0,0,h,d),c.fillStyle="#26323a",c.fillRect(10,14,h-20,50),c.fillStyle="#f4f7f8";for(var m=70;m<h-20;m+=62)c.fillRect(m,14,4,50);c.fillStyle="rgba(255,255,255,.14)";for(var u=20;u<h;u+=124)c.beginPath(),c.moveTo(u,64),c.lineTo(u+30,14),c.lineTo(u+52,14),c.lineTo(u+22,64),c.fill();c.fillStyle="#7fb4d4",c.fillRect(0,84,h,7),c.fillStyle="#c4ccd0",c.fillRect(0,d-12,h,12)},1,1,!0),l=new Fe;r.box(-s,s,2,13.2,-a+.06,a-.06,"#f4f7f8","#e6ecee"),r.box(-s*.5,-s*.1,13.2,14.4,-2.6,2.6,"#dfe6e9"),r.box(s*.2,s*.55,13.2,14.2,-2.4,2.4,"#dfe6e9"),[-1,1].forEach(function(c){l.quad([-c*s,2,c*a],[c*s,2,c*a],[c*s,13.2,c*a],[-c*s,13.2,c*a],[0,0],[1,0],[1,1],[0,1]),r.box(c*s-.1,c*s+.12,6.4,12.2,-a+.8,a-.8,"#26323a")}),[-s*.62,s*.66].forEach(function(c){[-1,1].forEach(function(h){for(var d=0;d<10;d++){var m=d/10*6.2832,u=(d+1)/10*6.2832;r.tri([c,2.2,h*(a+.08)],[c+2.2*Math.cos(m),2.2+2.2*Math.sin(m),h*(a+.08)],[c+2.2*Math.cos(u),2.2+2.2*Math.sin(u),h*(a+.08)],"#1d2024")}})}),n.add(r.mesh()),n.add(l.mesh(re("#ffffff",{map:o,side:Me})))})}function Sn(i,t,e){var n=new rn;return n.position.set(i.vx(t.c[0]),e||0,i.vz(t.c[1])),n.rotation.y=-t.ang,i.scene.add(n),n}function dn(i,t,e,n){if(e)return t.add(e),n&&(e.userData=Object.assign({id:n},e.userData),i.register(n,e)),e}function Ax(i,t){var e=new He,n=new Fe,r=me(512,256,function(U,X,k){var N=X/22,z=function(K){return k-K*k/13},tt=function(K,at,ft,W,I){U.fillStyle=I,U.fillRect(K*N,z(W),(at-K)*N,(W-ft)*k/13)};tt(0,22,0,13,"#efdfc3"),[[2.6,1],[11.2,0]].forEach(function(K){var at=K[0];if(K[1]){tt(at,at+4.4,0,3,"#50362c");for(var ft=.6;ft<3;ft+=.75)tt(at,at+4.4,ft,ft+.12,"#382520")}tt(at,at+4.4,2.9,11,"#8a5538"),[[at+.45,at+2.05],[at+2.35,at+3.95]].forEach(function(W){var I=U.createLinearGradient(0,z(10.6),0,z(3.3));I.addColorStop(0,"#9fb2bd"),I.addColorStop(.5,"#647783"),I.addColorStop(1,"#3f4e58"),U.fillStyle=I,U.fillRect(W[0]*N,z(10.6),(W[1]-W[0])*N,(10.6-3.3)*k/13)})})},1,1),s=new Fe;function a(U,X){var k=Math.cos(U.ang),N=Math.sin(U.ang);return function(z,tt,K){return[i.vx(U.c[0]+k*z-N*K),X+tt,i.vz(U.c[1]+N*z+k*K)]}}function o(U,X,k){var N=k[4],z=N?k[2]:k[0],tt=N?k[3]:k[1],K=N?k[0]:k[2],at=N?k[1]:k[3],ft=3,W=(at-K)/2+ft,I=(K+at)/2,$=Math.min(W*.47,13),et=function(L,O,A){return N?U(A,O,L):U(L,O,A)},it=z-ft,lt=tt+ft,yt=k[5]?it:it+W,ct=k[6]?lt:lt-W,Dt=Math.hypot(W,$)/10;yt>ct&&(yt=ct=(yt+ct)/2);var J=X+$;return[-1,1].forEach(function(L){var O=I+L*W;n.quad(et(it,X,O),et(lt,X,O),et(ct,J,I),et(yt,J,I),[it/10,0],[lt/10,0],[ct/10,Dt],[yt/10,Dt]),e.quad(et(it,X,O),et(lt,X,O),et(lt,X-1,O),et(it,X-1,O),"#f3eee4"),e.bar(et(it,X+.1,O),et(lt,X+.1,O),.8,"#4a342c")}),[[it,yt,k[5],1],[lt,ct,k[6],-1]].forEach(function(L){var O=L[0],A=O+L[3]*1.5;if(!L[2]){n.tri(et(O,X,I-W),et(O,X,I+W),et(L[1],J,I),[0,0],[W/5,0],[W/10,Dt]),e.quad(et(O,X,I-W),et(O,X,I+W),et(O,X-1,I+W),et(O,X-1,I-W),"#f3eee4"),e.bar(et(O,X+.1,I-W),et(O,X+.1,I+W),.8,"#4a342c");return}e.tri(et(A,X-.2,I-W+1.6),et(A,X-.2,I+W-1.6),et(A,J-1.2,I),"#553a2f"),[-1,1].forEach(function(V){e.quad(et(O,X,I+V*W),et(O,J,I),et(O,J-1.6,I),et(O,X-1.4,I+V*W),"#f6f2ea"),e.bar(et(O,X+.1,I+V*W),et(O,J+.1,I),.6,"#4a342c"),e.quad(et(O,X-1.4,I+V*W),et(O,J-1.6,I),et(A,J-1.6,I),et(A,X-1.4,I+V*W),"#ece6da"),e.quad(et(O,X-1.4,I+V*W),et(O,X-1.4,I+V*(W-4)),et(O,X+.2,I+V*(W-4)),et(O,X,I+V*W),"#f6f2ea")})}),e.quad(et(it,X-.3,I-W),et(lt,X-.3,I-W),et(lt,X-.3,I+W),et(it,X-.3,I+W),"#efe9dd"),{y:J,a:(yt+ct)/2,l:ct-yt,b:I,P:et}}function l(U,X,k,N,z,tt,K){var at=U(X,0,k);e.box(at[0]-tt,at[0]+tt,at[1]+N,at[1]+z,at[2]-K,at[2]+K,"#4b3833"),e.box(at[0]-tt-.35,at[0]+tt+.35,at[1]+z,at[1]+z+.5,at[2]-K-.35,at[2]+K+.35,"#372925");for(var ft=0;ft<3;ft++)e.box(at[0]-tt-.08,at[0]+tt+.08,at[1]+z-2.2+ft*.7,at[1]+z-1.9+ft*.7,at[2]-K-.08,at[2]+K+.08,"#2b201d")}function c(U,X){if(U){var k=function(N,z,tt){return[i.vx(U[0]+U[2]*N+U[4]*tt),X+z,i.vz(U[1]+U[3]*N+U[5]*tt)]};e.quad(k(-2.3,.9,.15),k(2.3,.9,.15),k(2.3,10,.15),k(-2.3,10,.15),"#5a3626"),e.quad(k(-2.9,.9,.1),k(2.9,.9,.1),k(2.9,10.6,.1),k(-2.9,10.6,.1),"#f3eee4"),e.slab(k(-5.6,.9,0),k(5.6,.9,0),k(5.6,.9,5.4),k(-5.6,.9,5.4),.9,"#cbc4b7","#a9a297"),e.slab(k(-5.8,13,.1),k(5.8,13,.1),k(5.8,10.9,6),k(-5.8,10.9,6),.7,"#56392f","#f3eee4"),[-5,5].forEach(function(N){e.bar(k(N,.9,5),k(N,11,5),.6,"#5a3a2d")})}}function h(U,X,k,N){for(var z=0;z<U.length;z++){var tt=U[z],K=U[(z+1)%U.length],at=Math.max(1,Math.round(Math.hypot(K[0]-tt[0],K[1]-tt[1])/22)),ft=[i.vx(tt[0]),X-6,i.vz(tt[1])],W=[i.vx(K[0]),X-6,i.vz(K[1])];e.quad(ft,W,[W[0],X,W[2]],[ft[0],X,ft[2]],"#8d8478"),s.quad([ft[0],X,ft[2]],[W[0],X,W[2]],[W[0],X+k,W[2]],[ft[0],X+k,ft[2]],[0,0],[at,0],[at,N],[0,N])}}t.cottages.forEach(function(U,X){h(U.poly,U.z,26,2);var k=a(U.r,U.z),N=U.q.map(function(z){return o(k,26,z)})[0];l(N.P,N.a-Math.min(N.l*.3,9),N.b+4,28,N.y+6,1.5,2.1),l(N.P,N.a+Math.min(N.l*.32,10),N.b-5,27,N.y+2.4,1.3,1.6),c(U.p,U.z)}),d("cottages");function d(U){[e.mesh(),s.mesh(re("#ffffff",{map:r,side:Me})),n.mesh(re("#5e483e",{map:i.roofTex("tile"),side:Me}))].forEach(function(X){X&&(X.userData={id:U,part:U},i.scene.add(X),i.register(U,X))}),e=new He,s=new Fe,n=new Fe}var m=t.priv,u=Math.cos(m.ang),p=Math.sin(m.ang),E=[[-1,-1],[1,-1],[1,1],[-1,1]].map(function(U){var X=U[0]*m.len/2,k=U[1]*m.wid/2;return[m.c[0]+u*X-p*k,m.c[1]+p*X+u*k]});h(E,m.z,13,1);var f=a(m,m.z),g=o(f,13,[-m.len/2,m.len/2,-m.wid/2,m.wid/2,0,0,0]);o(f,13,[-9,9,-m.wid/2,0,1,1,0]),l(g.P,g.a+8,g.b+4,15,g.y+5,1.4,1.9),d("pool-eco");var y=t.locker,S=Sn(i,{c:[y[0],y[1]],ang:y[3]},y[2]),v=me(192,216,function(U,X,k){U.fillStyle="#2c3138",U.fillRect(0,0,X,k),U.strokeStyle="#1b1f24",U.lineWidth=3;var N=X*.58;U.beginPath(),U.moveTo(N,0),U.lineTo(N,k),[.27,.42,.6].forEach(function(z){U.moveTo(0,k*z),U.lineTo(N,k*z)}),[.2,.4,.6,.8].forEach(function(z){U.moveTo(N,k*z),U.lineTo(X,k*z)}),U.stroke(),U.fillStyle="#ffffff",U.textAlign="center",U.font="700 21px Arial",U.fillText("\u041D\u041E\u0412\u0410",N/2,28),U.fillText("\u041F\u041E\u0428\u0422\u0410",N/2,50),U.font="700 27px Arial",U.fillText("61146",N/2,84),U.fillStyle="#d5232d",U.fillRect(N-34,97,26,26),U.fillStyle="#e8ebee",[[10,100,52],[10,111,58],[10,138,62],[10,154,56],[10,170,60]].forEach(function(z){U.fillRect(z[0],z[1],z[2],4)})},1,1,!0),x=new He;x.box(-4.7,4.7,.6,10.6,-1.9,1.9,"#2c3138"),x.box(-5,5,10.6,11.1,-2.2,2.2,"#23272d"),x.box(-5.2,5.2,.3,.6,-2.4,2.4,"#b9b5ac"),dn(i,S,x.mesh(),"np-locker");var b=new Fe;[[-1,-1.96],[1,1.96]].forEach(function(U){b.quad([-U[0]*4.7,.6,U[1]],[U[0]*4.7,.6,U[1]],[U[0]*4.7,10.6,U[1]],[-U[0]*4.7,10.6,U[1]],[0,0],[1,0],[1,1],[0,1])}),dn(i,S,b.mesh(re("#ffffff",{map:v,side:Me})),"np-locker");var _=t.tramp,M=Sn(i,{c:_,ang:-.168},_[2]),P=new He,T=13,C=8.6,G=new Fe,q=[[-T,-C],[-T/3,-C],[T/3,-C],[T,-C],[T,C],[T/3,C],[-T/3,C],[-T,C]];P.box(-T,T,3,3.5,-C,C,"#2b3a8c","#2f6fd0"),P.box(-T+1.7,T-1.7,3.5,3.7,-C+1.7,C-1.7,"#1c1e21"),P.box(-T+1.7,-T+2.6,3.5,3.8,-C+1.7,C-1.7,"#f2c230"),P.box(T-2.6,T-1.7,3.5,3.8,-C+1.7,C-1.7,"#f2c230"),q.forEach(function(U,X){for(var k=0;k<14;k+=1.4)P.box(U[0]-.42,U[0]+.42,k,k+1.4,U[1]-.42,U[1]+.42,Math.round(k/1.4)%2?"#ffffff":"#d8242e");for(var N=q[(X+1)%8],z=Math.hypot(N[0]-U[0],N[1]-U[1]),tt=Math.round(z/1.7),K=0;K<tt;K++){var at=[U[0]+(N[0]-U[0])*K/tt,14,U[1]+(N[1]-U[1])*K/tt],ft=[U[0]+(N[0]-U[0])*(K+1)/tt,14,U[1]+(N[1]-U[1])*(K+1)/tt];P.bar(at,ft,.8,K%2?"#ffffff":"#d8242e")}wu(G,[U[0],3.8,U[1]],[N[0],3.8,N[1]],10)}),P.bar([T+4,0,0],[T,3.2,0],.7,"#8d9398"),dn(i,M,P.mesh(),"trampoline");var R=G.mesh(i.net("#dfe3e2",.75),!1);R.receiveShadow=!1,M.add(R),pp(i,t.kids1,i.gy(t.kids1.c[0],t.kids1.c[1]),"swings","eco")}function pp(i,t,e,n,r){var s=Sn(i,t,e+.8),a=new He,o=t.len,l=t.wid,c=r==="eco",h="#d8352a",d="#f2c230",m="#2f6fd0",u="#3f9a4a",p="#8a5a3a",E="#7d4fb0";function f(A,V,Q,mt,vt){[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(wt){a.box(A+wt[0]-.4,A+wt[0]+.4,0,14.5,V+wt[1]-.4,V+wt[1]+.4,Q)}),a.box(A-3.8,A+3.8,6,6.6,V-3.8,V+3.8,"#b98b5a"),[-1,1].forEach(function(wt){a.box(A-3.8,A+3.8,7,9,V+wt*3.7-.2,V+wt*3.7+.2,mt)}),[[-5,-5],[5,-5],[5,5],[-5,5]].forEach(function(wt,Ut,Lt){var j=Lt[(Ut+1)%4];a.tri([A+wt[0],14,V+wt[1]],[A+j[0],14,V+j[1]],[A,14+vt,V],c?"#d4733a":mt)})}function g(A,V,Q,mt,vt){a.slab([A-1.5*(mt?1:0),6.8,V-1.5*(Q?1:0)],[A+1.5*(mt?1:0),6.8,V+1.5*(Q?1:0)],[A+Q+1.5*(mt?1:0),1.2,V+mt+1.5*(Q?1:0)],[A+Q-1.5*(mt?1:0),1.2,V+mt-1.5*(Q?1:0)],.8,vt)}function y(A,V,Q,mt){[-1,1].forEach(function(vt){[-1,1].forEach(function(wt){a.bar([A+vt*Q/2,0,V+wt*3.2],[A+vt*Q/2,11.4,V],.8,mt)})}),a.bar([A-Q/2,11.4,V],[A+Q/2,11.4,V],.8,d),[-.24,.24].forEach(function(vt){[-1.2,1.2].forEach(function(wt){a.bar([A+vt*Q+wt,11.2,V],[A+vt*Q+wt,3,V],.18,"#3a3f44")}),a.box(A+vt*Q-1.7,A+vt*Q+1.7,2.6,3.1,V-.9,V+.9,vt>0?m:h)})}function S(A,V,Q){a.box(A-4,A+4,1.8,2.4,V-1.1,V+1.1,p),a.box(A-4,A+4,2.6,4.6,V+.9*Q,V+1.3*Q,p),a.box(A-3.2,A-2.6,0,1.8,V-1,V+1,"#33373b"),a.box(A+2.6,A+3.2,0,1.8,V-1,V+1,"#33373b")}if(c){var v=-o*.3,x=-3;f(v,x,"#5a3626",d,6),f(v+14,x-2,"#5a3626",d,8),f(v+27,x+1,"#5a3626",d,6),[[3.6,10.4,-.6],[17.6,23.4,.2]].forEach(function(A){for(var V=7,Q=0;Q<V;Q++){var mt=A[0]+(A[1]-A[0])*Q/V,vt=A[0]+(A[1]-A[0])*(Q+1)/V,wt=function(Ut){var Lt=(Ut-A[0])/(A[1]-A[0]);return 6.3+Math.sin(Lt*3.1416)*1.3};a.slab([v+mt,wt(mt),x+A[2]-2],[v+vt-.1,wt(vt),x+A[2]-2],[v+vt-.1,wt(vt),x+A[2]+2],[v+mt,wt(mt),x+A[2]+2],.5,Q%2?"#b98b5a":"#8a5a3a"),[-2,2].forEach(function(Ut){[2.2,3.8].forEach(function(Lt){a.bar([v+mt,wt(mt)+Lt,x+A[2]+Ut],[v+vt,wt(vt)+Lt,x+A[2]+Ut],.35,d)})})}});var b=[v+14,x+7.4];a.cyl(b[0],b[1],.4,.4,0,9,"#5a3626",6);for(var _=0;_<14;_++){var M=-1.6+_*.36,P=M+.36,T=6.6-_*.39,C=T-.39,G=function(A,V,Q){return[b[0]+V*Math.cos(A),Q,b[1]+V*Math.sin(A)]};a.slab(G(M,1.6,T),G(P,1.6,C),G(P,4.4,C),G(M,4.4,T),.5,h),a.slab(G(M,4.3,T+1.2),G(P,4.3,C+1.2),G(P,4.7,C+1.2),G(M,4.7,T+1.2),1.4,"#b7252b")}g(v+27,x+5,0,10,"#c9ced2"),[-1.9,1.9].forEach(function(A){a.bar([v+27+A,7.6,x+5],[v+27+A,2,x+15],.5,d)}),g(v-4,x,-8,0,"#b98b5a");var q=o*.24,R=-l*.22,U=34;a.bar([q-U/2,12,R],[q+U/2,12,R],.9,d),[-1,1].forEach(function(A){[-1,1].forEach(function(V){a.bar([q+A*U/2,0,R+V*3.6],[q+A*U/2,12,R],.8,m)}),[3,6,9].forEach(function(V){var Q=3.6*(1-V/12);a.bar([q+A*U/2,V,R-Q],[q+A*U/2,V,R+Q],.5,m)}),[-1,1].forEach(function(V){a.bar([q+A*U/6,0,R+V*3.6],[q+A*U/6,12,R],.8,h)})}),[-U/3,U/3].forEach(function(A){[-3,3].forEach(function(V){a.bar([q+A+V,11.8,R],[q+A+V,3,R-1.6],.35,"#e0722a"),a.bar([q+A+V,11.8,R],[q+A+V,3,R+1.6],.35,"#e0722a")}),[-1,1].forEach(function(V){a.box(q+A-2.8,q+A+2.8,3,3.5,R+V*1.8-.9,R+V*1.8+.9,h),a.box(q+A-2.8,q+A+2.8,3.5,6,R+V*2.7-.2,R+V*2.7+.2,h)}),a.box(q+A-2.4,q+A+2.4,1.6,1.9,R-1.6,R+1.6,"#e0722a")}),[-1.8,1.8].forEach(function(A){[-.9,.9].forEach(function(V){a.bar([q+A+V,11.8,R],[q+A+V,3.2,R],.18,"#3a3f44")}),a.box(q+A-1.2,q+A+1.2,2.8,3.2,R-.8,R+.8,A>0?m:h)});var X=o*.3,k=l*.27;[[-7,-4],[7,-4],[-7,4],[7,4]].forEach(function(A){a.box(X+A[0]-.4,X+A[0]+.4,0,10.5,k+A[1]-.4,k+A[1]+.4,"#e9e3cf")}),[[-7,-4,7,-4],[-7,4,7,4],[-7,-4,-7,4],[7,-4,7,4]].forEach(function(A){a.bar([X+A[0],10.3,k+A[1]],[X+A[2],10.3,k+A[3]],.5,"#4a4f54")}),a.box(X-7,X-6.4,.4,9.4,k-3.4,k+3.4,h);for(var N=0;N<9;N++)a.box(X-6.4,X-6,1.4+N%3*2.8,2.2+N%3*2.8,k-2.4+Math.floor(N/3)*2,k-1.6+Math.floor(N/3)*2,[d,"#ffffff",m][N%3]);for(var z=-6;z<=6;z+=2)a.bar([X+z,0,k-4],[X+z,10.3,k-4],.2,"#2b2e31");for(var tt=2;tt<10;tt+=2)a.bar([X-7,tt,k-4],[X+7,tt,k-4],.2,"#2b2e31");S(0,l*.38,1),S(-o*.32,l*.38,1)}else{var K="#4a5fc0",at="#d3264f",ft="#b9cc3a",W=-52,I=3.6;f(W,I,K,"#5f7fd6",6.5),[[-3.4,-3.4],[3.4,-3.4],[-3.4,3.4],[3.4,3.4]].forEach(function(A){a.box(W+9+A[0]-.4,W+9+A[0]+.4,0,10.4,I+A[1]-.4,I+A[1]+.4,E)}),a.box(W+5.2,W+12.8,6,6.6,I-3.8,I+3.8,"#b98b5a"),a.box(W+5.2,W+12.8,7,9.2,I-3.9,I-3.5,at),g(W,I+4,0,8.6,ft),g(W+12.8,I,9,0,at),a.cyl(W+9,I+6.4,1.5,1.5,0,6.5,E,10),a.tri([W+5,10.4,I-4],[W+13,10.4,I-4],[W+9,14,I-4],"#5f7fd6"),a.tri([W+5,10.4,I+4],[W+13,10.4,I+4],[W+9,14,I+4],"#5f7fd6"),a.quad([W+5,10.4,I-4],[W+9,14,I-4],[W+9,14,I+4],[W+5,10.4,I+4],"#4d6cc8"),a.quad([W+13,10.4,I-4],[W+9,14,I-4],[W+9,14,I+4],[W+13,10.4,I+4],"#7391e2");var $=-27,et=-3;a.box($-2,$+1.6,5.4,6,et-1.8,et+1.8,"#c9ced2"),[[-1.8,-1.6],[1.4,-1.6],[-1.8,1.6],[1.4,1.6]].forEach(function(A){a.box($+A[0]-.3,$+A[0]+.3,0,9,et+A[1]-.3,et+A[1]+.3,at)}),a.slab([$+1.6,5.8,et-1.4],[$+1.6,5.8,et+1.4],[$+10.4,1,et+1.4],[$+10.4,1,et-1.4],.7,"#dfe3e6"),[-1.6,1.6].forEach(function(A){a.bar([$+1.6,6.8,et+A],[$+10.4,1.8,et+A],.5,at),a.bar([$-5,0,et+A],[$-2,5.6,et+A],.5,m)});for(var it=1;it<5;it++)a.box($-5+it*.62-.2,$-5+it*.62+.3,it*1.15,it*1.15+.35,et-1.5,et+1.5,d);for(var lt=-26,yt=9.4,ct=0;ct<12;ct++){var Dt=ct/12*6.2832,J=(ct+1)/12*6.2832;a.tri([lt,2,yt],[lt+5.6*Math.cos(Dt),1.8,yt+5.6*Math.sin(Dt)],[lt+5.6*Math.cos(J),1.8,yt+5.6*Math.sin(J)],[at,"#ffffff",m,"#ffffff",d,"#ffffff",E,"#ffffff",u,"#ffffff","#e8742a","#ffffff"][ct]),a.bar([lt+5.5*Math.cos(Dt),4.6,yt+5.5*Math.sin(Dt)],[lt+5.5*Math.cos(J),4.6,yt+5.5*Math.sin(J)],.35,ct%2?m:at),ct%3===0&&a.bar([lt+5.5*Math.cos(Dt),1.8,yt+5.5*Math.sin(Dt)],[lt+5.5*Math.cos(Dt),4.6,yt+5.5*Math.sin(Dt)],.35,m)}a.cyl(lt,yt,.5,.5,0,4.4,"#8d9398"),y(-7,-1.6,15,m),[-1,1].forEach(function(A){a.bar([-7+A*7.5,0,-1.6-3.2],[-7+A*7.5,0,-1.6+3.2],.5,d)}),[[3,-5.2,.22],[12,-6,-.2],[21,-5.2,.22]].forEach(function(A,V){var Q=Math.cos(A[2]),mt=Math.sin(A[2]),vt=function(Lt,j){return[A[0]+Q*Lt-mt*j,A[1]+mt*Lt+Q*j]};a.poly([vt(-4.6,-.6),vt(4.6,-.6),vt(4.6,.6),vt(-4.6,.6)],0,10.4,V===1?"#7f8fd8":"#94a3e4","#b5c0f0");for(var wt=0;wt<9;wt++){var Ut=vt(-3.4+wt%3*3.2+(wt>2&&wt<6?1:0),.75);a.box(Ut[0]-.5,Ut[0]+.5,1.6+Math.floor(wt/3)*3,2.5+Math.floor(wt/3)*3,Ut[1]-.35,Ut[1]+.35,[at,d,u,"#ffffff","#e8742a"][(wt+V)%5])}});var L=9,O=3.8;a.box(L-8,L+1,1.2,4.6,O-2,O+2,u),a.box(L+1,L+6,1.2,3.6,O-2.2,O+2.2,"#2f7f3b"),[[1.2,-2],[5.8,-2],[1.2,2],[5.8,2]].forEach(function(A){a.box(L+A[0]-.3,L+A[0]+.3,3.6,8.4,O+A[1]-.3,O+A[1]+.3,"#2f7f3b")}),a.box(L+.4,L+6.6,8.4,9.2,O-2.8,O+2.8,u),a.cyl(L-6,O,.8,1.1,4.6,7.6,"#2f7f3b"),a.box(L-8.4,L-8,1.6,4,O-1.6,O+1.6,d),[-6.4,-3,3.4].forEach(function(A){[-2.2,2.2].forEach(function(V){a.cyl(L+A,O+V,1.1,1.1,.2,2.3,d)})}),a.box(L+7.4,L+13,1.2,3.8,O-2,O+2,"#4fb05b"),[8.8,11.8].forEach(function(A){[-2.2,2.2].forEach(function(V){a.cyl(L+A,O+V,1.1,1.1,.2,2.3,d)})}),[[-43,14.6,0],[31,-.6,1]].forEach(function(A){["#e0483a","#f0a032","#f2d13a","#5fae4a","#3f7fd0"].forEach(function(V,Q){var mt=-1.6+Q*.8;A[2]?a.box(A[0]+mt-.3,A[0]+mt+.3,2.1,2.5,A[1]-4.6,A[1]+4.6,V):a.box(A[0]-4.6,A[0]+4.6,2.1,2.5,A[1]+mt-.3,A[1]+mt+.3,V)}),[-3.4,3.4].forEach(function(V){A[2]?a.box(A[0]-1.6,A[0]+1.6,0,2.1,A[1]+V-.3,A[1]+V+.3,"#4a4f54"):a.box(A[0]+V-.3,A[0]+V+.3,0,2.1,A[1]-1.6,A[1]+1.6,"#4a4f54")})})}dn(i,s,a.mesh(),n)}function Rx(i,t){var e=t.s43,n,r;r=Sn(i,e.pool,0),n=new He;var s=e.pool.len/2,a=e.pool.wid/2;[[-s-1.6,s+1.6,-a-1.6,-a],[-s-1.6,s+1.6,a,a+1.6],[-s-1.6,-s,-a,a],[s,s+1.6,-a,a]].forEach(function(J){n.box(J[0],J[1],0,1.5,J[2],J[3],"#eeeae1","#f6f4ee")});var o=s-s*.47;n.box(o-.5,o,0,1.45,0,a,"#eeeae1","#f6f4ee"),n.box(o,s,0,1.45,-.5,0,"#eeeae1","#f6f4ee"),[[-s*.5,a],[s*.3,-a]].forEach(function(J){[-1,1].forEach(function(L){n.bar([J[0]+L,1.4,J[1]+1.2],[J[0]+L,4.2,J[1]+.6],.3,"#c5cace"),n.bar([J[0]+L,4.2,J[1]+.6],[J[0]+L,1,J[1]-1],.3,"#c5cace")})});function l(J,L,O,A){var V=Math.cos(O),Q=Math.sin(O),mt=function(vt,wt,Ut){return[J+V*vt-Q*Ut,wt,L+Q*vt+V*Ut]};n.slab(mt(-3.6,2,-1.45),mt(1.6,2,-1.45),mt(1.6,2,1.45),mt(-3.6,2,1.45),.6,"#ffffff","#7d858b"),n.slab(mt(1.6,2,-1.45),mt(4.4,4.3,-1.45),mt(4.4,4.3,1.45),mt(1.6,2,1.45),.6,A?"#c9a06c":"#fbfaf6","#7d858b"),n.slab(mt(-3.2,2.3,-1.2),mt(1.4,2.3,-1.2),mt(1.4,2.3,1.2),mt(-3.2,2.3,1.2),.3,A?"#c9a06c":"#efeadd"),[-3,1.2].forEach(function(vt){[-1.1,1.1].forEach(function(wt){var Ut=mt(vt,0,wt);n.box(Ut[0]-.2,Ut[0]+.2,.6,1.8,Ut[2]-.2,Ut[2]+.2,"#9aa0a5")})})}function c(J,L,O){O=O||5.6,n.box(J-.25,J+.25,.6,12,L-.25,L+.25,"#8d9398"),[[-O,-O],[O,-O],[O,O],[-O,O]].forEach(function(A,V,Q){var mt=Q[(V+1)%4],vt=[J+A[0],9.6,L+A[1]],wt=[J+mt[0],9.6,L+mt[1]];n.tri(vt,wt,[J,12.6,L],["#ffffff","#dfe4e8","#f3f5f6","#e9edf0"][V]),n.quad([vt[0],8.7,vt[2]],[wt[0],8.7,wt[2]],wt,vt,"#cdd5da"),n.tri([J,9.5,L],[wt[0],9.5,wt[2]],[vt[0],9.5,vt[2]],"#b9c1c6")})}function h(J,L,O){var A=Math.abs(Math.cos(O))>.5,V=A?4.4:3.6,Q=A?3.6:4.4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(mt){n.box(J+mt[0]*V-.3,J+mt[0]*V+.3,.6,9.4,L+mt[1]*Q-.3,L+mt[1]*Q+.3,"#f2f0ea")}),n.box(J-V-.5,J+V+.5,9.4,10,L-Q-.5,L+Q+.5,"#fbfaf6"),n.box(J-V+.6,J+V-.6,1,2.6,L-Q+.8,L+Q-.8,"#e9e5da","#ffffff"),n.box(J-V+.4,J+V-.4,2.6,4.6,L-Q+.4,L-Q+1,"#d9d4c7")}var d=s+6,m;for(m=0;m<4;m++)c(-d+(m+.5)*2*d/4,-a-9.6,4.9);for(m=0;m<11;m++)l(-d+2+m*(2*d-4)/10,-a-6.6,-Math.PI/2);for([-s*.57,s*.17].forEach(function(J){c(J,a+9,4.9)}),m=0;m<14;m++){var u=-d+1+m*(2*d-2)/13;Math.min(Math.abs(u+s*.57),Math.abs(u-s*.17))>3.4&&l(u,a+7.6,Math.PI/2,m%2)}for(m=0;m<10;m++)l(-s-9.4,-a-1+m*(2*a+2)/9,Math.PI);n.box(s+7.6,s+9.6,.5,1.05,-a-6,a+9,"#79a854","#86b660"),dn(i,r,n.mesh(),"pool"),pp(i,e.kids2,0,"kids2","pool"),Cx(i,e.cafe);for(var p=Sn(i,e.cafe,0),E=new He,f=e.cafe.len/2,g=e.cafe.wid/2,y=Math.sin(e.cafe.ang)>=0?1:-1,S=0;S<5;S++){var v=y*(-f*.78+S*f*.38),x=y*(g+5.2);E.box(v-1.5,v+1.5,3.6,4,x-1.5,x+1.5,"#8d9499","#b4babd"),E.box(v-.25,v+.25,.6,3.6,x-.25,x+.25,"#6d7479"),[-2.6,2.6].forEach(function(J){E.box(v-.9,v+.9,.6,2.3,x+J-.8,x+J+.8,"#a9b0b4","#cdd2d4")})}[[8.4,2],[6.4,1.3],[4.4,.65]].forEach(function(J,L){E.box(Math.min(y*(f-1),y*(f+3+L*2.2)),Math.max(y*(f-1),y*(f+3+L*2.2)),0,J[1],-g*.8,g*.8,"#bdb8ae","#e6e2d9")}),E.box(Math.min(y*(f+.4),y*(f+2.6)),Math.max(y*(f+.4),y*(f+2.6)),2,2.12,-5,5,"#6f9a45"),[-1,0,1].forEach(function(J){var L=y*(f+5),O=y*(g+3)+J*1.9;[-1.7,1.7].forEach(function(A){for(var V=0;V<8;V++)E.bar([L+A+1.1*Math.cos(V*.7854),1.7+1.1*Math.sin(V*.7854),O],[L+A+1.1*Math.cos(V*.7854+.7854),1.7+1.1*Math.sin(V*.7854+.7854),O],.2,"#2b2e32")}),E.bar([L-1.7,1.7,O],[L-.3,3.2,O],.22,"#33567a"),E.bar([L-.3,3.2,O],[L+1.2,3.4,O],.22,"#33567a"),E.bar([L+1.2,3.8,O],[L+1.7,1.7,O],.22,"#33567a")}),dn(i,p,E.mesh(),"cafe"),r=Sn(i,e.terrace,0),n=new He;for(var b=e.terrace.len/2,_=e.terrace.wid/2,M=_,P=0;P<5;P++){var T=-b+(P+.5)*2*b/5;c(T,M-8.4,b/5-.7),[-1,1].forEach(function(J){n.box(T-4,T+4,1,2.8,M-8.4+J*5-.9,M-8.4+J*5+.9,"#8a6a4c","#e9e2d2")}),n.box(T-2,T+2,3,3.5,M-10,M-6.8,"#7a5a3f"),n.box(T-.3,T+.3,1,3,M-8.7,M-8.1,"#54483d")}n.box(-b,b,.9,5,M-.9,M,"#e9eaea","#f6f6f4");for(var C=0;C<5;C++){var G=-b+(C+.5)*2*b/5,q=-_+9;n.cyl(G,q,.3,.3,.8,3.3,"#7d858b",6),n.cyl(G,q,2.4,2.4,3.3,3.7,"#aeb6bb",12),[0,1,2,3].forEach(function(J){var L=J*1.5708+.6;n.box(G+4*Math.cos(L)-.9,G+4*Math.cos(L)+.9,.8,2.5,q+4*Math.sin(L)-.9,q+4*Math.sin(L)+.9,"#9aa3a9","#c7ced2")})}dn(i,r,n.mesh(),"cafe"),Ix(i,e.field),n=new He;var R=e.bbq[0].map(function(J){return[i.vx(J[0]),i.vz(J[1])]}),U=function(J,L){var O=R[0][0]*(1-J)+R[1][0]*J,A=R[0][1]*(1-J)+R[1][1]*J,V=R[3][0]*(1-J)+R[2][0]*J,Q=R[3][1]*(1-J)+R[2][1]*J;return[O*(1-L)+V*L,A*(1-L)+Q*L]};[.18,.4,.62,.84].forEach(function(J,L){var O=U(J,.62);n.box(O[0]-5,O[0]+5,2.9,3.5,O[1]-1.7,O[1]+1.7,"#ffffff"),n.box(O[0]-4,O[0]-3.4,.8,2.9,O[1]-1,O[1]+1,"#c9c5bc"),n.box(O[0]+3.4,O[0]+4,.8,2.9,O[1]-1,O[1]+1,"#c9c5bc"),[-1,1].forEach(function(A){n.box(O[0]-4.6,O[0]+4.6,1.8,2.2,O[1]+A*3.3-.7,O[1]+A*3.3+.7,"#a0714a")}),L%2&&X(O[0],O[1])});function X(J,L){n.box(J-.2,J+.2,3,11,L-.2,L+.2,"#8d9398"),n.box(J-5,J+5,11,11.5,L-4,L+4,"#ffffff")}var k=U(.22,.05),N=U(.8,.05);n.bar([k[0],1.2,k[1]],[N[0],1.2,N[1]],2.2,"#cbbf a6".replace(" ",""));for(var z=0;z<5;z++)n.bar([k[0],2.6+z*1.6,k[1]],[N[0],2.6+z*1.6,N[1]],1.55,z%2?"#d8ccb2":"#c6b99c");n.bar([k[0],10.4,k[1]],[N[0],10.4,N[1]],1.9,"#b3a78d"),[.3,.52,.74].forEach(function(J){var L=U(J,.16);n.box(L[0]-3,L[0]+3,.8,4.2,L[1]-1.4,L[1]+1.4,"#7f7a72","#33363a"),n.box(L[0]+1.4,L[0]+2.8,4.2,10,L[1]-1.1,L[1]+.5,"#8e877d"),n.box(L[0]-2.4,L[0]+1,4.2,4.6,L[1]-1,L[1]+1,"#c2512a")});var tt=n.mesh();tt.userData={id:"bbq"},i.scene.add(tt),i.register("bbq",tt),r=Sn(i,{c:e.plaza,ang:0},0),n=new He,n.cyl(0,0,2.8,2.6,.9,2.8,"#8c8780",14),n.cyl(0,0,1.9,.2,2.8,5,"#e8862a",8);for(var K=0;K<20;K++)if(K%5!==0){var at=K/20*6.2832,ft=(K+1)/20*6.2832;n.slab([7.4*Math.cos(at),2.8,7.4*Math.sin(at)],[7.4*Math.cos(ft),2.8,7.4*Math.sin(ft)],[5.6*Math.cos(ft),2.8,5.6*Math.sin(ft)],[5.6*Math.cos(at),2.8,5.6*Math.sin(at)],1.8,"#9a6a44")}e.ham.forEach(function(J,L){var O=J[0]-e.plaza[0],A=J[1]-e.plaza[1],V=-.825*5.4,Q=.565*5.4,mt=.565*1.7,vt=.825*1.7;[-1,1].forEach(function(jt){n.bar([O+jt*V,.8,A+jt*Q],[O+jt*V*1.22,8.2,A+jt*Q*1.22],.55,"#6b4a33")});for(var wt=0;wt<6;wt++){var Ut=function(jt){return[O+V*(jt/3-1),2.8+3.4*Math.pow(jt/3-1,2),A+Q*(jt/3-1)]},Lt=Ut(wt),j=Ut(wt+1),Pe=.35+.65*Math.sin(wt/6*3.1416),Gt=.35+.65*Math.sin((wt+1)/6*3.1416);n.quad([Lt[0]+mt*Pe,Lt[1],Lt[2]+vt*Pe],[j[0]+mt*Gt,j[1],j[2]+vt*Gt],[j[0]-mt*Gt,j[1],j[2]-vt*Gt],[Lt[0]-mt*Pe,Lt[1],Lt[2]-vt*Pe],["#f4f1ea","#f4f1ea","#e8a43c","#3f97c2"][L%4])}}),dn(i,r,n.mesh()),e.swg.forEach(function(J){var L=Sn(i,{c:J,ang:J[2]},0),O=new He;[-4.4,4.4].forEach(function(A){[-1,1].forEach(function(V){O.bar([A,.8,V*2.6],[A,8.6,V*.7],.5,"#e9e6df")})}),O.box(-5,5,8.6,9.1,-3,3,"#d9d6ce","#ffffff"),O.box(-3.7,3.7,2.6,3.1,-1.2,1.2,"#a0714a"),O.box(-3.7,3.7,3.1,5.4,-1.4,-1,"#b98b5a"),[-3.4,3.4].forEach(function(A){O.bar([A,8.6,0],[A,3,.6],.22,"#7d858b")}),dn(i,L,O.mesh())});var W=Sn(i,e.gym,.9),I=new He;[-7,0,7].forEach(function(J,L){var O=L%2?"#e0b23a":"#2f7d4f";I.box(J-.5,J+.5,0,7.4,-.5,.5,O),I.box(J-1.9,J+1.9,6.6,7.2,-.3,.3,O),L===1?(I.bar([J,3,0],[J,1,2.8],.5,"#3a3f44"),I.box(J-1.6,J+1.6,.8,1.2,2,3.6,"#3a3f44")):(I.box(J-1.1,J+1.1,2.2,2.7,1.2,3,"#3a3f44"),I.bar([J,2.4,0],[J,2.4,2],.5,"#3a3f44"),I.box(J-1,J+1,2.7,5.4,2.8,3.2,"#3a3f44"))}),dn(i,W,I.mesh()),e.cano.forEach(function(J,L){var O=Sn(i,J,0),A=new He,V=J.len/2+1.5,Q=J.wid/2+2,mt=12.4,vt=Math.round(J.len/23);A.slab([-V,mt+1.8,-Q],[V,mt+1.8,-Q],[V,mt+.4,Q],[-V,mt+.4,Q],1,"#69615d","#2f3235");for(var wt=0;wt<=vt;wt++){var Ut=-V+1+wt*(2*V-2)/vt;A.box(Ut-.5,Ut+.5,0,mt+.6,-Q+1,-Q+2,"#2f3235"),A.box(Ut-.5,Ut+.5,0,mt-.4,Q-5,Q-4,"#2f3235"),A.box(Ut-.35,Ut+.35,mt-.9,mt-.2,-Q+1,Q-.5,"#2f3235")}for(var Lt=0;Lt<2*V;Lt+=2.4)A.quad([-V+Lt,mt+1.95,-Q],[-V+Lt+.5,mt+1.95,-Q],[-V+Lt+.5,mt+.55,Q],[-V+Lt,mt+.55,Q],"#57504c");if(L){A.box(-V+1.5,V-2,0,9.6,Q-3.4,Q-2.4,"#d9cfbb","#cfc4ae");for(var j=1.8;j<9;j+=2)A.box(-V+1.5,V-2,j,j+.14,Q-2.45,Q-2.3,"#b9ad97");var Pe=new Ce(new Ln(22,4.4),re("#ffffff",{map:me(512,104,function(ce,xe,Y){ce.fillStyle="#3a2c22",ce.fillRect(0,0,xe,Y),ce.fillStyle="#fff",ce.font="700 74px Arial",ce.textAlign="center",ce.textBaseline="middle",ce.fillText("PARKING",xe/2,Y*.54)},1,1,!0)}));Pe.position.set(V+.6,mt+2.6,0),Pe.rotation.y=Math.PI/2,O.add(Pe),A.box(V-.2,V+.5,mt+.4,mt+4.8,-11.2,11.2,"#3a2c22")}if(!L){A.box(V-.6,V+.8,0,mt+.2,-Q-1,Q+1.6,"#4a4138");for(var Gt=0;Gt<20;Gt++)for(var jt=0;jt<6;jt++){var Ot=-Q+1.9+Gt*(2*Q-3)/19,Ze=function(ce){return Ot+.42*Math.sin(ce*1.15+Gt*.35)};A.bar([V+.95,2.3+jt*.9,Ze(jt)],[V+.95,3.2+jt*.9,Ze(jt+1)],.42,Gt%2?"#d9a93a":"#ecc868")}A.box(V+.7,V+.9,2,7.8,-Q+.8,Q-.2,"#2b2724")}O.add(A.mesh())});var $=Sn(i,{c:e.kpp,ang:e.kpp[2]},.55),et=new He;et.box(-6.4,6.4,0,.6,-5.8,5.8,"#cfcabf","#d8d3c9"),et.box(-4.4,4.4,.6,10.4,-3.9,3.9,"#aaa3a2"),et.box(-5,5,10.4,11.4,-4.5,4.5,"#8a8382","#9b9594"),[-1,1].forEach(function(J){et.box(-3.2,3.2,4.4,8.4,Math.min(J*3.9,J*4.05),Math.max(J*3.9,J*4.05),"#54483a"),et.box(-.15,.15,4.4,8.4,Math.min(J*4,J*4.15),Math.max(J*4,J*4.15),"#c9c3bd")}),et.box(4.4,4.55,4.4,8.4,-2.6,2.6,"#54483a"),et.box(-4.55,-4.4,.6,8.8,-1.6,1.6,"#6b625c"),dn(i,$,et.mesh()),r=Sn(i,e.wash,0),n=new He,s=e.wash.len/2,a=e.wash.wid/2;var it="#453b34",lt="#7d7167",yt=-s*.12;n.box(-s-.8,s+.8,12,17.4,-a-1.2,a+1.6,it,"#6a625c"),n.box(-s-.4,s+.4,11.2,12,-a,a+.8,"#b5512c"),[[-s,-s+1.2],[yt-3.6,yt+3.6],[s-1.6,s]].forEach(function(J){n.box(J[0],J[1],0,11.4,a-1.6,a+.6,lt)}),[-s,s-1].forEach(function(J){n.box(J,J+1,0,12,-a,a,"#5f554d")}),n.box(-s,s,0,12,-a,-a+.8,"#aeb3b5"),n.box(yt-.5,yt+.5,0,12,-a,a-1,"#b9bdbf"),n.box(-s,s,.2,.74,-a,a+.4,"#c2c6c7","#cfd2d3"),n.box(yt-1.9,yt+1.9,4.2,9,a+.5,a+.8,"#2b2623");for(var ct=-2.6;ct<2.7;ct+=.7)n.box(yt+ct,yt+ct+.35,.3,3.6,a+.5,a+.85,"#5b5049");[[-s+1.2,yt-3.6],[yt+3.6,s-1.6]].forEach(function(J){for(var L=9.2;L<11.2;L+=.7)n.box(J[0],J[1],L,L+.28,a-.2,a+.3,"#5d6468");var O=(J[0]+J[1])/2;n.box(O-3.4,O+3.4,.74,.8,-a*.3,a*.6,"#4a4f52"),n.box(J[0]+.2,J[0]+1.6,.8,6.2,-a+2,-a+3.6,"#8d9398");for(var A=J[0];A<J[1];A+=1.6)n.box(A,A+.25,.8,11,-a+.8,-a+1,"#8f9597")}),n.box(-s-.35,-s-.05,5,8.4,-a*.1,a*.25,"#d17c1f"),dn(i,r,n.mesh(),"wash");var Dt=new Ce(new Ln(2*s,5),re("#ffffff",{map:me(1024,120,function(J,L,O){J.fillStyle="#453b34",J.fillRect(0,0,L,O),J.fillStyle="#f3efe8",J.font='500 56px "Segoe UI", Arial, sans-serif',J.textAlign="center",J.textBaseline="middle",J.fillText("Self-service car wash",L*.5,O*.42),J.fillStyle="#e08a2a",J.font="700 40px Arial, sans-serif",J.fillText("1",L*.22,O*.82),J.fillText("2",L*.76,O*.82)},1,1,!0)}));Dt.position.set(0,14.7,a+1.75),dn(i,r,Dt,"wash"),Px(i,e.dogs)}function Cx(i,t){var e=Sn(i,t,0),n=t.len/2,r=t.wid/2,s=14,a=27,o=new He,l=new Fe,c=(a-s)/r,h=-1,d=Math.sin(t.ang);h=d>=0?1:-1,[-1,1].forEach(function(y){o.quad([-n,0,y*r],[n,0,y*r],[n,s,y*r],[-n,s,y*r],"#dde1e4");for(var S=1;S<14;S++){var v=-n+S*n/7;o.box(v-.1,v+.1,.6,s-.3,y*r-.1,y*r+.12*y,"#c3c9cd")}o.box(-3-2.6,-3+2.6,.6,10,y*r-.1,y*r+.3*y,"#565c62")});var m=me(256,384,function(y,S,v){f(y,S,v),y.fillStyle="#ffffff",y.textAlign="center",y.font="500 30px Arial",y.fillText("CAFE",S*.64,v*.5),y.font="italic 900 54px Arial",y.fillText("43",S*.64,v*.605)},1,1,!0),u=me(256,384,f,1,1,!0),p=h*(n-1.2),E=new Fe;function f(y,S,v){var x=y.createLinearGradient(0,0,0,v);x.addColorStop(0,"#8d8278"),x.addColorStop(.6,"#5d544c"),x.addColorStop(1,"#3a342f"),y.fillStyle=x,y.fillRect(0,0,S,v),y.fillStyle="#3a332d";for(var b=0;b<=S;b+=42)y.fillRect(b-2,0,5,v);[.62,.81].forEach(function(_){y.fillRect(0,v*_,S,5)}),y.fillStyle="#ffffff",y.fillRect(S*.36,v*.7,S*.28,5),y.fillRect(S*.36,v*.7,5,v),y.fillRect(S*.64,v*.7,5,v)}E.quad([-p,0,-h*r],[-p,0,h*r],[-p,s,h*r],[-p,s,-h*r],[0,0],[1,0],[1,s/a],[0,s/a]),E.tri([-p,s,-h*r],[-p,s,h*r],[-p,a,0],[0,s/a],[1,s/a],[.5,1]),dn(i,e,E.mesh(re("#ffffff",{map:u,roughness:.12,metalness:.4,side:Me})),"cafe"),l.quad([p,0,h*r],[p,0,-h*r],[p,s,-h*r],[p,s,h*r],[0,0],[1,0],[1,s/a],[0,s/a]),l.tri([p,s,h*r],[p,s,-h*r],[p,a,0],[0,s/a],[1,s/a],[.5,1]);var g=n+1.4;[-1,1].forEach(function(y){if(o.slab([-g,s-c*1.4,y*(r+1.4)],[g,s-c*1.4,y*(r+1.4)],[g,a+1,0],[-g,a+1,0],1.2,"#6d6160","#fbfbf8"),[-1,1].forEach(function(M){o.slab([M*g-.9,s-c*1.4+.3,y*(r+1.6)],[M*g+.9,s-c*1.4+.3,y*(r+1.6)],[M*g+.9,a+1.4,0],[M*g-.9,a+1.4,0],1.8,"#fbfbf8"),o.box(M*g-.9,M*g+.9,0,s,y*(r+.6)-.8,y*(r+.6)+.8,"#fbfbf8")}),y===h)for(var S=-n+1.6;S<n-5;S+=7.2)for(var v=0;v<2;v++){var x=.16+v*.4,b=x+.34,_=function(M,P){return[M,s-c*1.4+(a+1-s+c*1.4)*P+.5,y*(r+1.4)*(1-P)]};o.slab(_(S,x),_(S+6.4,x),_(S+6.4,b),_(S,b),.4,"#7f8cc0","#e6e9ee")}}),dn(i,e,o.mesh(),"cafe"),dn(i,e,l.mesh(re("#ffffff",{map:m,roughness:.12,metalness:.4,side:Me})),"cafe")}function Ix(i,t){var e=Sn(i,t,0),n=t.len/2,r=t.wid/2,s=new Fe,a=new He,o=function(p,E,f,g){a.quad([p,1.1,f],[E,1.1,f],[E,1.1,g],[p,1.1,g],"#f6f6f2")},l=.35;o(-n+1.5,n-1.5,-r+1.5,-r+1.5+l),o(-n+1.5,n-1.5,r-1.5-l,r-1.5),o(-n+1.5,-n+1.5+l,-r+1.5,r-1.5),o(n-1.5-l,n-1.5,-r+1.5,r-1.5),o(-l/2,l/2,-r+1.5,r-1.5);for(var c=0;c<24;c++){var h=c/24*6.2832,d=(c+1)/24*6.2832,m=function(p,E){return[p*Math.cos(E),1.1,p*Math.sin(E)]};a.quad(m(5,h),m(5,d),m(4.6,d),m(4.6,h),"#f6f6f2")}[-1,1].forEach(function(p){var E=function(b,_,M,P,T){for(var C=0;C<T;C++){var G=M+(P-M)*C/T,q=M+(P-M)*(C+1)/T,R=function(U,X){return[b-p*U*Math.cos(X),1.1,U*Math.sin(X)]};a.quad(R(_,G),R(_,q),R(_-l,q),R(_-l,G),"#f6f6f2")}},f=p*(n-1.5),g=p*(n-12.2);o(g-l/2,g+l/2,-3.8,3.8),[-3.8,3.8].forEach(function(b){o(Math.min(g,f),Math.max(g,f),b-l/2,b+l/2)}),E(g,3.8,-1.5708,1.5708,12),E(p*(n-4),10.3,-1.5708,1.5708,22),[-10.12,10.12].forEach(function(b){o(Math.min(p*(n-4),f),Math.max(p*(n-4),f),b-l/2,b+l/2)});for(var y=0;y<8;y++){var S=y/8*6.2832,v=(y+1)/8*6.2832,x=p*(n-2.6);a.bar([x+1.1*Math.cos(S),13,1.1*Math.sin(S)],[x+1.1*Math.cos(v),13,1.1*Math.sin(v)],.3,"#e0602a")}[-4,4].forEach(function(b){a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,.8,9,b-.3,b+.3,"#ffffff")}),a.box(p*(n-1.6)-.3,p*(n-1.6)+.3,8.6,9.2,-4.3,4.3,"#ffffff"),a.box(p*(n-.6)-.15,p*(n-.6)+.15,12,17,-3.4,3.4,"#ffffff")}),[[-n,-r,n,-r],[n,-r,n,r],[n,r,-n,r],[-n,r,-n,-r]].forEach(function(p){var E=Math.hypot(p[2]-p[0],p[3]-p[1]),f=Math.round(E/12);wu(s,[p[0],.8,p[1]],[p[2],.8,p[3]],17);for(var g=0;g<f;g++){var y=p[0]+(p[2]-p[0])*g/f,S=p[1]+(p[3]-p[1])*g/f;a.box(y-.24,y+.24,0,18.4,S-.24,S+.24,"#3f5348")}a.box(Math.min(p[0],p[2])-.2,Math.max(p[0],p[2])+.2,17.6,18,Math.min(p[1],p[3])-.2,Math.max(p[1],p[3])+.2,"#3f5348"),a.cyl(p[0],p[1],.5,.4,0,34,"#c5cace",6),a.box(p[0]-2,p[0]+2,33,35,p[1]-.6,p[1]+.6,"#eef1f2")}),dn(i,e,a.mesh(),"sport");var u=s.mesh(i.net("#5d7a68",.34),!1);u.receiveShadow=!1,e.add(u)}function wu(i,t,e,n){var r=Math.hypot(e[0]-t[0],e[2]-t[2])/3;i.quad(t,e,[e[0],e[1]+n,e[2]],[t[0],t[1]+n,t[2]],[0,0],[r,0],[r,n/3],[0,n/3])}function Px(i,t){var e=Sn(i,t,0),n=t.len/2,r=t.wid/2,s=new He,a=new Fe,o="#2f3235";s.quad([-n+1,.95,1],[n*.35,.95,1],[n*.35,.95,r-1],[-n+1,.95,r-1],"#c69b62"),s.quad([n*.42,.95,-r+1],[n-1,.95,-r+1],[n-1,.95,r*.1],[n*.42,.95,r*.1],"#d9b980");function l(_,M,P,T){sn(a,[_,.8,M],[P,.8,T],7),s.box(_-.35,_+.35,0,8.4,M-.35,M+.35,o),s.box(P-.35,P+.35,0,8.4,T-.35,T+.35,o)}l(-n,-r,n,-r),l(n,-r,n,r),l(-n,-r,-n,r),l(-n,r,-n*.1-3,r),l(-n*.1+3,r,n,r),l(-n*.1-3,r,-n*.1-3,r+5),l(-n*.1+3,r,-n*.1+3,r+5),l(n*.38,-r,n*.38,r*.14),l(n*.38+5,r*.14,n,r*.14),[[-n*.1,r],[-n*.1,r+5]].forEach(function(_){s.box(_[0]-3,_[0]+3,8.2,8.8,_[1]-.4,_[1]+.4,"#d9822b"),sn(a,[_[0]-2.4,.8,_[1]],[_[0]+2.4,.8,_[1]],6)}),s.box(-n+2,-n+11,10,10.7,-r+1.4,-r+6.6,"#b5432f"),[[-n+2.4,-r+1.8],[-n+10.6,-r+1.8],[-n+2.4,-r+6.2],[-n+10.6,-r+6.2]].forEach(function(_){s.box(_[0]-.3,_[0]+.3,.8,10,_[1]-.3,_[1]+.3,"#7a5233")}),s.box(-n+3,-n+10,2.4,2.9,-r+2,-r+3.6,"#a0714a");var c=-n*.62,h=r*.5;s.slab([c-6,1,h-1.8],[c,5.6,h-1.8],[c,5.6,h+1.8],[c-6,1,h+1.8],.5,"#e0a63a"),s.slab([c,5.6,h-1.8],[c+6,1,h-1.8],[c+6,1,h+1.8],[c,5.6,h+1.8],.5,"#2f6fd0"),s.box(-n*.28,n*.02,3,3.5,r*.3,r*.3+1.2,"#e0a63a"),[-n*.26,0].forEach(function(_){s.box(_-.3,_+.3,.8,3,r*.3+.2,r*.3+1,"#7a5233")}),[0,1,2].forEach(function(_){var M=-n*.25+_*4.4;s.box(M-.2,M+.2,.8,5,r*.62,r*.62+.4,"#ffffff"),s.box(M-.2,M+.2,.8,5,r*.62+4,r*.62+4.4,"#ffffff"),s.box(M-.15,M+.15,3,3.5,r*.62,r*.62+4.4,"#d8352a")});for(var d=0;d<6;d++)s.box(n*.14+d*1.8,n*.14+d*1.8+.35,.8,4.6,r*.5,r*.5+.35,d%2?"#d8352a":"#ffffff");for(var m=0;m<8;m++){var u=m/8*3.1416,p=(m+1)/8*3.1416,E=function(_,M){return[_,.9+2*Math.sin(M),-r*.3+2*Math.cos(M)]};s.quad(E(-n*.3,u),E(n*.06,u),E(n*.06,p),E(-n*.3,p),m%2?"#2f6fd0":"#4a8ae6")}[n*.56,n*.74].forEach(function(_){s.cyl(_,-r*.5,1.4,1.4,.8,2,"#8a5a3a",8)});var f=[Math.sin(-t.ang),-Math.cos(t.ang)],g=[-f[1],f[0]],y=function(_,M,P,T,C){[[0,-1.5,2.5,2.1],[-3.3,1,1.15,1.5],[-1.25,2.9,1.2,1.65],[1.25,2.9,1.2,1.65],[3.3,1,1.15,1.5]].forEach(function(G){for(var q=[_+(g[0]*G[0]+f[0]*G[1])*P,M+(g[1]*G[0]+f[1]*G[1])*P],R=16,U=function(k){var N=Math.cos(k)*G[2]*P,z=Math.sin(k)*G[3]*P;return[q[0]+g[0]*N+f[0]*z,C,q[1]+g[1]*N+f[1]*z]},X=0;X<R;X++)s.tri([q[0],C,q[1]],U(X/R*6.2832),U((X+1)/R*6.2832),T)})};y(-n*.62,-r*.2,1.55,"#8a5a34",1.02);function S(_,M,P,T,C,G){var q=Math.cos(P),R=Math.sin(P),U=function(X,k,N,z,tt,K,at){var ft=function(W,I){return[_+(q*W-R*I)*G,.95+z*G,M+(R*W+q*I)*G]};s.slab(ft(X,tt),ft(k,tt),ft(k,K),ft(X,K),(z-N)*G,at)};U(-1.9,1.7,1.5,3,-.65,.65,T),U(1.5,3,2.7,4.2,-.6,.6,T),U(3,3.8,2.8,3.4,-.35,.35,C),U(1.6,2.1,4.2,4.8,-.6,-.2,C),U(1.6,2.1,4.2,4.8,.2,.6,C),[[-1.7,-.6],[-1.7,.2],[1.1,-.6],[1.1,.2]].forEach(function(X){U(X[0],X[0]+.5,0,1.6,X[1],X[1]+.4,T)}),U(-2.8,-1.8,2.8,3.2,-.2,.2,C)}S(-n*.2,-r*.66,.5,"#a5692f","#5b3a1e",1.25),S(-n*.84,r*.24,-.7,"#efece4","#3a3330",1.15),S(n*.7,-r*.1,2.4,"#3a3330","#8a5a34",.95);var v=me(256,176,function(_){_.fillStyle="#2f9a4a",_.fillRect(0,0,256,176),_.fillStyle="#ffffff",_.fillRect(6,6,244,164),_.fillStyle="#2f9a4a",[[128,84,26,22],[94,58,12,16],[115,40,12,17],[141,40,12,17],[162,58,12,16]].forEach(function(M){_.beginPath(),_.ellipse(M[0],M[1],M[2],M[3],0,0,7),_.fill()}),_.fillStyle="#26402e",_.font="700 30px Arial",_.textAlign="center",_.fillText("\u0412\u0418\u0413\u0423\u041B \u0421\u041E\u0411\u0410\u041A",128,148)},1,1,!0),x=new Ce(new Ln(10.4,7.2),re("#ffffff",{map:v,side:Me}));x.position.set(n*.3,7.6,r+1.1),dn(i,e,x,"dogs"),[-4.6,4.6].forEach(function(_){s.box(n*.3+_-.3,n*.3+_+.3,0,11.4,r+.5,r+.95,o)}),s.box(-n*.34,-n*.34+1.4,.8,3.6,r-2.4,r-1,"#3c8f45"),[[-n,-r],[n,-r],[n,r],[-n,r]].forEach(function(_){s.cyl(_[0],_[1],.3,.3,0,15,o,6),s.box(_[0]-.8,_[0]+.8,15,16.4,_[1]-.8,_[1]+.8,"#fff3cf")}),dn(i,e,s.mesh(),"dogs");var b=a.mesh(Zs(o),!1);b.receiveShadow=!1,e.add(b)}function Lx(i,t){for(var e=t.m33.poly,n=38,r=new He,s=new Fe,a=me(512,256,function(y,S,v){y.fillStyle="#eff0ee",y.fillRect(0,0,S,v),y.fillStyle="rgba(0,0,0,.06)";for(var x=0;x<S;x+=42)y.fillRect(x,0,2,v);y.fillStyle="#2e9b4a",y.fillRect(0,0,S,v*.2),y.fillRect(0,v*.62,S,v*.035),y.fillStyle="#9a9d9f",y.fillRect(0,v*.92,S,v*.08)},1,1),o=0;o<e.length;o++){var l=e[o],c=e[(o+1)%e.length],h=Math.hypot(c[0]-l[0],c[1]-l[1])/120;s.quad([i.vx(l[0]),0,i.vz(l[1])],[i.vx(c[0]),0,i.vz(c[1])],[i.vx(c[0]),n,i.vz(c[1])],[i.vx(l[0]),n,i.vz(l[1])],[0,0],[h,0],[h,1],[0,1])}r.poly(e.map(function(y){return[i.vx(y[0]),i.vz(y[1])]}),n-2.4,n-2,"#b9bdc0","#b9bdc0");for(var d=i.vx(1300),m=i.vz(330),u=0;u<10;u++)r.box(d+30+u*34,d+44+u*34,n-2,n+1.4,m+20,m+150,"#dfe5e8","#c8dbe4");[[70,6],[210,8],[330,5]].forEach(function(y){r.box(d+y[0],d+y[0]+16,n-2,n+6,m+y[1],m+y[1]+11,"#a7abad")});var p=i.vz(521.5),E=i.vx(1480);r.box(E-40,E+40,0,27,p-2,p+7,"#2e9b4a"),r.box(E-33,E+33,0,19,p+6.6,p+7.4,"#3f5a68");for(var f=0;f<=6;f++)r.box(E-33+f*11-.4,E-33+f*11+.4,0,19,p+7.2,p+7.8,"#e9eceb");r.box(E-46,E+46,0,.8,p,p+16,"#cfcbc2","#d9d5cb");var g=me(1024,200,function(y,S,v){y.fillStyle="#2e9b4a",y.fillRect(0,0,S,v),y.fillStyle="#ffffff",y.textAlign="center",y.textBaseline="middle",y.font="800 140px Arial",y.fillText("33 \u043C\xB2",S*.25,v*.54),y.font="700 58px Arial",y.fillText("\u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0438\u0445",S*.68,v*.32),y.fillText("\u043C\u0435\u0442\u0440\u0438",S*.68,v*.7)},1,1,!0);[[E,33,p+1,0,78],[i.vx(1702.5),27,i.vz(400),Math.PI/2,100],[i.vx(1271.5),27,i.vz(410),-Math.PI/2,100]].forEach(function(y){var S=new Ce(new Ln(y[4],y[4]*.195),re("#ffffff",{map:g,side:Me}));S.position.set(y[0],y[1],y[2]),S.rotation.y=y[3],S.userData={id:"m33"},i.scene.add(S),i.register("m33",S)}),[s.mesh(re("#ffffff",{map:a,side:Me})),r.mesh()].forEach(function(y){y.userData={id:"m33",part:"m33"},i.scene.add(y),i.register("m33",y)})}function Dx(i,t){var e=13,n=new He,r={},s={yellow:a("#efe3bf","#5b7180"),grey:a("#dcdcd8","#5b7180"),strip:a("#cfcfca","#4d626f",1),hall:o()};function a(v,x,b){return me(128,64,function(_){if(_.fillStyle=v,_.fillRect(0,0,128,64),_.fillStyle="#ffffff",b){_.fillRect(0,16,128,30),_.fillStyle=x,_.fillRect(0,19,128,24),_.fillStyle="#fff";for(var M=0;M<128;M+=21)_.fillRect(M,16,3,30)}else[10,74].forEach(function(P){_.fillStyle="#ffffff",_.fillRect(P,13,44,36),_.fillStyle=x,_.fillRect(P+3,16,18,30),_.fillRect(P+23,16,18,30)});_.fillStyle="rgba(0,0,0,.08)",_.fillRect(0,60,128,4)},1,1)}function o(){return me(128,128,function(v){v.fillStyle="#e4e3dd",v.fillRect(0,0,128,128),v.fillStyle="#54707f",v.fillRect(0,16,128,34),v.fillStyle="#eef0ee";for(var x=0;x<128;x+=21)v.fillRect(x,14,5,38);v.fillStyle="#3d78b4",v.fillRect(0,100,128,7),v.fillStyle="#c9c7bf",v.fillRect(0,107,128,21)},1,1)}var l={yellow:"#dcb765",hall:"#646c73",grey:"#9aa1a5",strip:"#8b9298"},c="portovyk";t.port.b.forEach(function(v){for(var x=v.fl*e,b=v.poly,_=r[v.st]=r[v.st]||new Fe,M=b.map(function(Gt){return[i.vx(Gt[0]),i.vz(Gt[1])]}),P=v.st==="hall",T=0;T<M.length;T++){var C=M[T],G=M[(T+1)%M.length],q=Math.max(.4,Math.hypot(G[0]-C[0],G[1]-C[1])/(P?40:30)),R=P?1:v.fl;_.quad([C[0],0,C[1]],[G[0],0,G[1]],[G[0],x,G[1]],[C[0],x,C[1]],[0,0],[q,0],[q,R],[0,R])}if(P){var U=[M[0],M[1],M[5],M[6]],X=function(Gt,jt,Ot){return[Gt[0]+(jt[0]-Gt[0])*Ot,Gt[1]+(jt[1]-Gt[1])*Ot]},k=function(Gt,jt,Ot){var Ze=X(X(U[0],U[1],jt),X(U[3],U[2],jt),Gt);return[Ze[0],Ot,Ze[1]]};n.poly(M,x-.1,x+1.6,"#d5d4ce","#6f767c"),n.quad(k(.03,.06,x+1.8),k(.97,.06,x+1.8),k(.97,.2,x+1.8),k(.03,.2,x+1.8),"#4d545a"),n.quad(k(.02,.2,x+1.9),k(.98,.2,x+1.9),k(.98,.3,x+1.9),k(.02,.3,x+1.9),"#c3c8ca");for(var N=0;N<=11;N++)n.bar(k(.03+N*.0855,0,x*.35),k(.03+N*.0855,.2,x+2.2),1.5,"#c9cccc");for(var z=1;z<9;z++)n.bar(k(z/9,.32,x+1.8),k(z/9,.98,x+1.8),.5,"#5f666c")}else if(v.st==="yellow"){var tt=M[0],K=null,at=[0,1].map(function(Gt){return Math.hypot(M[(Gt+1)%4][0]-M[Gt][0],M[(Gt+1)%4][1]-M[Gt][1])});P&&(M=[M[0],M[1],M[5],M[6]]),v.id==="west"&&(M=M.slice(0,4)),v.id==="ne"&&(M=[M[0],M[1],M[2],M[3]]);var ft=[0,1,2,3].map(function(Gt){return Math.hypot(M[(Gt+1)%4][0]-M[Gt][0],M[(Gt+1)%4][1]-M[Gt][1])}),W=ft[0]+ft[2]>ft[1]+ft[3]?0:1,I=function(Gt){return M[(Gt+W)%4]},$=[(I(0)[0]+I(3)[0])/2,(I(0)[1]+I(3)[1])/2],et=[(I(1)[0]+I(2)[0])/2,(I(1)[1]+I(2)[1])/2],it=P?7:6,lt=function(Gt,jt){return[Gt[0]+(Gt[0]-jt[0])*.035,x+.2,Gt[1]+(Gt[1]-jt[1])*.035]},yt=[($[0]+et[0])/2,($[1]+et[1])/2];n.slab(lt(I(0),yt),lt(I(1),yt),[et[0],x+it,et[1]],[$[0],x+it,$[1]],.8,l[v.st]),n.slab(lt(I(3),yt),lt(I(2),yt),[et[0],x+it,et[1]],[$[0],x+it,$[1]],.8,l[v.st]),n.tri([I(0)[0],x,I(0)[1]],[I(3)[0],x,I(3)[1]],[$[0],x+it,$[1]],"#e8e0c8"),n.tri([I(1)[0],x,I(1)[1]],[I(2)[0],x,I(2)[1]],[et[0],x+it,et[1]],"#e8e0c8");for(var ct=1;ct<(P?14:9);ct++){var Dt=ct/(P?14:9),J=function(Gt,jt){return[Gt[0]+(jt[0]-Gt[0])*Dt,Gt[1]+(jt[1]-Gt[1])*Dt]},L=J(I(0),I(1)),O=J($,et),A=J(I(3),I(2));n.bar([L[0],x+.5,L[1]],[O[0],x+it+.3,O[1]],.5,P?"#545b61":"#c9a24f"),n.bar([A[0],x+.5,A[1]],[O[0],x+it+.3,O[1]],.5,P?"#545b61":"#c9a24f")}}else if(n.poly(M,x-.1,x+2.2,"#d5d4ce",l[v.st]),v.st==="strip")for(var V=1;V<8;V++){var Q=V/8,mt=function(Gt,jt){return[Gt[0]+(jt[0]-Gt[0])*Q,Gt[1]+(jt[1]-Gt[1])*Q]},vt=mt(M[0],M[1]),wt=mt(M[3],M[2]);n.bar([vt[0],x+3,vt[1]],[wt[0],x+3,wt[1]],2.4,V%2?"#c5cacd":"#737b82")}if(v.st!=="grey"||v.fl>1.5){var Ut=M[0],Lt=M[1],j=(Ut[0]+Lt[0])/2,Pe=(Ut[1]+Lt[1])/2;n.box(j-4.5,j+4.5,9.6,10.4,Pe-5,Pe+5,"#4a5158"),n.box(j-3,j+3,0,9,Pe-1.2,Pe+1.2,"#33414a")}}),Object.keys(r).forEach(function(v){var x=r[v].mesh(re("#ffffff",{map:s[v],side:Me}));x.userData={id:c,part:"all"},i.scene.add(x),i.register(c,x)});var h=n.mesh();h.userData={id:c,part:"all"},i.scene.add(h),i.register(c,h);function d(v,x){var b=Sn(i,v,0),_=new He,M=v.len/2,P=v.wid/2,T=.62,C=x.l||M-4,G=x.w||P-4,q=x.line||"#f4f4f0";function R(K,at,ft,W,I,$){_.quad([K,I,ft],[at,I,ft],[at,I,W],[K,I,W],$)}function U(K,at,ft,W){R(K,at,ft,W,1,q)}function X(K,at,ft,W){for(var I=0,$=26;I<$;I++){var et=ft+(W-ft)*I/$,it=ft+(W-ft)*(I+1)/$,lt=function(yt,ct){return[K+ct*Math.cos(yt),1,ct*Math.sin(yt)]};_.quad(lt(et,at),lt(it,at),lt(it,at-T),lt(et,at-T),q)}}if(R(-M,M,-P,P,.6,x.base),x.inner&&R(-C-8,C+8,-G-6,G+6,.78,x.inner),U(-C,C,-G,-G+T),U(-C,C,G-T,G),U(-C,-C+T,-G,G),U(C-T,C,-G,G),x.foot)U(-T/2,T/2,-G,G),X(0,13.4,0,6.2832),R(-.8,.8,-.8,.8,1.02,q),X(-C,26,-1.5708,1.5708),X(C,26,1.5708,4.7124),[-1,1].forEach(function(K){[-6.7,6.7].forEach(function(at){_.box(K*C-.3,K*C+.3,.6,9.6,at-.3,at+.3,"#fff"),_.bar([K*C,9.4,at],[K*(C+4.6),.8,at],.4,"#d9dcdc")}),_.box(K*C-.3,K*C+.3,9,9.6,-7,7,"#fff")});else{var k=18.4,N=28.6;U(-C,C,-k,-k+T),U(-C,C,k-T,k),[-N,N].forEach(function(K){U(K-T/2,K+T/2,-k,k)}),U(-N,N,-T/2,T/2),_.box(-.2,.2,.8,4.6,-G-3,G+3,"#33383c"),_.box(-.3,.3,4.4,5,-G-3,G+3,"#fff");var z=new Fe;[[-M,-P,M,-P],[M,-P,M,P],[M,P,-M,P],[-M,P,-M,-P]].forEach(function(K){wu(z,[K[0],0,K[1]],[K[2],0,K[3]],13)}),b.add(z.mesh(i.net("#6d8f7a",.45),!1))}var tt=_.mesh();b.add(tt),tt.userData={id:c,part:"all"},i.register(c,tt)}d(t.port.tennis,{base:"#8f938f",inner:"#a9584a",l:53.1,w:24.5}),d(t.port.foot[0],{base:"#a7a8a1",line:"#e9e9e2",foot:!0}),d(t.port.foot[1],{base:"#3f8f52",foot:!0});for(var m=t.port.rot,u=i.vx(m[0]),p=i.vz(m[1]),E=new He,f=0;f<28;f++){var g=f/28*6.2832,y=(f+1)/28*6.2832,S=function(v,x,b){return[u+x*Math.cos(v),b,p+x*Math.sin(v)]};E.quad(S(g,17,1.8),S(y,17,1.8),S(y,17,.4),S(g,17,.4),"#ece8df"),E.quad(S(g,17,1.8),S(y,17,1.8),S(y,14.6,1.8),S(g,14.6,1.8),"#f3f0e8"),E.tri(S(g,14.6,1.7),S(y,14.6,1.7),[u,1.7,p],"#7fa655"),(Math.abs(Math.sin(g))>.3||Math.cos(g)>0)&&(E.bar(S(g,40,4.6),S(y,40,4.6),.9,"#f1eee6"),E.bar(S(g,40,.4),S(g,40,4.6),.8,"#e6e2d8"))}i.put(E.mesh())}function Nx(i,t){var e=11,n=[["#ead9c4","#f7f3ea","#c98f6a"],["#e7dccb","#ffffff","#b98274"],["#efd3ad","#fbf4e6","#9a5a46"],["#dfe0da","#ffffff","#7f9aa8"],["#ecdcc9","#fdfaf3","#c0a06a"],["#dcd6cb","#f6f4ef","#a77b5e"]],r=n.map(function(a,o){return me(512,256,function(l,c,h){var d=Qn(31+o*7),m=c/4,u=h/4;l.fillStyle=a[0],l.fillRect(0,0,c,h);for(var p=0;p<4;p++)for(var E=0;E<4;E++){var f=p*m,g=E*u;if(p===1){l.fillStyle=a[2],l.fillRect(f+6,g,m-12,u),l.fillStyle=a[1],l.fillRect(f+10,g+u*.58,m-20,u*.36);var y=d()<.72;if(l.fillStyle=y?"#7f98a5":"#5a4a41",l.fillRect(f+12,g+6,m-24,u*.5),y){l.fillStyle="#f2f2ee";for(var S=0;S<=4;S++)l.fillRect(f+11+S*(m-24)/4,g+5,3,u*.53);l.fillStyle="rgba(255,255,255,.25)",l.fillRect(f+14,g+7,m*.2,u*.42)}}else{var v=p===3?62:48,x=f+(m-v)/2;l.fillStyle="#ffffff",l.fillRect(x-4,g+13,v+8,u-28);var b=l.createLinearGradient(0,g+15,0,g+u-17);b.addColorStop(0,"#a3b8c3"),b.addColorStop(1,"#465965"),l.fillStyle=b,l.fillRect(x,g+17,v,u-36),l.fillStyle="#ffffff",l.fillRect(x+v/2-1.5,g+14,3,u-30),d()<.22&&(l.fillStyle="#eef0ef",l.fillRect(x+v+6,g+u*.55,13,10))}l.fillStyle="rgba(0,0,0,.05)",l.fillRect(f,g+u-3,m,3)}l.fillStyle="rgba(255,255,255,.5)",l.fillRect(m-4,0,5,h),l.fillRect(m*3-4,0,5,h)},1,1)});i.cityB=[],t.city.forEach(function(a){var o={},l=new He;o[a.pal]=new Fe;for(var c=n[a.pal],h=a.f*e+6,d=a.poly.map(function(Q){return[i.vx(Q[0]),i.vz(Q[1])]}),m=d.length,u=o[a.pal],p=0,E=0;E<m;E++){var f=d[E],g=d[(E+1)%m];p+=f[0]*g[1]-g[0]*f[1]}for(var y=0;y<m;y++){var S=d[y],v=d[(y+1)%m],x=Math.hypot(v[0]-S[0],v[1]-S[1]),b=Math.max(1,Math.round(x/15))/4;x<11?l.quad([S[0],0,S[1]],[v[0],0,v[1]],[v[0],h,v[1]],[S[0],h,S[1]],c[0]):u.quad([S[0],6,S[1]],[v[0],6,v[1]],[v[0],h,v[1]],[S[0],h,S[1]],[0,0],[b,0],[b,a.f/4],[0,a.f/4]),l.quad([S[0],0,S[1]],[v[0],0,v[1]],[v[0],6,v[1]],[S[0],6,S[1]],"#a79b8c");var _=(v[1]-S[1])/x*(p>0?1:-1),M=-(v[0]-S[0])/x*(p>0?1:-1);l.slab([S[0]+_*2,h+3.4,S[1]+M*2],[v[0]+_*2,h+3.4,v[1]+M*2],[v[0]-_*1.2,h+3.4,v[1]-M*1.2],[S[0]-_*1.2,h+3.4,S[1]-M*1.2],3.6,c[2]);var P=Math.max(1,Math.round(x/15));if(x>40)for(var T=1;T<P;T+=4){var C=(T+.1)/P,G=(T+.9)/P,q=function(Q,mt){return[S[0]+(v[0]-S[0])*Q+_*mt,S[1]+(v[1]-S[1])*Q+M*mt]},R=q(C,0),U=q(C,3),X=q(G,3),k=q(G,0),N=(T+.1)/4,z=(T+.9)/4;u.quad([U[0],6,U[1]],[X[0],6,X[1]],[X[0],h-1,X[1]],[U[0],h-1,U[1]],[N,0],[z,0],[z,a.f/4],[N,a.f/4]),l.quad([R[0],6,R[1]],[U[0],6,U[1]],[U[0],h-1,U[1]],[R[0],h-1,R[1]],c[1]),l.quad([X[0],6,X[1]],[k[0],6,k[1]],[k[0],h-1,k[1]],[X[0],h-1,X[1]],c[1]),l.quad([R[0],h-1,R[1]],[U[0],h-1,U[1]],[X[0],h-1,X[1]],[k[0],h-1,k[1]],"#8d8f8f")}}var tt=new li;d.forEach(function(Q,mt){mt?tt.lineTo(Q[0],Q[1]):tt.moveTo(Q[0],Q[1])});for(var K=new pr(tt),at=K.attributes.position,ft=K.index.array,W=0;W<ft.length;W+=3)l.tri([at.getX(ft[W]),h,at.getY(ft[W])],[at.getX(ft[W+1]),h,at.getY(ft[W+1])],[at.getX(ft[W+2]),h,at.getY(ft[W+2])],"#a6a6a2");for(var I=0;I<m;I++){var $=d[I],et=d[(I+1)%m],it=Math.hypot(et[0]-$[0],et[1]-$[1]);if(!(it<90))for(var lt=-(et[1]-$[1])/it*(p>0?1:-1),yt=(et[0]-$[0])/it*(p>0?1:-1),ct=0;ct<Math.round(it/95);ct++){var Dt=(ct+.5)/Math.round(it/95),J=$[0]+(et[0]-$[0])*Dt+lt*24,L=$[1]+(et[1]-$[1])*Dt+yt*24;Su(d,J,L)&&Su(d,J+10,L+8)&&Su(d,J-10,L-8)&&l.box(J-8,J+8,h,h+9,L-6,L+6,c[1],"#8d8f8f")}}t.cityPorch.forEach(function(Q){if(Q[3]===a.id){var mt=i.vx(Q[0]),vt=i.vz(Q[1]),wt=Math.cos(Q[2]),Ut=Math.sin(Q[2]),Lt=function(j,Pe){return[mt+wt*j-Ut*Pe,vt+Ut*j+wt*Pe]};l.poly([Lt(3,-5),Lt(9,-5),Lt(9,5),Lt(3,5)],9.4,10.4,"#6f5a4c","#8a7565"),l.poly([Lt(3,-3.2),Lt(3.4,-3.2),Lt(3.4,3.2),Lt(3,3.2)],0,8.4,"#5a4336"),l.poly([Lt(.5,-5),Lt(9,-5),Lt(9,5),Lt(.5,5)],0,1.2,"#b9b5ac","#cfcbc2")}});var O=[i.put(o[a.pal].mesh(re("#ffffff",{map:r[a.pal],side:Me,roughness:.85}))),i.put(l.mesh())],A=d.map(function(Q){return Q[0]}),V=d.map(function(Q){return Q[1]});i.cityB.push({m:O,o:1,q:d,H:h+3.6,min:[Math.min.apply(0,A)-6,0,Math.min.apply(0,V)-6],max:[Math.max.apply(0,A)+6,h+8,Math.max.apply(0,V)+6]})});var s=new He;t.cplay.forEach(function(a){var o=i.vx(a[0]),l=i.vz(a[1]);s.box(o-14,o+14,0,.7,l-10,l+10,"#d9c48f","#e2cf9e"),[[-6,0]].forEach(function(c){[[-3,-3],[3,-3],[3,3],[-3,3]].forEach(function(h){s.box(o+c[0]+h[0]-.4,o+c[0]+h[0]+.4,0,11,l+h[1]-.4,l+h[1]+.4,"#3f7ac0")}),s.box(o+c[0]-4,o+c[0]+4,11,12.4,l-4,l+4,"#d8352a"),s.slab([o-3,6,l-1.4],[o+5,1,l-1.4],[o+5,1,l+1.4],[o-3,6,l+1.4],.6,"#f2c230")}),[-1,1].forEach(function(c){s.bar([o+9,0,l+c*6-2],[o+9,9,l+c*6],.7,"#d8352a"),s.bar([o+9,0,l+c*6+2],[o+9,9,l+c*6],.7,"#d8352a")}),s.bar([o+9,9,l-6],[o+9,9,l+6],.7,"#f2c230")}),i.put(s.mesh())}function Su(i,t,e){for(var n=!1,r=0,s=i.length-1;r<i.length;s=r++)i[r][1]>e!=i[s][1]>e&&t<(i[s][0]-i[r][0])*(e-i[r][1])/(i[s][1]-i[r][1])+i[r][0]&&(n=!n);return n}(function(){var i=document.querySelector("[data-gp]");if(!i)return;var t=function(w,B){return(B||document).querySelector(w)},e=function(w,B){return Array.prototype.slice.call((B||document).querySelectorAll(w))},n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=t("[data-gp-viewport]",i),s=t("[data-gp-card]",i),a=t("[data-gp-card-body]",i),o=t("[data-gp-hint]",i),l=e(".gp-pin",i),c=t('[data-gp-zoom="in"]',i),h=t('[data-gp-zoom="out"]',i),d=e("[data-gp-obj]"),m=e("[data-gp-filter]"),u=window.matchMedia("(max-width: 767px)"),p=window.matchMedia("(max-width: 1023px)"),E={},f=null,g=null,y="all",S=function(){},v=function(){};d.forEach(function(w){E[w.getAttribute("data-gp-obj")]=w.getAttribute("data-status")||""});var x;try{x=new yc({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{x=null}if(!x||!x.getContext()){i.classList.add("is-nogl"),zu(null);return}var b=u.matches||(navigator.hardwareConcurrency||8)<=4;x.setPixelRatio(Math.min(window.devicePixelRatio||1,b?1.6:2)),x.outputColorSpace=Fn,x.toneMapping=Ya,x.toneMappingExposure=1,x.shadowMap.enabled=!0,x.shadowMap.type=Br,x.shadowMap.autoUpdate=!1,x.setClearColor(0,0),x.domElement.className="gp__gl",x.domElement.setAttribute("aria-hidden","true"),r.insertBefore(x.domElement,r.firstChild),/[?&]gpdebug/.test(location.search)&&(window.__gp={info:x.info,corners:function(){return Ks()},anchor:function(w){return I[w]},city:function(){return(j.cityB||[]).map(function(w){return w.o})},get scene(){return M},get camera(){return T},get controls(){return R},view:function(w,B,H,Z,nt){var ht=new rt(w,0,B);R.target.copy(ht),T.position.set(w+H*Math.sin(nt)*Math.sin(Z),H*Math.cos(nt),B+H*Math.sin(nt)*Math.cos(Z)),R.update(),it=!0},tile:function(w,B,H,Z,nt,ht){x.setPixelRatio(1),x.setSize(nt,ht,!1),Cu(),T.aspect=w/B,T.setViewOffset(w,B,H,Z,nt,ht),T.updateProjectionMatrix(),x.render(M,T);var ut=x.domElement.toDataURL("image/png");return T.clearViewOffset(),T.updateProjectionMatrix(),ut},quality:function(){C.shadow.mapSize.set(8192,8192),C.shadow.map&&C.shadow.map.dispose(),C.shadow.map=null,x.shadowMap.needsUpdate=!0},project:function(w,B){T.aspect=w/B,T.clearViewOffset(),T.updateProjectionMatrix(),M.updateMatrixWorld(!0);var H={parts:{},pins:{},tags:{},dirs:{}},Z=new rt;function nt(ht){return ht.project(T),[+((ht.x*.5+.5)*w).toFixed(1),+((-ht.y*.5+.5)*B).toFixed(1)]}return Object.keys(W).forEach(function(ht){W[ht].forEach(function(ut){if(!(ut.isInstancedMesh||!ut.geometry||!ut.geometry.attributes.position))for(var Ct=ht+"|"+(ut.userData.part||ht),Pt=ut.geometry.attributes.position,It=H.parts[Ct]=H.parts[Ct]||[],Ht=Math.max(1,Math.floor(Pt.count/400)),ne=0;ne<Pt.count;ne+=Ht)Z.fromBufferAttribute(Pt,ne).applyMatrix4(ut.matrixWorld),It.push(nt(Z))})}),Object.keys(I).forEach(function(ht){H.pins[ht]=nt(I[ht].clone())}),Object.keys($).forEach(function(ht){H.tags[ht]=nt($[ht].clone())}),Object.keys(z.extdir||{}).forEach(function(ht){var ut=z.extdir[ht],Ct=I.b41.clone(),Pt=I.b41.clone();Pt.x+=ut[0]*400,Pt.z+=ut[1]*400;var It=nt(Ct),Ht=nt(Pt);H.dirs[ht]=+Math.atan2(Ht[1]-It[1],Ht[0]-It[0]).toFixed(3)}),H}});var _=new de("#e4ebef"),M=new Nr;M.fog=new Ma(_,4200,10500);function P(){M.environment=new Hs(x).fromScene(new Ac,.04).texture}P(),M.environmentIntensity=.5;var T=new On(30,1,10,16e3);M.add(new ka(14543350,6251088,.75));var C=new Us(16772300,2.9);C.position.set(-1250,1150,900),C.castShadow=!0,C.shadow.mapSize.set(b?2048:4096,b?2048:4096);var G=C.shadow.camera;G.left=-2700,G.right=2700,G.top=1500,G.bottom=-1500,G.near=100,G.far=5200,C.shadow.bias=-3e-4,C.shadow.normalBias=2.2,M.add(C),M.add(C.target);var q=new Us(14279922,.95);q.position.set(620,330,-1300),M.add(q);var R=new Tc(T,x.domElement);R.enableDamping=!0,R.dampingFactor=.09,R.minDistance=160,R.maxDistance=5200,R.minPolarAngle=.12,R.maxPolarAngle=1.25,R.zoomToCursor=!0,R.zoomSpeed=1.2;var U=R._updateZoomParameters;R._updateZoomParameters=function(w,B){var H=this._pointers.length>1;U.call(this,w-(H?window.scrollX:0),B-(H?window.scrollY:0))};var X=R._pan;R._pan=function(w,B){X.call(this,w,B/Math.max(.35,Math.cos(this.getPolarAngle())))},x.domElement.style.touchAction="pan-y",R.touches.TWO=2;var k=null;function N(w){return Math.atan2(w[1].clientY-w[0].clientY,w[1].clientX-w[0].clientX)}r.addEventListener("touchmove",function(w){if(w.touches.length===2){if(w.cancelable&&w.preventDefault(),!k){k={g:N(w.touches),sum:0,on:!1};return}var B=N(w.touches),H=Math.atan2(Math.sin(B-k.g),Math.cos(B-k.g));k.g=B,k.sum+=H,!k.on&&Math.abs(k.sum)>.12&&(k.on=!0),k.on&&R._rotateLeft(-H)}},{passive:!1}),["touchstart","touchend","touchcancel"].forEach(function(w){r.addEventListener(w,function(B){k=B.touches.length===2?{g:N(B.touches),sum:0,on:!1}:null},{passive:!0})});var z,tt,K,at=1600,ft=[],W={},I={},$={},et=e(".gp-tag--street",i).concat(e(".gp-tag--area",i)),it=!0;function lt(w,B,H,Z,nt,ht){return function(ut,Ct,Pt){var It=Qn(nt||3);ut.fillStyle=w,ut.fillRect(0,0,Ct,Pt);for(var Ht=0;Ht<H;Ht++){var ne=(It()-.5)*B;ut.fillStyle="rgba("+(ne>0?"255,255,255,":"0,0,0,")+Math.abs(ne).toFixed(3)+")",ut.fillRect(It()*Ct,It()*Pt,Z*(.5+It()),Z*(.5+It()))}ht&&ht(ut,Ct,Pt,It)}}function yt(w,B,H,Z){return lt(w,.12,900,2,9,function(nt,ht,ut){nt.strokeStyle=B,nt.lineWidth=1.5;for(var Ct=0;Ct<=ut;Ct+=Z)nt.beginPath(),nt.moveTo(0,Ct),nt.lineTo(ht,Ct),nt.stroke();for(var Pt=0;Pt*Z<ut;Pt++)for(var It=Pt%2*H/2;It<=ht;It+=H)nt.beginPath(),nt.moveTo(It,Pt*Z),nt.lineTo(It,Pt*Z+Z),nt.stroke()})}var ct={};function Dt(){ct.grass=me(256,256,lt("#80a458",.2,5e3,2.2,5),1/70,1/70),ct.meadow=me(1024,1024,lt("#84a259",.15,26e3,2.4,6,function(w,B,H,Z){for(var nt=0;nt<46;nt++){var ht=Z()*B,ut=Z()*H,Ct=60+Z()*190,Pt=Z(),It=w.createRadialGradient(ht,ut,0,ht,ut,Ct),Ht=Pt<.35?"166,170,98":Pt<.7?"110,146,72":"132,160,84";It.addColorStop(0,"rgba("+Ht+",.5)"),It.addColorStop(1,"rgba("+Ht+",0)");for(var ne=-B;ne<=B;ne+=B)for(var Tt=-H;Tt<=H;Tt+=H)w.save(),w.translate(ne,Tt),w.fillStyle=It,w.fillRect(ht-Ct,ut-Ct,Ct*2,Ct*2),w.restore()}}),1,1),ct.asphalt=me(256,256,lt("#5f6368",.14,6e3,1.6,8),1/60,1/60),ct.road=me(256,256,lt("#5f6368",.14,6e3,1.6,8),1/60,1/60),ct.paving=me(256,256,yt("#c3beb4","rgba(130,120,108,.5)",64,32),1/26,1/26),ct.deck=me(256,256,yt("#ebe6dc","rgba(170,160,148,.45)",128,64),1/36,1/36),ct.sand=me(256,256,lt("#e2cf9e",.18,5e3,1.6,10),1/40,1/40),ct.court=me(256,256,lt("#79b356",.07,1500,2,11,function(w,B,H){w.fillStyle="rgba(255,255,255,.09)";for(var Z=0;Z<B;Z+=64)w.fillRect(Z,0,32,H)}),1/36,1/36),ct.lawn=me(256,256,lt("#7ba453",.2,5e3,2,15),1,1),ct.pavers=me(256,256,yt("#8f8b84","rgba(66,62,56,.42)",32,16),1,1),ct.wood=me(256,256,lt("#b08a62",.12,2500,2,16,function(w,B,H){w.fillStyle="rgba(70,45,25,.35)";for(var Z=0;Z<H;Z+=21)w.fillRect(0,Z,B,2)}),1,1),ct.stone=me(256,256,yt("#c9c4ba","rgba(120,112,100,.6)",42,28),1,1),ct.curb=me(32,32,lt("#d3cfc6",.06,60,2,21),1,1),ct.dirt=me(256,256,lt("#bfa980",.18,6e3,2.4,17),1,1),ct.dogs=me(256,256,lt("#e2b878",.12,5e3,1.8,18),1,1),["grass","asphalt","road","paving","deck","sand","court","meadow"].forEach(function(w){ct[w].repeat.set(1,1)}),ct.gravel=me(256,256,lt("#8d9094",.25,7e3,1.4,12),1/30,1/30)}function J(w){return w-tt}function L(w){return-(w-K)}function O(w){return w-K}function A(w){var B=new li;return w.forEach(function(H,Z){Z?B.lineTo(J(H[0]),L(H[1])):B.moveTo(J(H[0]),L(H[1]))}),B}function V(w,B){var H=A(w);return(B||[]).forEach(function(Z){var nt=new Qi;Z.forEach(function(ht,ut){ut?nt.lineTo(J(ht[0]),L(ht[1])):nt.moveTo(J(ht[0]),L(ht[1]))}),H.holes.push(nt)}),H}function Q(w,B,H){if(!w.length)return null;var Z=new pr(w);Z.rotateX(-Math.PI/2);var nt=new Ce(Z,B);return nt.position.y=H,nt.receiveShadow=!0,M.add(nt),nt}function mt(w,B,H,Z){var nt=[];w.forEach(function(Ct){var Pt=J(Ct[0]),It=O(Ct[1]),Ht=J(Ct[2]),ne=O(Ct[3]),Tt=Ht-Pt,ae=ne-It,Ne=Math.hypot(Tt,ae)||1,Ve=-ae/Ne*B/2,Oe=Tt/Ne*B/2;nt.push(Pt+Ve,H,It+Oe,Ht+Ve,H,ne+Oe,Ht-Ve,H,ne-Oe,Pt+Ve,H,It+Oe,Ht-Ve,H,ne-Oe,Pt-Ve,H,It-Oe)});var ht=new Qe;ht.setAttribute("position",new ue(nt,3)),ht.computeVertexNormals();var ut=new Ce(ht,Z);return ut.receiveShadow=!0,M.add(ut),ut}var vt={},wt={},Ut=null,Lt=function(){return 0},j={TX:ct,vx:J,vz:O,lite:b,brick:!b,get scene(){return M},get cx(){return tt},get cy(){return K},gy:function(w,B){return Lt(w,B)},put:function(w){return w&&M.add(w),w},register:function(w,B){Wt(w,B)},anchor:function(w,B,H,Z){I[w]=new rt(B,H,Z)},net:function(w,B){return Ut=Ut||me(64,64,function(H){H.clearRect(0,0,64,64),H.strokeStyle="#fff",H.lineWidth=5;for(var Z=0;Z<=64;Z+=32)H.beginPath(),H.moveTo(Z,0),H.lineTo(Z,64),H.stroke(),H.beginPath(),H.moveTo(0,Z),H.lineTo(64,Z),H.stroke()},1,1),re(w,{map:Ut,transparent:!0,opacity:B,depthWrite:!1,side:Me})},roofTex:function(w){return vt[w]=vt[w]||(w==="seam"?me(128,128,function(B,H,Z){B.fillStyle="#ffffff",B.fillRect(0,0,H,Z);for(var nt=0;nt<H;nt+=32)B.fillStyle="rgba(0,0,0,.35)",B.fillRect(nt,0,3,Z),B.fillStyle="rgba(255,255,255,.6)",B.fillRect(nt+3,0,2,Z)},1,1):me(256,256,function(B,H,Z){var nt=Qn(4);B.fillStyle="#f4f2ee",B.fillRect(0,0,H,Z);for(var ht=0;ht<16;ht++)for(var ut=0;ut<12;ut++)B.fillStyle="rgba(0,0,0,"+(nt()*.13).toFixed(3)+")",B.fillRect(ut*21.3+ht%2*10,ht*16,20,15);B.fillStyle="rgba(0,0,0,.16)";for(var Ct=0;Ct<Z;Ct+=16)B.fillRect(0,Ct,H,2)},1,1))},numTex:function(w){return wt[w]=wt[w]||me(256,192,function(B,H,Z){B.clearRect(0,0,H,Z),B.font="900 166px Arial, sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillStyle="#7f1226";for(var nt=11;nt>0;nt--)B.fillText(w,H/2-nt,Z*.53+nt);B.fillStyle="#cf2340",B.fillText(w,H/2,Z*.53)},1,1,!0)}};function Pe(w){z=w,tt=w.center[0],K=w.center[1],yu.aniso=Math.min(8,x.capabilities.getMaxAnisotropy()),Lt=Eu(w.tin),C.target.position.set(J(1e3),0,150),C.position.copy(C.target.position).add(new rt(-1050,1450,1e3));var B=[Dt,function(){gt(w)},function(){Rt(w)},function(){Yt(w)}],H=function(Z){B.push(Z)};return["layers","fades","marks"].forEach(function(Z){H(function(){Pc[Z](j,w)})}),H(function(){w.water.forEach(function(ht){var ut=Q([A(ht.q)],re("#2fa6cc",{roughness:.06,metalness:.15,envMapIntensity:1.4}),ht.z+1.15);ut.userData={id:ht.id,flat:!0,base:new de("#2fa6cc")},Wt(ht.id,ut)});var Z=w.water[0],nt=new He;Z.q.forEach(function(ht,ut){var Ct=Z.q[(ut+1)%4];nt.bar([J(ht[0]),Z.z+1.1,O(ht[1])],[J(Ct[0]),Z.z+1.1,O(Ct[1])],1.6,"#f4f1ea")}),M.add(nt.mesh())}),["b31","b33","b35","b37","b21","b41","b43","b45"].forEach(function(Z){H(function(){dp(j,w.houses,Z)})}),["yard","site43","mall","port","city","stairs","fences","hedges","thujas","passages","furniture","stops","buses"].forEach(function(Z){H(function(){Pc[Z](j,w)})}),H(function(){$t(w)}),H(function(){Et(w)}),H(function(){Object.keys(w.anchors).forEach(function(Z){var nt=w.anchors[Z];I[Z]=new rt(J(nt[0]),nt[2],O(nt[1]))}),Object.keys(w.tags).forEach(function(Z){var nt=w.tags[Z];$[Z]=new rt(J(nt[0]),nt[2],O(nt[1]))})}),B.reduce(function(Z,nt){return Z.then(function(){return nt(),Gt()})},Promise.resolve())}function Gt(){return new Promise(function(w){var B=new MessageChannel;B.port1.onmessage=function(){B.port1.close(),w()},B.port2.postMessage(0)})}var jt=null;function Ot(w){var B=jt.wl;if(w<=B[0][1])return B[0][0];for(var H=1;H<B.length;H++)if(w<=B[H][1]){var Z=(w-B[H-1][1])/(B[H][1]-B[H-1][1]);return B[H-1][0]+Z*(B[H][0]-B[H-1][0])}return B[B.length-1][0]}function Ze(w){var B=jt.H,H=jt.B,Z=jt.C;if(w<=0)return-B-4-Math.min(-w,300)*.06;if(w<=H)return-B-4+6*w/H;if(w<=H+Z){var nt=(w-H)/Z;return nt=nt*nt*(3-2*nt),-B+2+(B-2)*nt}return 0}var ce=-7e3,xe=8200,Y=-4600,D=5600;function gt(w){jt=w.coast;for(var B=jt.B+jt.C,H=[],Z=Y;Z<=D;Z+=30)H.push(Z);var nt=new li;H.forEach(function(qe,di){var Rr=J(Ot(qe)+B),ln=-O(qe);di?nt.lineTo(Rr,ln):nt.moveTo(Rr,ln)}),nt.lineTo(J(xe),-O(D)),nt.lineTo(J(xe),-O(Y));var ht=ct.meadow.clone();ht.repeat.set(1/900,1/900),ht.needsUpdate=!0,Q([nt],re("#ffffff",{map:ht}),-.6);var ut=[-1800,-900,-420,-180,-70,-20,0,12,24,34,40,46,54,64,76,88,100,112,124,136,146,153,158,160],Ct=[],Pt=[],It=[],Ht=[],ne=new de,Tt=Qn(77),ae=new de("#e8d6a6"),Ne=new de("#c9b78c"),Ve=new de("#5f8c8a"),Oe=new de("#c4a273"),dt=new de("#7f8d52"),pe=new de("#8aa35b");H.forEach(function(qe){var di=Ot(qe),Rr=Math.sin(qe/37)*.5+Math.sin(qe/13.7+1.3)*.5;ut.forEach(function(ln){var ia=Ze(ln);if(ln>jt.B&&ln<B&&(ia+=Rr*2.2*Math.sin(Math.PI*(ln-jt.B)/jt.C)),Ct.push(J(di+ln),ia,O(qe)),It.push((di+ln)/60,qe/60),ln<-60)ne.copy(Ve).lerp(Ne,Math.max(0,(ln+900)/840)*.6);else if(ln<jt.B*.62)ne.copy(Ne).lerp(ae,Math.max(0,(ln+60)/(60+jt.B*.62)));else if(ln<jt.B+4)ne.copy(ae);else if(ln<B-4){var Rp=(ln-jt.B)/jt.C,Cp=Math.sin(ln*.9+qe*.004)*.5+.5;ne.copy(Oe).lerp(dt,Rp>.78?.75:.12+.2*Cp+(Tt()-.5)*.15)}else ne.copy(pe);Pt.push(ne.r,ne.g,ne.b)})});for(var Zt=ut.length,_e=0;_e<H.length-1;_e++)for(var ve=0;ve<Zt-1;ve++){var ye=_e*Zt+ve,Te=ye+1,kt=ye+Zt,te=kt+1;Ht.push(ye,kt,Te,Te,kt,te)}var Kt=new Qe;if(Kt.setAttribute("position",new ue(Ct,3)),Kt.setAttribute("color",new ue(Pt,3)),Kt.setAttribute("uv",new ue(It,2)),Kt.setIndex(Ht),Kt.computeVertexNormals(),Kt.attributes.normal.getY(0)<0){for(var Ae=0;Ae<Ht.length;Ae+=3){var hn=Ht[Ae+1];Ht[Ae+1]=Ht[Ae+2],Ht[Ae+2]=hn}Kt.setIndex(Ht),Kt.computeVertexNormals()}ct.terr=ct.terr||me(256,256,lt("#ffffff",.12,6e3,1.8,41),1,1);var an=new Ce(Kt,re("#ffffff",{vertexColors:!0,map:ct.terr}));an.receiveShadow=!0,M.add(an);var wn=me(256,256,function(qe,di,Rr){qe.fillStyle="#ffffff",qe.fillRect(0,0,di,Rr);for(var ln=Qn(5),ia=0;ia<140;ia++)qe.fillStyle="rgba(255,255,255,"+(.25+ln()*.3)+")",qe.globalAlpha=1,qe.fillStyle=ln()<.5?"rgba(210,235,245,.55)":"rgba(150,190,210,.35)",qe.fillRect(ln()*di,ln()*Rr,10+ln()*40,1.5+ln()*2)},1/140,1/140),gn=new Ln(14e3,D-Y);gn.rotateX(-Math.PI/2);for(var Kn=gn.attributes.uv,kn=0;kn<Kn.count;kn++)Kn.setXY(kn,Kn.getX(kn)*14e3,Kn.getY(kn)*(D-Y));var Un=new Ce(gn,re("#2a7fb0",{map:wn,transparent:!0,opacity:.84,roughness:.32,metalness:.05,envMapIntensity:.9,depthWrite:!1}));Un.position.set(J(Ot(400)-7e3+20),-jt.H-.5,O((Y+D)/2)),Un.renderOrder=2,M.add(Un);for(var rr=[],Eo=jt.B*.58,Xn=Y;Xn<D;Xn+=30){var Ii=Ot(Xn)+Eo,ss=Ot(Xn+30)+Eo,as=2.2+Math.sin(Xn/50)*1.2,Re=-jt.H-.25;rr.push(J(Ii-as),Re,O(Xn),J(ss-as),Re,O(Xn+30),J(ss+1),Re,O(Xn+30),J(Ii-as),Re,O(Xn),J(ss+1),Re,O(Xn+30),J(Ii+1),Re,O(Xn))}var $n=new Qe;$n.setAttribute("position",new ue(rr,3)),$n.computeVertexNormals();var Vi=new Ce($n,re("#ffffff",{transparent:!0,opacity:.7,side:Me,depthWrite:!1}));Vi.renderOrder=3,M.add(Vi)}function Bt(w){var B={gold:["#c4ab6c","rgba(255,236,170,.35)","rgba(120,90,30,.18)"],yellow:["#c9b964","rgba(255,240,150,.4)","rgba(110,95,30,.35)"],green:["#86a05c","rgba(170,200,110,.35)","rgba(40,70,30,.25)"],light:["#a2b67c","rgba(220,235,170,.4)","rgba(90,120,60,.2)"],flower:["#9b89c2","rgba(200,185,235,.45)","rgba(90,110,60,.45)"],steppe:["#b0a97e","rgba(230,220,170,.35)","rgba(110,110,70,.3)"],dry:["#a9ad6c"],bloom:["#93a85c"],bloom2:["#8fa65f"]}[w],H=B.length<2;return me(256,256,lt(B[0],.12,4e3,1.6,w.length*7,function(Z,nt,ht,ut){if(H)for(var Ct=0;Ct<(w==="dry"?900:1500);Ct++){Z.fillStyle=w==="dry"?["rgba(214,200,140,.55)","rgba(120,130,70,.4)"][Ct%2]:w==="bloom"?["rgba(238,205,70,.9)","rgba(250,232,150,.8)","rgba(110,135,65,.5)"][Ct%3]:["rgba(163,140,196,.85)","rgba(240,236,246,.8)","rgba(110,135,65,.5)"][Ct%3];var Pt=1.5+ut()*2.5;Z.fillRect(ut()*nt,ut()*ht,Pt,Pt)}else for(var It=0;It<ht;It+=8)Z.fillStyle=B[1],Z.fillRect(0,It,nt,3),Z.fillStyle=B[2],Z.fillRect(0,It+4,nt,2);if(w==="yellow"||w==="flower")for(var Ht=0;Ht<900;Ht++)Z.fillStyle=w==="yellow"?"rgba(95,70,20,.55)":"rgba(250,245,255,.5)",Z.fillRect(ut()*nt,Math.floor(ut()*ht/8)*8+1,2,2);if(w==="steppe")for(var ne=0;ne<400;ne++)Z.fillStyle=ut()<.5?"rgba(120,130,70,.5)":"rgba(240,230,190,.4)",Z.fillRect(ut()*nt,ut()*ht,3,3)}),1/150,1/150)}function Rt(w){var B={};w.fields.forEach(function(Z){Z.c||(B[Z.k]=B[Z.k]||[]).push(A(Z.o))});var H={};w.fields.forEach(function(Z){if(!Z.c)return;var nt=H[Z.k]=H[Z.k]||{p:[],c:[],u:[]},ht=[[0,.9],[.5,.8],[.8,.35],[1,0]],ut=Z.o.length;function Ct(Ht,ne){var Tt=Z.o[Ht%ut],ae=Z.c[0]+(Tt[0]-Z.c[0])*ne[0],Ne=Z.c[1]+(Tt[1]-Z.c[1])*ne[0];nt.p.push(J(ae),-.4,O(Ne)),nt.c.push(1,1,1,ne[1]),nt.u.push(ae,Ne)}for(var Pt=0;Pt<ut;Pt++)for(var It=0;It<3;It++)Ct(Pt+1,ht[It+1]),Ct(Pt,ht[It+1]),Ct(Pt,ht[It]),It&&(Ct(Pt+1,ht[It]),Ct(Pt+1,ht[It+1]),Ct(Pt,ht[It]))}),Object.keys(H).forEach(function(Z){for(var nt=H[Z],ht=new Qe,ut=[],Ct=0;Ct<nt.p.length/3;Ct++)ut.push(0,1,0);ht.setAttribute("position",new ue(nt.p,3)),ht.setAttribute("normal",new ue(ut,3)),ht.setAttribute("color",new ue(nt.c,4)),ht.setAttribute("uv",new ue(nt.u,2));var Pt=new Ce(ht,re("#ffffff",{map:Bt(Z),vertexColors:!0,transparent:!0,depthWrite:!1,side:Me}));Pt.receiveShadow=!0,M.add(Pt)}),Object.keys(B).forEach(function(Z){Q(B[Z],re("#ffffff",{map:Bt(Z)}),-.25)})}function Yt(w){var B=w.descent;if(B){var H=Ot(B.y),Z=B.x0-H,nt=B.x1-H,ht=30,ut=(Z-nt)/ht,Ct=new Pn(ut+.6,2.2,B.w);Ct.translate(0,-1.1,0);var Pt=new _n(Ct,re("#e9e5dc",{roughness:.8}),ht),It=new Pn(ut+.6,4.5,1.4);It.translate(0,.6,0);for(var Ht=new _n(It,re("#cfcac0"),ht*2),ne=new rn,Tt=0;Tt<ht;Tt++){var ae=Z-(Tt+.5)*ut,Ne=Ze(ae)+.9;ne.position.set(J(H+ae),Ne,O(B.y)),ne.rotation.set(0,0,0),ne.updateMatrix(),Pt.setMatrixAt(Tt,ne.matrix),[-1,1].forEach(function(Ve,Oe){ne.position.set(J(H+ae),Ne,O(B.y+Ve*(B.w/2+.7))),ne.updateMatrix(),Ht.setMatrixAt(Tt*2+Oe,ne.matrix)})}Pt.castShadow=Pt.receiveShadow=Ht.castShadow=!0,M.add(Pt),M.add(Ht),Wt("sea-descent",Pt),Pt.userData={id:"sea-descent"}}}function $t(w){var B=Qn(21);function H(kt){for(var te=[],Kt=0;Kt<kt;Kt++){var Ae=.5+B()*.32,hn=new Fa(Ae,1);hn.deleteAttribute("normal"),hn.deleteAttribute("uv"),hn=sp(hn),hn.translate((B()-.5)*.75,(B()-.35)*.6,(B()-.5)*.75),te.push(hn)}for(var an=Mr(te),wn=an.attributes.position,gn=0;gn<wn.count;gn++){var Kn=wn.getX(gn),kn=wn.getY(gn),Un=wn.getZ(gn),rr=1+.09*Math.sin(Kn*9.1+kn*4.3)*Math.cos(Un*7.7-kn*3.1);wn.setXYZ(gn,Kn*rr,kn*rr,Un*rr)}return an.computeVertexNormals(),an}function Z(){return Mr([new dr(.45,.42,8).translate(0,.5,0),new dr(.38,.36,8).translate(0,.68,0),new dr(.28,.3,8).translate(0,.84,0),new dr(.15,.22,7).translate(0,.98,0)])}var nt=w.trees,ht=nt.filter(function(kt){return!kt[3]}),ut=["#5b8a3c","#679343","#507a35","#73a049","#4a6f31","#60893d"],Ct=nt.filter(function(kt){return kt[3]===1}),Pt=nt.filter(function(kt){return kt[3]===2||kt[3]===4}),It=nt.filter(function(kt){return kt[3]===3}),Ht=Ct.filter(function(kt,te){return te%10>-1}),ne=Ct.filter(function(kt,te){return te%10<0}),Tt=new rn,ae=new de,Ne=new ji(.5,.75,1,6);Ne.translate(0,.5,0);var Ve=new _n(Ne,re("#5a4431"),nt.length-Pt.length),Oe=new _n(H(5),re("#ffffff",{roughness:.95}),ht.length),dt=new _n(H(2),re("#ffffff",{roughness:.95}),ne.length),pe=new _n(Z(),re("#ffffff",{roughness:.95,flatShading:!0}),Ht.length),Zt=["#2f4a29","#35522d","#2b4426","#3b5a31","#314d2b"],_e=0;ht.forEach(function(kt,te){var Kt=kt[2]*1.25,Ae=6+Kt*.7;Tt.position.set(J(kt[0]),Lt(kt[0],kt[1]),O(kt[1])),Tt.rotation.set(0,te*1.7,0),Tt.scale.set(Kt*.12,Ae,Kt*.12),Tt.updateMatrix(),Ve.setMatrixAt(_e++,Tt.matrix),Tt.position.y+=Ae+Kt*.7,Tt.scale.set(Kt,Kt*1.05,Kt),Tt.updateMatrix(),Oe.setMatrixAt(te,Tt.matrix),Oe.setColorAt(te,ae.set(ut[te*7%ut.length]))}),ne.forEach(function(kt,te){var Kt=19+kt[2]*2.3,Ae=6.4+kt[2]*.6;Tt.position.set(J(kt[0]),Lt(kt[0],kt[1]),O(kt[1])),Tt.rotation.set(0,te*2.3,0),Tt.scale.set(Ae*.09,Kt*.86,Ae*.09),Tt.updateMatrix(),Ve.setMatrixAt(_e++,Tt.matrix),Tt.position.y+=Kt-Ae*.5,Tt.scale.set(Ae,Ae*.8,Ae),Tt.updateMatrix(),dt.setMatrixAt(te,Tt.matrix),dt.setColorAt(te,ae.set(Zt[te*3%Zt.length]))}),Ht.forEach(function(kt,te){var Kt=22+kt[2]*3,Ae=kt[2]*1.6;Tt.position.set(J(kt[0]),Lt(kt[0],kt[1]),O(kt[1])),Tt.rotation.set(0,te*2.1,0),Tt.scale.set(Ae*.07,Kt*.5,Ae*.07),Tt.updateMatrix(),Ve.setMatrixAt(_e++,Tt.matrix),Tt.position.y+=-Kt*.12,Tt.scale.set(Ae,Kt,Ae),Tt.updateMatrix(),pe.setMatrixAt(te,Tt.matrix),pe.setColorAt(te,ae.set(Zt[te*5%Zt.length]))});var ve=new _n(H(3),re("#ffffff",{roughness:1}),Pt.length),ye=["#6f7f45","#7a8a4c","#5f7140","#86915a","#687a3f","#6f7f45","#7a8a4c","#b98ac4","#86915a","#e2c24c","#5f7140","#d8625a"];Pt.forEach(function(kt,te){var Kt=kt[2]*1.25;Tt.position.set(J(kt[0]),(kt[4]===void 0?Lt(kt[0],kt[1]):kt[4])+Kt*.42,O(kt[1])),Tt.rotation.set(0,te*1.3,0),Tt.scale.set(Kt,Kt*.72,Kt),Tt.updateMatrix(),ve.setMatrixAt(te,Tt.matrix),ve.setColorAt(te,ae.set(kt[3]===4?ut[te%ut.length]:ye[te*3%ye.length]))});var Te=new _n(H(4),re("#ffffff",{roughness:.95}),It.length);It.forEach(function(kt,te){var Kt=kt[2]*1.1,Ae=8;Tt.position.set(J(kt[0]),Lt(kt[0],kt[1]),O(kt[1])),Tt.rotation.set(0,te*2.7,0),Tt.scale.set(Kt*.1,Ae,Kt*.1),Tt.updateMatrix(),Ve.setMatrixAt(_e++,Tt.matrix),Tt.position.y+=Ae+Kt*1.9,Tt.scale.set(Kt*.62,Kt*2.5,Kt*.62),Tt.updateMatrix(),Te.setMatrixAt(te,Tt.matrix),Te.setColorAt(te,ae.set(ut[te*5%ut.length]))}),[Ve,Oe,dt,pe,ve,Te].forEach(function(kt){kt.castShadow=!0,kt.receiveShadow=!0,M.add(kt)})}function Et(w){if(!w.cars.length)return;function B(Zt,_e,ve){var ye=new li;Zt.forEach(function(kt,te){te?ye.lineTo(kt[0],kt[1]):ye.moveTo(kt[0],kt[1])});var Te=new Ds(ye,{depth:_e,bevelEnabled:!!ve,bevelThickness:.8,bevelSize:.7,bevelSegments:2});return Te.translate(0,0,-_e/2),Te}function H(){var Zt=new li;Zt.moveTo(-13.2,1.5),[-8.4,8.4].forEach(function(ve){for(var ye=0;ye<=6;ye++){var Te=Math.PI-ye*Math.PI/6;Zt.lineTo(ve+3*Math.cos(Te),1.5+3*Math.sin(Te))}}),[[13.2,1.5],[13.7,2.8],[13.5,4.5],[12.3,5.5],[6.6,6.3],[-8,6.6],[-12.7,6.4],[-13.6,5.2],[-13.7,2.6]].forEach(function(ve){Zt.lineTo(ve[0],ve[1])});var _e=new Ds(Zt,{depth:9.6,bevelEnabled:!0,bevelThickness:.7,bevelSize:.5,bevelSegments:1});return _e.translate(0,0,-4.8),_e}function Z(Zt){var _e=[],ve=[],ye=[],Te=[],kt=new de;Zt.forEach(function(Kt){var Ae=[Kt[1][0]-Kt[0][0],Kt[1][1]-Kt[0][1],Kt[1][2]-Kt[0][2]],hn=[Kt[2][0]-Kt[0][0],Kt[2][1]-Kt[0][1],Kt[2][2]-Kt[0][2]],an=[Ae[1]*hn[2]-Ae[2]*hn[1],Ae[2]*hn[0]-Ae[0]*hn[2],Ae[0]*hn[1]-Ae[1]*hn[0]],wn=Math.hypot(an[0],an[1],an[2])||1;kt.set(Kt[4]||"#ffffff"),[0,1,2,0,2,3].forEach(function(gn){_e.push(Kt[gn][0],Kt[gn][1],Kt[gn][2]),ve.push(an[0]/wn,an[1]/wn,an[2]/wn),ye.push(0,0),Te.push(kt.r,kt.g,kt.b)})});var te=new Qe;return te.setAttribute("position",new ue(_e,3)),te.setAttribute("normal",new ue(ve,3)),te.setAttribute("uv",new ue(ye,2)),Zt[0][4]&&te.setAttribute("color",new ue(Te,3)),te}function nt(Zt,_e,ve,ye,Te,kt,te,Kt){var Ae=[_e,ve,ye],hn=[_e,ve,-ye],an=[Zt,ve,-ye],wn=[Zt,ve,ye],gn=[kt,te,Kt],Kn=[kt,te,-Kt],kn=[Te,te,-Kt],Un=[Te,te,Kt];return[[Ae,hn,Kn,gn],[hn,an,kn,Kn],[an,wn,Un,kn],[wn,Ae,gn,Un],[gn,Kn,kn,Un]]}function ht(Zt,_e,ve,ye,Te){var kt=[[Zt,6.3,Te*5.03],[_e,6.3,Te*5.03],[ye,9.6,Te*4.13],[ve,9.6,Te*4.13]];return Te>0?kt:[kt[1],kt[0],kt[3],kt[2]]}var ut=[];[1,-1].forEach(function(Zt){ut.push(ht(-9.7,-7.6,-6.2,-5.3,Zt),ht(-2.3,-1.6,-2.1,-1.5,Zt),ht(6.6,7.2,1.3,1.9,Zt))});var Ct=Mr([H(),Z(nt(-6.3,2,9.5,4.2,-5.9,1.6,9.95,3.9).concat(ut))]),Pt=Z(nt(-9.6,7.1,6.3,4.95,-6.1,1.8,9.6,4.05)),It=Mr([[-8.4,-4.7],[8.4,-4.7],[-8.4,4.7],[8.4,4.7]].map(function(Zt){return new ji(2.3,2.3,1.7,10).rotateX(Math.PI/2).translate(Zt[0],2.3,Zt[1]).toNonIndexed()}));function Ht(Zt,_e,ve,ye,Te,kt,te){var Kt=[[Zt,_e,Te],[Zt,_e,ye],[Zt,ve,ye],[Zt,ve,Te],kt];return te>0?Kt:[Kt[1],Kt[0],Kt[3],Kt[2],kt]}var ne=[Ht(14.28,3.7,4.7,2.5,4.9,"#fbfbf3",1),Ht(14.28,3.7,4.7,-4.9,-2.5,"#fbfbf3",1),Ht(14.28,2.3,3.4,-2.6,2.6,"#23272b",1),Ht(-14.28,4.4,5.5,2.7,4.9,"#b3211b",-1),Ht(-14.28,4.4,5.5,-4.9,-2.7,"#b3211b",-1),Ht(-14.28,3,4,-1.7,1.7,"#eef0f0",-1)];[[-8.4,1],[8.4,1],[-8.4,-1],[8.4,-1]].forEach(function(Zt){for(var _e=0;_e<3;_e++){var ve=_e*Math.PI/3,ye=1.35,Te=Zt[1]*5.6,kt=function(Kt){return[Zt[0]+ye*Math.cos(Kt),2.3+ye*Math.sin(Kt),Te]},te=[[Zt[0],2.3,Te],kt(ve*2),kt(ve*2+Math.PI/3),kt(ve*2+2*Math.PI/3),"#aab0b5"];ne.push(Zt[1]>0?te:[te[0],te[3],te[2],te[1],te[4]])}});var Tt=["#f2f2f0","#2b2f33","#a7adb3","#c8ccd0","#a8312a","#2f4f78"],ae=new _n(Ct,re("#ffffff",{roughness:.36,metalness:.22}),w.cars.length),Ne=new _n(Pt,re("#232d35",{roughness:.12,metalness:.45,envMapIntensity:1.2}),w.cars.length),Ve=new _n(It,re("#1b1d20"),w.cars.length),Oe=new _n(Z(ne),re("#ffffff",{vertexColors:!0,roughness:.4}),w.cars.length),dt=new rn,pe=new de;w.cars.forEach(function(Zt,_e){dt.position.set(J(Zt[0]),Lt(Zt[0],Zt[1])+.4,O(Zt[1])),dt.rotation.set(0,-Zt[2],0),dt.scale.set(.74,.8,.76);var ve=Math.cos(Zt[2]),ye=Math.sin(Zt[2]);dt.rotation.z=Math.atan2(Lt(Zt[0]+ve*8,Zt[1]+ye*8)-Lt(Zt[0]-ve*8,Zt[1]-ye*8),16),dt.rotation.order="YXZ",dt.updateMatrix(),ae.setMatrixAt(_e,dt.matrix),Ne.setMatrixAt(_e,dt.matrix),Ve.setMatrixAt(_e,dt.matrix),Oe.setMatrixAt(_e,dt.matrix),ae.setColorAt(_e,pe.set(Tt[Zt[3]]))}),[ae,Ne,Ve].forEach(function(Zt){Zt.castShadow=!0,M.add(Zt)}),M.add(Oe)}function At(w,B){for(var H=0,Z=0,nt=0,ht=0,ut=w.length;ht<ut;ht++){var Ct=w[ht],Pt=w[(ht+1)%ut],It=Ct[0]*Pt[1]-Pt[0]*Ct[1];H+=It,Z+=(Ct[0]+Pt[0])*It,nt+=(Ct[1]+Pt[1])*It}return Math.abs(H)<1e-6?(Z=w[0][0],nt=w[0][1]):(Z/=3*H,nt/=3*H),new rt(J(Z),B,O(nt))}function Wt(w,B){(W[w]=W[w]||[]).push(B),ft.push(B)}var st=0,bt=0,Mt=0,Vt=0;function Ft(){return{w:r.clientWidth,h:r.clientHeight}}var Xt=new rt(1e9,0,0),fe=new rt(1e9,0,0),Le=0,zt=0,ge;function De(){var w=Ft(),B=tn?tn.to.p:T.position,H=B.distanceTo(Xt)<2,Z=B.distanceTo(fe)<2;x.setSize(w.w,w.h,!1),T.aspect=w.w/w.h,We(),it=!0,Le&&(Le!==w.w||Math.abs(zt-w.h)>40)&&(H&&!g&&(tn=null,oo(js(Ri()))),!g&&(Z||pn())&&(tn&&(R.target.copy(tn.to.t),T.position.copy(tn.to.p),tn=null,R.update()),T.updateMatrixWorld(),en()),clearTimeout(ge),ge=setTimeout(function(){g&&(Vt=Math.max(0,ke()-56),bt=u.matches?0:s.offsetWidth+32,Ee(g),it=!0)},250)),Le=w.w,zt=w.h}function Qt(w,B){var H=Ft();T.aspect=H.w/H.h,w>.5||B>.5?T.setViewOffset(H.w+w,H.h+B,w,B,H.w,H.h):T.clearViewOffset(),T.zoom=H.h/(H.h+(B>.5?B:0)),T.updateProjectionMatrix()}function We(){Qt(st,Mt)}var vn=Dn.degToRad(15.5),fi=.8,zi=new rt(Math.sin(fi)*Math.sin(vn),Math.cos(fi),Math.sin(fi)*Math.cos(vn)),Kr=-1400,so=3560;function $r(w,B,H,Z,nt){return{target:new rt(w,0,B),dist:H,dir:new rt(Math.sin(nt)*Math.sin(Z),Math.cos(nt),Math.sin(nt)*Math.cos(Z))}}function ao(){var w=Ft(),B=w.w-bt;if(u.matches&&w.w<w.h*1.3)return $r(300,100,4400,1.42,1.02);if(p.matches&&w.w/w.h<1.9)return $r(280,60,4100,1.08,1.03);var H=B/w.h,Z=Math.tan(Dn.degToRad(T.fov/2)),nt=(so-Kr)/2,ht=(nt+40)/(Z*H),ut=620/Z;return{target:new rt(J((Kr+so)/2),0,-40),dist:Math.min(R.maxDistance,Math.max(ht,ut))}}var ki=["b31","b33","b35","b37","b21","cottages","b41","b43","b45"],qr=null,Sr=null;function Ks(){return Sr||(Sr=[],["b31","b45"].forEach(function(w){(W[w]||[]).forEach(function(B){if(!(B.isInstancedMesh||!B.geometry||!B.geometry.attributes.position)){B.geometry.boundingBox||B.geometry.computeBoundingBox(),B.updateWorldMatrix(!0,!1);for(var H=B.geometry.boundingBox,Z=0;Z<8;Z++)Sr.push(new rt(Z&1?H.max.x:H.min.x,Z&2?H.max.y:H.min.y,Z&4?H.max.z:H.min.z).applyMatrix4(B.matrixWorld))}})})),Sr}function Er(w){var B=Ft(),H=[1e9,-1e9,1e9,-1e9],Z=qr||(qr=new On(T.fov,1,10,16e3));Z.aspect=B.w/B.h,Z.updateProjectionMatrix(),Z.position.copy(w.target).addScaledVector(w.dir||zi,w.dist),Z.lookAt(w.target),Z.updateMatrixWorld();function nt(ht,ut){we.copy(ht).project(Z);var Ct=(we.x*.5+.5)*B.w-bt/2,Pt=(.5-we.y*.5)*B.h;H=[Math.min(H[0],Ct-ut),Math.max(H[1],Ct+ut),Math.min(H[2],Pt-ut),Math.max(H[3],Pt+ut)]}return ki.forEach(function(ht){I[ht]&&nt(I[ht],14)}),Ks().forEach(function(ht){nt(ht,0)}),H}function $s(w){var B=Ft(),H=Er(w);return H[0]>0&&H[1]<B.w-bt&&H[2]>0&&H[3]<B.h}function qs(w,B,H,Z,nt){var ht=Ft(),ut={target:new rt(-100,0,0),dist:4e3,dir:w},Ct=Math.hypot(w.x,w.z),Pt,It,Ht,ne;nt=Math.max(nt,Z+60);for(var Tt=0;Tt<16;Tt++)Pt=Er(ut),ut.dist=Dn.clamp(ut.dist*(1+(Math.max((Pt[1]-Pt[0])/(H-B),(Pt[3]-Pt[2])/(nt-Z))-1)*.7),1500,R.maxDistance),It=2*ut.dist*Math.tan(Dn.degToRad(T.fov/2))/ht.h,Ht=(Pt[0]+Pt[1]-B-H)/2*It*.8,ne=(Pt[2]+Pt[3]-Z-nt)/2*It/Math.max(.35,w.y)*.6,ut.target.x+=(w.z*Ht+w.x*ne)/Ct,ut.target.z+=(w.z*ne-w.x*Ht)/Ct;return ut}function Ri(){for(var w=Ft(),B=w.w-bt,H=u.matches,Z=H?12:24,nt=ao(),ht=nt.dist,ut=1;ut<1.2;ut+=.03)if(nt.dist=Math.min(R.maxDistance,ht*ut),$s(nt))return nt;return w.w>w.h&&(nt=qs(zi,Z,B-Z,70,w.h-80),$s(nt))?nt:qs($r(0,0,1,H?1.45:1.42,H?1.05:1.08).dir,Z,B-Z,H?192:212,w.h-72)}function js(w){return Xt.copy(w.target).addScaledVector(w.dir||zi,w.dist),w}function Qs(){var w=js(Ri());pt(w.target,w.dist,w.dir||zi)}function ta(){v({fit:!0}),Qs()}function oo(w){R.target.copy(w.target),T.position.copy(w.target).addScaledVector(w.dir||zi,w.dist),T.lookAt(w.target),R.update(),it=!0}var tn=null,lo=104,co=1.25;function F(w){return Math.min(co,Math.acos(Math.min(1,lo/w)))}function ot(w,B){var H=Math.min(1,lo/B),Z=Math.hypot(w.x,w.z);if(w.y>=H||!Z)return w;var nt=Math.sqrt(1-H*H)/Z;return w.set(w.x*nt,H,w.z*nt)}function xt(w){var B=1e9;Object.keys(z.houses).forEach(function(Z){var nt=z.houses[Z],ht=w.x-J(nt.c[0]),ut=w.z-O(nt.c[1]),Ct=Math.cos(nt.ang),Pt=Math.sin(nt.ang);B=Math.min(B,Math.hypot(Math.max(0,Math.abs(ht*Ct+ut*Pt)-nt.len/2),Math.max(0,Math.abs(ut*Ct-ht*Pt)-nt.wid/2)))});var H=Dn.clamp(1-B/45,0,1);return 160+110*H*H*(3-2*H)}function pt(w,B,H){B=Math.max(B,xt(w));var Z=ot((H||T.position.clone().sub(R.target)).clone().normalize(),B),nt={t:R.target.clone(),p:T.position.clone()},ht={t:w.clone(),p:w.clone().addScaledVector(Z,B)};if(n){R.target.copy(ht.t),T.position.copy(ht.p),R.update(),it=!0;return}tn={from:nt,to:ht,t0:performance.now(),dur:950}}function _t(w){return w<.5?4*w*w*w:1-Math.pow(-2*w+2,3)/2}function qt(){var w=R.target,B=Dn.clamp(w.x,J(-1900),J(4300)),H=Dn.clamp(w.z,-1300,1500);if(B!==w.x||H!==w.z||w.y!==0){var Z=new rt(B-w.x,-w.y,H-w.z);w.add(Z),T.position.add(Z)}}function oe(w){var B=new ai;return(W[w]||[]).forEach(function(H){B.expandByObject(H)}),B}var Jt={trampoline:[.1,.62],swings:[.1,.5],green:[.1,.5],"pool-eco":[.1,.5],"np-locker":[3.25,.95],beauty:[3.25,1.05],cosmetic:[3.25,1.05],b37:[.1,.72],cottages:[.1,.7],pool:[.1,.55],kids2:[.1,.55],bbq:[.1,.5],dogs:[.1,.5],sport:[.1,.6],rest43:[.1,.55],cafe:[.1,.75]};function ee(w){var B=oe(w),H={"sea-descent":[1.35,1,800,-300],sea:[1.15,1.08,760,0]}[w];if(H&&I[w]){pt(new rt(I[w].x+H[3],0,I[w].z),H[2],new rt(Math.sin(H[1])*Math.sin(H[0]),Math.cos(H[1]),Math.sin(H[1])*Math.cos(H[0])));return}if(B.isEmpty()){if(I[w])var Z=Jt[w];pt(new rt(I[w].x,0,I[w].z),Z?340:520,Z&&new rt(Math.sin(Z[1])*Math.sin(Z[0]),Math.cos(Z[1]),Math.sin(Z[1])*Math.cos(Z[0])));return}var nt=B.getCenter(new rt);nt.y=0;var ht=B.getSize(new rt),ut=Jt[w],Ct=Dn.clamp(Math.max(ht.x,ht.z)*2.4+(ut?220:260),ut?300:380,1500);pt(nt,Ct,ut&&new rt(Math.sin(ut[1])*Math.sin(ut[0]),Math.cos(ut[1]),Math.sin(ut[1])*Math.cos(ut[0])))}function he(w){var B=l.filter(function(Z){return Z.getAttribute("data-gp-open")===w})[0],H=B&&B.querySelector(".gp-pin__name");return Math.max(40,H?(44+H.scrollWidth)/2+8:0)}function Ee(w){var B=I[w],H=Ft(),Z=bt,nt=he(w);if(B){Qt(Z,Vt),we.copy(B).project(T);var ht=(we.x*.5+.5)*H.w,ut=(-we.y*.5+.5)*H.h;We(),(ht<nt||ht>H.w-Z-Math.max(nt,Z?90:40)||ut<40||ut>H.h-Vt-40)&&pt(new rt(B.x,0,B.z),T.position.distanceTo(R.target))}}function ze(){var w=document.querySelector(".header");return(w?w.offsetHeight:60)+8}function se(w){Math.abs(w)>1&&window.scrollBy({top:w,behavior:n?"auto":"smooth"})}function ke(){if(document.fullscreenElement)return 0;var w=ze();if(!u.matches){var B=s.getBoundingClientRect().top;return se(B<w?B-w:Math.max(0,B+72-window.innerHeight)),0}var H=r.getBoundingClientRect(),Z=window.innerHeight-10-s.offsetHeight,nt=H.top;return Math.min(H.bottom,Z)-Math.max(nt,w)<Math.min(H.height,Z-w)-4&&(se(nt-w),nt=w),Math.max(0,Math.min(H.height-90,nt+H.height-Z))}function pn(){return y==="all"||y==="infra"?!1:(T.updateMatrixWorld(),!Object.keys(E).filter(Gi).some(function(w){return I[w]?(we.copy(I[w]).project(T),we.z<1&&Math.abs(we.x)<1&&Math.abs(we.y)<1):!1}))}function en(){y!=="all"&&y!=="infra"&&Ke(Object.keys(E).filter(Gi))}function Ke(w){var B=Ft(),H=w.map(function(Ht){return I[Ht]}).filter(Boolean),Z=new rt(1e9,0,1e9),nt=new rt(-1e9,0,-1e9),ht,ut,Ct,Pt=Ri().dir||zi;if(!H.length)return;function It(Ht,ne){return H.every(function(Tt){we.copy(Tt).project(Ht);var ae=(we.x*.5+.5)*B.w,Ne=(-we.y*.5+.5)*B.h;return we.z<1&&ae>ne&&ae<B.w-ne&&Ne>ne&&Ne<B.h-ne})}if(fe.copy(tn?tn.to.p:T.position),!It(T,24)){for(H.forEach(function(Ht){Z.x=Math.min(Z.x,Ht.x),Z.z=Math.min(Z.z,Ht.z),nt.x=Math.max(nt.x,Ht.x),nt.z=Math.max(nt.z,Ht.z)}),ht=Z.clone().add(nt).multiplyScalar(.5),ut=T.clone(),ut.clearViewOffset(),ut.zoom=1,ut.aspect=B.w/B.h,ut.updateProjectionMatrix(),Ct=520;Ct<R.maxDistance&&(ut.position.copy(ht).addScaledVector(Pt,Ct),ut.lookAt(ht),ut.updateMatrixWorld(),!It(ut,62));Ct*=1.06);Ct=Math.min(Ct,R.maxDistance),fe.copy(ht).addScaledVector(Pt,Ct),pt(ht,Ct,Pt)}}function xn(w){var B=tn?tn.to.t:R.target,H=tn?tn.to.p:T.position,Z=H.clone().sub(B),nt=Dn.clamp(Z.length()*w,R.minDistance,R.maxDistance),ht=B.clone();g&&I[g]&&w<1&&ht.lerp(we.set(I[g].x,0,I[g].z),1-nt/Z.length()),pt(ht,nt,Z.normalize())}var le=1300,we=new rt,Ye=["sea","m33","portovyk","sea-descent","ext-centre","ext-school","ext-hospital","ext-kinder","ext-pharmacy","ext-np","ext-bank","ext-ukrposhta","ext-magic"],xi=[[0,0],[0,-26],[.18,0],[-.18,0],[0,-50],[.36,0],[-.36,0],[.2,-30],[-.2,-30]],Mn=[[0,0],[0,20],[0,-20],[30,0],[-30,0],[0,38],[0,-38],[56,0],[-56,0],[40,30],[-40,30],[40,-30],[-40,-30],[0,60],[0,-60],[70,24],[-70,24],[84,0],[-84,0],[84,40],[-84,40],[84,-40],[-84,-40],[0,80],[0,-80],[60,60],[-60,60],[60,-60],[-60,-60],[112,0],[-112,0],[112,40],[-112,40],[112,-40],[-112,-40],[0,104],[0,-104]];(function(){var w=[],B,H;for(B=-72;B<=72;B+=9)for(H=-72;H<=72;H+=9)w.push([B,H]);for(B=-168;B<=168;B+=21)for(H=-120;H<=120;H+=20)w.push([B,H]);Mn=Mn.concat(w.sort(function(Z,nt){return Math.hypot(Z[0],Z[1])-Math.hypot(nt[0],nt[1])}))})();function wr(w){var B=w.classList,H=i.classList;return!B.contains("gp-pin--infra")||B.contains("is-active")||H.contains("is-detail")||H.contains("is-infra")}function zn(w){var B=performance.now(),H=w.className;return(w._c!==H||!(B-w._t<250))&&(w._bw=w.offsetWidth,w._bh=w.offsetHeight,w._c=H,w._t=B),w}var Ci=0,Ge=[];function En(w){return performance.now()-Ci>250&&(Ge=[],Ci=performance.now(),e(".gp__controls, .gp__legend, .gp-switch",i).forEach(function(B){var H=B.getBoundingClientRect();H.width&&Ge.push([H.left-w.left,H.top-w.top,H.right-w.left,H.bottom-w.top])})),Ge}var Nn=document.createElementNS("http://www.w3.org/2000/svg","svg"),$e=["",""],mn=[0,0,0].map(function(){return Nn.appendChild(document.createElementNS(Nn.namespaceURI,"path"))});Nn.setAttribute("class","gp__leads"),Nn.setAttribute("aria-hidden","true"),(function(w){w.insertBefore(Nn,w.firstChild)})(t(".gp__pins",i));function Wn(w){var B=w.x0-w.x,H=w.y0-w.y,Z=Math.hypot(B,H)||1,nt=Math.min(w.w/2/(Math.abs(B)/Z+1e-6),w.h/2/(Math.abs(H)/Z+1e-6)),ht=!w.gone&&Z-nt>5&&!w.alts&&!w.el.classList.contains("gp-pin--far");w.el._lead=ht?Z:0,ht&&($e[0]+="M"+w.x.toFixed(1)+" "+w.y.toFixed(1)+"L"+w.x0.toFixed(1)+" "+w.y0.toFixed(1),$e[1]+="M"+(w.x0-3.5).toFixed(1)+" "+w.y0.toFixed(1)+"a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0")}function ho(){[$e[0],$e[0],$e[1]].forEach(function(w,B){mn[B]._d!==w&&(mn[B]._d=w,mn[B].setAttribute("d",w||"M0 0"))}),$e=["",""]}function Tu(){it=!0}function Au(w,B,H){var Z=w._at;if(!Z||n)return w._at=[B,H];var nt=vo(.25),ht=B-Z[0],ut=H-Z[1];return Math.hypot(ht,ut)<.7?(Z[0]=B,Z[1]=H):(Z[0]+=ht*nt,Z[1]+=ut*nt,Tu()),Z}for(var jr=[],uo=-42;uo<=42;uo+=6)for(var fo=-42;fo<=42;fo+=6)jr.push([uo,fo,Math.hypot(uo,fo)]);jr.sort(function(w,B){return w[2]-B[2]});function mp(w,B,H,Z,nt){var ht=w.el,ut=null,Ct=ht._o,Pt;zn(ht),w.w=ht._bw,w.h=ht._bh,w.x0=w.x,w.y0=w.y;function It(Tt){var ae=w.x0+Tt[0],Ne=w.y0+Tt[1],Ve=w.w/2+2,Oe=w.h/2+2;if(ae<Ve||ae>nt.width-Ve||Ne<Oe||Ne>nt.height-Oe)return!1;for(var dt=0;dt<Z;dt++){var pe=H[dt];if(ae-Ve<pe[2]&&ae+Ve>pe[0]&&Ne-Oe<pe[3]&&Ne+Oe>pe[1])return!1}return!B.some(function(Zt){return Math.pow(Math.abs(Zt.x-ae)*2/(Zt.w+w.w+2),2.6)+Math.pow(Math.abs(Zt.y-Ne)*2/(Zt.h+w.h+2),2.6)<1})}if(w.x>=0&&w.x<=nt.width&&w.y>=0&&w.y<=nt.height){for(Pt=0;Pt<jr.length&&jr[Pt][2]<=w.h*1.2;Pt++)if(It(jr[Pt])){ut=jr[Pt];break}}ut&&Ct&&Ct!==ut&&Ct[2]<ut[2]+9&&It(Ct)&&(ut=Ct);var Ht=performance.now();if(ut?ht._hid&&Ht-ht._hid<250&&(ut=null,Tu()):ht._hid=Ht,ht._o=ut,w.gone=!ut,ht.classList.contains("is-off")!==w.gone&&ht.classList.toggle("is-off",w.gone),w.gone){ht._at=null;return}var ne=Au(ht,ut[0],ut[1]);w.x=w.x0+ne[0],w.y=w.y0+ne[1],(ne[0]||ne[1])&&(ht.style.transform="translate3d("+w.x.toFixed(1)+"px,"+w.y.toFixed(1)+"px,0) translate(-50%,-50%)"),Wn(w),w.x=w.x0+ut[0],w.y=w.y0+ut[1],B.push(w)}function gp(w,B){var H=B.getBoundingClientRect(),Z=En(H).slice(),nt=[],ht=Z.length,ut=[],Ct=[];w.forEach(function(dt){var pe=dt.el.classList;!pe.contains("gp-pin--ext")&&!pe.contains("is-active")&&wr(dt.el)&&(pe.contains("gp-pin--infra")?Ct:ut).push(dt)}),ut.forEach(function(dt){zn(dt.el),dt.h=dt.el._bh,dt.w=dt.el._bw,dt.x0=dt.x,dt.y0=dt.y});function Pt(dt,pe){for(var Zt=0,_e=!0;Zt<ht;Zt++){var ve=Z[Zt],ye=dt.w/2+3,Te=dt.h/2+3;if(!(dt.x+ye<=ve[0]||dt.x-ye>=ve[2]||dt.y+Te<=ve[1]||dt.y-Te>=ve[3])){var kt=[[ve[0]-ye,dt.y],[ve[2]+ye,dt.y],[dt.x,ve[1]-Te],[dt.x,ve[3]+Te]].filter(function(te){return Math.hypot(te[0]-dt.x0,te[1]-dt.y0)<=pe&&te[0]>=ye&&te[0]<=H.width-ye&&te[1]>=Te&&te[1]<=H.height-Te}).sort(function(te,Kt){return Math.hypot(te[0]-dt.x,te[1]-dt.y)-Math.hypot(Kt[0]-dt.x,Kt[1]-dt.y)})[0];kt?(dt.x=kt[0],dt.y=kt[1],dt.mv=1):_e=!1}}return _e}var It=w.filter(function(dt){return dt.el.classList.contains("is-active")&&!dt.el.classList.contains("gp-pin--ext")})[0],Ht=0,ne=0;if(It){It.el.classList.remove("is-off"),It.el._c=0,zn(It.el),Ht=It.el._bw/2,ne=It.el._bh/2,It.w=Ht*2,It.h=ne*2,It.x0=It.x,It.y0=It.y;var Tt=H.width-(s.hidden||u.matches?0:s.offsetWidth+16);It.x>0&&It.x<Tt&&(It.x=Math.max(Ht+4,Math.min(Tt-Ht-4,It.x)),Pt(It,130),(It.x!==It.x0||It.y!==It.y0)&&(It.el.style.transform="translate3d("+It.x.toFixed(1)+"px,"+It.y.toFixed(1)+"px,0) translate(-50%,-50%)"))}for(var ae=0,Ne=!0;ae<40&&Ne;ae++)Ne=!1,ut.forEach(function(dt,pe){for(var Zt=pe+1;Zt<ut.length;Zt++){var _e=ut[Zt],ve=_e.x-dt.x,ye=_e.y-dt.y,Te=Math.pow(Math.pow(Math.abs(ve)*2/(dt.w+_e.w),2.6)+Math.pow(Math.abs(ye)*2/(dt.h+_e.h),2.6),1/2.6)||.1,kt=1.03-Te;kt<=.02||(ve*=kt/Te/2,ye*=kt/Te/2,dt.x-=ve,dt.y-=ye,_e.x+=ve,_e.y+=ye,dt.mv=_e.mv=1,Ne=!0)}}),It&&ut.forEach(function(dt){var pe=dt.y-It.y,Zt=ne+dt.h/2+2;Math.abs(dt.x-It.x)<Ht+dt.w/2-1&&Math.abs(pe)<Zt-1&&(dt.y=It.y+(pe<0?-1:1)*Zt,dt.mv=1,Ne=!0)}),ut.forEach(function(dt){var pe=dt.x,Zt=dt.y;dt.gone=!Pt(dt,28),Math.abs(dt.x-pe)+Math.abs(dt.y-Zt)>.5&&(Ne=!0)});ut.forEach(function(dt){dt.el.classList.contains("is-off")!==dt.gone&&dt.el.classList.toggle("is-off",dt.gone)}),ut.forEach(function(dt){dt.mv&&(dt.el.style.transform="translate3d("+dt.x.toFixed(1)+"px,"+dt.y.toFixed(1)+"px,0) translate(-50%,-50%)")}),ut.forEach(Wn),It&&Wn(It);var Ve=ut.filter(function(dt){return!dt.gone}).concat(It||[]);Ct.forEach(function(dt){mp(dt,Ve,Z,ht,H)}),w.forEach(function(dt){if(dt.el.classList.contains("gp-pin--ext")){nt.push(dt);return}if(!(!wr(dt.el)||dt.gone)){zn(dt.el);var pe=dt.el._bw,Zt=dt.el._bh;Z.push([dt.x-pe/2,dt.y-Zt/2,dt.x+pe/2,dt.y+Zt/2])}});var Oe=function(dt){return dt.el.classList.contains("is-active")?0:1};return nt.sort(function(dt,pe){return Oe(dt)-Oe(pe)||Ye.indexOf(dt.el.getAttribute("data-gp-open"))-Ye.indexOf(pe.el.getAttribute("data-gp-open"))}),nt.forEach(function(dt){var pe=dt.el;if(!Oe(dt)){pe.classList.remove("is-off","is-collapsed"),zn(pe);var Zt=pe._bw/2+6,_e=pe._bh/2+6,ve=Math.max(Zt,Math.min(H.width-Zt,dt.x)),ye=Math.max(_e,Math.min(H.height-_e,dt.y));Z.slice(0,ht).forEach(function(Re){ve-Zt<Re[2]&&ve+Zt>Re[0]&&ye-_e<Re[3]&&ye+_e>Re[1]&&(Re[2]<H.width/2&&Re[2]-Re[0]<80?ve=Re[2]+Zt:ye=Re[1]<H.height/2?Re[3]+_e:Re[1]-_e)}),pe.style.transform="translate3d("+ve.toFixed(1)+"px,"+ye.toFixed(1)+"px,0) translate(-50%,-50%)",dt.x0=dt.x,dt.y0=dt.y,dt.gone=!1,dt.w=Zt*2-12,dt.h=_e*2-12,dt.x=ve,dt.y=ye,Wn(dt),dt.x=dt.x0,dt.y=dt.y0,Z.push([ve-Zt,ye-_e,ve+Zt,ye+_e]);return}if(!dt.alts&&!pe.classList.contains("gp-pin--far")&&(dt.x<0||dt.x>H.width||dt.y<0||dt.y>H.height)){pe.classList.add("is-off"),pe._at=null;return}pe.classList.contains("is-collapsed")||(zn(pe),pe._w=pe._bw,pe._h=pe._bh);for(var Te=pe._w||120,kt=pe._h||36,te=0,Kt=0,Ae=!0,hn=0;hn<xi.length&&Ae;hn++){te=xi[hn][0]*Te,Kt=xi[hn][1];var an=[dt.x+te-Te/2-3,dt.y+Kt-kt/2-3,dt.x+te+Te/2+3,dt.y+Kt+kt/2+3];Ae=an[0]<0||an[1]<0||an[2]>H.width||an[3]>H.height||Z.some(function(Re){return an[0]<Re[2]&&an[2]>Re[0]&&an[1]<Re[3]&&an[3]>Re[1]})}var wn=!1,gn=pe.querySelector(".gp-pin__dir")?33:20;if(Ae&&dt.alts){var Kn=function(Re,$n,Vi){return!(Re[0]-$n<0||Re[1]-Vi<0||Re[0]+$n>H.width||Re[1]+Vi>H.height||Z.some(function(qe){return Re[0]-$n<qe[2]&&Re[0]+$n>qe[0]&&Re[1]-Vi<qe[3]&&Re[1]+Vi>qe[1]}))},kn=dt.alts().sort(function(Re,$n){return Math.hypot(Re[0]-dt.x,Re[1]-dt.y)-Math.hypot($n[0]-dt.x,$n[1]-dt.y)}),Un=kn.filter(function(Re){return Kn(Re,Te/2+3,kt/2+3)})[0];Ae=!Un,Un=Un||kn.filter(function(Re){return Kn(Re,22,20)})[0],Un?(te=Un[0]-dt.x,Kt=Un[1]-dt.y):wn=!0}else if(Ae){te=Kt=0;var rr=function(Re,$n,Vi){var qe=[dt.x+Re-gn,dt.y+$n-18,dt.x+Re+gn,dt.y+$n+18];return qe[0]<0||qe[1]<0||qe[2]>H.width||qe[3]>H.height||Z.slice(0,Vi).some(function(di){return qe[0]<di[2]&&qe[2]>di[0]&&qe[1]<di[3]&&qe[3]>di[1]})},Eo=pe.classList.contains("gp-pin--far")?210:72,Xn=Mn.filter(function(Re){return Math.hypot(Re[0],Re[1])<=Eo&&!rr(Re[0],Re[1],Z.length)})[0];Xn?(te=Xn[0],Kt=Xn[1]):wn=!0}if(pe.classList.toggle("is-off",wn),wn){pe._at=null;return}pe.classList.contains("is-collapsed")!==Ae&&pe.classList.toggle("is-collapsed",Ae);var Ii=dt.alts?[te,Kt]:Au(pe,te,Kt);(Ii[0]||Ii[1])&&(pe.style.transform="translate3d("+(dt.x+Ii[0]).toFixed(1)+"px,"+(dt.y+Ii[1]).toFixed(1)+"px,0) translate(-50%,-50%)"),dt.x0=dt.x,dt.y0=dt.y,dt.gone=!1,dt.w=Ae?34:Te,dt.h=Ae?30:kt,dt.x+=Ii[0],dt.y+=Ii[1],Wn(dt),dt.x=dt.x0,dt.y=dt.y0;var ss=Ae?gn*2-2:Te,as=Ae?34:kt;Z.push([dt.x+te-ss/2,dt.y+Kt-as/2,dt.x+te+ss/2,dt.y+Kt+as/2])}),ho(),Z}var Ru=null,Lc=null;function _p(){if(!Lc){var w=J(Ot(400)-7e3+20),B=-jt.H;Lc=[[J(xe),0,O(Y)],[J(xe),0,O(D)],[J(Ot(Y)+160),0,O(Y)],[J(Ot(D)+160),0,O(D)],[w-7e3,B,O(Y)],[w-7e3,B,O(D)],[w+7e3,B,O(Y)],[w+7e3,B,O(D)]].map(function(Z){return new rt(Z[0],Z[1],Z[2])})}var H=100;Lc.forEach(function(Z){we.copy(Z).applyMatrix4(T.matrixWorldInverse),!(we.z>-100)&&(we.applyMatrix4(T.projectionMatrix),H=Math.min(H,50-we.y*50))}),H=Math.round(Math.max(-5,H)*4)/4,H!==Ru&&(Ru=H,r.style.backgroundImage="linear-gradient(180deg,#a9c8e2 "+(H-46)+"%,#cddde9 "+(H-18)+"%,#e4ebef "+H+"%)")}var Dc=new rt,Qr=new rt;function Cu(){var w=Dn.clamp(T.position.distanceTo(R.target)*.045,10,240);Math.abs(w-T.near)>T.near*.1&&(T.near=w,T.updateProjectionMatrix())}function Nc(){Cu();var w=Ft(),B=T.position.distanceTo(R.target),H=null,Z=[];I.b41&&(Dc.copy(I.b41).project(T),H={x:(Dc.x*.5+.5)*w.w,y:(-Dc.y*.5+.5)*w.h}),i.classList.toggle("is-detail",B<le),_p(),c.disabled=B<=R.minDistance*1.005,h.disabled=B>=R.maxDistance*.995;var nt=u.matches&&B>3700&&y!=="infra";i.classList.toggle("is-far",nt),i.classList.toggle("is-small",u.matches&&B>3700),l.forEach(function(ut){var Ct=I[ut.getAttribute("data-gp-open")];if(Ct){we.copy(Ct).project(T);var Pt=(we.x*.5+.5)*w.w,It=(-we.y*.5+.5)*w.h,Ht=we.z>1||Pt<-40||Pt>w.w+40||It<-40||It>w.h+40,ne=ut.getAttribute("data-gp-open")==="sea"&&z.seaAlt;ne&&(Ht=we.z>1),ut.classList.toggle("is-off",Ht),Ht&&(ut.style.transform="translate3d(-400px,-400px,0)"),Ht||(ut.style.transform="translate3d("+Pt.toFixed(1)+"px,"+It.toFixed(1)+"px,0) translate(-50%,-50%)",!ut.classList.contains("is-dim")&&(!nt||!ut.classList.contains("gp-pin--far")||ut.classList.contains("is-active"))&&Z.push({el:ut,x:Pt,y:It,alts:ne?function(){return z.seaAlt.map(function(ae){return we.set(J(ae[0]),ae[2],O(ae[1])).project(T),[(we.x*.5+.5)*w.w,(-we.y*.5+.5)*w.h,we.z]}).filter(function(ae){return ae[2]<1})}:null}));var Tt=H&&!Ht&&z.extdir&&z.extdir[ut.getAttribute("data-gp-open")];Tt&&(Qr.copy(I.b41),Qr.x+=Tt[0]*400,Qr.z+=Tt[1]*400,Qr.project(T),ut.style.setProperty("--rot",Math.atan2(-Qr.y*.5*w.h-H.y+.5*w.h,(Qr.x*.5+.5)*w.w-H.x).toFixed(3)+"rad"))}});var ht=gp(Z,r)||[];et.forEach(function(ut){var Ct=$[ut.getAttribute("data-tag")];if(Ct){we.copy(Ct).project(T);var Pt=(we.x*.5+.5)*w.w,It=(-we.y*.5+.5)*w.h,Ht=(ut._w=zn(ut)._bw||ut._w||120)/2+8,ne=we.z>1||Pt<Ht||Pt>w.w-Ht||It<14||It>w.h-14||ht.some(function(Tt){return Pt-Ht<Tt[2]&&Pt+Ht>Tt[0]&&It-9<Tt[3]&&It+9>Tt[1]});ut.classList.toggle("is-off",ne),!ne&&(ut.style.transform="translate3d("+Pt.toFixed(1)+"px,"+It.toFixed(1)+"px,0) translate(-50%,-50%)",ht.push([Pt-Ht,It-9,Pt+Ht,It+9]))}})}var Iu=new de("#25b1ce"),vp=new de("#c9cdc8"),xp=new de(.36,.37,.36);function Gi(w){return y==="all"||(E[w]||"").split(" ").indexOf(y)>-1}var Pu=null;function po(){Object.keys(W).forEach(function(w){var B=Gi(w),H=w===g?.42:w===f?.26:0;W[w].forEach(function(Z){(Array.isArray(Z.material)?Z.material:[Z.material]).forEach(function(nt){Z.userData.flat?nt.color.copy(Z.userData.base).lerp(Iu,H?H+.25:0):nt.emissive.copy(Iu).multiplyScalar(H*.1);var ht=nt.userData.c0=nt.userData.c0||nt.color.clone();if(!Z.userData.flat){if(nt.userData.tr){Z.visible=B;return}nt.color.copy(ht),B||(Z.userData.keep?nt.color.copy(vp):(nt.color.multiplyScalar(.3),nt.emissive.add(xp)))}}),Z.castShadow=!Z.userData.flat&&!Z.userData.keep})}),l.forEach(function(w){w.classList.toggle("is-dim",!Gi(w.getAttribute("data-gp-open")))}),Pu!==y&&(Pu=y,x.shadowMap.needsUpdate=!0),it=!0}var ir=new Or,ts=new Nt,Tr=null,ea=null;function Lu(w){var B=x.domElement.getBoundingClientRect();ts.set((w.clientX-B.left)/B.width*2-1,-((w.clientY-B.top)/B.height)*2+1),ir.setFromCamera(ts,T);for(var H=ir.intersectObjects(ft,!1),Z=0;Z<H.length;Z++){var nt=H[Z].object.userData.id;if(nt&&Gi(nt))return nt}return null}var mo={},es=!1;r.addEventListener("pointerdown",function(w){mo[w.pointerId]=1,Object.keys(mo).length>1&&(es=!0,Tr=null)},!0),x.domElement.addEventListener("pointerdown",function(w){Tr=w.button===0&&!es?{x:w.clientX,y:w.clientY}:null,tn=null}),x.domElement.addEventListener("pointermove",function(w){w.pointerType!=="mouse"||w.buttons||(ea=w)}),x.domElement.addEventListener("pointerleave",function(){ea=null,Fc(null)}),x.domElement.addEventListener("pointerup",function(w){if(!Tr||go||Math.hypot(w.clientX-Tr.x,w.clientY-Tr.y)>6){Tr=null;return}Tr=null;var B=Lu(w);B?S(B):u.matches||v()});var Ar={},go=!1;function Uc(w){delete Ar[w.id],go=!0;var B=new PointerEvent("pointerdown",{pointerId:w.id,pointerType:w.type,isPrimary:w.main,button:0,buttons:1,clientX:w.x,clientY:w.y,bubbles:!1,cancelable:!0});Object.defineProperty(B,"pageX",{value:w.x+window.scrollX}),Object.defineProperty(B,"pageY",{value:w.y+window.scrollY}),x.domElement.dispatchEvent(B)}r.addEventListener("pointerdown",function(){es&&Object.keys(Ar).forEach(function(w){Uc(Ar[w])})},!0),r.addEventListener("pointerdown",function(w){w.button!==0||!w.target.closest||!w.target.closest(".gp-pin")||(Ar[w.pointerId]={id:w.pointerId,type:w.pointerType,main:w.isPrimary,x:w.clientX,y:w.clientY},es&&Uc(Ar[w.pointerId]))}),document.addEventListener("pointermove",function(w){var B=Ar[w.pointerId];!B||Math.hypot(w.clientX-B.x,w.clientY-B.y)<6||(B.x=w.clientX,B.y=w.clientY,Uc(B))}),["pointerup","pointercancel"].forEach(function(w){document.addEventListener(w,function(B){delete Ar[B.pointerId],delete mo[B.pointerId],setTimeout(function(){go=!1,Object.keys(mo).length||(es=!1)},0)})}),x.domElement.addEventListener("dblclick",function(w){var B=x.domElement.getBoundingClientRect(),H=new rt;ts.set((w.clientX-B.left)/B.width*2-1,-((w.clientY-B.top)/B.height)*2+1),ir.setFromCamera(ts,T);var Z=ir.ray.origin,nt=ir.ray.direction;nt.y>-.02||(H.copy(Z).addScaledVector(nt,-Z.y/nt.y),pt(H,Dn.clamp(T.position.distanceTo(R.target)*.55,R.minDistance,R.maxDistance)))});function Fc(w){w!==f&&(f&&na(f,"is-hover",!1),f=w,w&&na(w,"is-hover",!0),x.domElement.style.cursor=w?"pointer":"",po())}function na(w,B,H){d.concat(l).forEach(function(Z){var nt=Z.getAttribute("data-gp-obj")||Z.getAttribute("data-gp-open");nt===w&&Z.classList.toggle(B,H)})}function Du(w,B,H){var Z=x.domElement.getBoundingClientRect();ts.set((w-Z.left)/Z.width*2-1,-((B-Z.top)/Z.height)*2+1),ir.setFromCamera(ts,T);var nt=ir.ray.origin,ht=ir.ray.direction,ut=ht.y<-.02?-nt.y/ht.y:1e5;R.zoomSpeed=H*Dn.clamp(ut/T.position.distanceTo(R.target),.35,1.6)}function Nu(w){var B=w.touches[0],H=w.touches[1];Du((B.clientX+H.clientX)/2,(B.clientY+H.clientY)/2,1)}r.addEventListener("touchmove",function(w){w.touches.length===2&&Nu(w)},{passive:!0,capture:!0});var Uu;function Fu(){o.classList.add("is-visible"),clearTimeout(Uu),Uu=setTimeout(function(){o.classList.remove("is-visible")},2200)}r.addEventListener("transitionend",function(w){w.propertyName==="max-width"&&Nc()}),r.addEventListener("scroll",function(){r.scrollLeft=r.scrollTop=0}),r.addEventListener("focusin",function(w){var B=w.target.closest(".gp-pin");B&&B.matches(":focus-visible")&&Ee(B.getAttribute("data-gp-open"))}),r.addEventListener("wheel",function(w){R.enableZoom=!!(w.ctrlKey||w.metaKey),R.enableZoom&&Du(w.clientX,w.clientY,1.2),R.enableZoom?tn=null:Fu()},{capture:!0,passive:!0}),i.addEventListener("wheel",function(w){(w.ctrlKey||w.metaKey)&&(w.preventDefault(),!(w.target===x.domElement||!w.isTrusted)&&(R.enableZoom=!0,tn=null,x.domElement.dispatchEvent(new WheelEvent("wheel",{deltaX:w.deltaX,deltaY:w.deltaY,deltaMode:w.deltaMode,clientX:w.clientX,clientY:w.clientY,ctrlKey:w.ctrlKey,metaKey:w.metaKey,bubbles:!0,cancelable:!0}))))},{passive:!1});var yp=0;r.addEventListener("touchstart",function(w){R.enableZoom=!0,w.touches.length===2&&Nu(w),w.touches.length===1&&!w.target.closest(".gp-pin")&&yp++<3&&Fu()},{passive:!0,capture:!0}),r.addEventListener("keydown",function(w){var B=w.key,H=T.position.distanceTo(R.target)*.12,Z=new rt().subVectors(R.target,T.position).setY(0).normalize(),nt=new rt(-Z.z,0,Z.x),ht=null;if(B==="ArrowUp")ht=Z.multiplyScalar(H);else if(B==="ArrowDown")ht=Z.multiplyScalar(-H);else if(B==="ArrowLeft")ht=nt.multiplyScalar(-H);else if(B==="ArrowRight")ht=nt.multiplyScalar(H);else if(B==="+"||B==="="){xn(.7),w.preventDefault();return}else if(B==="-"||B==="_"){xn(1.4),w.preventDefault();return}else if(B==="0"){ta(),w.preventDefault();return}ht&&(w.preventDefault(),pt(R.target.clone().add(ht),T.position.distanceTo(R.target)))}),c.addEventListener("click",function(){xn(.65)}),h.addEventListener("click",function(){xn(1.55)}),t('[data-gp-zoom="fit"]',i).addEventListener("click",ta);var Ou;function Mp(w){t(".gp__hint-note",o).textContent=w,o.classList.add("is-note","is-visible"),clearTimeout(Ou),Ou=setTimeout(function(){o.classList.remove("is-visible"),setTimeout(function(){o.classList.remove("is-note")},300)},3500)}var _o=t("[data-gp-fullscreen]",i);_o&&document.fullscreenEnabled&&i.requestFullscreen&&(_o.hidden=!1,_o.addEventListener("click",function(){if(document.fullscreenElement)document.exitFullscreen();else{var w=i.requestFullscreen();w&&w.catch&&w.catch(function(){Mp("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0438\u0432 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u043A\u0430\u0440\u0442\u0443 \u043D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")})}}),document.addEventListener("fullscreenchange",function(){_o.setAttribute("aria-label",document.fullscreenElement?"\u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443":"\u041D\u0430 \u0432\u0435\u0441\u044C \u0435\u043A\u0440\u0430\u043D")}));function Bu(){try{return decodeURIComponent(location.hash.slice(1))}catch{return""}}function zu(w){var B=!1,H=!1,Z=null;function nt(Tt,ae){var Ne=d.filter(function(dt){return dt.getAttribute("data-gp-obj")===Tt})[0];if(Ne){Pt(),Gi(Tt)||ne("all");var Ve=document.activeElement;Ve&&Ve.closest&&Ve.closest(".gp-pin, .gp-obj__btn")&&(Z=Ve),B=!!(ae&&ae.mouse),H=!!(ae&&ae.key),g&&na(g,"is-active",!1),g=Tt,na(Tt,"is-active",!0);var Oe=t("[data-gp-info]",Ne).cloneNode(!0);Oe.hidden=!1,Oe.removeAttribute("data-gp-info"),a.innerHTML="",a.appendChild(Oe),s.hidden=!1,s.scrollTop=0,Vt=Math.max(0,ke()-56),w&&(bt=u.matches?0:s.offsetWidth+32,w.paint(),ae&&ae.fly?w.flyTo(Tt):w.ensureVisible(Tt),setTimeout(w.paint,340)),ae&&ae.focus&&t("[data-gp-close]",s).focus({preventScroll:!0}),history.replaceState&&history.replaceState(null,"","#"+Tt),It()}}var ht=Bu(),ut=0;function Ct(Tt){return!!Tt&&E.hasOwnProperty(Tt)}function Pt(){clearTimeout(ut),ht=""}function It(){var Tt=g||Ct(ht)&&ht;e(".gp-switch__btn, .gp__state a",i).forEach(function(ae){ae.hash=Tt?"#"+Tt:""})}function Ht(Tt){if(!g)return null;na(g,"is-active",!1);var ae=g;g=null;var Ne=s.contains(document.activeElement)||document.activeElement===document.body,Ve=Tt&&Tt.fit,Oe=Ve?t('[data-gp-zoom="fit"]',i):Z||(u.matches||H)&&t('.gp-obj[data-gp-obj="'+ae+'"] .gp-obj__btn');return Z=null,s.hidden=!0,Tt&&Tt.key==="Escape"&&B&&Oe===document.activeElement?Oe.blur():Ne&&Oe&&Oe.focus({preventScroll:Ve||!H}),It(),bt=Vt=0,w&&(w.paint(),setTimeout(w.paint,340)),history.replaceState&&history.replaceState(null,"",location.pathname+location.search),ae}S=nt,v=Ht,t("[data-gp-close]",s).addEventListener("click",Ht),document.addEventListener("keydown",function(Tt){Tt.key==="Escape"&&g&&!document.querySelector("dialog[open]")&&Ht(Tt)}),l.forEach(function(Tt){var ae=Tt.getAttribute("data-gp-open");Tt.addEventListener("click",function(Ne){!go&&!es&&nt(ae,{mouse:Ne.detail>0})}),Tt.addEventListener("mouseenter",function(){w&&w.hover(ae)}),Tt.addEventListener("mouseleave",function(){w&&w.hover(null)})}),d.forEach(function(Tt){var ae=Tt.getAttribute("data-gp-obj");t(".gp-obj__btn",Tt).addEventListener("click",function(Ne){var Ve=Ne.detail===0;nt(ae,{fly:!0,focus:u.matches||Ve,key:Ve});var Oe=i.getBoundingClientRect(),dt=ze(),pe=window.innerHeight-dt;!u.matches&&!document.fullscreenElement&&(Oe.top<dt||Oe.top>window.innerHeight*.5)&&se(Oe.top-dt-Math.max(0,(pe-Oe.height)/2))}),Tt.addEventListener("mouseenter",function(){w&&w.hover(ae)}),Tt.addEventListener("mouseleave",function(){w&&w.hover(null)})});function ne(Tt){y=Tt,Pt(),It(),m.forEach(function(ae){var Ne=ae.getAttribute("data-gp-filter")===Tt;ae.classList.toggle("is-active",Ne),ae.setAttribute("aria-pressed",String(Ne))}),d.forEach(function(ae){ae.classList.toggle("is-dim",!Gi(ae.getAttribute("data-gp-obj")))}),g&&!Gi(g)&&Ht(),w&&w.paint(),i.classList.toggle("is-infra",y==="infra"),w&&y!=="all"&&y!=="infra"&&!g&&w.fitTo(Object.keys(E).filter(Gi)),w&&y==="infra"&&w.overview()}m.forEach(function(Tt){Tt.addEventListener("click",function(){ne(Tt.getAttribute("data-gp-filter"))})}),It(),Ct(ht)&&(ut=setTimeout(function(){nt(ht,{fly:!0})},400)),window.addEventListener("hashchange",function(){var Tt=Bu();Ct(Tt)?nt(Tt,{fly:!0}):Tt||(Pt(),It(),Ht())})}var Oc=!0;new IntersectionObserver(function(w){Oc=w[0].isIntersecting,Oc&&(it=!0)}).observe(i),new ResizeObserver(De).observe(r),R.addEventListener("change",function(){it=!0});var ku=0,ns=16.7;function vo(w){return n?1:1-Math.pow(1-w,ns/16.7)}var Gu=x.getPixelRatio(),xo=!0,yo=0,Vu=0,Bc=0,zc=16,Mo=16,kc=0,Hu=0;function bp(){++kc<3||yo<0||(xo?(zc+=(ns-zc)*.12,Bc=Dn.clamp(Bc+(ns>28?1:-1),0,10),Bc>8&&(yo=1)):(Mo=Vu?Mo+(ns-Mo)*.12:ns,++Vu===20&&Mo>zc*.85&&(yo=-1)))}function Wu(w){xo!==w&&(xo=w,x.setPixelRatio(w?Gu:Math.max(.75,Gu*.66)))}var Gc=new ai,bo=new rt,So=null;function Sp(){So=[],Object.keys(z.houses).forEach(function(w){var B=z.houses[w],H=Math.cos(B.ang),Z=Math.sin(B.ang);[-.45,-.15,.15,.45].forEach(function(nt){So.push(new rt(J(B.c[0])+H*nt*B.len-Z*B.wid/2,14,O(B.c[1])+Z*nt*B.len+H*B.wid/2))})})}function Ep(w,B,H){for(var Z=H.x-B.x,nt=H.z-B.z,ht=0,ut=w.q.length-1;ht<w.q.length;ut=ht++){var Ct=w.q[ut],Pt=w.q[ht][0]-Ct[0],It=w.q[ht][1]-Ct[1],Ht=Z*It-nt*Pt;if(!(Math.abs(Ht)<1e-6)){var ne=((Ct[0]-B.x)*It-(Ct[1]-B.z)*Pt)/Ht,Tt=((Ct[0]-B.x)*nt-(Ct[1]-B.z)*Z)/Ht;if(ne>0&&ne<1&&Tt>=0&&Tt<=1&&B.y+(H.y-B.y)*ne<w.H)return!0}}return!1}var is=null;function wp(){var w=(j.cityB||[])[0];w&&(is=w.m.map(function(B){var H=new Ce(B.geometry,B.material.clone());return H.material.transparent=!0,H.material.opacity=0,H.material.depthWrite=!1,H.receiveShadow=B.receiveShadow,H.frustumCulled=!1,H.position.copy(B.position),M.add(H),H}))}function Tp(){is&&(is.drawn?(is.forEach(function(nt){nt.visible=!1}),is=null):is.drawn=!0),So||Sp();var w=R.target,B=T.position.distanceTo(w),H=B<1700?So.filter(function(nt){return bo.copy(nt).project(T),bo.z<1&&Math.abs(bo.x)<1&&Math.abs(bo.y)<1}):[],Z=new rt(w.x,12,w.z);(j.cityB||[]).forEach(function(nt){var ht=!1;B<1700&&w.z<nt.max[2]-60&&(Gc.min.fromArray(nt.min),Gc.max.fromArray(nt.max),ht=Gc.containsPoint(T.position)||H.concat(w.z<nt.min[2]?[Z]:[]).some(function(Ct){return Ep(nt,T.position,Ct)}));var ut=ht?0:1;Math.abs(nt.o-ut)<.01&&nt.o===ut||(nt.o=Math.abs(nt.o-ut)<.02||n?ut:nt.o+(ut-nt.o)*vo(.2),nt.m.forEach(function(Ct){var Pt=nt.o<1;Ct.material.transparent!==Pt&&(Ct.material.transparent=Pt,Ct.material.needsUpdate=!0),Ct.material.opacity=nt.o,Ct.material.depthWrite=!Pt,Ct.visible!==nt.o>0&&(Ct.visible=nt.o>0,x.shadowMap.needsUpdate=!0)}),it=!0)})}function Xu(w){if(requestAnimationFrame(Xu),ns=Math.min(500,w-ku),ku=w,!!Oc){if(tn){var B=Math.min(1,(w-tn.t0)/tn.dur),H=_t(B);R.target.lerpVectors(tn.from.t,tn.to.t,H),T.position.lerpVectors(tn.from.p,tn.to.p,H),B>=1&&(tn=null),it=!0}Math.abs(Mt-Vt)>.5?(Mt+=(Vt-Mt)*vo(.18),We(),it=!0):Mt!==Vt&&(Mt=Vt,We(),it=!0),Math.abs(st-bt)>.5?(st+=(bt-st)*vo(.18),We(),it=!0):st!==bt&&(st=bt,We(),it=!0),R.minDistance=tn?160:xt(R.target),R.maxPolarAngle=F(T.position.distanceTo(R.target)),R.update()&&(it=!0),qt(),ea&&(Fc(Lu(ea)),ea=null),it?(bp(),Wu(!(yo>0&&kc>2)),Hu=w):(kc=0,!xo&&w-Hu>130&&(Wu(!0),it=!0)),it&&(it=!1,Tp(),x.render(M,T),Nc())}}var Vc;x.domElement.addEventListener("webglcontextlost",function(){clearTimeout(Vc),Vc=setTimeout(function(){i.classList.add("is-nogl"),document.fullscreenElement&&document.exitFullscreen()},4e3)}),x.domElement.addEventListener("webglcontextrestored",function(){clearTimeout(Vc),i.classList.remove("is-nogl"),P(),x.shadowMap.needsUpdate=it=!0}),document.addEventListener("visibilitychange",function(){document.hidden||(it=!0)});function Yu(w){var B=window.AbortController&&new AbortController,H=B&&setTimeout(function(){B.abort()},4e4);return fetch(i.getAttribute("data-gp-src"),B?{signal:B.signal}:{}).then(function(Z){if(!Z.ok)throw new Error("HTTP "+Z.status);return Z.json()}).then(function(Z){return clearTimeout(H),Z},function(Z){if(clearTimeout(H),!w)throw Z;return new Promise(function(nt){setTimeout(nt,1500)}).then(function(){return Yu(w-1)})})}var Zu=!1;function rs(w){return function(){if(Zu)return w.apply(null,arguments)}}zu({paint:rs(po),flyTo:rs(ee),ensureVisible:rs(Ee),fitTo:rs(Ke),hover:rs(Fc),overview:rs(Qs)});function Ap(){return window.performance&&performance.mark&&performance.mark("gp-built"),x.compileAsync?Promise.race([x.compileAsync(M,T).catch(function(){}),new Promise(function(w){setTimeout(w,5e3)})]):null}Yu(2).then(function(w){return Pe(w)}).then(function(){return De(),oo(js(Ri())),po(),wp(),Ap()}).then(function(){T.updateMatrixWorld(!0),Nc(),i.offsetWidth,i.classList.add("is-ready"),Zu=!0,tn=null,t(".gp__pins",i).inert=!1,M.updateMatrixWorld(!0),po(),g?ee(g):en(),requestAnimationFrame(Xu)}).catch(function(w){console.warn("\u0413\u0435\u043D\u043F\u043B\u0430\u043D 3D:",w),i.classList.add("is-nogl")})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
